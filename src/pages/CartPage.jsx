import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import QRCode from 'qrcode';
import {
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  MapPin,
  ArrowRight,
  Tag,
  Smartphone,
  CreditCard,
  Wallet,
  Banknote,
  Loader2,
  ArrowLeft
} from 'lucide-react';
import { fetchCouponsFromDb } from '../lib/api';

export default function CartPage({
  cartItems = [],
  onUpdateQuantity,
  onClearCart,
  selectedVillage,
  onOpenVillageModal,
  currentLang = 'gu',
  onPlaceOrder,
}) {
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [upiId, setUpiId] = useState('gramgo@okaxis');
  const [upiQrDataUrl, setUpiQrDataUrl] = useState('');
  const [coupons, setCoupons] = useState([]);
  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponError, setCouponError] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    fetchCouponsFromDb().then((res) => {
      if (res?.coupons) setCoupons(res.coupons.filter((c) => c.is_active !== false));
    });
  }, []);

  const subtotal = cartItems.reduce((s, i) => s + i.price * (i.quantity || 1), 0);
  const deliveryFee = subtotal === 0 ? 0 : subtotal >= 200 ? 0 : 25;
  const discountAmount = appliedCoupon && subtotal >= Number(appliedCoupon.min_order || 0)
    ? appliedCoupon.discount_type === 'percent'
      ? Math.min(Math.round((subtotal * Number(appliedCoupon.discount_value || 0)) / 100), Number(appliedCoupon.max_discount || 999))
      : Math.min(subtotal, Number(appliedCoupon.discount_value || 0))
    : 0;
  const totalAmount = Math.max(0, subtotal + deliveryFee - discountAmount);

  useEffect(() => {
    if (paymentMethod !== 'upi' || totalAmount <= 0) return;
    const link = `upi://pay?pa=${encodeURIComponent(upiId || 'gramgo@okaxis')}&pn=Gram%20Go&am=${totalAmount}&cu=INR`;
    QRCode.toDataURL(link, { width: 160, margin: 1 }).then(setUpiQrDataUrl).catch(() => {});
  }, [paymentMethod, totalAmount, upiId]);

  const handleApplyCoupon = (codeVal) => {
    const code = String(codeVal ?? couponInput).trim().toUpperCase();
    const found = coupons.find((c) => c.code === code);
    if (!found) {
      setCouponError('માન્ય કૂપન કોડ દાખલ કરો');
      setAppliedCoupon(null);
      return;
    }
    if (subtotal < Number(found.min_order || 0)) {
      setCouponError(`આ કૂપન માટે ઓછામાં ઓછા ₹${found.min_order} નો સામાન જોઈએ`);
      return;
    }
    setCouponError('');
    setCouponInput(code);
    setAppliedCoupon(found);
  };

  const handlePlace = () => {
    if (cartItems.length === 0 || isProcessing) return;
    setIsProcessing(true);
    const isDigital = paymentMethod !== 'cod';
    setTimeout(() => {
      const orderId = `GG-${Math.floor(100000 + Math.random() * 900000)}`;
      onPlaceOrder({
        id: orderId,
        items: cartItems.map((i) => ({
          id: i.id,
          name: currentLang === 'en' ? i.name_en || i.name_gu : i.name_gu,
          qty: i.quantity || 1,
          price: i.price * (i.quantity || 1),
          category_id: i.category_id,
        })),
        subtotal,
        deliveryFee,
        discountAmount,
        couponCode: appliedCoupon?.code || null,
        total: totalAmount,
        village: selectedVillage,
        paymentMethod: paymentMethod.toUpperCase(),
        paymentType: paymentMethod,
        paymentStatus: isDigital ? 'PAID' : 'COD_PENDING',
        transactionId: isDigital ? `GGPAY-${Math.floor(1000000 + Math.random() * 9000000)}` : null,
        createdAt: new Date().toLocaleTimeString('gu-IN', { hour: '2-digit', minute: '2-digit' }),
        currentStep: 1,
      });
      onClearCart();
      setIsProcessing(false);
      navigate('/customer');
    }, 700);
  };

  return (
    <div className="max-w-5xl mx-auto px-3 sm:px-6 py-6 font-gujarati pb-24 space-y-6">
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate('/home')}
          className="inline-flex items-center gap-1.5 bg-white border border-slate-200 px-3.5 py-2 rounded-xl text-xs font-bold text-slate-700 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>ખરીદી ચાલુ રાખો</span>
        </button>
        <h1 className="text-xl sm:text-2xl font-black text-slate-900">
          તમારું કાર્ટ & ચેકઆઉટ ({cartItems.length})
        </h1>
      </div>

      {cartItems.length === 0 ? (
        <div className="bg-white rounded-[28px] p-12 text-center border border-slate-200 space-y-4">
          <ShoppingBag className="w-16 h-16 text-emerald-300 mx-auto" />
          <h2 className="text-lg font-black text-slate-800">તમારું કાર્ટ ખાલી છે</h2>
          <button
            onClick={() => navigate('/category/all')}
            className="bg-village-pink text-white px-6 py-3 rounded-2xl text-sm font-black cursor-pointer"
          >
            બધો સામાન જુઓ અને ઉમેરો
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-3">
            {cartItems.map((item) => {
              const qty = item.quantity || 1;
              return (
                <div key={item.id} className="bg-white p-4 rounded-2xl border border-slate-200 flex items-center justify-between gap-3">
                  <div
                    onClick={() => navigate(`/product/${item.id}`)}
                    className="flex items-center gap-3 min-w-0 cursor-pointer"
                  >
                    <img src={item.image} alt={item.name_gu} className="w-16 h-16 rounded-xl object-cover border border-slate-100" />
                    <div className="min-w-0">
                      <h3 className="text-sm font-black text-slate-900 truncate">{item.name_gu}</h3>
                      <p className="text-xs text-slate-500">{item.unit} • ₹{item.price}</p>
                      <span className="text-sm font-black text-emerald-700">₹{item.price * qty}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 bg-emerald-50 border border-emerald-200 rounded-xl p-1 shrink-0">
                    <button onClick={() => onUpdateQuantity(item.id, -1)} className="w-8 h-8 rounded-lg bg-white flex items-center justify-center cursor-pointer">
                      {qty === 1 ? <Trash2 className="w-3.5 h-3.5 text-rose-500" /> : <Minus className="w-3.5 h-3.5" />}
                    </button>
                    <span className="w-7 text-center text-sm font-black">{qty}</span>
                    <button onClick={() => onUpdateQuantity(item.id, 1)} className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center cursor-pointer">
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="space-y-4">
            <div className="bg-amber-50 p-4 rounded-2xl border border-amber-200 flex items-center justify-between text-xs">
              <div>
                <div className="font-black text-slate-900 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-village-orange" />
                  {selectedVillage?.name_gu || selectedVillage?.name || 'વિહાર'}
                </div>
                <p className="text-slate-600 mt-0.5">{selectedVillage?.houseAddress || 'મુખ્ય ગામ વિસ્તાર'}</p>
              </div>
              <button onClick={onOpenVillageModal} className="font-black text-emerald-800 underline cursor-pointer">બદલો</button>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-200 space-y-3 text-xs">
              <div className="font-black text-slate-900 flex items-center gap-1.5"><Tag className="w-4 h-4 text-village-orange" /> કૂપન કોડ</div>
              <div className="flex gap-2">
                <input value={couponInput} onChange={(e) => setCouponInput(e.target.value.toUpperCase())} placeholder="GRAM50" className="flex-1 px-3 py-1.5 border rounded-xl uppercase font-black" />
                <button onClick={() => handleApplyCoupon()} className="px-3 py-1.5 bg-slate-900 text-white rounded-xl font-bold cursor-pointer">લગાવો</button>
              </div>
              {couponError && <p className="text-rose-600 font-bold">{couponError}</p>}
              {coupons.slice(0, 3).map((c) => (
                <button key={c.code} onClick={() => handleApplyCoupon(c.code)} className="mr-1.5 px-2 py-1 rounded-lg bg-amber-50 border border-amber-200 font-bold text-[10px] cursor-pointer">
                  {c.code}
                </button>
              ))}
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-200 space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'upi', label: 'UPI QR', icon: Smartphone },
                  { id: 'cod', label: 'રોકડ (COD)', icon: Banknote },
                  { id: 'card', label: 'કાર્ડ', icon: CreditCard },
                  { id: 'wallet', label: 'વોલેટ', icon: Wallet },
                ].map((opt) => {
                  const Icon = opt.icon;
                  return (
                    <button
                      key={opt.id}
                      onClick={() => setPaymentMethod(opt.id)}
                      className={`p-2 rounded-xl border flex items-center gap-1.5 font-bold cursor-pointer ${
                        paymentMethod === opt.id ? 'bg-emerald-50 border-emerald-500 text-emerald-900' : 'border-slate-200'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      {opt.label}
                    </button>
                  );
                })}
              </div>
              {paymentMethod === 'upi' && upiQrDataUrl && (
                <div className="flex items-center gap-3 p-2 bg-slate-50 rounded-xl">
                  <img src={upiQrDataUrl} alt="UPI QR" className="w-16 h-16 rounded-lg" />
                  <input value={upiId} onChange={(e) => setUpiId(e.target.value)} className="flex-1 px-2 py-1 border rounded-lg text-xs font-bold" />
                </div>
              )}

              <div className="pt-2 border-t space-y-1">
                <div className="flex justify-between"><span>સરવાળો</span><span>₹{subtotal}</span></div>
                <div className="flex justify-between"><span>ડિલિવરી</span><span>{deliveryFee === 0 ? 'મફત' : `₹${deliveryFee}`}</span></div>
                {discountAmount > 0 && <div className="flex justify-between text-emerald-700 font-bold"><span>કૂપન છૂટ</span><span>-₹{discountAmount}</span></div>}
                <div className="flex justify-between text-base font-black text-slate-900 pt-1 border-t"><span>કુલ રકમ</span><span>₹{totalAmount}</span></div>
              </div>

              <button
                onClick={handlePlace}
                disabled={isProcessing}
                className="w-full py-3 bg-village-green hover:bg-emerald-800 text-white rounded-2xl font-black text-sm flex items-center justify-center gap-2 cursor-pointer"
              >
                {isProcessing ? <Loader2 className="w-4 h-4 animate-spin" /> : <><span>ઓર્ડર કન્ફર્મ કરો (₹{totalAmount})</span><ArrowRight className="w-4 h-4" /></>}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
