import React, { useState, useEffect } from 'react';
import { 
  Bike, 
  MapPin, 
  CheckCircle2, 
  XCircle, 
  Phone, 
  IndianRupee, 
  Navigation, 
  Clock, 
  Package, 
  ShieldCheck, 
  AlertCircle,
  Bell,
  Radio,
  ExternalLink
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../components/DashboardLayout';
import DeliveryRegistrationModal from '../components/DeliveryRegistrationModal';
import LiveMap from '../components/LiveMap';
import { subscribeOrdersRealtime, playOrderChime, broadcastRiderLocation } from '../lib/realtime';
import { haversineKm, formatDistanceLabel } from '../lib/location';
import {
  fetchDeliveryPartnersFromDb,
  updateDeliveryPartnerInDb,
  fetchOrdersFromDb,
  updateOrderInDb,
} from '../lib/api';

export default function DeliveryDashboard() {
  const navigate = useNavigate();
  const [partnerData, setPartnerData] = useState(() => {
    const saved = localStorage.getItem('ghardwar_delivery_partner');
    return saved ? JSON.parse(saved) : null;
  });
  const [showRegisterModal, setShowRegisterModal] = useState(!partnerData);

  const [activeTab, setActiveTab] = useState('tasks');
  const [isOnline, setIsOnline] = useState(true);
  const [isSharingGps, setIsSharingGps] = useState(true);
  const [riderGps, setRiderGps] = useState(null);
  const [gpsStatusMsg, setGpsStatusMsg] = useState('ફોન/ડિવાઇસ GPS શરૂ થઈ રહ્યું છે...');
  const [cashCollected, setCashCollected] = useState(665); // COD collected today
  const [earnings, setEarnings] = useState(480); // ₹40 per delivery * 12 deliveries

  // Interactive current active task
  const [activeTask, setActiveTask] = useState({
    id: 'GG-284733',
    shopName: 'શ્રી રાધે કરિયાણા સ્ટોર, કલોલ બજાર',
    shopPhone: '+91 98250 11223',
    customerName: 'રમેશભાઈ પટેલ',
    customerPhone: '+91 98765 12345',
    village: 'વિહાર (પટેલ વાસ, રામજી મંદિર પાસે)',
    customerLat: 23.2981,
    customerLng: 72.5215,
    itemsSummary: 'સીંગતેલ, બટાકા, ગાંઠિયા (3 આઇટમ)',
    amountToCollect: 345,
    isCod: true,
    step: 2, // 1: Go to Shop -> 2: Picked Up -> 3: Reached Village -> 4: Delivered
  });

  // Pending incoming requests
  const [newRequests, setNewRequests] = useState([]);
  const [dpAlert, setDpAlert] = useState('');

  const [deliveryHistory, setDeliveryHistory] = useState([
    { id: 'GG-84880', village: 'છત્રાલ', time: 'સવારે 11:30', payout: 40, cash: 210 },
    { id: 'GG-84892', village: 'વિહાર', time: 'બપોરે 1:15', payout: 45, cash: 455 },
  ]);

  useEffect(() => {
    let mounted = true;
    (async () => {
      const [dpRes, ordRes] = await Promise.all([
        fetchDeliveryPartnersFromDb(),
        fetchOrdersFromDb(),
      ]);
      if (!mounted) return;
      if (dpRes && Array.isArray(dpRes.partners) && dpRes.partners.length > 0) {
        const currentPartner =
          (partnerData?.id && dpRes.partners.find((p) => p.id === partnerData.id)) ||
          dpRes.partners.find((p) => p.status === 'active' || p.status === 'approved') ||
          dpRes.partners[0];
        if (currentPartner) {
          setIsOnline(currentPartner.isOnline);
          if (currentPartner.cashCollected !== undefined) setCashCollected(currentPartner.cashCollected);
          if (currentPartner.earnings !== undefined) setEarnings(currentPartner.earnings);
          if (!partnerData) {
            setPartnerData(currentPartner);
            setShowRegisterModal(false);
          }
        }
      }
      if (ordRes && Array.isArray(ordRes.orders)) {
        const activeOrd = ordRes.orders.find((o) => o.currentStep < 4 && o.deliveryStatus !== 'rejected');
        if (activeOrd) {
          setActiveTask({
            id: activeOrd.id,
            shopName: 'શ્રી રાધે કરિયાણા સ્ટોર, કલોલ બજાર',
            shopPhone: '+91 98250 11223',
            customerName: activeOrd.customerName || 'ગ્રાહક',
            customerPhone: activeOrd.customerPhone || '+91 98765 12345',
            village: `${activeOrd.villageName || 'વિહાર'} (${activeOrd.houseAddress || 'મુખ્ય ગામ'})`,
            customerLat: Number(activeOrd.village?.lat) || 23.2981,
            customerLng: Number(activeOrd.village?.lng) || 72.5215,
            itemsSummary: Array.isArray(activeOrd.items)
              ? activeOrd.items.map((i) => i.name).slice(0, 3).join(', ')
              : 'સામાન',
            amountToCollect: activeOrd.paymentType === 'cod' ? activeOrd.total : 0,
            isCod: activeOrd.paymentType === 'cod',
            step: Math.max(1, Math.min(4, activeOrd.currentStep || 1)),
          });
        }
        const pendingReqs = ordRes.orders
          .filter((o) => o.id !== activeOrd?.id && o.currentStep < 3 && o.deliveryStatus === 'waiting')
          .map((o) => ({
            id: o.id,
            shopName: 'સ્થાનિક ગ્રામીણ સ્ટોર',
            village: `${o.villageName || 'વિહાર'} (${o.houseAddress || 'ગામ'})`,
            distance: '3.2 કિમી',
            payout: 50,
            totalAmount: o.total || 0,
          }));
        setNewRequests(pendingReqs);
        const completed = ordRes.orders
          .filter((o) => o.currentStep >= 4)
          .map((o) => ({
            id: o.id,
            village: o.villageName || 'વિહાર',
            time: o.createdAt || 'પૂર્ણ',
            payout: 45,
            cash: o.paymentType === 'cod' ? o.total : 0,
          }));
        if (completed.length > 0) setDeliveryHistory(completed);
      }
    })();

    // Feature 1: Live Realtime Orders listener for Delivery Boy
    const unsub = subscribeOrdersRealtime(async (payload) => {
      if (!mounted) return;
      const ordRes = await fetchOrdersFromDb();
      if (ordRes && Array.isArray(ordRes.orders)) {
        const pendingReqs = ordRes.orders
          .filter((o) => o.currentStep < 3 && o.deliveryStatus === 'waiting')
          .map((o) => ({
            id: o.id,
            shopName: 'સ્થાનિક ગ્રામીણ સ્ટોર',
            village: `${o.villageName || 'વિહાર'} (${o.houseAddress || 'ગામ'})`,
            distance: '3.2 કિમી',
            payout: 50,
            totalAmount: o.total || 0,
          }));
        setNewRequests(pendingReqs);
      }
      if (payload?.eventType === 'INSERT' || payload?.new?.shop_status === 'packed') {
        playOrderChime();
        setDpAlert(`🛵 નવી ડિલિવરી અપડેટ: ઓર્ડર #${payload.new?.id || ''} તૈયાર છે!`);
        setTimeout(() => setDpAlert(''), 6000);
      }
    });

    return () => { mounted = false; unsub(); };
  }, []);

  // Continuous Real Phone GPS Stream to Customer Live Map
  useEffect(() => {
    if (!isOnline || !isSharingGps || !activeTask?.id || activeTask.step >= 4) {
      return;
    }
    if (!navigator.geolocation) {
      setGpsStatusMsg('બ્રાઉઝરમાં GPS સપોર્ટ નથી.');
      return;
    }

    setGpsStatusMsg('તમારું રિયલ GPS લોકેશન ગ્રાહક સાથે શેર થઈ રહ્યું છે...');
    const watchId = navigator.geolocation.watchPosition(
      (pos) => {
        const { latitude, longitude, accuracy, speed } = pos.coords;
        const payload = {
          lat: latitude,
          lng: longitude,
          accuracy: Math.round(accuracy || 0),
          speed: speed || 0,
          step: activeTask.step,
          riderName: partnerData?.fullName || 'ડિલિવરી પાર્ટનર',
          isRealGps: true,
          updatedAt: new Date().toISOString(),
        };
        setRiderGps(payload);
        setGpsStatusMsg(`📡 લાઈવ GPS ચાલુ (${latitude.toFixed(4)}, ${longitude.toFixed(4)} • ±${Math.round(accuracy || 15)}m)`);
        broadcastRiderLocation(activeTask.id, payload);
      },
      (err) => {
        setGpsStatusMsg(
          err?.code === 1
            ? '⚠️ ફોનમાં Location પરમિશન બંધ છે — કૃપા કરી GPS Allow કરો.'
            : '⚠️ GPS સિગ્નલ શોધી રહ્યા છીએ...'
        );
      },
      { enableHighAccuracy: true, maximumAge: 3000, timeout: 12000 }
    );

    return () => {
      try { navigator.geolocation.clearWatch(watchId); } catch { /* ignore */ }
    };
  }, [isOnline, isSharingGps, activeTask?.id, activeTask?.step, partnerData?.fullName]);

  const handleBroadcastNow = () => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude, accuracy } = pos.coords;
        const payload = {
          lat: latitude,
          lng: longitude,
          accuracy: Math.round(accuracy || 0),
          step: activeTask.step,
          riderName: partnerData?.fullName || 'ડિલિવરી પાર્ટનર',
          isRealGps: true,
          updatedAt: new Date().toISOString(),
        };
        setRiderGps(payload);
        setGpsStatusMsg(`✓ લોકેશન અપડેટ મોકલાયું (${latitude.toFixed(4)}, ${longitude.toFixed(4)})`);
        broadcastRiderLocation(activeTask.id, payload);
      },
      () => setGpsStatusMsg('⚠️ GPS પરમિશન ચાલુ કરો.'),
      { enableHighAccuracy: true, maximumAge: 0, timeout: 10000 }
    );
  };

  const handleToggleOnline = async (nextVal) => {
    setIsOnline(nextVal);
    if (partnerData?.id) {
      await updateDeliveryPartnerInDb(partnerData.id, { isOnline: nextVal });
    }
  };

  const handleNextStep = async () => {
    if (activeTask.step < 3) {
      const nextStep = activeTask.step + 1;
      setActiveTask(prev => ({ ...prev, step: nextStep }));
      await updateOrderInDb(activeTask.id, {
        currentStep: nextStep,
        deliveryStatus: nextStep === 2 ? 'picked_up' : 'on_the_way',
      });
    } else if (activeTask.step === 3) {
      // Mark Delivered
      const nextCash = cashCollected + activeTask.amountToCollect;
      const nextEarnings = earnings + 50;
      setActiveTask(prev => ({ ...prev, step: 4 }));
      setCashCollected(nextCash);
      setEarnings(nextEarnings);
      setDeliveryHistory(prev => [
        {
          id: activeTask.id,
          village: activeTask.village.split(' ')[0],
          time: 'હમણાં જ',
          payout: 50,
          cash: activeTask.amountToCollect
        },
        ...prev
      ]);
      await updateOrderInDb(activeTask.id, {
        currentStep: 4,
        deliveryStatus: 'delivered',
        paymentStatus: 'PAID',
      });
      if (partnerData?.id) {
        await updateDeliveryPartnerInDb(partnerData.id, {
          cashCollected: nextCash,
          earnings: nextEarnings,
        });
      }
    }
  };

  const handleAcceptRequest = async (request) => {
    setNewRequests(prev => prev.filter(r => r.id !== request.id));
    await updateOrderInDb(request.id, { deliveryStatus: 'accepted', currentStep: 2 });
    alert(`ઓર્ડર #${request.id} સ્વીકારાઈ ગયો! ડેટાબેઝમાં અપડેટ થયું.`);
  };

  const handleRejectRequest = async (request) => {
    setNewRequests(prev => prev.filter(r => r.id !== request.id));
    await updateOrderInDb(request.id, { deliveryStatus: 'rejected' });
  };

  const tabs = [
    { id: 'tasks', label: 'ચાલુ ડિલિવરી', icon: Navigation, badge: activeTask && activeTask.step < 4 ? '1 કામ' : null },
    { id: 'requests', label: 'નવા ઓર્ડર વિનંતી', icon: Package, badge: newRequests.length > 0 ? `${newRequests.length}` : null },
    { id: 'earnings', label: 'કમાણી & હિસાબ', icon: IndianRupee },
    { id: 'profile', label: 'વાહન & પ્રોફાઇલ', icon: Bike },
  ];

  return (
    <DashboardLayout
      roleTitle="ડિલિવરી પાર્ટનર ડેશબોર્ડ"
      roleBadge="ડિલિવરી બોય (Delivery)"
      roleColor="orange"
      tabs={tabs}
      activeTab={activeTab}
      onTabChange={setActiveTab}
    >
      {dpAlert && (
        <div className="mb-4 p-3.5 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 text-white text-xs sm:text-sm font-black shadow-md flex items-center gap-2">
          <Bell className="w-4 h-4 shrink-0" />
          <span>{dpAlert}</span>
        </div>
      )}

      {/* Top Status & Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-6">
        
        {/* Online / Offline Toggle */}
        <div className="bg-white rounded-2xl p-4 border border-orange-100 shadow-2xs col-span-2 sm:col-span-1">
          <span className="text-xs text-slate-500 font-medium">ડ્યુટી સ્ટેટસ</span>
          <div className="mt-2 flex items-center justify-between">
            <span className={`text-sm font-extrabold ${isOnline ? 'text-emerald-600' : 'text-slate-400'}`}>
              {isOnline ? '● ઓનલાઇન (ચાલુ)' : '○ ઓફલાઇન (બંધ)'}
            </span>
            <button
              onClick={() => handleToggleOnline(!isOnline)}
              className={`text-xs font-bold px-3 py-1 rounded-full transition-colors cursor-pointer ${
                isOnline ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-700'
              }`}
            >
              {isOnline ? 'ઓફલાઇન થાઓ' : 'ઓનલાઇન થાઓ'}
            </button>
          </div>
        </div>

        {/* Today's Payout Earnings */}
        <div className="bg-white rounded-2xl p-4 border border-orange-100 shadow-2xs">
          <span className="text-xs text-slate-500 font-medium">આજની કમાણી</span>
          <div className="text-xl sm:text-2xl font-black text-slate-900 mt-1">₹{earnings}</div>
          <span className="text-[11px] text-emerald-600 font-semibold">+ બોનસ ઉપલબ્ધ</span>
        </div>

        {/* Total Deliveries Today */}
        <div className="bg-white rounded-2xl p-4 border border-orange-100 shadow-2xs">
          <span className="text-xs text-slate-500 font-medium">આજના ડિલિવરી ઓર્ડર</span>
          <div className="text-xl sm:text-2xl font-black text-village-orange mt-1">11 પૂર્ણ</div>
          <span className="text-[11px] text-slate-500">ગામડાં રૂટ</span>
        </div>

        {/* COD Cash in Hand */}
        <div className="bg-white rounded-2xl p-4 border border-orange-100 shadow-2xs">
          <span className="text-xs text-slate-500 font-medium">રોકડ જમા (COD Cash)</span>
          <div className="text-xl sm:text-2xl font-black text-rose-700 mt-1">₹{cashCollected}</div>
          <span className="text-[10px] text-slate-400">સાંજે જમા કરાવવાની રકમ</span>
        </div>

      </div>

      {/* Tab 1: Active Ongoing Delivery Steps */}
      {activeTab === 'tasks' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-black text-slate-900">લાઈવ ડિલિવરી ટાસ્ક</h2>
            <span className="text-xs bg-orange-100 text-orange-900 font-bold px-2.5 py-0.5 rounded-full">
              રૂટ: કલોલ બજાર ➔ વિહાર ગામ
            </span>
          </div>

          {activeTask.step < 4 ? (
            <div className="bg-white rounded-[24px] p-5 sm:p-7 border border-orange-200 shadow-xs space-y-6">
              
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
                <div>
                  <span className="text-xs font-bold text-village-orange">ચાલુ ઓર્ડર: #{activeTask.id}</span>
                  <h3 className="text-lg font-black text-slate-900 mt-0.5">{activeTask.village}</h3>
                  <p className="text-xs text-slate-500 mt-0.5">{activeTask.itemsSummary}</p>
                </div>

                <div className="text-right">
                  <span className="text-xs text-slate-500 block">રોકડ ઉઘરાવવાની રકમ:</span>
                  <span className="text-xl font-black text-emerald-700">₹{activeTask.amountToCollect}</span>
                  <span className="text-[10px] bg-rose-50 text-rose-700 font-bold px-2 py-0.5 rounded-md block mt-0.5">
                    Cash on Delivery
                  </span>
                </div>
              </div>

              {/* LIVE RIDER GPS BROADCAST & INTERACTIVE MAP */}
              <div className="p-3.5 rounded-2xl bg-orange-50/60 border border-orange-200 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2 font-black text-orange-950">
                    <Radio className={`w-4 h-4 ${isSharingGps && isOnline ? 'text-emerald-600 animate-pulse' : 'text-slate-400'}`} />
                    <span>{gpsStatusMsg}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={handleBroadcastNow}
                      className="px-2.5 py-1 rounded-xl bg-white border border-orange-300 text-orange-900 font-bold hover:bg-orange-100 cursor-pointer"
                    >
                      📍 GPS અપડેટ મોકલો
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsSharingGps((v) => !v)}
                      className={`px-2.5 py-1 rounded-xl font-black cursor-pointer ${
                        isSharingGps ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-700'
                      }`}
                    >
                      {isSharingGps ? 'GPS ચાલુ ✓' : 'GPS બંધ'}
                    </button>
                  </div>
                </div>

                <LiveMap
                  customerCoords={
                    activeTask.customerLat && activeTask.customerLng
                      ? { lat: activeTask.customerLat, lng: activeTask.customerLng, label: 'ગ્રાહકનું ઘર' }
                      : null
                  }
                  riderCoords={
                    riderGps?.lat && riderGps?.lng
                      ? { lat: riderGps.lat, lng: riderGps.lng, label: 'તમે (રાઇડર)' }
                      : null
                  }
                  heightClass="h-44 sm:h-52"
                />

                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                  <span className="font-bold text-slate-600">
                    {riderGps?.lat && activeTask.customerLat
                      ? `ગ્રાહક સુધી અંતર: ${formatDistanceLabel(haversineKm(riderGps.lat, riderGps.lng, activeTask.customerLat, activeTask.customerLng))}`
                      : 'ગ્રાહક લોકેશન નકશા પર દર્શાવેલ છે'}
                  </span>
                  {activeTask.customerLat && activeTask.customerLng && (
                    <a
                      href={`https://www.google.com/maps/dir/?api=1&destination=${activeTask.customerLat},${activeTask.customerLng}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-black text-emerald-700 hover:underline"
                    >
                      <ExternalLink className="w-3 h-3" />
                      <span>Google Maps માં રસ્તો ખોલો →</span>
                    </a>
                  )}
                </div>
              </div>

              {/* Step-by-Step Delivery Progress Workflow */}
              <div className="space-y-4">
                <span className="text-xs font-bold text-slate-700 block">ડિલિવરી સ્ટેપ્સ (ક્રમવાર પ્રક્રિયા):</span>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  
                  {/* Step 1: Pickup from Shop */}
                  <div className={`p-4 rounded-2xl border ${
                    activeTask.step === 1 
                      ? 'bg-orange-50 border-orange-300 ring-2 ring-orange-200' 
                      : activeTask.step > 1 
                      ? 'bg-emerald-50 border-emerald-200' 
                      : 'bg-slate-50 border-slate-200 opacity-60'
                  }`}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold">1. દુકાનેથી સામાન લો</span>
                      {activeTask.step > 1 && <CheckCircle2 className="w-4 h-4 text-emerald-600" />}
                    </div>
                    <p className="text-xs text-slate-700 font-semibold">{activeTask.shopName}</p>
                    <a href={`tel:${activeTask.shopPhone}`} className="text-[11px] text-village-greenDark font-bold mt-2 inline-flex items-center gap-1">
                      <Phone className="w-3 h-3" /> કૉલ કરો
                    </a>
                  </div>

                  {/* Step 2: Transit to Village */}
                  <div className={`p-4 rounded-2xl border ${
                    activeTask.step === 2 
                      ? 'bg-orange-50 border-orange-300 ring-2 ring-orange-200' 
                      : activeTask.step > 2 
                      ? 'bg-emerald-50 border-emerald-200' 
                      : 'bg-slate-50 border-slate-200 opacity-60'
                  }`}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold">2. ગામડે પહોંચો</span>
                      {activeTask.step > 2 && <CheckCircle2 className="w-4 h-4 text-emerald-600" />}
                    </div>
                    <p className="text-xs text-slate-700 font-semibold">વિહાર ગામ તરફ રવાના</p>
                    <span className="text-[11px] text-slate-500 mt-2 block">અંદાજે 15 મિનિટ</span>
                  </div>

                  {/* Step 3: Deliver to Customer & Collect Cash */}
                  <div className={`p-4 rounded-2xl border ${
                    activeTask.step === 3 
                      ? 'bg-orange-50 border-orange-300 ring-2 ring-orange-200' 
                      : 'bg-slate-50 border-slate-200 opacity-60'
                  }`}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold">3. સામાન આપો & રોકડ લો</span>
                    </div>
                    <p className="text-xs text-slate-700 font-semibold">{activeTask.customerName}</p>
                    <a href={`tel:${activeTask.customerPhone}`} className="text-[11px] text-village-greenDark font-bold mt-2 inline-flex items-center gap-1">
                      <Phone className="w-3 h-3" /> ગ્રાહકને કૉલ કરો
                    </a>
                  </div>

                </div>
              </div>

              {/* Action Button for Next Step */}
              <div className="pt-2">
                {activeTask.step === 1 && (
                  <button
                    onClick={handleNextStep}
                    className="w-full bg-village-orange hover:bg-orange-600 text-white font-bold py-3.5 px-4 rounded-2xl text-sm transition-all shadow-md"
                  >
                    દુકાનેથી સામાન લઈ લીધો (Picked Up)
                  </button>
                )}
                {activeTask.step === 2 && (
                  <button
                    onClick={handleNextStep}
                    className="w-full bg-village-orange hover:bg-orange-600 text-white font-bold py-3.5 px-4 rounded-2xl text-sm transition-all shadow-md"
                  >
                    ગામડે પહોંચી ગયો (Reached Village)
                  </button>
                )}
                {activeTask.step === 3 && (
                  <button
                    onClick={handleNextStep}
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 px-4 rounded-2xl text-sm transition-all shadow-md flex items-center justify-center gap-2"
                  >
                    <CheckCircle2 className="w-5 h-5" />
                    <span>ડિલિવરી થઈ ગઈ & ₹{activeTask.amountToCollect} રોકડ મેળવી લીધા (Mark Delivered)</span>
                  </button>
                )}
              </div>

            </div>
          ) : (
            <div className="bg-white rounded-[24px] p-8 border border-emerald-200 text-center space-y-3">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
              <h3 className="text-lg font-black text-slate-900">બધા ઓર્ડર પૂર્ણ થઈ ગયા છે!</h3>
              <p className="text-xs text-slate-500">
                નવા ઓર્ડરની વિનંતી આવતાં જ અહીં નોટિફિકેશન મળશે.
              </p>
            </div>
          )}

        </div>
      )}

      {/* Tab 2: New Requests (Accept / Reject) */}
      {activeTab === 'requests' && (
        <div className="space-y-4">
          <h2 className="text-lg font-black text-slate-900">નવા ડિલિવરી ઓર્ડરની વિનંતીઓ</h2>
          
          {newRequests.length === 0 ? (
            <div className="bg-white rounded-[24px] p-8 border border-slate-200 text-center text-slate-500">
              <Clock className="w-8 h-8 text-slate-400 mx-auto mb-2" />
              <p className="font-bold text-sm">હાલ કોઈ નવી વિનંતી નથી</p>
              <p className="text-xs mt-1">જેવો નવો ગ્રાહક ઓર્ડર કરશે, તરત જ અહીં દેખાશે.</p>
            </div>
          ) : (
            newRequests.map((req) => (
              <div key={req.id} className="bg-white rounded-[24px] p-5 border border-orange-200 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-extrabold text-slate-900 text-base">ઓર્ડર #{req.id}</span>
                    <span className="text-xs bg-emerald-100 text-emerald-800 font-bold px-2.5 py-0.5 rounded-full">
                      કમાણી: +₹{req.payout}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 mt-1">દુકાન: {req.shopName}</p>
                  <p className="text-xs text-slate-700 font-semibold mt-0.5">ડિલિવરી સ્થળ: {req.village} ({req.distance})</p>
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <button
                    onClick={() => handleRejectRequest(req)}
                    className="flex-1 sm:flex-none px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold"
                  >
                    નકારો
                  </button>
                  <button
                    onClick={() => handleAcceptRequest(req)}
                    className="flex-1 sm:flex-none px-5 py-2 bg-village-orange hover:bg-orange-600 text-white rounded-xl text-xs font-bold shadow-xs"
                  >
                    સ્વીકારો (Accept)
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Tab 3: Earnings & Cash Collected Summary */}
      {activeTab === 'earnings' && (
        <div className="bg-white rounded-[24px] p-6 border border-orange-100 shadow-xs space-y-6">
          <h2 className="text-lg font-black text-slate-900">આજની કમાણી & રોકડ હિસાબ (COD)</h2>
          
          <div className="p-4 bg-orange-50 rounded-2xl border border-orange-200 flex justify-between items-center">
            <div>
              <span className="text-xs text-slate-600 font-medium">કુલ જમા રોકડ (સાંજે ઓફિસમાં જમા):</span>
              <div className="text-2xl font-black text-slate-900 mt-1">₹{cashCollected}</div>
            </div>
            <span className="text-xs bg-white text-orange-900 font-bold px-3 py-1.5 rounded-xl border border-orange-200">
              રોકડ સલામત રાખો
            </span>
          </div>

          <div>
            <h3 className="text-xs font-bold text-slate-700 mb-3 uppercase tracking-wider">તાજેતરના પૂર્ણ થયેલા ઓર્ડર:</h3>
            <div className="space-y-2">
              {deliveryHistory.map((hist, idx) => (
                <div key={idx} className="p-3 bg-slate-50 rounded-xl flex justify-between items-center text-xs">
                  <div>
                    <span className="font-bold text-slate-900">ઓર્ડર #{hist.id} ({hist.village})</span>
                    <p className="text-[11px] text-slate-500">{hist.time}</p>
                  </div>
                  <div className="text-right">
                    <span className="font-extrabold text-emerald-700">+₹{hist.payout} ફી</span>
                    <p className="text-[10px] text-slate-500">COD: ₹{hist.cash}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: Profile and Vehicle Details */}
      {activeTab === 'profile' && (
        <div className="bg-white rounded-[24px] p-6 border border-orange-100 shadow-xs space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-black text-slate-900">વાહન અને ડિલિવરી બોય પ્રોફાઇલ</h2>
            <button
              onClick={() => setShowRegisterModal(true)}
              className="text-xs text-village-orange font-bold bg-orange-50 px-3 py-1.5 rounded-xl border border-orange-200 hover:bg-orange-100"
            >
              વિગતો બદલો
            </button>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="p-3 bg-slate-50 rounded-xl">
              <span className="text-slate-500 block">નામ:</span>
              <span className="font-bold text-slate-800 text-sm">
                {partnerData ? partnerData.fullName : 'જયેશભાઈ ઠાકોર'}
              </span>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl">
              <span className="text-slate-500 block">વાહન & નંબર:</span>
              <span className="font-bold text-slate-800 text-sm">
                {partnerData ? `${partnerData.vehicleType} (${partnerData.vehicleNumber})` : 'GJ-18-BQ-4912 (Hero Splendor)'}
              </span>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl">
              <span className="text-slate-500 block">સોંપાયેલા ગામો:</span>
              <span className="font-bold text-slate-800 text-sm">
                {partnerData ? partnerData.assignedVillages : 'વિહાર, અંબોડ, છત્રાલ, સેરથા'}
              </span>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl">
              <span className="text-slate-500 block">સ્ટેટસ:</span>
              <span className="font-bold text-emerald-700 text-sm">
                સક્રિય (Approved Partner)
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Mandatory Onboarding Modal for Delivery Boy */}
      <DeliveryRegistrationModal
        isOpen={showRegisterModal}
        onClose={() => {
          if (!partnerData) navigate('/');
          else setShowRegisterModal(false);
        }}
        onSuccess={(data) => {
          setPartnerData(data);
          setShowRegisterModal(false);
        }}
      />

    </DashboardLayout>
  );
}
