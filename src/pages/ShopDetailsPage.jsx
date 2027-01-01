import React, { useState, useMemo, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Store, Star, Clock, Phone, MapPin, ArrowLeft, Search } from 'lucide-react';
import { localShops } from '../lib/villageCatalog';
import { getMergedCatalogProducts, CATALOG_UPDATED_EVENT } from '../lib/catalogStore';
import ProductCard from '../components/ProductCard';

export default function ShopDetailsPage({
  cartItems = [],
  onAddToCart,
  onUpdateQuantity,
  favoriteIds = [],
  onToggleFavorite,
  currentLang = 'gu',
}) {
  const { shopId } = useParams();
  const navigate = useNavigate();
  const [products, setProducts] = useState(() => getMergedCatalogProducts());
  const [shopSearch, setShopSearch] = useState('');

  useEffect(() => {
    const sync = () => setProducts(getMergedCatalogProducts());
    window.addEventListener(CATALOG_UPDATED_EVENT, sync);
    return () => window.removeEventListener(CATALOG_UPDATED_EVENT, sync);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [shopId]);

  const shop = localShops.find((s) => s.id === shopId) || localShops[0];

  const shopProducts = useMemo(() => {
    const q = shopSearch.trim().toLowerCase();
    return products.filter((p) => {
      const belongs =
        p.shop_id === shop.id ||
        (Array.isArray(shop.categoryIds) && shop.categoryIds.includes(p.category_id));
      if (!belongs) return false;
      if (!q) return true;
      return (
        (p.name_gu && p.name_gu.toLowerCase().includes(q)) ||
        (p.name_en && p.name_en.toLowerCase().includes(q))
      );
    });
  }, [products, shop, shopSearch]);

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 py-6 space-y-6 font-gujarati pb-24">
      <button
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-1.5 bg-white border border-slate-200 px-3.5 py-1.5 rounded-xl text-xs font-bold text-slate-700 cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>પાછા જાઓ</span>
      </button>

      {/* Shop Banner Card */}
      <div className="bg-gradient-to-r from-emerald-950 via-village-greenDark to-teal-900 text-white rounded-[28px] p-6 sm:p-8 shadow-lg border border-emerald-700/60 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] bg-emerald-500 text-slate-950 font-black px-2.5 py-0.5 rounded-full">
              ● ચાલુ દુકાન (Verified Store)
            </span>
            <span className="text-xs font-black text-amber-300 flex items-center gap-1">
              <Star className="w-3.5 h-3.5 fill-amber-300" />
              {shop.rating} રેટિંગ
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black">{shop.name_gu}</h1>
          <p className="text-xs sm:text-sm text-emerald-100">
            {shop.name_en} • {shop.type_gu}
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-emerald-200 font-bold">
            <span className="flex items-center gap-1"><Store className="w-3.5 h-3.5" /> માલિક: {shop.owner}</span>
            <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {shop.deliveryTime}</span>
            <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {shop.distance}</span>
          </div>
        </div>

        <a
          href={`tel:${shop.phone}`}
          className="inline-flex items-center gap-2 bg-white text-village-greenDark px-5 py-3 rounded-2xl text-xs sm:text-sm font-black shadow-md shrink-0"
        >
          <Phone className="w-4 h-4" />
          <span>{shop.phone}</span>
        </a>
      </div>

      {/* Shop Inventory Search */}
      <div className="bg-white rounded-3xl p-4 sm:p-5 border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
        <h2 className="text-base sm:text-lg font-black text-slate-900">
          આ દુકાનનો ઉપલબ્ધ સામાન ({shopProducts.length} વસ્તુઓ)
        </h2>
        <div className="relative w-full sm:w-72">
          <input
            type="text"
            value={shopSearch}
            onChange={(e) => setShopSearch(e.target.value)}
            placeholder="દુકાનમાં સામાન શોધો..."
            className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none focus:border-emerald-500"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
        {shopProducts.map((prod) => {
          const qty = cartItems.find((c) => c.id === prod.id)?.quantity || 0;
          return (
            <ProductCard
              key={prod.id}
              product={prod}
              onAddToCart={onAddToCart}
              onUpdateQuantity={onUpdateQuantity}
              cartQuantity={qty}
              currentLang={currentLang}
              isFavorite={favoriteIds.includes(prod.id)}
              onToggleFavorite={onToggleFavorite}
            />
          );
        })}
      </div>
    </div>
  );
}
