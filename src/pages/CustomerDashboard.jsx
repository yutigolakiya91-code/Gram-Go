import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { 
  User, 
  MapPin, 
  ShoppingBag, 
  Clock, 
  Heart, 
  Phone, 
  CheckCircle2, 
  Package, 
  ChevronRight,
  Truck,
  Plus,
  Printer,
  Star,
  Trash2
} from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';
import t from '../lib/i18n';
import { getMergedCatalogProducts } from '../lib/catalogStore';
import {
  fetchCustomerFromDb,
  saveCustomerToDb,
  fetchOrderReviewsFromDb,
  submitOrderReviewInDb,
} from '../lib/api';
import { openPrintableInvoice } from '../lib/invoice';
import { subscribeRiderLocation } from '../lib/realtime';
import { haversineKm, formatDistanceLabel } from '../lib/location';
import LiveMap from '../components/LiveMap';

export default function CustomerDashboard({
  selectedVillage,
  onOpenVillageModal,
  orders = [],
  onAdvanceOrderStep,
  favoriteIds = [],
  onToggleFavorite,
  onAddToCart,
}) {
  const [searchParams] = useSearchParams();
  const initialTab = searchParams.get('tab') || 'orders';
  const [activeTab, setActiveTab] = useState(initialTab);

  useEffect(() => {
    const paramTab = searchParams.get('tab');
    if (paramTab) setActiveTab(paramTab);
  }, [searchParams]);
  const [reviewsMap, setReviewsMap] = useState({});
  const [reviewDrafts, setReviewDrafts] = useState({});
  const [ratingDrafts, setRatingDrafts] = useState({});
  const [expandedMapOrderId, setExpandedMapOrderId] = useState(null);
  const [liveRidersByOrder, setLiveRidersByOrder] = useState({});

  useEffect(() => {
    if (!expandedMapOrderId) return;
    return subscribeRiderLocation(expandedMapOrderId, (payload) => {
      setLiveRidersByOrder((prev) => ({ ...prev, [expandedMapOrderId]: payload }));
    });
  }, [expandedMapOrderId]);

  useEffect(() => {
    fetchOrderReviewsFromDb().then((map) => {
      if (map) setReviewsMap(map);
    });
  }, []);

  const handleSaveOrderReview = async (orderId) => {
    const stars = ratingDrafts[orderId] || 5;
    const text = reviewDrafts[orderId] || '';
    const res = await submitOrderReviewInDb(orderId, stars, text, fullName);
    if (res?.review) {
      setReviewsMap((prev) => ({ ...prev, [orderId]: res.review }));
    }
  };

  const favoriteProducts = getMergedCatalogProducts().filter((p) => favoriteIds.includes(p.id));
  const [fullName, setFullName] = useState('રમેશભાઈ પટેલ');
  const [phone, setPhone] = useState('+91 98765 12345');
  const [houseAddress, setHouseAddress] = useState(
    selectedVillage?.houseAddress || 'ફળિયું: પટેલ વાસ, ઘર નં. 45, રામજી મંદિર પાસે'
  );
  const [profileSavedMsg, setProfileSavedMsg] = useState('');

  useEffect(() => {
    let mounted = true;
    fetchCustomerFromDb().then((res) => {
      if (!mounted || !res?.customer) return;
      if (res.customer.fullName) setFullName(res.customer.fullName);
      if (res.customer.phone) setPhone(res.customer.phone);
      if (res.customer.houseAddress) setHouseAddress(res.customer.houseAddress);
    });
    return () => { mounted = false; };
  }, []);

  const handleSaveProfile = async () => {
    await saveCustomerToDb({
      fullName,
      phone,
      village: selectedVillage,
      houseAddress,
    });
    setProfileSavedMsg('✓ પ્રોફાઇલ અને સરનામું ડેટાબેઝમાં સેવ થઈ ગયું!');
    setTimeout(() => setProfileSavedMsg(''), 3000);
  };

  // Combine real orders from DB state with historical fallback if empty
  const sampleOrders = orders.length > 0
    ? orders.map((o) => ({
        ...o,
        date: o.createdAt || 'આજે, હમણાં',
        village: o.village?.name_gu || o.village?.name || o.villageName || (selectedVillage ? selectedVillage.name : 'વિહાર'),
        status: (o.currentStep || 1) >= 4 ? 'delivered' : 'on_the_way',
        estimatedTime: (o.currentStep || 1) >= 4 ? 'ડિલિવરી પૂર્ણ ✓' : '૧૫-૨૦ મિનિટમાં તમારા ઘરના ઓટલે',
      }))
    : [
        {
          id: 'GG-71044',
          date: 'ગઈકાલે, સાંજે 5:40',
          village: selectedVillage ? selectedVillage.name : 'વિહાર',
          status: 'delivered',
          currentStep: 4,
          items: [{ name: 'હાઇબ્રિડ બાજરી બિયારણ', qty: 1, price: 320 }],
          total: 320,
          deliveryFee: 0,
          paymentMethod: 'UPI (PhonePe) • PAID ✓',
          deliveredOn: 'ગઈકાલે, સાંજે 6:05',
        },
      ];

  const liveCount = sampleOrders.filter((o) => o.currentStep < 4).length;

  const tabs = [
    { id: 'orders', label: 'મારા ઓર્ડર', icon: Package, badge: liveCount > 0 ? `${liveCount} લાઈવ` : null },
    { id: 'profile', label: 'પ્રોફાઇલ & સરનામું', icon: User },
    { id: 'favourites', label: 'મનપસંદ વસ્તુઓ', icon: Heart },
    { id: 'support', label: 'સહાય & સંપર્ક', icon: Phone },
  ];

  return (
    <DashboardLayout
      roleTitle="ગ્રાહક પોર્ટલ"
      roleBadge="ગ્રાહક (Customer)"
      roleColor="emerald"
      tabs={tabs}
      activeTab={activeTab}
      onTabChange={setActiveTab}
    >
      {/* Top Metric Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-6">
        <div className="bg-white rounded-2xl p-4 border border-emerald-100 shadow-2xs">
          <span className="text-xs text-slate-500 font-medium">કુલ ઓર્ડર</span>
          <div className="text-xl sm:text-2xl font-black text-slate-900 mt-1">{sampleOrders.length}</div>
          <span className="text-[11px] text-emerald-600 font-semibold">નિયમિત ગ્રાહક</span>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-emerald-100 shadow-2xs">
          <span className="text-xs text-slate-500 font-medium">લાઈવ ઓર્ડર</span>
          <div className="text-xl sm:text-2xl font-black text-village-orange mt-1">{liveCount} ચાલુ</div>
          <span className="text-[11px] text-slate-500 font-medium">રસ્તામાં છે</span>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-emerald-100 shadow-2xs">
          <span className="text-xs text-slate-500 font-medium">હાલનું ગામ</span>
          <div className="text-base sm:text-lg font-black text-village-greenDark mt-1 line-clamp-1">
            {selectedVillage ? selectedVillage.name : 'વિહાર'}
          </div>
          <button
            onClick={onOpenVillageModal}
            className="text-[11px] text-village-orange font-bold hover:underline"
          >
            બદલો
          </button>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-emerald-100 shadow-2xs">
          <span className="text-xs text-slate-500 font-medium">કુલ બચત</span>
          <div className="text-xl sm:text-2xl font-black text-emerald-700 mt-1">₹420</div>
          <span className="text-[11px] text-emerald-600 font-semibold">શહેર કરતાં સસ્તું</span>
        </div>
      </div>

      {/* Tab 1: Orders and Live Tracking Progress Bar */}
      {activeTab === 'orders' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-black text-slate-900">મારા ઓર્ડર & લાઈવ ટ્રેકિંગ</h2>
            <span className="text-xs text-slate-500">ગામડે પહોંચાડવાની સ્થિતિ</span>
          </div>

          {sampleOrders.map((order) => (
            <div
              key={order.id}
              className="bg-white rounded-[24px] p-5 sm:p-6 border border-emerald-100 shadow-xs space-y-5"
            >
              {/* Order Meta Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-extrabold text-slate-900 text-base">
                      ઓર્ડર #{order.id}
                    </span>
                    {order.status === 'on_the_way' ? (
                      <span className="bg-amber-100 text-amber-800 text-xs font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1">
                        <Truck className="w-3 h-3" />
                        રસ્તામાં છે
                      </span>
                    ) : (
                      <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" />
                        ડિલિવરી પૂર્ણ
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    તારીખ: {order.date} • ડિલિવરી ગામ: <span className="font-bold text-slate-700">{order.village}</span>
                  </p>
                </div>

                <div className="text-right space-y-1">
                  <span className="text-lg font-black text-slate-900 block">₹{order.total}</span>
                  <p className="text-[11px] text-slate-500">{order.paymentMethod}</p>
                  <button
                    type="button"
                    onClick={() => openPrintableInvoice(order, selectedVillage)}
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 px-2.5 py-1 rounded-lg cursor-pointer"
                  >
                    <Printer className="w-3 h-3" />
                    <span>બિલ / PDF</span>
                  </button>
                </div>
              </div>

              {/* LIVE TRACKING PROGRESS BAR + INTERACTIVE MAP TOGGLE */}
              <div className="bg-emerald-50/60 rounded-2xl p-4 border border-emerald-100 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-xs font-bold text-village-greenDark flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-village-orange" />
                    <span>અંદાજિત સમય: {order.estimatedTime || order.deliveredOn}</span>
                  </div>
                  {order.status === 'on_the_way' && (
                    <button
                      type="button"
                      onClick={() => setExpandedMapOrderId((prev) => (prev === order.id ? null : order.id))}
                      className="text-[11px] font-black bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1 rounded-xl cursor-pointer transition-colors"
                    >
                      {expandedMapOrderId === order.id ? 'મેપ બંધ કરો' : '🗺️ લાઈવ મેપ પર રાઇડર જુઓ'}
                    </button>
                  )}
                </div>

                {expandedMapOrderId === order.id && (() => {
                  const cLat = Number(order.village?.lat) || Number(selectedVillage?.lat) || 23.2156;
                  const cLng = Number(order.village?.lng) || Number(selectedVillage?.lng) || 72.6369;
                  const rInfo = liveRidersByOrder[order.id];
                  const rCoords = rInfo?.lat && rInfo?.lng
                    ? { lat: rInfo.lat, lng: rInfo.lng, label: `${rInfo.riderName || 'રાઇડર'} (LIVE)` }
                    : { lat: cLat + 0.008, lng: cLng + 0.006, label: 'રાઇડર (અંદાજિત)' };
                  const km = haversineKm(rCoords.lat, rCoords.lng, cLat, cLng);
                  return (
                    <div className="space-y-2 pt-1">
                      <div className="text-[11px] font-bold text-emerald-900 flex items-center justify-between">
                        <span>{rInfo?.isRealGps ? `📡 રિયલ GPS ચાલુ • ${formatDistanceLabel(km)} દૂર` : `અંદાજિત અંતર: ${formatDistanceLabel(km)}`}</span>
                      </div>
                      <LiveMap
                        customerCoords={{ lat: cLat, lng: cLng, label: 'તમારું ઘર' }}
                        riderCoords={rCoords}
                        heightClass="h-44 sm:h-52"
                      />
                    </div>
                  );
                })()}

                <div className="grid grid-cols-4 gap-2 text-center relative">
                  {/* Step 1: Received */}
                  <div className="flex flex-col items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold mb-1 shadow-2xs ${
                      order.currentStep >= 1 ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-500'
                    }`}>
                      1
                    </div>
                    <span className="text-[11px] font-bold text-slate-800 leading-tight">ઓર્ડર મળ્યો</span>
                    <span className="text-[10px] text-slate-400">દુકાનદાર સ્વીકારશે</span>
                  </div>

                  {/* Step 2: Preparing */}
                  <div className="flex flex-col items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold mb-1 shadow-2xs ${
                      order.currentStep >= 2 ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-500'
                    }`}>
                      2
                    </div>
                    <span className="text-[11px] font-bold text-slate-800 leading-tight">તૈયાર થઈ રહ્યો છે</span>
                    <span className="text-[10px] text-slate-400">પેકિંગ ચાલુ</span>
                  </div>

                  {/* Step 3: On the way */}
                  <div className="flex flex-col items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold mb-1 shadow-2xs ${
                      order.currentStep >= 3 ? 'bg-village-orange text-white ring-4 ring-orange-100' : 'bg-slate-200 text-slate-500'
                    }`}>
                      3
                    </div>
                    <span className="text-[11px] font-bold text-slate-800 leading-tight">રસ્તામાં છે</span>
                    <span className="text-[10px] text-village-orange font-bold">ડિલિવરી વાન</span>
                  </div>

                  {/* Step 4: Delivered */}
                  <div className="flex flex-col items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold mb-1 shadow-2xs ${
                      order.currentStep >= 4 ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-500'
                    }`}>
                      4
                    </div>
                    <span className="text-[11px] font-bold text-slate-800 leading-tight">ડિલિવરી પૂર્ણ</span>
                    <span className="text-[10px] text-slate-400">ઘર આંગણે</span>
                  </div>
                </div>
              </div>

              {/* Items List */}
              <div className="space-y-2 pt-2">
                <span className="text-xs font-bold text-slate-700 block">ઓર્ડર કરેલી વસ્તુઓ:</span>
                {order.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between text-xs text-slate-600 py-1 border-b border-dashed border-slate-100">
                    <span>{item.name} (×{item.qty})</span>
                    <span className="font-semibold text-slate-900">₹{item.price}</span>
                  </div>
                ))}
              </div>

              {/* Feature 3: Order Star Rating & Review on Delivered Orders */}
              {order.currentStep >= 4 && (
                <div className="p-3 bg-emerald-50/70 rounded-2xl border border-emerald-200 text-xs space-y-2">
                  {reviewsMap[order.id] ? (
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="font-bold text-amber-500">
                          {'★'.repeat(reviewsMap[order.id].rating)}{'☆'.repeat(5 - reviewsMap[order.id].rating)}
                        </span>
                        <span className="ml-2 font-bold text-slate-800">
                          {reviewsMap[order.id].review_text || 'ઉત્તમ સેવા!'}
                        </span>
                      </div>
                      <span className="text-[10px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full">
                        ✓ રિવ્યૂ સેવ
                      </span>
                    </div>
                  ) : (
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-bold text-emerald-900">રેટિંગ આપો:</span>
                      <div className="flex items-center gap-0.5">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() => setRatingDrafts((d) => ({ ...d, [order.id]: star }))}
                            className="cursor-pointer"
                          >
                            <Star className={`w-4 h-4 ${star <= (ratingDrafts[order.id] || 5) ? 'fill-amber-400 text-amber-500' : 'text-slate-300'}`} />
                          </button>
                        ))}
                      </div>
                      <input
                        type="text"
                        value={reviewDrafts[order.id] || ''}
                        onChange={(e) => setReviewDrafts((d) => ({ ...d, [order.id]: e.target.value }))}
                        placeholder="અનુભવ લખો..."
                        className="flex-1 min-w-[140px] px-2.5 py-1 bg-white border border-emerald-200 rounded-lg text-xs outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => handleSaveOrderReview(order.id)}
                        className="px-3 py-1 bg-village-green text-white font-bold rounded-lg cursor-pointer"
                      >
                        સેવ કરો
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Tab 2: Profile & Saved Addresses */}
      {activeTab === 'profile' && (
        <div className="bg-white rounded-[24px] p-6 border border-emerald-100 shadow-xs space-y-6">
          <h2 className="text-lg font-black text-slate-900">તમારી પ્રોફાઇલ & સરનામું</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-slate-600 block mb-1">પૂરું નામ</label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-600 block mb-1">મોબાઇલ નંબર</label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm"
              />
            </div>
          </div>

          <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-village-greenDark">સાચવેલું ડિલિવરી સરનામું (Home Address):</span>
              <span className="text-[10px] bg-emerald-200 text-emerald-900 px-2 py-0.5 rounded-md font-bold">ડિફોલ્ટ</span>
            </div>
            <input
              type="text"
              value={houseAddress}
              onChange={(e) => setHouseAddress(e.target.value)}
              className="w-full px-3 py-2 bg-white border border-emerald-200 rounded-xl text-sm font-semibold text-slate-800"
            />
            <p className="text-xs text-slate-600 mt-1">
              ગામ: {selectedVillage ? (selectedVillage.name_gu || selectedVillage.name) : 'વિહાર'}
              {selectedVillage?.taluka ? `, તા. ${selectedVillage.taluka}` : ''}
              {selectedVillage?.district ? `, જિ. ${selectedVillage.district}` : ''}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={handleSaveProfile}
              className="bg-village-pink hover:bg-village-pinkHover text-white px-5 py-2.5 rounded-xl text-xs font-bold shadow-xs cursor-pointer"
            >
              માહિતી સાચવો
            </button>
            {profileSavedMsg && (
              <span className="text-xs font-bold text-emerald-700">{profileSavedMsg}</span>
            )}
          </div>
        </div>
      )}

      {/* Tab 3: Favourites (Real Saved Favourites from DB) */}
      {activeTab === 'favourites' && (
        <div className="bg-white rounded-[24px] p-6 border border-emerald-100 shadow-xs">
          <h2 className="text-lg font-black text-slate-900 mb-4">
            મનપસંદ વસ્તુઓ ({favoriteProducts.length})
          </h2>
          {favoriteProducts.length === 0 ? (
            <div className="text-center py-8 text-slate-500 text-xs">
              <Heart className="w-8 h-8 text-slate-300 mx-auto mb-2" />
              <p className="font-bold">હજી કોઈ મનપસંદ વસ્તુ ઉમેરેલી નથી.</p>
              <p className="mt-1">સ્ટોરમાંથી કોઈપણ વસ્તુ પર ♥ આઇકન દબાવો.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {favoriteProducts.map((prod) => (
                <div key={prod.id} className="p-3 border border-slate-200 rounded-2xl flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    {prod.image && (
                      <img src={prod.image} alt={prod.name_gu} className="w-12 h-12 rounded-xl object-cover shrink-0 border border-slate-100" />
                    )}
                    <div className="min-w-0">
                      <h4 className="text-xs font-bold text-slate-900 truncate">{prod.name_gu || prod.name}</h4>
                      <p className="text-xs text-emerald-700 font-bold mt-0.5">₹{prod.price} • {prod.unit}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => onAddToCart && onAddToCart(prod)}
                      className="bg-village-pink hover:bg-village-pinkHover text-white text-xs font-bold px-3 py-1.5 rounded-xl cursor-pointer"
                    >
                      ફરી મંગાવો
                    </button>
                    {onToggleFavorite && (
                      <button
                        type="button"
                        onClick={() => onToggleFavorite(prod.id)}
                        title="દૂર કરો"
                        className="p-1.5 rounded-xl bg-slate-100 hover:bg-rose-100 text-slate-500 hover:text-rose-600 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab 4: Support */}
      {activeTab === 'support' && (
        <div className="bg-white rounded-[24px] p-6 border border-emerald-100 shadow-xs space-y-4">
          <h2 className="text-lg font-black text-slate-900">ગામડા હેલ્પલાઇન & ગ્રાહક સહાય</h2>
          <p className="text-xs text-slate-600">
            ઓર્ડર, ડિલિવરી સમય અથવા સામાન વિશે કોઈપણ પ્રશ્ન હોય તો સીધા અમારા ગામડા સહાયક મિત્ર સાથે વાત કરો.
          </p>
          <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200 flex items-center gap-3">
            <Phone className="w-6 h-6 text-village-orange" />
            <div>
              <p className="text-xs text-slate-500 font-bold">વોટ્સએપ & કૉલ હેલ્પલાઇન:</p>
              <p className="text-base font-extrabold text-slate-900">+91 98765 43210</p>
            </div>
          </div>
        </div>
      )}

    </DashboardLayout>
  );
}
