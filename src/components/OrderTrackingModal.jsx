import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  X,
  Bike,
  MapPin,
  Store,
  CheckCircle2,
  Clock,
  Phone,
  ShieldCheck,
  Navigation,
  Package,
  ArrowRight,
  Sparkles,
  CreditCard,
  Share2,
  Printer,
  Star
} from 'lucide-react';
import { openPrintableInvoice } from '../lib/invoice';
import { fetchOrderReviewsFromDb, submitOrderReviewInDb } from '../lib/api';
import { subscribeRiderLocation } from '../lib/realtime';
import { haversineKm, formatDistanceLabel, estimateEtaMinutes } from '../lib/location';
import LiveMap from './LiveMap';

export default function OrderTrackingModal({
  isOpen,
  onClose,
  activeOrder,
  onAdvanceOrderStep,
  selectedVillage
}) {
  const navigate = useNavigate();
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState('');
  const [savedReview, setSavedReview] = useState(null);
  const [liveRider, setLiveRider] = useState(null);

  useEffect(() => {
    if (!isOpen || !activeOrder?.id) return;
    setLiveRider(null);
    const unsubRider = subscribeRiderLocation(activeOrder.id, (payload) => {
      setLiveRider(payload);
    });
    fetchOrderReviewsFromDb().then((map) => {
      if (map && map[activeOrder.id]) {
        setSavedReview(map[activeOrder.id]);
      } else {
        setSavedReview(null);
      }
    });
    return () => unsubRider();
  }, [isOpen, activeOrder?.id]);

  if (!isOpen || !activeOrder) return null;

  const stepIndex = activeOrder.currentStep || 1; // 1..4

  const customerLat = Number(activeOrder.village?.lat) || Number(selectedVillage?.lat) || 23.2156;
  const customerLng = Number(activeOrder.village?.lng) || Number(selectedVillage?.lng) || 72.6369;
  const shopCoords = {
    lat: Number((customerLat + 0.014).toFixed(6)),
    lng: Number((customerLng + 0.011).toFixed(6)),
    label: 'દુકાન',
  };

  // Use real streamed Rider GPS when available; otherwise show estimated step checkpoint
  const estimatedStepPos = (() => {
    const t = stepIndex <= 1 ? 0.05 : stepIndex === 2 ? 0.3 : stepIndex === 3 ? 0.68 : 1.0;
    return {
      lat: Number((shopCoords.lat + (customerLat - shopCoords.lat) * t).toFixed(6)),
      lng: Number((shopCoords.lng + (customerLng - shopCoords.lng) * t).toFixed(6)),
    };
  })();

  const riderCoords = liveRider?.lat && liveRider?.lng
    ? { lat: liveRider.lat, lng: liveRider.lng, label: `${liveRider.riderName || 'રાઇડર'} (LIVE GPS)` }
    : { lat: estimatedStepPos.lat, lng: estimatedStepPos.lng, label: 'રાઇડર (અંદાજિત)' };

  const distKm = haversineKm(riderCoords.lat, riderCoords.lng, customerLat, customerLng);
  const etaMins = stepIndex >= 4 ? 0 : estimateEtaMinutes(distKm);

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    const res = await submitOrderReviewInDb(activeOrder.id, rating, reviewText, activeOrder.customerName || 'ગ્રાહક');
    if (res?.review) setSavedReview(res.review);
  };

  const steps = [
    {
      step: 1,
      title: 'ઓર્ડર મળ્યો',
      sub: 'દુકાનદારે સ્વીકાર્યો',
    },
    {
      step: 2,
      title: 'પેકિંગ પૂર્ણ',
      sub: 'સામાન તૈયાર છે',
    },
    {
      step: 3,
      title: 'રસ્તામાં છે (GPS)',
      sub: 'ડિલિવરી બોય નજીક છે',
    },
    {
      step: 4,
      title: 'ડિલિવરી પૂર્ણ',
      sub: 'ઘરના ઓટલે પહોંચ્યો ✓',
    },
  ];

  const statusText =
    stepIndex === 1
      ? 'તમારો ઓર્ડર લોકલ દુકાનને મોકલી દેવાયો છે'
      : stepIndex === 2
      ? 'દુકાનદાર તમારો સામાન પેક કરી રહ્યા છે'
      : stepIndex === 3
      ? 'ડિલિવરી બોય રાજુભાઈ તમારા ગામના રસ્તે છે 🛵'
      : 'તમારો ઓર્ડર સફળતાપૂર્વક ઘરના ઓટલે પહોંચી ગયો છે! 🎉';

  const progressWidth =
    stepIndex === 1 ? '18%' : stepIndex === 2 ? '48%' : stepIndex === 3 ? '78%' : '100%';

  const villageDisplay = activeOrder.village?.name_gu || activeOrder.village?.name || selectedVillage?.name || 'વિહાર';
  const addrDisplay = activeOrder.village?.houseAddress || selectedVillage?.houseAddress || 'મુખ્ય ગામ વિસ્તાર';
  const itemsText = (activeOrder.items || []).map((i) => `• ${i.name} × ${i.qty} = ₹${i.price}`).join('\n');
  const whatsappBillMsg = [
    `🛒 *Gram Go (ગ્રામ ગો) - ઓર્ડર બિલ*`,
    `ઓર્ડર નં: #${activeOrder.id}`,
    `ગામ: ${villageDisplay} (${addrDisplay})`,
    `----------------`,
    itemsText,
    `----------------`,
    `કુલ રકમ: *₹${activeOrder.total}* (${activeOrder.paymentStatus === 'PAID' ? 'પેઇડ ✓' : 'COD'})`,
    `સ્ટેટસ: ${statusText}`,
  ].join('\n');
  const whatsappShareUrl = `https://wa.me/?text=${encodeURIComponent(whatsappBillMsg)}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-200 font-gujarati">
      <div className="bg-white rounded-[28px] max-w-lg w-full p-5 sm:p-6 shadow-2xl border border-emerald-100 overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Modal Header */}
        <div className="flex items-start justify-between pb-3.5 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-village-greenDark flex items-center justify-center shrink-0">
              <Navigation className="w-5 h-5 text-emerald-700 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-black text-slate-900 text-base sm:text-lg">
                  લાઈવ ઓર્ડર ટ્રેકિંગ
                </h3>
                <span className="text-[10px] bg-emerald-600 text-white font-black px-2 py-0.5 rounded-full flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-300 animate-ping" />
                  LIVE GPS
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                ઓર્ડર ID: <strong className="text-slate-800">#{activeOrder.id}</strong> • {activeOrder.createdAt || 'હમણાં'}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto mt-4 space-y-4 pr-1">
          
          {/* BLINKIT-STYLE LIVE MAP + ARRIVING IN X MINS BANNER */}
          <div className="rounded-3xl overflow-hidden border border-emerald-200 shadow-xs bg-white">
            <div className="bg-[#0c831f] text-white px-4 py-3 flex items-center justify-between gap-2">
              <div>
                <div className="flex items-center gap-1.5">
                  <span className={`w-2 h-2 rounded-full ${liveRider?.isRealGps ? 'bg-amber-300 animate-ping' : 'bg-emerald-200'}`} />
                  <span className="text-sm sm:text-base font-black tracking-tight">
                    {stepIndex >= 4 ? 'ડિલિવરી પૂર્ણ થઈ ✓' : `${etaMins} મિનિટમાં પહોંચે છે`}
                  </span>
                </div>
                <p className="text-[11px] text-emerald-100 font-semibold mt-0.5 line-clamp-1">
                  {statusText}
                </p>
              </div>
              <div className="text-right shrink-0">
                <span className="inline-block bg-white/15 backdrop-blur-xs text-white text-[11px] font-black px-2.5 py-1 rounded-xl">
                  {liveRider?.isRealGps ? `📡 ${formatDistanceLabel(distKm)} (LIVE)` : formatDistanceLabel(distKm)}
                </span>
              </div>
            </div>

            <LiveMap
              customerCoords={{ lat: customerLat, lng: customerLng, label: 'તમારું ઘર' }}
              shopCoords={shopCoords}
              riderCoords={riderCoords}
              heightClass="h-52 sm:h-60"
            />

            {liveRider?.updatedAt && (
              <div className="px-3.5 py-1.5 bg-emerald-50 text-[10px] font-bold text-emerald-800 flex items-center justify-between border-t border-emerald-100">
                <span>✓ રાઇડરનું રિયલ GPS લાઈવ કનેક્ટેડ</span>
                <span>અપડેટ: {new Date(liveRider.updatedAt).toLocaleTimeString('gu-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}</span>
              </div>
            )}
          </div>

          {/* 4-Step Tracking Timeline */}
          <div className="grid grid-cols-4 gap-1.5 text-center bg-slate-50 p-3 rounded-2xl border border-slate-200">
            {steps.map((s) => {
              const done = stepIndex >= s.step;
              const current = stepIndex === s.step;
              return (
                <div key={s.step} className="flex flex-col items-center">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-black mb-1 transition-all ${
                      current
                        ? 'bg-village-orange text-white ring-4 ring-orange-100 scale-105'
                        : done
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-200 text-slate-500'
                    }`}
                  >
                    {done && !current ? '✓' : s.step}
                  </div>
                  <span className="text-[11px] font-black text-slate-900 leading-tight">{s.title}</span>
                  <span className="text-[10px] text-slate-500 leading-tight mt-0.5">{s.sub}</span>
                </div>
              );
            })}
          </div>

          {/* Delivery Address & Digital Receipt Box */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
            <div className="p-3 bg-emerald-50/70 rounded-2xl border border-emerald-200">
              <span className="text-[10px] font-black text-emerald-800 uppercase block mb-1">
                📍 ડિલિવરી સરનામું
              </span>
              <p className="font-bold text-slate-900 leading-snug">
                {activeOrder.village?.name_gu || activeOrder.village?.name || selectedVillage?.name || 'વિહાર'}
              </p>
              <p className="text-[11px] text-slate-600 mt-0.5">
                {activeOrder.village?.houseAddress || selectedVillage?.houseAddress || 'મુખ્ય ગામ વિસ્તાર'}
              </p>
            </div>

            <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200">
              <span className="text-[10px] font-black text-slate-500 uppercase block mb-1">
                💳 પેમેન્ટ વિગતો
              </span>
              <p className="font-black text-slate-900">
                ₹{activeOrder.total} • {activeOrder.paymentMethod || 'UPI / COD'}
              </p>
              {activeOrder.transactionId ? (
                <p className="text-[10px] text-emerald-700 font-bold mt-0.5">
                  રસીદ ID: {activeOrder.transactionId}
                </p>
              ) : (
                <p className="text-[10px] text-slate-500 mt-0.5">
                  સામાન ચકાસીને રોકડા આપો
                </p>
              )}
            </div>
          </div>

          {/* Items Summary */}
          <div className="bg-white rounded-2xl border border-slate-200 p-3 space-y-1.5 text-xs">
            <span className="font-black text-slate-800 block mb-1">
              ઓર્ડર કરેલો સામાન ({activeOrder.items?.length || 0}):
            </span>
            {(activeOrder.items || []).map((item, idx) => (
              <div key={idx} className="flex items-center justify-between text-slate-600 py-1 border-b border-dashed border-slate-100 last:border-b-0">
                <span className="truncate pr-2 font-medium">{item.name} × {item.qty}</span>
                <span className="font-black text-slate-900 shrink-0">₹{item.price}</span>
              </div>
            ))}
          </div>

          {/* Delivery Boy Card */}
          <div className="flex items-center justify-between p-3 bg-amber-50/70 border border-amber-200 rounded-2xl text-xs">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-amber-400 text-slate-950 font-black flex items-center justify-center shrink-0">
                <Bike className="w-5 h-5" />
              </div>
              <div>
                <span className="font-black text-slate-900 block">રાજુભાઈ પટેલ (ગ્રામ ગો રાઇડર)</span>
                <span className="text-[11px] text-slate-600">GJ-18-GD-4421 • 4.9 ★ રેટિંગ</span>
              </div>
            </div>
            <a
              href="tel:+919876511223"
              className="flex items-center gap-1 bg-white hover:bg-emerald-50 text-village-greenDark font-black px-3 py-1.5 rounded-xl border border-amber-300 shadow-2xs"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>કૉલ</span>
            </a>
          </div>

          {/* Feature 3: Order Star Rating & Review after delivery */}
          {stepIndex >= 4 && (
            <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-2xl text-xs space-y-2">
              <span className="font-black text-emerald-950 block">
                ⭐ ડિલિવરી & સામાન કેવો લાગ્યો? (રેટિંગ આપો)
              </span>
              {savedReview ? (
                <div className="bg-white p-2.5 rounded-xl border border-emerald-200 flex items-center justify-between">
                  <div>
                    <div className="text-amber-500 font-black">
                      {'★'.repeat(savedReview.rating)}{'☆'.repeat(5 - savedReview.rating)} ({savedReview.rating}/5)
                    </div>
                    {savedReview.review_text && (
                      <p className="text-[11px] text-slate-600 mt-0.5">"{savedReview.review_text}"</p>
                    )}
                  </div>
                  <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full">
                    ✓ રિવ્યૂ સેવ થયું
                  </span>
                </div>
              ) : (
                <form onSubmit={handleReviewSubmit} className="space-y-2">
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        className="p-1 cursor-pointer"
                      >
                        <Star className={`w-5 h-5 ${star <= rating ? 'fill-amber-400 text-amber-500' : 'text-slate-300'}`} />
                      </button>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={reviewText}
                      onChange={(e) => setReviewText(e.target.value)}
                      placeholder="તમારો અનુભવ લખો (દા.ત. બહુ જ તાજો સામાન)..."
                      className="flex-1 px-2.5 py-1.5 bg-white border border-emerald-300 rounded-lg text-xs outline-none"
                    />
                    <button
                      type="submit"
                      className="px-3 py-1.5 bg-village-green text-white font-bold rounded-lg cursor-pointer shrink-0"
                    >
                      મોકલો
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}

        </div>

        {/* Footer Actions */}
        <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
          {stepIndex < 4 ? (
            <button
              onClick={() => onAdvanceOrderStep && onAdvanceOrderStep(activeOrder.id)}
              className="flex-1 py-2.5 px-3 bg-amber-100 hover:bg-amber-200 text-amber-950 font-black text-xs rounded-xl border border-amber-300 transition-all cursor-pointer"
            >
              ⚡ લાઈવ સ્ટેટસ આગળ વધારો (Demo)
            </button>
          ) : (
            <div className="flex-1 py-2.5 px-3 bg-emerald-100 text-emerald-900 font-black text-xs rounded-xl text-center">
              ✓ ડિલિવરી સફળતાપૂર્વક પૂર્ણ થઈ!
            </div>
          )}

          <button
            type="button"
            onClick={() => openPrintableInvoice(activeOrder, selectedVillage)}
            className="py-2.5 px-3 bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300 font-black text-xs rounded-xl flex items-center gap-1.5 cursor-pointer"
            title="પ્રિન્ટેબલ બિલ / PDF"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>બિલ / PDF</span>
          </button>

          <a
            href={whatsappShareUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="py-2.5 px-3.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-300 font-black text-xs rounded-xl flex items-center gap-1.5 shadow-2xs"
            title="WhatsApp પર ઓર્ડર બિલ શેર કરો"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>WhatsApp બિલ</span>
          </a>

          <button
            onClick={() => {
              onClose();
              navigate('/customer');
            }}
            className="py-2.5 px-4 bg-village-green hover:bg-emerald-800 text-white font-black text-xs rounded-xl flex items-center gap-1.5 shadow-sm cursor-pointer"
          >
            <span>મારા બધા ઓર્ડર્સ</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </div>
  );
}
