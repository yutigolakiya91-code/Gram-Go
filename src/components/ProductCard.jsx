import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Plus,
  Minus,
  Clock,
  ShoppingBag,
  Utensils,
  Pill,
  Home,
  Carrot,
  Milk,
  Sprout,
  Coffee,
  BookOpen,
  ShieldCheck,
  Heart
} from 'lucide-react';
import { translations } from '../lib/i18n';

const placeholderCategoryConfig = {
  grocery: { icon: ShoppingBag, bg: 'bg-amber-50', text: 'text-amber-600' },
  food: { icon: Utensils, bg: 'bg-orange-50', text: 'text-orange-600' },
  medicines: { icon: Pill, bg: 'bg-rose-50', text: 'text-rose-600' },
  essentials: { icon: Home, bg: 'bg-indigo-50', text: 'text-indigo-600' },
  vegetables: { icon: Carrot, bg: 'bg-green-50', text: 'text-green-600' },
  dairy: { icon: Milk, bg: 'bg-blue-50', text: 'text-blue-600' },
  farming: { icon: Sprout, bg: 'bg-teal-50', text: 'text-teal-600' },
  snacks: { icon: Coffee, bg: 'bg-yellow-50', text: 'text-yellow-700' },
  stationery: { icon: BookOpen, bg: 'bg-purple-50', text: 'text-purple-600' },
};

export default function ProductCard({
  product,
  onAddToCart,
  onUpdateQuantity,
  cartQuantity = 0,
  currentLang = 'gu',
  isFavorite = false,
  onToggleFavorite
}) {
  const t = translations[currentLang] || translations.gu;
  const navigate = useNavigate();
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [product.image]);

  const isOutOfStock = product.inStock === false || product.stock === 0;
  const originalPrice = product.originalPrice || product.price;
  const discountPercent =
    originalPrice > product.price
      ? Math.round(((originalPrice - product.price) / originalPrice) * 100)
      : 0;

  const getProductName = () => {
    if (currentLang === 'hi') return product.name_hi || product.name_gu || product.name;
    if (currentLang === 'en') return product.name_en || product.name_gu || product.name;
    return product.name_gu || product.name;
  };

  const getProductSubname = () => {
    if (currentLang === 'gu') return product.name_en;
    return product.name_gu;
  };

  const isMadeToOrderFood = product.category_id === 'food';
  const isLicensedFarming = product.category_id === 'farming';
  const deliveryEtaText = isMadeToOrderFood ? '૨૫ મિનિટ' : '૧૪ મિનિટ';

  const placeholderCfg = placeholderCategoryConfig[product.category_id] || {
    icon: ShoppingBag,
    bg: 'bg-slate-100',
    text: 'text-slate-500',
  };
  const PlaceholderIcon = placeholderCfg.icon;
  const hasImage = Boolean(product.image) && !imgError;

  return (
    <div
      onClick={() => navigate(`/product/${product.id}`)}
      className={`bg-white rounded-2xl border transition-all duration-200 overflow-hidden flex flex-col justify-between group relative select-none cursor-pointer ${
        isOutOfStock
          ? 'border-slate-200 opacity-75'
          : 'border-slate-200/90 hover:border-emerald-400 hover:shadow-md'
      }`}
    >
      {/* Top Sharp Blinkit White Photo Container */}
      <div
        className={`relative aspect-[4/3] ${
          hasImage ? 'bg-white p-2.5' : `${placeholderCfg.bg} p-4`
        } flex items-center justify-center overflow-hidden border-b border-slate-100/80`}
      >
        {/* Blinkit Blue Discount Ribbon */}
        {discountPercent > 0 && !isOutOfStock && (
          <div className="absolute top-0 left-2.5 z-10 bg-blue-600 text-white text-[9px] font-black uppercase px-1.5 py-0.5 rounded-b-md shadow-xs">
            {discountPercent}% OFF
          </div>
        )}

        {/* Wishlist Heart Toggle */}
        {onToggleFavorite && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(product.id);
            }}
            title={isFavorite ? 'મનપસંદમાંથી દૂર કરો' : 'મનપસંદમાં ઉમેરો'}
            className={`absolute top-2 right-2 z-10 w-7 h-7 rounded-full flex items-center justify-center shadow-2xs transition-all cursor-pointer active:scale-90 ${
              isFavorite
                ? 'bg-rose-500 text-white'
                : 'bg-white/95 text-slate-400 hover:text-rose-500 border border-slate-200'
            }`}
          >
            <Heart className={`w-3.5 h-3.5 ${isFavorite ? 'fill-white' : ''}`} />
          </button>
        )}

        {hasImage ? (
          <img
            src={product.image}
            alt={getProductName()}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className={`w-full h-full object-contain rounded-lg transition-transform duration-300 ${
              isOutOfStock ? 'grayscale' : 'group-hover:scale-105'
            }`}
            loading="lazy"
          />
        ) : (
          <div className="flex flex-col items-center justify-center text-center gap-1.5">
            <div
              className={`w-12 h-12 rounded-2xl bg-white/90 border border-slate-200/80 shadow-xs flex items-center justify-center ${placeholderCfg.text}`}
            >
              <PlaceholderIcon className="w-6 h-6 stroke-[1.75]" />
            </div>
            <span className="text-[10px] font-bold text-slate-400">{product.unit}</span>
          </div>
        )}

        {isOutOfStock && (
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-[1px] flex items-center justify-center p-2">
            <span className="bg-slate-900 text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow-md">
              {t.popular.outOfStock || 'સ્ટોક પૂર્ણ'}
            </span>
          </div>
        )}
      </div>

      {/* Product Info Body */}
      <div className="p-2.5 sm:p-3 flex-1 flex flex-col justify-between space-y-2">
        <div>
          {/* Blinkit Gray ETA Pill */}
          <div className="inline-flex items-center gap-1 bg-slate-100 text-slate-700 px-1.5 py-0.5 rounded-md text-[9px] font-black uppercase tracking-wide mb-1">
            <Clock className={`w-2.5 h-2.5 shrink-0 ${isMadeToOrderFood ? 'text-orange-600' : 'text-emerald-700'}`} />
            <span>{deliveryEtaText}</span>
          </div>

          {/* Primary Name (Gujarati Bold) */}
          <h4 className="font-bold text-slate-900 text-xs sm:text-[13px] line-clamp-2 leading-snug group-hover:text-emerald-700 transition-colors">
            {getProductName()}
          </h4>

          {/* Secondary Name */}
          {getProductSubname() && (
            <p className="text-[10px] text-slate-400 font-medium truncate mt-0.5">
              {getProductSubname()}
            </p>
          )}

          {/* Unit & Brand */}
          <div className="flex items-center justify-between gap-1 mt-1">
            <span className="text-[11px] font-semibold text-slate-500 truncate">{product.unit}</span>
            {product.brand && (
              <span className="text-[9px] font-bold text-emerald-800 bg-emerald-50 px-1.5 py-0.2 rounded truncate max-w-[78px]">
                {product.brand}
              </span>
            )}
          </div>

          {isLicensedFarming && (
            <p className="mt-1 text-[9px] leading-tight font-bold text-teal-800 bg-teal-50 border border-teal-200/80 rounded-md px-1.5 py-0.5 flex items-start gap-1">
              <ShieldCheck className="w-2.5 h-2.5 shrink-0 mt-0.5 text-teal-700" />
              <span className="line-clamp-1">લાઇસન્સધારક વિક્રેતા</span>
            </p>
          )}
        </div>

        {/* Blinkit Price + ADD / Stepper Footer */}
        <div className="pt-1.5 flex items-center justify-between gap-1.5">
          <div className="leading-tight">
            <span className="text-xs sm:text-sm font-black text-slate-900 block">
              ₹{product.price}
            </span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-[10px] text-slate-400 line-through block">
                ₹{product.originalPrice}
              </span>
            )}
          </div>

          {isOutOfStock ? (
            <button
              disabled
              onClick={(e) => e.stopPropagation()}
              className="px-2.5 py-1 rounded-lg text-[10px] font-bold bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed"
            >
              {t.popular.outOfStockBtn || 'પૂર્ણ'}
            </button>
          ) : cartQuantity > 0 ? (
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex items-center bg-emerald-600 text-white rounded-lg shadow-xs overflow-hidden border border-emerald-700"
            >
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  if (onUpdateQuantity) onUpdateQuantity(product.id, -1);
                }}
                className="w-6 h-7 sm:w-7 flex items-center justify-center hover:bg-emerald-700 active:scale-90 transition-all cursor-pointer"
                title={t.popular.decreaseQty || 'ઘટાડો'}
              >
                <Minus className="w-3 h-3 stroke-[3]" />
              </button>

              <span className="w-5 text-center text-xs font-black select-none">{cartQuantity}</span>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  if (onUpdateQuantity) onUpdateQuantity(product.id, 1);
                }}
                className="w-6 h-7 sm:w-7 flex items-center justify-center hover:bg-emerald-700 active:scale-90 transition-all cursor-pointer"
                title={t.popular.increaseQty || 'વધારો'}
              >
                <Plus className="w-3 h-3 stroke-[3]" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                if (onAddToCart) onAddToCart(product);
              }}
              className="flex items-center justify-center bg-emerald-50/70 hover:bg-emerald-600 text-emerald-700 hover:text-white border border-emerald-600 px-3 sm:px-3.5 py-1 rounded-lg text-[11px] font-black active:scale-95 transition-all cursor-pointer uppercase tracking-wide"
            >
              ADD
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
