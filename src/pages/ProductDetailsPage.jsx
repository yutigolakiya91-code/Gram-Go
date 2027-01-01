import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Heart,
  ShoppingBag,
  Plus,
  Minus,
  Clock,
  Store,
  ShieldCheck,
  CheckCircle2,
  Truck,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  ChevronUp,
  Tag,
  MapPin,
  Zap,
  PackageCheck,
  Info,
  Sparkles,
  Leaf,
  Award,
  Phone,
  Mail,
  Thermometer,
  ListChecks,
  FileSpreadsheet,
  Building2,
} from 'lucide-react';
import { villageCategories, localShops } from '../lib/villageCatalog';
import { getMergedCatalogProducts, CATALOG_UPDATED_EVENT, matchesProductCategory } from '../lib/catalogStore';
import { fetchProductByIdFromDb } from '../lib/api';
import { buildBlinkitProductDetails } from '../lib/productDetailsGenerator';
import ProductCard from '../components/ProductCard';

/**
 * Derive honest pack-size options ONLY when product.unit specifies metric weight or volume
 * (e.g., "1 kg", "500 g", "250 g", "1 L", "500 ml"). Returns single exact base unit otherwise.
 */
function buildWeightVariants(product) {
  if (!product) return [];
  const rawUnit = String(product.unit || '').trim();
  const basePrice = Number(product.price || 0);
  const baseOrig = Number(product.originalPrice || basePrice);

  const match = rawUnit.match(/^(\d+(?:\.\d+)?)\s*(kg|g|gm|gms|ml|l|litre|ltr|કિલો|ગ્રામ|લિટર|મિલી)/i);
  if (!match) {
    return [
      {
        label: rawUnit || '1 Pack',
        price: basePrice,
        originalPrice: baseOrig,
        isBase: true,
      },
    ];
  }

  const num = parseFloat(match[1]);
  const u = match[2].toLowerCase();
  const isWeight = ['kg', 'g', 'gm', 'gms', 'કિલો', 'ગ્રામ'].includes(u);
  const isVolume = ['l', 'litre', 'ltr', 'ml', 'લિટર', 'મિલી'].includes(u);

  let baseGramsOrMl = num;
  if (['kg', 'l', 'litre', 'ltr', 'કિલો', 'લિટર'].includes(u)) {
    baseGramsOrMl = num * 1000;
  }

  const candidateSizes = isWeight
    ? [
        { label: '250 g', size: 250 },
        { label: '500 g', size: 500 },
        { label: '1 kg', size: 1000 },
        { label: '2 kg', size: 2000 },
      ]
    : isVolume
    ? [
        { label: '250 ml', size: 250 },
        { label: '500 ml', size: 500 },
        { label: '1 L', size: 1000 },
        { label: '2 L', size: 2000 },
      ]
    : [];

  if (candidateSizes.length === 0 || baseGramsOrMl < 100 || baseGramsOrMl > 5000) {
    return [
      {
        label: rawUnit,
        price: basePrice,
        originalPrice: baseOrig,
        isBase: true,
      },
    ];
  }

  const variants = candidateSizes
    .filter((c) => c.size >= baseGramsOrMl * 0.25 && c.size <= baseGramsOrMl * 4)
    .map((c) => {
      const ratio = c.size / baseGramsOrMl;
      const isBase = Math.abs(ratio - 1) < 0.01;
      const vPrice = isBase ? basePrice : Math.max(5, Math.round(basePrice * ratio));
      const vOrig = isBase ? baseOrig : Math.max(vPrice, Math.round(baseOrig * ratio));
      const label = isBase ? rawUnit : c.label;
      return {
        label,
        price: vPrice,
        originalPrice: vOrig,
        isBase,
      };
    });

  if (!variants.some((v) => v.isBase)) {
    variants.unshift({
      label: rawUnit,
      price: basePrice,
      originalPrice: baseOrig,
      isBase: true,
    });
  }
  return variants;
}

const SLIDE_BENEFIT_ICONS = {
  digest: Sparkles,
  cool: Thermometer,
  shield: ShieldCheck,
  spark: Award,
  heart: Heart,
  bolt: Zap,
  leaf: Leaf,
};

export default function ProductDetailsPage({
  cartItems = [],
  onAddToCart,
  onUpdateQuantity,
  favoriteIds = [],
  onToggleFavorite,
  currentLang = 'gu',
  onOpenCart,
  selectedVillage,
}) {
  const { productId } = useParams();
  const navigate = useNavigate();
  const [products, setProducts] = useState(() => getMergedCatalogProducts());
  const [liveDbProduct, setLiveDbProduct] = useState(null);
  const [selectedVariantLabel, setSelectedVariantLabel] = useState(null);
  const [pendingQty, setPendingQty] = useState(1);
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [showFullDetails, setShowFullDetails] = useState(false);

  useEffect(() => {
    const sync = () => setProducts(getMergedCatalogProducts());
    window.addEventListener(CATALOG_UPDATED_EVENT, sync);
    return () => window.removeEventListener(CATALOG_UPDATED_EVENT, sync);
  }, []);

  useEffect(() => {
    let active = true;
    setSelectedVariantLabel(null);
    setPendingQty(1);
    setActiveSlideIdx(0);
    setShowFullDetails(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    fetchProductByIdFromDb(productId).then((res) => {
      if (active && res?.product) {
        setLiveDbProduct(res.product);
      }
    });
    return () => {
      active = false;
    };
  }, [productId]);

  const localProduct = useMemo(
    () => products.find((p) => String(p.id) === String(productId)),
    [products, productId]
  );

  const product = useMemo(() => {
    if (!localProduct && !liveDbProduct) return null;
    if (liveDbProduct && String(liveDbProduct.id) === String(productId)) {
      return {
        ...(localProduct || {}),
        ...liveDbProduct,
        brand: liveDbProduct.brand || localProduct?.brand,
        shop_id: liveDbProduct.shop_id || localProduct?.shop_id,
        description_gu: liveDbProduct.description_gu || localProduct?.description_gu,
        description_en: liveDbProduct.description_en || localProduct?.description_en,
        tags: liveDbProduct.tags || localProduct?.tags,
      };
    }
    return localProduct;
  }, [localProduct, liveDbProduct, productId]);

  const variants = useMemo(() => buildWeightVariants(product), [product]);
  const activeVariant = useMemo(() => {
    if (selectedVariantLabel) {
      return variants.find((v) => v.label === selectedVariantLabel) || variants[0];
    }
    return variants.find((v) => v.isBase) || variants[0];
  }, [variants, selectedVariantLabel]);

  const category = useMemo(
    () => villageCategories.find((c) => c.id === product?.category_id) || villageCategories[0],
    [product]
  );
  const shop = useMemo(
    () => localShops.find((s) => s.id === product?.shop_id) || localShops[0],
    [product]
  );

  const richDetails = useMemo(
    () => buildBlinkitProductDetails(product, category, shop),
    [product, category, shop]
  );

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return products
      .filter((p) => p.id !== product.id && matchesProductCategory(p, product.category_id))
      .slice(0, 6);
  }, [products, product]);

  const totalSlides = 6;

  // Keyboard navigation for slides
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowLeft') setActiveSlideIdx((i) => (i - 1 + totalSlides) % totalSlides);
      if (e.key === 'ArrowRight') setActiveSlideIdx((i) => (i + 1) % totalSlides);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  if (!product || !richDetails) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center space-y-4 font-gujarati">
        <ShoppingBag className="w-16 h-16 text-slate-300 mx-auto" />
        <h2 className="text-xl font-black text-slate-900">આ પ્રોડક્ટ મળ્યો નથી</h2>
        <button
          onClick={() => navigate('/')}
          className="bg-village-green text-white px-5 py-2.5 rounded-xl text-sm font-bold cursor-pointer"
        >
          હોમ પેજ પર પાછા જાઓ
        </button>
      </div>
    );
  }

  const activeCartKey =
    activeVariant && !activeVariant.isBase ? `${product.id}__${activeVariant.label}` : product.id;
  const cartItem = cartItems.find(
    (c) => (c.cartKey || c.id) === activeCartKey || (activeVariant?.isBase && c.id === product.id && !c.cartKey)
  );
  const qtyInCart = cartItem ? cartItem.quantity || 1 : 0;

  const isFav = favoriteIds.includes(product.id);
  const isOutOfStock = product.inStock === false || product.stock === 0;
  const displayPrice = activeVariant ? activeVariant.price : product.price;
  const displayOrigPrice = activeVariant ? activeVariant.originalPrice : product.originalPrice || product.price;
  const discountPct =
    displayOrigPrice > displayPrice
      ? Math.round(((displayOrigPrice - displayPrice) / displayOrigPrice) * 100)
      : 0;

  const isMadeToOrderFood = product.category_id === 'food';
  const deliveryEta =
    product.delivery_time_gu ||
    (isMadeToOrderFood ? '૨૫-૩૫ મિનિટ (તાજું બનાવીને)' : '૧૫ મિનિટમાં ડિલિવરી');

  const displayName =
    currentLang === 'hi'
      ? product.name_hi || product.name_gu
      : currentLang === 'en'
      ? product.name_en || product.name_gu
      : product.name_gu;

  const buildCartPayload = () => ({
    ...product,
    price: displayPrice,
    originalPrice: displayOrigPrice,
    unit: activeVariant ? activeVariant.label : product.unit,
    cartKey: activeCartKey,
    name_gu: activeVariant && !activeVariant.isBase ? `${product.name_gu} (${activeVariant.label})` : product.name_gu,
  });

  const handleAddClick = () => {
    if (onAddToCart) {
      onAddToCart(buildCartPayload(), pendingQty);
    }
  };

  const handleBuyNow = () => {
    if (qtyInCart === 0 && onAddToCart) {
      onAddToCart(buildCartPayload(), pendingQty);
    }
    navigate('/cart');
  };

  const slideTabs = [
    { id: 0, labelGu: 'ફોટો', labelEn: 'Photo', type: 'photo' },
    { id: 1, labelGu: 'ફાયદા', labelEn: 'Benefits', icon: Sparkles },
    { id: 2, labelGu: 'સામગ્રી', labelEn: 'Ingredients', icon: ListChecks },
    { id: 3, labelGu: richDetails.isFoodTable ? 'પોષણ' : 'વિગત', labelEn: richDetails.isFoodTable ? 'Nutrition' : 'Specs', icon: FileSpreadsheet },
    { id: 4, labelGu: 'સંગ્રહ', labelEn: 'Storage', icon: Thermometer },
    { id: 5, labelGu: 'માર્કેટર', labelEn: 'FSSAI', icon: Building2 },
  ];

  const prevSlide = () => setActiveSlideIdx((i) => (i - 1 + totalSlides) % totalSlides);
  const nextSlide = () => setActiveSlideIdx((i) => (i + 1) % totalSlides);

  return (
    <div className="max-w-6xl mx-auto px-3 sm:px-6 py-4 sm:py-6 space-y-8 font-gujarati pb-24">
      {/* Main Blinkit-Style Split Showcase Card */}
      <div className="bg-white rounded-[28px] border border-slate-200/90 shadow-xs overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* LEFT COLUMN (7/12 on lg): Blinkit Interactive 6-Slide Gallery + Thumbnails */}
          <div className="lg:col-span-7 p-4 sm:p-7 lg:border-r border-slate-200/80 flex flex-col justify-between bg-white">
            {/* Top Main Slide Stage */}
            <div className="relative aspect-[4/3] sm:aspect-square max-h-[480px] w-full rounded-3xl bg-slate-50/70 border border-slate-100 flex items-center justify-center overflow-hidden select-none">
              {/* Top Badges (Discount + Slide Indicator) */}
              {discountPct > 0 && !isOutOfStock && activeSlideIdx === 0 && (
                <span className="absolute top-4 left-4 bg-blue-600 text-white text-xs font-black px-3 py-1 rounded-full shadow-sm z-20">
                  {discountPct}% OFF
                </span>
              )}

              <div className="absolute top-4 left-4 z-10 pointer-events-none">
                {activeSlideIdx > 0 && (
                  <span className="inline-flex items-center gap-1.5 bg-slate-900/80 text-white text-[11px] font-bold px-3 py-1 rounded-full backdrop-blur-xs">
                    {activeSlideIdx + 1} / {totalSlides} • {slideTabs[activeSlideIdx].labelGu}
                  </span>
                )}
              </div>

              {/* Wishlist Toggle */}
              {onToggleFavorite && (
                <button
                  onClick={() => onToggleFavorite(product.id)}
                  className={`absolute top-4 right-4 z-20 w-10 h-10 rounded-full flex items-center justify-center shadow-md cursor-pointer transition-all active:scale-90 ${
                    isFav
                      ? 'bg-rose-500 text-white'
                      : 'bg-white text-slate-400 hover:text-rose-500 border border-slate-200'
                  }`}
                  title={isFav ? 'મનપસંદમાંથી દૂર કરો' : 'મનપસંદમાં ઉમેરો'}
                >
                  <Heart className={`w-5 h-5 ${isFav ? 'fill-white' : ''}`} />
                </button>
              )}

              {/* Prev / Next Arrows */}
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous slide"
                className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/95 hover:bg-white border border-slate-200 shadow-md flex items-center justify-center text-slate-700 hover:text-emerald-700 cursor-pointer transition-all active:scale-90"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next slide"
                className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/95 hover:bg-white border border-slate-200 shadow-md flex items-center justify-center text-slate-700 hover:text-emerald-700 cursor-pointer transition-all active:scale-90"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              {/* SLIDE 0: Real Product Photo */}
              {activeSlideIdx === 0 && (
                <div className="w-full h-full p-6 sm:p-10 flex items-center justify-center bg-white">
                  <img
                    src={product.image}
                    alt={displayName}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain transition-transform duration-300 hover:scale-105"
                  />
                </div>
              )}

              {/* SLIDE 1: Blinkit "Did You Know? Benefits / Key Highlights" 4-Icon Card */}
              {activeSlideIdx === 1 && (
                <div className="w-full h-full bg-[#e9eff6] p-6 sm:p-10 flex flex-col items-center justify-center text-center overflow-y-auto">
                  <p className="text-xs sm:text-sm font-black text-slate-600 uppercase tracking-wide">
                    {richDetails.benefitsTitleGu}
                  </p>
                  <h3 className="text-base sm:text-xl font-black text-slate-900 mt-1 mb-6">
                    {richDetails.benefitsTitleEn}
                  </h3>
                  <div className="grid grid-cols-2 gap-4 sm:gap-6 max-w-md w-full">
                    {richDetails.benefits.slice(0, 4).map((b, i) => {
                      const BIcon = SLIDE_BENEFIT_ICONS[b.icon] || Sparkles;
                      return (
                        <div key={i} className="flex flex-col items-center text-center space-y-2">
                          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-2 border-slate-800/80 bg-white/80 flex items-center justify-center text-emerald-700 shadow-xs">
                            <BIcon className="w-7 h-7 sm:w-8 sm:h-8 stroke-[1.75]" />
                          </div>
                          <div>
                            <p className="text-xs sm:text-[13px] font-black text-slate-900 leading-tight">
                              {b.titleGu}
                            </p>
                            <p className="text-[10px] sm:text-[11px] font-semibold text-slate-600 mt-0.5">
                              {b.titleEn}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* SLIDE 2: Blinkit Ingredients & Allergen Slide */}
              {activeSlideIdx === 2 && (
                <div className="w-full h-full bg-[#e9eff6] p-7 sm:p-12 flex flex-col justify-center overflow-y-auto">
                  <div className="max-w-lg mx-auto space-y-5 text-left">
                    <div>
                      <span className="inline-block text-[11px] font-black uppercase tracking-wider bg-slate-900 text-white px-2.5 py-1 rounded-md mb-2">
                        {richDetails.ingredientsTitle}
                      </span>
                      <p className="text-sm sm:text-base font-bold text-slate-900 leading-relaxed">
                        <strong className="font-black">Ingredients / વિગત:</strong>{' '}
                        {richDetails.ingredientsEn}
                      </p>
                      <p className="text-xs sm:text-sm font-semibold text-slate-700 mt-2 leading-relaxed">
                        {richDetails.ingredientsGu}
                      </p>
                    </div>
                    <div className="pt-3 border-t border-slate-300/80">
                      <p className="text-sm font-bold text-slate-900">
                        <strong className="font-black">Allergen & Safety Information:</strong>{' '}
                        {richDetails.allergenEn}
                      </p>
                      <p className="text-xs font-semibold text-slate-600 mt-1">
                        {richDetails.allergenGu}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* SLIDE 3: Blinkit Boxed Nutritional / Specifications Table */}
              {activeSlideIdx === 3 && (
                <div className="w-full h-full bg-[#e9eff6] p-5 sm:p-10 flex flex-col items-center justify-center overflow-y-auto">
                  <div className="w-full max-w-md bg-white border-2 border-slate-900 shadow-sm">
                    <div className="px-4 py-2.5 border-b-2 border-slate-900 bg-slate-50">
                      <h3 className="text-sm sm:text-base font-black text-slate-900">
                        {richDetails.tableTitle}
                      </h3>
                      <p className="text-[11px] font-bold text-slate-500">
                        {product.name_en} ({activeVariant?.label || product.unit})
                      </p>
                    </div>
                    <div className="divide-y divide-slate-300">
                      {richDetails.tableRows.map((row, rIdx) => (
                        <div
                          key={rIdx}
                          className={`grid grid-cols-12 px-4 py-2 text-xs sm:text-[13px] ${
                            rIdx === 0 ? 'font-black bg-slate-100/70 text-slate-900' : 'font-semibold text-slate-800'
                          }`}
                        >
                          <span className="col-span-6">{row[0]}</span>
                          <span className="col-span-4 text-right font-bold">{row[1]}</span>
                          <span className="col-span-2 text-right text-slate-500">{row[2]}</span>
                        </div>
                      ))}
                    </div>
                    <div className="px-4 py-1.5 bg-slate-50 border-t border-slate-300 text-[10px] font-bold text-slate-500">
                      * Standard reference values for {activeVariant?.label || product.unit}
                    </div>
                  </div>
                </div>
              )}

              {/* SLIDE 4: Blinkit Storage & Handling Instructions Slide */}
              {activeSlideIdx === 4 && (
                <div className="w-full h-full bg-[#e9eff6] p-7 sm:p-12 flex flex-col items-center justify-center text-center overflow-y-auto">
                  <div className="max-w-md space-y-4">
                    <div className="w-12 h-12 rounded-2xl bg-white border border-slate-300 flex items-center justify-center mx-auto text-slate-800 shadow-2xs">
                      <Thermometer className="w-6 h-6" />
                    </div>
                    <h3 className="text-xs font-black uppercase tracking-widest text-slate-500">
                      {richDetails.storageTitle}
                    </h3>
                    <p className="text-sm sm:text-base font-black text-slate-900 uppercase leading-relaxed tracking-tight">
                      {richDetails.storageEn}
                    </p>
                    <div className="pt-3 border-t border-slate-300/80">
                      <p className="text-xs sm:text-sm font-bold text-emerald-900 leading-relaxed">
                        {richDetails.storageGu}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* SLIDE 5: Blinkit Marketer, Customer Care & FSSAI License Slide */}
              {activeSlideIdx === 5 && (
                <div className="w-full h-full bg-[#e9eff6] p-6 sm:p-10 flex flex-col items-center justify-center text-center overflow-y-auto">
                  <div className="max-w-md w-full space-y-4">
                    <div>
                      <span className="text-xs font-black text-slate-500 uppercase tracking-wider block">
                        Marketer & Quality Assurance
                      </span>
                      <p className="text-sm sm:text-base font-black text-slate-900 mt-1">
                        {richDetails.marketer.company}
                      </p>
                      <p className="text-xs font-bold text-slate-600 mt-0.5">
                        Partner Store: {richDetails.marketer.shopName} • Origin: {richDetails.marketer.origin}
                      </p>
                    </div>

                    <div className="border-2 border-slate-800 rounded-xl p-3.5 bg-white/85 text-left space-y-1.5 text-xs">
                      <p className="font-black text-slate-900">We appreciate your feedback.</p>
                      <div className="flex items-center gap-2 text-slate-700 font-bold">
                        <Phone className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                        <span>{richDetails.marketer.customerCarePhone}</span>
                      </div>
                      <div className="flex items-center gap-2 text-slate-700 font-bold">
                        <Mail className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                        <span>{richDetails.marketer.customerCareEmail}</span>
                      </div>
                    </div>

                    <div className="pt-1">
                      <span className="inline-block italic font-black text-xl text-slate-800 tracking-tight">
                        fssai
                      </span>
                      <p className="text-sm sm:text-base font-black text-slate-900">
                        Lic. No. {richDetails.marketer.fssai}
                      </p>
                      <p className="text-[11px] font-bold text-slate-500 mt-0.5">
                        Shelf Life: {richDetails.marketer.shelfLife}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Blinkit-Style Thumbnail Strip (6 Clickable Thumbnails) */}
            <div className="mt-4 flex items-center gap-2 sm:gap-2.5 overflow-x-auto pb-1 justify-start sm:justify-center">
              {slideTabs.map((tab) => {
                const isSelected = activeSlideIdx === tab.id;
                const TIcon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveSlideIdx(tab.id)}
                    className={`shrink-0 w-16 h-16 sm:w-[70px] sm:h-[70px] rounded-xl border-2 p-1 flex flex-col items-center justify-center transition-all cursor-pointer overflow-hidden ${
                      isSelected
                        ? 'border-emerald-600 bg-emerald-50/50 shadow-sm scale-[1.03]'
                        : 'border-slate-200 bg-slate-50/60 hover:border-slate-300'
                    }`}
                    title={tab.labelEn}
                  >
                    {tab.type === 'photo' ? (
                      <img
                        src={product.image}
                        alt={displayName}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-contain rounded-lg"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center text-center gap-1 px-1">
                        {TIcon && (
                          <TIcon
                            className={`w-4 h-4 sm:w-5 sm:h-5 ${
                              isSelected ? 'text-emerald-700' : 'text-slate-600'
                            }`}
                          />
                        )}
                        <span
                          className={`text-[9px] sm:text-[10px] font-black leading-tight ${
                            isSelected ? 'text-emerald-800' : 'text-slate-600'
                          }`}
                        >
                          {tab.labelGu}
                        </span>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Expandable Full Product Details Accordion (Just like Blinkit "View more details") */}
            <div className="mt-6 pt-5 border-t border-slate-200/80">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-base sm:text-lg font-black text-slate-900">
                  વસ્તુની સંપૂર્ણ વિગતો (Product Details)
                </h2>
                <button
                  type="button"
                  onClick={() => setShowFullDetails((v) => !v)}
                  className="inline-flex items-center gap-1 text-xs font-black text-emerald-700 hover:text-emerald-800 cursor-pointer"
                >
                  <span>{showFullDetails ? 'ઓછી વિગત જુઓ' : 'વધુ વિગતો જુઓ (View more details)'}</span>
                  {showFullDetails ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
              </div>

              <div className="space-y-3 text-xs sm:text-[13px]">
                <div className="bg-slate-50/80 rounded-xl p-3 border border-slate-100">
                  <span className="font-black text-slate-900 block mb-0.5">મુખ્ય વિશેષતાઓ (Key Features)</span>
                  <p className="text-slate-600 leading-relaxed">
                    {product.description_gu ||
                      `${product.name_gu} (${product.unit}) — ચકાસેલ ગુણવત્તા સાથે સીધા તમારા ગામના સરનામે ઝડપી ડિલિવરી.`}
                  </p>
                  {product.description_en && (
                    <p className="text-slate-500 text-[11px] mt-1">{product.description_en}</p>
                  )}
                </div>

                {showFullDetails && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 animate-fade-in">
                    <div className="bg-slate-50/80 rounded-xl p-3 border border-slate-100 sm:col-span-2">
                      <span className="font-black text-slate-900 block mb-0.5">{richDetails.ingredientsTitle}</span>
                      <p className="text-slate-600">{richDetails.ingredientsEn}</p>
                      <p className="text-slate-500 text-[11px] mt-0.5">{richDetails.ingredientsGu}</p>
                    </div>
                    <div className="bg-slate-50/80 rounded-xl p-3 border border-slate-100">
                      <span className="font-black text-slate-900 block mb-0.5">વજન / માપ (Unit)</span>
                      <p className="text-slate-700 font-bold">{activeVariant?.label || product.unit}</p>
                    </div>
                    <div className="bg-slate-50/80 rounded-xl p-3 border border-slate-100">
                      <span className="font-black text-slate-900 block mb-0.5">શેલ્ફ લાઇફ (Shelf Life)</span>
                      <p className="text-slate-700 font-bold">{richDetails.marketer.shelfLife}</p>
                    </div>
                    <div className="bg-slate-50/80 rounded-xl p-3 border border-slate-100">
                      <span className="font-black text-slate-900 block mb-0.5">લાઇસન્સ / FSSAI નંબર</span>
                      <p className="text-slate-700 font-bold">{richDetails.marketer.fssai}</p>
                    </div>
                    <div className="bg-slate-50/80 rounded-xl p-3 border border-slate-100">
                      <span className="font-black text-slate-900 block mb-0.5">ઉત્પાદન દેશ (Country of Origin)</span>
                      <p className="text-slate-700 font-bold">{richDetails.marketer.origin}</p>
                    </div>
                    <div className="bg-slate-50/80 rounded-xl p-3 border border-slate-100 sm:col-span-2">
                      <span className="font-black text-slate-900 block mb-0.5">માર્કેટર અને દુકાન (Marketer & Seller)</span>
                      <p className="text-slate-700 font-semibold">{richDetails.marketer.company}</p>
                    </div>
                    <div className="bg-slate-50/80 rounded-xl p-3 border border-slate-100 sm:col-span-2">
                      <span className="font-black text-slate-900 block mb-0.5">સંગ્રહ & સલામતી (Storage Tips)</span>
                      <p className="text-slate-700">{richDetails.storageGu}</p>
                    </div>
                    <div className="bg-slate-50/80 rounded-xl p-3 border border-slate-100 sm:col-span-2">
                      <span className="font-black text-slate-900 block mb-0.5">ગ્રાહક સહાય & ડિસ્ક્લેમર (Customer Care)</span>
                      <p className="text-slate-600 text-[11px]">
                        હેલ્પલાઇન: {richDetails.marketer.customerCarePhone} • {richDetails.marketer.customerCareEmail}.{' '}
                        {richDetails.disclaimer}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN (5/12 on lg): Sticky Blinkit Purchase & "Why Shop from Gram Go?" Panel */}
          <div className="lg:col-span-5 p-5 sm:p-7 space-y-5 lg:sticky lg:top-20 self-start">
            {/* Compact Breadcrumb */}
            <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-slate-500 font-bold">
              <button
                onClick={() => navigate(-1)}
                className="inline-flex items-center gap-1 hover:text-emerald-700 cursor-pointer mr-1"
                title="પાછા જાઓ"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>પાછા</span>
              </button>
              <span>/</span>
              <Link to="/" className="hover:text-emerald-700">હોમ</Link>
              <span>/</span>
              <Link to={`/category/${category.id}`} className="hover:text-emerald-700">
                {currentLang === 'en' ? category.name_en : category.name_gu}
              </Link>
              <span>/</span>
              <span className="text-slate-800 truncate max-w-[160px]">{displayName}</span>
            </div>

            {/* Product Titles */}
            <div>
              <h1 className="text-xl sm:text-2xl font-black text-slate-900 leading-snug">
                {product.name_gu}
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 font-semibold mt-1">
                {product.name_en}
                {product.name_hi && product.name_hi !== product.name_gu ? ` • ${product.name_hi}` : ''}
              </p>
              <div className="flex flex-wrap items-center gap-2 mt-2.5">
                {product.brand && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-black bg-emerald-50 text-village-greenDark border border-emerald-200 px-2.5 py-0.5 rounded-full">
                    <Tag className="w-3 h-3" />
                    {product.brand}
                  </span>
                )}
                <span className="inline-flex items-center gap-1 text-[11px] font-black bg-amber-50 text-amber-800 border border-amber-200 px-2.5 py-0.5 rounded-full">
                  <Clock className="w-3 h-3" />
                  {deliveryEta}
                </span>
              </div>
            </div>

            <hr className="border-slate-100" />

            {/* Unit & Pack Size Variants */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-slate-700">
                  {variants.length > 1 ? 'માપ / પેક પસંદ કરો (Select Unit)' : 'પેક માપ (Unit)'}
                </span>
                <span className="text-xs font-black text-slate-800">
                  {activeVariant?.label || product.unit}
                </span>
              </div>

              {variants.length > 1 && (
                <div className="flex flex-wrap gap-2">
                  {variants.map((v) => {
                    const selected = activeVariant?.label === v.label;
                    return (
                      <button
                        key={v.label}
                        type="button"
                        onClick={() => setSelectedVariantLabel(v.label)}
                        className={`px-3.5 py-2 rounded-2xl border-2 text-left transition-all cursor-pointer ${
                          selected
                            ? 'border-emerald-600 bg-emerald-50/90 shadow-xs'
                            : 'border-slate-200 bg-white hover:border-emerald-300'
                        }`}
                      >
                        <span className="text-xs font-black text-slate-900 block">{v.label}</span>
                        <span className="text-[11px] font-bold text-emerald-700">₹{v.price}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Price & Tax Line + Add Button Row */}
            <div className="flex items-center justify-between gap-4 pt-1">
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl sm:text-3xl font-black text-slate-900">₹{displayPrice}</span>
                  {displayOrigPrice > displayPrice && (
                    <span className="text-sm text-slate-400 line-through font-bold">
                      MRP ₹{displayOrigPrice}
                    </span>
                  )}
                </div>
                <span className="text-[11px] text-slate-500 font-semibold block">
                  (તમામ ટેક્સ સહિત / Inclusive of all taxes)
                </span>
              </div>

              {isOutOfStock ? (
                <span className="px-3.5 py-2 rounded-xl bg-rose-100 text-rose-800 text-xs font-black">
                  સ્ટોક પૂર્ણ
                </span>
              ) : qtyInCart > 0 ? (
                <div className="flex items-center bg-emerald-600 text-white rounded-xl overflow-hidden border border-emerald-700 shadow-sm shrink-0">
                  <button
                    onClick={() => onUpdateQuantity && onUpdateQuantity(activeCartKey, -1)}
                    className="w-10 h-10 flex items-center justify-center hover:bg-emerald-700 cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-9 text-center text-sm font-black">{qtyInCart}</span>
                  <button
                    onClick={() => onUpdateQuantity && onUpdateQuantity(activeCartKey, 1)}
                    className="w-10 h-10 flex items-center justify-center hover:bg-emerald-700 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={handleAddClick}
                  className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm shadow-sm cursor-pointer transition-all active:scale-95 shrink-0"
                >
                  ઉમેરો (Add to Cart)
                </button>
              )}
            </div>

            {/* Secondary Quantity + Buy Now Row */}
            {!isOutOfStock && (
              <div className="grid grid-cols-2 gap-2.5">
                {qtyInCart > 0 ? (
                  <button
                    onClick={() => (onOpenCart ? onOpenCart() : navigate('/cart'))}
                    className="py-2.5 px-4 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-800 font-black text-xs flex items-center justify-center gap-1.5 cursor-pointer hover:bg-emerald-100"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>કાર્ટ જુઓ ({qtyInCart})</span>
                  </button>
                ) : (
                  <div className="flex items-center justify-between bg-slate-100 rounded-xl px-2 border border-slate-200">
                    <button
                      onClick={() => setPendingQty((q) => Math.max(1, q - 1))}
                      className="w-8 h-8 flex items-center justify-center text-slate-700 hover:text-slate-900 cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-xs font-black text-slate-800">જથ્થો: {pendingQty}</span>
                    <button
                      onClick={() => setPendingQty((q) => Math.min(20, q + 1))}
                      className="w-8 h-8 flex items-center justify-center text-slate-700 hover:text-slate-900 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

                <button
                  onClick={handleBuyNow}
                  className="py-2.5 px-4 rounded-xl bg-village-pink hover:bg-village-pinkHover text-white font-black text-xs shadow-sm flex items-center justify-center gap-1.5 cursor-pointer active:scale-98 transition-all"
                >
                  <Zap className="w-3.5 h-3.5" />
                  <span>હમણાં ખરીદો (Buy Now)</span>
                </button>
              </div>
            )}

            {/* Live Stock & Village Location Check */}
            <div className="p-3 rounded-2xl bg-emerald-50/70 border border-emerald-200 flex items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2 text-emerald-900 font-bold">
                <MapPin className="w-4 h-4 text-village-green shrink-0" />
                <span>
                  ડિલિવરી: <strong>{selectedVillage?.name_gu || selectedVillage?.name || 'તમારું ગામ'}</strong>
                </span>
              </div>
              {!isOutOfStock && (
                <span className="text-[11px] font-black text-emerald-700 bg-white px-2.5 py-0.5 rounded-lg border border-emerald-200 shrink-0">
                  ✓ {product.stock ?? 50} સ્ટોકમાં
                </span>
              )}
            </div>

            {/* Blinkit-Style "Why shop from Gram Go?" 3-Row Section (Exact match to video right panel) */}
            <div className="pt-2 space-y-3.5">
              <h3 className="text-sm sm:text-base font-black text-slate-900">
                ગ્રામ ગો (Gram Go) માંથી કેમ ખરીદવું?
              </h3>

              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-11 h-11 rounded-full bg-amber-50 border border-amber-200/80 flex items-center justify-center shrink-0 text-amber-600">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-black text-slate-900">સુપરફાસ્ટ ગામડાં ડિલિવરી (15-Min Delivery)</h4>
                    <p className="text-[11px] text-slate-500 font-medium leading-snug mt-0.5">
                      નજીકના તાલુકા અને ગામની દુકાનમાંથી સીધા તમારા ઘરના આંગણે તાજી ડિલિવરી મેળવો.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-11 h-11 rounded-full bg-emerald-50 border border-emerald-200/80 flex items-center justify-center shrink-0 text-emerald-600">
                    <PackageCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-black text-slate-900">શ્રેષ્ઠ ભાવ & બચત ઓફર્સ (Best Prices & Offers)</h4>
                    <p className="text-[11px] text-slate-500 font-medium leading-snug mt-0.5">
                      ગામ બજારના યોગ્ય ભાવ, રોકડ (COD) & UPI પેમેન્ટ અને ₹૨૦૦+ પર મફત ડિલિવરી.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-11 h-11 rounded-full bg-blue-50 border border-blue-200/80 flex items-center justify-center shrink-0 text-blue-600">
                    <Truck className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-black text-slate-900">૫૪૦+ અસલ ચીજવસ્તુઓ (Wide Assortment)</h4>
                    <p className="text-[11px] text-slate-500 font-medium leading-snug mt-0.5">
                      કરિયાણું, શાકભાજી, દવા, ડેરી, ખેતી & નાસ્તો — ગામની તમામ જરૂરિયાત એક જ જગ્યાએ.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Clickable Verified Local Shop Vendor Card */}
            {shop && (
              <div
                onClick={() => navigate(`/shop/${shop.id}`)}
                className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 hover:border-emerald-400 hover:bg-emerald-50/40 transition-all cursor-pointer flex items-center justify-between gap-3 group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 text-village-greenDark flex items-center justify-center shrink-0">
                    <Store className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-black text-emerald-700 uppercase block">
                      સ્થાનિક વિક્રેતા દુકાન (Verified Store)
                    </span>
                    <h4 className="font-black text-slate-900 text-xs sm:text-sm group-hover:text-village-greenDark">
                      {shop.name_gu}
                    </h4>
                    <p className="text-[11px] text-slate-500">
                      {shop.deliveryTime} • {shop.distance} • ★ {shop.rating}
                    </p>
                  </div>
                </div>
                <span className="text-xs font-black text-village-orange shrink-0">દુકાન જુઓ →</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
        <section className="bg-white rounded-[28px] p-5 sm:p-7 border border-slate-200/90 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg sm:text-xl font-black text-slate-900">
              સંબંધિત વસ્તુઓ (Related Products)
            </h2>
            <Link
              to={`/category/${category.id}`}
              className="text-xs font-black text-emerald-700 hover:underline flex items-center gap-1"
            >
              <span>બધા જુઓ</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4">
            {relatedProducts.map((rel) => {
              const rQty = cartItems.find((c) => c.id === rel.id)?.quantity || 0;
              return (
                <ProductCard
                  key={rel.id}
                  product={rel}
                  onAddToCart={onAddToCart}
                  onUpdateQuantity={onUpdateQuantity}
                  cartQuantity={rQty}
                  currentLang={currentLang}
                  isFavorite={favoriteIds.includes(rel.id)}
                  onToggleFavorite={onToggleFavorite}
                />
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
