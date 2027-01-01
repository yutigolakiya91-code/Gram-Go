import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import QRCode from 'qrcode';
import { 
  X, 
  ShoppingBag, 
  Plus, 
  Minus, 
  Trash2, 
  ArrowRight, 
  ShieldCheck, 
  MapPin, 
  Sparkles,
  CheckCircle2,
  Clock,
  Smartphone,
  CreditCard,
  Wallet,
  Banknote,
  QrCode,
  Loader2,
  Lock,
  Tag
} from 'lucide-react';
import { translations } from '../lib/i18n';
import { fetchCouponsFromDb } from '../lib/api';

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems = [],
  onUpdateQuantity,
  onClearCart,
  selectedVillage,
  onOpenVillageModal,
  currentLang = 'gu',
  onCheckoutSuccess
}) {
  const t = translations[currentLang] || translations.gu;
  const navigate = useNavigate();

  // Digital Payment State
  const [paymentMethod, setPaymentMethod] = useState('upi'); // 'upi' | 'card' | 'wallet' | 'cod'
  const [upiApp, setUpiApp] = useState('gpay'); // 'gpay' | 'phonepe' | 'paytm' | 'bhim'
  const [upiId, setUpiId] = useState('gramgo@okaxis');
  const [cardNumber, setCardNumber] = useState('4532 •••• •••• 8841');
  const [cardExpiry, setCardExpiry] = useState('08/29');
  const [cardCvv, setCardCvv] = useState('');
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [upiQrDataUrl, setUpiQrDataUrl] = useState('');

  // Promo Coupon State
  const [coupons, setCoupons] = useState([]);
  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponError, setCouponError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    fetchCouponsFromDb().then((res) => {
      if (res && Array.isArray(res.coupons)) {
        setCoupons(res.coupons.filter((c) => c.is_active !== false));
      }
    });
  }, [isOpen]);

  // Calculate totals
  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);
  const totalOriginal = cartItems.reduce((sum, item) => sum + ((item.originalPrice || item.price) * (item.quantity || 1)), 0);
  const totalSavings = Math.max(0, totalOriginal - subtotal);

  // Free delivery above 200
  const freeDeliveryThreshold = 200;
  const isFreeDelivery = subtotal >= freeDeliveryThreshold;
  const deliveryFee = subtotal === 0 ? 0 : (isFreeDelivery ? 0 : 25);

  const computeCouponDiscount = (couponObj) => {
    if (!couponObj || subtotal < Number(couponObj.min_order || 0)) return 0;
    if (couponObj.discount_type === 'percent') {
      const pct = Math.round((subtotal * Number(couponObj.discount_value || 0)) / 100);
      return couponObj.max_discount ? Math.min(pct, Number(couponObj.max_discount)) : pct;
    }
    return Math.min(subtotal, Number(couponObj.discount_value || 0));
  };

  const discountAmount = computeCouponDiscount(appliedCoupon);
  const totalAmount = Math.max(0, subtotal + deliveryFee - discountAmount);
  const amountNeededForFree = Math.max(0, freeDeliveryThreshold - subtotal);
  const progressPercent = Math.min(100, Math.round((subtotal / freeDeliveryThreshold) * 100));

  const handleApplyCoupon = (codeOverride) => {
    const code = String(codeOverride ?? couponInput).trim().toUpperCase();
    if (!code) return;
    const found = coupons.find((c) => c.code === code);
    if (!found) {
      setCouponError('આ કૂપન કોડ માન્ય નથી (દા.ત. GRAM50 વાપરો)');
      setAppliedCoupon(null);
      return;
    }
    if (subtotal < Number(found.min_order || 0)) {
      setCouponError(`આ કૂપન માટે ઓછામાં ઓછો ₹${found.min_order} નો સામાન ઉમેરો.`);
      setAppliedCoupon(null);
      return;
    }
    setCouponError('');
    setCouponInput(code);
    setAppliedCoupon(found);
  };

  const payeeUpi = (upiId || 'gramgo@okaxis').trim() || 'gramgo@okaxis';
  const upiDeepLink = `upi://pay?pa=${encodeURIComponent(payeeUpi)}&pn=${encodeURIComponent('Gram Go')}&am=${totalAmount}&cu=INR&tn=${encodeURIComponent('GramGoVillageOrder')}`;

  useEffect(() => {
    if (!isOpen || paymentMethod !== 'upi' || totalAmount <= 0) return;
    let active = true;
    QRCode.toDataURL(upiDeepLink, { width: 160, margin: 1, color: { dark: '#064e3b', light: '#ffffff' } })
      .then((url) => { if (active) setUpiQrDataUrl(url); })
      .catch(() => {});
    return () => { active = false; };
  }, [isOpen, paymentMethod, totalAmount, upiDeepLink]);

  if (!isOpen) return null;

  const getItemName = (item) => {
    if (currentLang === 'hi') return item.name_hi || item.name;
    if (currentLang === 'en') return item.name_en || item.name;
    return item.name_gu || item.name;
  };

  const paymentOptions = [
    { id: 'upi', label: 'UPI (GPay / PhonePe)', sub: 'તરત & સુરક્ષિત', icon: Smartphone, badge: 'ફ્રી' },
    { id: 'card', label: 'ડેબિટ / ક્રેડિટ કાર્ડ', sub: 'Visa, RuPay, Master', icon: CreditCard },
    { id: 'wallet', label: 'Gram Go વોલેટ', sub: 'બેલેન્સ: ₹૧,૨૫૦', icon: Wallet },
    { id: 'cod', label: 'રોકડ (COD)', sub: 'ઘરના ઓટલે રોકડા', icon: Banknote },
  ];

  const getPaymentLabel = () => {
    if (paymentMethod === 'upi') return `UPI (${upiApp.toUpperCase()} • ${upiId || 'QR'})`;
    if (paymentMethod === 'card') return 'Debit/Credit Card';
    if (paymentMethod === 'wallet') return 'Gram Go Wallet';
    return 'Cash on Delivery (COD)';
  };

  const handleCheckout = () => {
    if (cartItems.length === 0 || isProcessingPayment) return;

    const isDigital = paymentMethod !== 'cod';
    const finalizeOrder = () => {
      const orderId = `GG-${Math.floor(100000 + Math.random() * 900000)}`;
      const txnId = isDigital ? `GGPAY-${Math.floor(1000000 + Math.random() * 9000000)}` : null;

      if (onCheckoutSuccess) {
        onCheckoutSuccess({
          id: orderId,
          items: cartItems.map((i) => ({
            id: i.id,
            name: getItemName(i),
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
          paymentMethod: getPaymentLabel(),
          paymentType: paymentMethod,
          paymentStatus: isDigital ? 'PAID' : 'COD_PENDING',
          transactionId: txnId,
          createdAt: new Date().toLocaleTimeString('gu-IN', { hour: '2-digit', minute: '2-digit' }),
          currentStep: 1, // 1: Confirmed, 2: Packing, 3: On the way, 4: Delivered
        });
      }
      setIsProcessingPayment(false);
    };

    if (isDigital) {
      setIsProcessingPayment(true);
      setTimeout(finalizeOrder, 900);
    } else {
      finalizeOrder();
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden font-gujarati">
      {/* Backdrop */}
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity animate-in fade-in duration-300"
      />

      {/* Slide-over Drawer Panel */}
      <div className="fixed inset-y-0 right-0 max-w-full flex pl-6 sm:pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between animate-in slide-in-from-right duration-300">
          
          {/* Header */}
          <div className="p-4 sm:p-5 border-b border-slate-100 bg-emerald-50/50 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-village-green text-white flex items-center justify-center shadow-xs">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-black text-slate-900 text-base sm:text-lg flex items-center gap-2">
                  <span>તમારું કાર્ટ (My Cart)</span>
                  <span className="text-xs bg-emerald-100 text-village-greenDark px-2 py-0.5 rounded-full font-bold">
                    {cartItems.length} વસ્તુ
                  </span>
                </h3>
                <p className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5">
                  <Clock className="w-3 h-3 text-village-orange" />
                  <span>ડિલિવરી: ૧૫-૨૦ મિનિટમાં તમારા ઘરના ઓટલે</span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  navigate('/cart');
                }}
                className="text-[11px] font-black text-emerald-700 hover:text-emerald-900 bg-emerald-50 border border-emerald-200 px-2.5 py-1.5 rounded-xl cursor-pointer transition-colors"
              >
                ફૂલ કાર્ટ →
              </button>
              <button
                onClick={onClose}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Delivery Location Banner with Exact Doorstep Address */}
          <div className="bg-amber-50/90 border-b border-amber-200 px-4 py-2.5 flex items-center justify-between text-xs shrink-0">
            <div className="flex items-start gap-2 text-slate-800 pr-2">
              <MapPin className="w-4 h-4 text-village-orange shrink-0 mt-0.5" />
              <div>
                <div className="flex items-center gap-1.5 font-black text-slate-900">
                  <span>{selectedVillage?.name_gu || selectedVillage?.name || 'વિહાર'}</span>
                  <span className="text-[10px] bg-emerald-100 text-village-greenDark px-1.5 py-0.2 rounded-md">
                    {selectedVillage?.slot || '૧૫-૨૦ મિ.'}
                  </span>
                </div>
                <p className="text-[11px] text-slate-600 line-clamp-1 font-medium mt-0.5">
                  ઘરનું સરનામું: {selectedVillage?.houseAddress || selectedVillage?.faliyuSociety || 'મુખ્ય ગામ વિસ્તાર'}
                  {selectedVillage?.district ? ` (જિ. ${selectedVillage.district})` : ''}
                </p>
              </div>
            </div>
            <button
              onClick={() => {
                if (onOpenVillageModal) onOpenVillageModal();
              }}
              className="text-[11px] font-black text-emerald-800 hover:text-emerald-950 underline shrink-0 cursor-pointer bg-white px-2.5 py-1 rounded-xl border border-amber-300 shadow-2xs"
            >
              સરનામું બદલો
            </button>
          </div>

          {/* Free Delivery Goal Bar */}
          {cartItems.length > 0 && (
            <div className="px-4 py-2.5 bg-gradient-to-r from-emerald-50 to-teal-50 border-b border-emerald-100 shrink-0">
              <div className="flex items-center justify-between text-xs font-bold mb-1">
                {isFreeDelivery ? (
                  <span className="text-village-greenDark flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>અભિનંદન! મફત ડિલિવરી અનલોક થઈ 🎉</span>
                  </span>
                ) : (
                  <span className="text-slate-700">
                    હજી <strong className="text-emerald-700">₹{amountNeededForFree}</strong> ઉમેરો અને મફત ડિલિવરી મેળવો!
                  </span>
                )}
                <span className="text-[10px] text-slate-500">₹૨૦૦ પર મફત</span>
              </div>
              <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-emerald-500 to-village-green transition-all duration-300 rounded-full"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          )}

          {/* Scrollable Cart Items + Digital Payments Body */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {cartItems.length === 0 ? (
              <div className="text-center py-16 space-y-4">
                <div className="w-20 h-20 mx-auto rounded-3xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600">
                  <ShoppingBag className="w-10 h-10 stroke-[1.5]" />
                </div>
                <div>
                  <h4 className="text-base font-black text-slate-800">
                    તમારું કાર્ટ ખાલી છે
                  </h4>
                  <p className="text-xs text-slate-500 mt-1 max-w-xs mx-auto">
                    ગામ માટે કરિયાણું, ગરમ ભોજન, દવાઓ, શાકભાજી કે રોજિંદો સામાન કાર્ટમાં ઉમેરો!
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="bg-village-pink hover:bg-village-pinkHover text-white px-5 py-2.5 rounded-xl text-xs font-bold shadow-md shadow-pink-200 active:scale-95 transition-all cursor-pointer"
                >
                  સામાન જુઓ અને ઉમેરો
                </button>
              </div>
            ) : (
              <>
                {cartItems.map((item) => {
                  const qty = item.quantity || 1;
                  const itemTotal = item.price * qty;

                  return (
                    <div
                      key={item.id}
                      className="p-3 bg-white rounded-2xl border border-slate-200/90 shadow-2xs flex items-center justify-between gap-3 hover:border-emerald-200 transition-colors"
                    >
                      <div className="w-12 h-12 rounded-xl bg-slate-100 overflow-hidden shrink-0 border border-slate-100">
                        <img
                          src={item.image}
                          alt={getItemName(item)}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs font-bold text-slate-900 truncate">
                          {getItemName(item)}
                        </h4>
                        <p className="text-[11px] text-slate-500 mt-0.5">
                          {item.unit} • ₹{item.price} / પેક
                        </p>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <span className="text-xs font-black text-slate-900">
                            ₹{itemTotal}
                          </span>
                          {item.originalPrice && (
                            <span className="text-[10px] text-slate-400 line-through">
                              ₹{item.originalPrice * qty}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-1 bg-emerald-50 rounded-xl border border-emerald-200 p-0.5 shrink-0">
                        <button
                          onClick={() => onUpdateQuantity && onUpdateQuantity(item.id, -1)}
                          className="w-7 h-7 rounded-lg bg-white text-emerald-800 hover:bg-emerald-100 flex items-center justify-center text-xs font-black shadow-2xs active:scale-90 transition-transform cursor-pointer"
                          title="ઘટાડો"
                        >
                          {qty === 1 ? <Trash2 className="w-3.5 h-3.5 text-rose-500" /> : <Minus className="w-3 h-3" />}
                        </button>

                        <span className="w-6 text-center text-xs font-black text-slate-800">
                          {qty}
                        </span>

                        <button
                          onClick={() => onUpdateQuantity && onUpdateQuantity(item.id, 1)}
                          className="w-7 h-7 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 flex items-center justify-center text-xs font-black shadow-2xs active:scale-90 transition-transform cursor-pointer"
                          title="વધારો"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}

                {/* ========================================================= */}
                {/* DIGITAL PAYMENTS SELECTOR SECTION                         */}
                {/* ========================================================= */}
                <div className="mt-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-slate-900 flex items-center gap-1.5">
                      <Lock className="w-3.5 h-3.5 text-emerald-600" />
                      <span>ચુકવણીની રીત પસંદ કરો (Digital Payments)</span>
                    </span>
                    <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full">
                      100% સુરક્ષિત
                    </span>
                  </div>

                  {/* 4 Payment Method Tiles */}
                  <div className="grid grid-cols-2 gap-2">
                    {paymentOptions.map((opt) => {
                      const PayIcon = opt.icon;
                      const active = paymentMethod === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setPaymentMethod(opt.id)}
                          className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer relative ${
                            active
                              ? 'bg-emerald-50 border-emerald-500 ring-1 ring-emerald-300 shadow-xs'
                              : 'bg-white border-slate-200 hover:border-emerald-300'
                          }`}
                        >
                          <div className="flex items-center gap-1.5 mb-0.5">
                            <PayIcon className={`w-3.5 h-3.5 ${active ? 'text-village-greenDark' : 'text-slate-500'}`} />
                            <span className="text-[11px] font-black text-slate-900 leading-tight">{opt.label}</span>
                          </div>
                          <span className="text-[10px] text-slate-500 block">{opt.sub}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* UPI Details Box */}
                  {paymentMethod === 'upi' && (
                    <div className="bg-white p-3 rounded-xl border border-emerald-200 space-y-2.5 animate-in fade-in">
                      <div className="flex items-center gap-1.5">
                        {[
                          { id: 'gpay', label: 'GPay' },
                          { id: 'phonepe', label: 'PhonePe' },
                          { id: 'paytm', label: 'Paytm' },
                          { id: 'bhim', label: 'BHIM QR' },
                        ].map((app) => (
                          <button
                            key={app.id}
                            type="button"
                            onClick={() => setUpiApp(app.id)}
                            className={`flex-1 py-1.5 rounded-lg text-[11px] font-black border transition-all cursor-pointer ${
                              upiApp === app.id
                                ? 'bg-slate-900 text-white border-slate-900'
                                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                            }`}
                          >
                            {app.label}
                          </button>
                        ))}
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="w-20 h-20 rounded-xl bg-white border border-emerald-200 p-1 flex items-center justify-center shrink-0 shadow-2xs">
                          {upiQrDataUrl ? (
                            <img src={upiQrDataUrl} alt="UPI QR Code" className="w-full h-full object-contain rounded-lg" />
                          ) : (
                            <QrCode className="w-8 h-8 text-emerald-800" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0 space-y-1.5">
                          <label className="text-[10px] font-bold text-slate-500 block">
                            તમારું UPI ID અથવા QR સ્કેન કરો (₹{totalAmount}):
                          </label>
                          <input
                            type="text"
                            value={upiId}
                            onChange={(e) => setUpiId(e.target.value)}
                            placeholder="mobile@okicici"
                            className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold text-slate-800 outline-none focus:border-emerald-500"
                          />
                          <a
                            href={upiDeepLink}
                            className="inline-flex items-center gap-1 text-[10px] font-black text-emerald-700 hover:underline"
                          >
                            📱 મોબાઇલમાં UPI એપ સીધી ખોલો →
                          </a>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Card Details Box */}
                  {paymentMethod === 'card' && (
                    <div className="bg-white p-3 rounded-xl border border-emerald-200 space-y-2 animate-in fade-in text-xs">
                      <input
                        type="text"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        placeholder="કાર્ડ નંબર (XXXX XXXX XXXX XXXX)"
                        className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg font-bold outline-none focus:border-emerald-500"
                      />
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          value={cardExpiry}
                          onChange={(e) => setCardExpiry(e.target.value)}
                          placeholder="MM/YY"
                          className="px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg font-bold outline-none focus:border-emerald-500"
                        />
                        <input
                          type="password"
                          maxLength={4}
                          value={cardCvv}
                          onChange={(e) => setCardCvv(e.target.value)}
                          placeholder="CVV"
                          className="px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg font-bold outline-none focus:border-emerald-500"
                        />
                      </div>
                    </div>
                  )}

                  {/* Wallet Box */}
                  {paymentMethod === 'wallet' && (
                    <div className="bg-white p-3 rounded-xl border border-emerald-200 flex items-center justify-between text-xs animate-in fade-in">
                      <div>
                        <span className="font-black text-slate-900 block">Gram Go ડિજિટલ વોલેટ</span>
                        <span className="text-[11px] text-emerald-700 font-bold">ઉપલબ્ધ બેલેન્સ: ₹૧,૨૫૦</span>
                      </div>
                      <span className="text-[11px] bg-emerald-100 text-emerald-900 font-black px-2.5 py-1 rounded-lg">
                        ૧-ક્લિક પે
                      </span>
                    </div>
                  )}
                </div>

                {/* ========================================================= */}
                {/* PROMO COUPON DISCOUNT SECTION                             */}
                {/* ========================================================= */}
                <div className="p-3.5 rounded-2xl bg-amber-50/70 border border-amber-200 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-black text-amber-950 flex items-center gap-1.5">
                      <Tag className="w-3.5 h-3.5 text-village-orange" />
                      <span>કૂપન & પ્રોમો કોડ (Discount)</span>
                    </span>
                    {appliedCoupon && (
                      <button
                        type="button"
                        onClick={() => { setAppliedCoupon(null); setCouponInput(''); setCouponError(''); }}
                        className="text-[10px] font-bold text-rose-600 hover:underline cursor-pointer"
                      >
                        હટાવો
                      </button>
                    )}
                  </div>

                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                      placeholder="કોડ દાખલ કરો (દા.ત. GRAM50)"
                      className="flex-1 px-3 py-1.5 bg-white border border-amber-300 rounded-xl text-xs font-black uppercase tracking-wider outline-none focus:border-emerald-500"
                    />
                    <button
                      type="button"
                      onClick={() => handleApplyCoupon()}
                      className="px-3.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold cursor-pointer shrink-0"
                    >
                      લગાવો
                    </button>
                  </div>

                  {couponError && <p className="text-[11px] font-bold text-rose-600">{couponError}</p>}
                  {appliedCoupon && discountAmount > 0 && (
                    <p className="text-[11px] font-black text-emerald-700">
                      ✓ કૂપન {appliedCoupon.code} લાગુ! વધારાની ₹{discountAmount} બચત!
                    </p>
                  )}

                  {coupons.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-0.5">
                      {coupons.slice(0, 3).map((c) => (
                        <button
                          key={c.code}
                          type="button"
                          onClick={() => handleApplyCoupon(c.code)}
                          className={`px-2 py-1 rounded-lg text-[10px] font-black border cursor-pointer transition-all ${
                            appliedCoupon?.code === c.code
                              ? 'bg-emerald-600 text-white border-emerald-600'
                              : 'bg-white text-amber-900 border-amber-300 hover:bg-amber-100'
                          }`}
                          title={c.title_gu}
                        >
                          {c.code} ({c.discount_type === 'percent' ? `${c.discount_value}%` : `₹${c.discount_value}`} OFF)
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </>
            )}
          </div>

          {/* Footer with Bill & Pay CTA */}
          {cartItems.length > 0 && (
            <div className="p-4 border-t border-slate-200 bg-slate-50/90 space-y-2.5 shrink-0">
              {totalSavings > 0 && (
                <div className="p-2 rounded-xl bg-emerald-100/80 border border-emerald-300 text-emerald-900 text-xs font-bold flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>આ ઓર્ડર પર તમારી કુલ બચત: <strong>₹{totalSavings}</strong></span>
                </div>
              )}

              <div className="bg-white rounded-2xl p-3 border border-slate-200 space-y-1 text-xs text-slate-600">
                <div className="flex items-center justify-between">
                  <span>સામાનનો સરવાળો</span>
                  <span className="font-bold text-slate-800">₹{subtotal}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>ડિલિવરી ફી</span>
                  <span className="font-bold">
                    {deliveryFee === 0 ? (
                      <span className="text-emerald-700 font-extrabold uppercase">મફત (Free)</span>
                    ) : (
                      `₹${deliveryFee}`
                    )}
                  </span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex items-center justify-between text-emerald-700 font-bold">
                    <span>કૂપન છૂટ ({appliedCoupon?.code})</span>
                    <span>-₹{discountAmount}</span>
                  </div>
                )}
                <div className="pt-1.5 border-t border-slate-100 flex items-center justify-between text-sm font-black text-slate-900">
                  <span>કુલ ચૂકવવાપાત્ર રકમ</span>
                  <span className="text-base text-village-greenDark">₹{totalAmount}</span>
                </div>
              </div>

              <button
                onClick={handleCheckout}
                disabled={isProcessingPayment}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-600 via-village-green to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white py-3.5 px-5 rounded-2xl text-sm font-black shadow-lg shadow-emerald-200 active:scale-98 transition-all cursor-pointer disabled:opacity-75"
              >
                {isProcessingPayment ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>સુરક્ષિત ડિજિટલ પેમેન્ટ ચાલુ છે...</span>
                  </>
                ) : (
                  <>
                    <span>
                      {paymentMethod === 'cod'
                        ? 'ઓર્ડર કન્ફર્મ કરો (COD)'
                        : `₹${totalAmount} ડિજિટલ પેમેન્ટ કરો & ઓર્ડર આપો`}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
