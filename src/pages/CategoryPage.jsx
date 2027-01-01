import React, { useState, useMemo, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Layers, Search, ShoppingBag, ChevronRight, SlidersHorizontal, X } from 'lucide-react';
import { villageCategories } from '../lib/villageCatalog';
import { getMergedCatalogProducts, CATALOG_UPDATED_EVENT, matchesProductCategory } from '../lib/catalogStore';
import ProductCard from '../components/ProductCard';

export default function CategoryPage({
  cartItems = [],
  onAddToCart,
  onUpdateQuantity,
  favoriteIds = [],
  onToggleFavorite,
  currentLang = 'gu',
  searchQuery = '',
  onSearchChange,
}) {
  const { categoryId = 'all' } = useParams();
  const navigate = useNavigate();

  const [products, setProducts] = useState(() => getMergedCatalogProducts());
  const [sortBy, setSortBy] = useState('popular');
  const [selectedBrand, setSelectedBrand] = useState('all');
  const [inStockOnly, setInStockOnly] = useState(false);

  useEffect(() => {
    const sync = () => setProducts(getMergedCatalogProducts());
    window.addEventListener(CATALOG_UPDATED_EVENT, sync);
    return () => window.removeEventListener(CATALOG_UPDATED_EVENT, sync);
  }, []);

  useEffect(() => {
    setSelectedBrand('all');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [categoryId]);

  const categoryCounts = useMemo(() => {
    const counts = { all: products.length };
    villageCategories.forEach((cat) => {
      if (cat.id !== 'all') {
        counts[cat.id] = products.filter((p) => matchesProductCategory(p, cat.id)).length;
      }
    });
    return counts;
  }, [products]);

  const activeCategory = villageCategories.find((c) => c.id === categoryId) || villageCategories[0];

  const categoryBaseProducts = useMemo(
    () => products.filter((p) => matchesProductCategory(p, categoryId)),
    [products, categoryId]
  );

  const availableBrands = useMemo(() => {
    const set = new Set();
    categoryBaseProducts.forEach((p) => {
      if (p.brand) set.add(p.brand);
    });
    return Array.from(set).sort();
  }, [categoryBaseProducts]);

  const filtered = useMemo(() => {
    const q = (searchQuery || '').trim().toLowerCase();
    let list = categoryBaseProducts.filter((p) => {
      if (selectedBrand !== 'all' && p.brand !== selectedBrand) return false;
      if (inStockOnly && (p.inStock === false || p.stock === 0)) return false;
      if (!q) return true;
      return (
        (p.name_gu && p.name_gu.toLowerCase().includes(q)) ||
        (p.name_hi && p.name_hi.toLowerCase().includes(q)) ||
        (p.name_en && p.name_en.toLowerCase().includes(q)) ||
        (p.brand && p.brand.toLowerCase().includes(q)) ||
        (p.keywords && p.keywords.toLowerCase().includes(q))
      );
    });

    if (sortBy === 'price-low') list = [...list].sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-high') list = [...list].sort((a, b) => b.price - a.price);
    else if (sortBy === 'discount') {
      list = [...list].sort((a, b) => {
        const da = (a.originalPrice || a.price) - a.price;
        const db = (b.originalPrice || b.price) - b.price;
        return db - da;
      });
    }
    return list;
  }, [categoryBaseProducts, selectedBrand, inStockOnly, searchQuery, sortBy]);

  const getCatName = (cat) => {
    if (currentLang === 'hi') return cat.name_hi || cat.name_gu;
    if (currentLang === 'en') return cat.name_en || cat.name_gu;
    return cat.name_gu;
  };

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 py-5 font-gujarati pb-24">
      {/* Mobile Horizontal Category Pill Switcher */}
      <div className="md:hidden flex items-center gap-2 overflow-x-auto no-scrollbar pb-3 mb-3">
        {villageCategories.map((cat) => {
          const active = cat.id === categoryId;
          return (
            <button
              key={cat.id}
              onClick={() => navigate(`/category/${cat.id}`)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-2xl text-xs font-black whitespace-nowrap border shrink-0 cursor-pointer ${
                active
                  ? 'bg-village-green text-white border-emerald-700'
                  : 'bg-white text-slate-700 border-slate-200'
              }`}
            >
              {cat.image && <img src={cat.image} alt="" className="w-5 h-5 rounded-md object-cover" />}
              <span>{getCatName(cat)}</span>
              <span className="opacity-75">({categoryCounts[cat.id] || 0})</span>
            </button>
          );
        })}
      </div>

      <div className="flex items-start gap-6">
        {/* Blinkit-style Left Sticky Category Sidebar with Real Category Photos */}
        <aside className="hidden md:block w-64 lg:w-72 shrink-0 sticky top-24 self-start bg-white rounded-[24px] border border-slate-200 shadow-xs overflow-hidden">
          <div className="p-4 border-b border-slate-100 bg-slate-50/70 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-village-orange" />
              <h3 className="font-black text-slate-900 text-sm">તમામ ૨૪ વિભાગો</h3>
            </div>
            <span className="text-[10px] bg-emerald-100 text-village-greenDark font-bold px-2 py-0.5 rounded-full">
              {products.length}
            </span>
          </div>

          <nav className="p-2 space-y-1 max-h-[calc(100vh-160px)] overflow-y-auto no-scrollbar">
            {villageCategories.map((cat) => {
              const isSelected = cat.id === categoryId;
              return (
                <button
                  key={cat.id}
                  onClick={() => navigate(`/category/${cat.id}`)}
                  className={`w-full flex items-center justify-between p-2 rounded-2xl text-xs font-bold transition-all text-left cursor-pointer ${
                    isSelected
                      ? 'bg-emerald-50 text-village-greenDark border border-emerald-300 shadow-2xs'
                      : 'text-slate-700 hover:bg-slate-50 border border-transparent'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-slate-100 overflow-hidden shrink-0 border border-slate-200/80">
                      <img src={cat.image} alt={getCatName(cat)} className="w-full h-full object-cover" />
                    </div>
                    <span className="truncate">{getCatName(cat)}</span>
                  </div>
                  <div className="flex items-center gap-1 shrink-0 ml-1">
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 font-bold">
                      {categoryCounts[cat.id] || 0}
                    </span>
                    {isSelected && <ChevronRight className="w-3.5 h-3.5 text-village-greenDark" />}
                  </div>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Right Product Catalog Area */}
        <main className="flex-1 min-w-0 space-y-4">
          {/* Category Header & Filter Controls */}
          <div className="bg-white rounded-3xl p-4 sm:p-5 border border-slate-200 shadow-2xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                {activeCategory.image && (
                  <img
                    src={activeCategory.image}
                    alt={getCatName(activeCategory)}
                    className="w-12 h-12 rounded-2xl object-cover border border-emerald-200"
                  />
                )}
                <div>
                  <h1 className="text-xl sm:text-2xl font-black text-slate-900">
                    {getCatName(activeCategory)}
                  </h1>
                  <p className="text-xs text-slate-500">
                    કુલ <strong className="text-village-greenDark">{filtered.length}</strong> વસ્તુઓ ઉપલબ્ધ • ૧૫ મિનિટ ડિલિવરી
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 text-xs">
                <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200">
                  {[
                    { id: 'popular', label: 'લોકપ્રિય' },
                    { id: 'price-low', label: 'ઓછી કિંમત' },
                    { id: 'price-high', label: 'વધુ કિંમત' },
                    { id: 'discount', label: 'વધુ છૂટ' },
                  ].map((s) => (
                    <button
                      key={s.id}
                      onClick={() => setSortBy(s.id)}
                      className={`px-2.5 py-1 rounded-lg font-bold cursor-pointer ${
                        sortBy === s.id ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-500'
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Brand Filter & In-Stock Toggle */}
            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100 text-xs">
              <span className="inline-flex items-center gap-1 text-slate-500 font-bold">
                <SlidersHorizontal className="w-3.5 h-3.5" />
                ફિલ્ટર:
              </span>
              <select
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 font-bold text-slate-800"
              >
                <option value="all">બધી બ્રાન્ડ ({availableBrands.length})</option>
                {availableBrands.map((b) => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>

              <button
                onClick={() => setInStockOnly((v) => !v)}
                className={`px-3 py-1.5 rounded-xl font-bold border cursor-pointer ${
                  inStockOnly
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-slate-50 text-slate-700 border-slate-200'
                }`}
              >
                ✓ માત્ર સ્ટોકમાં હોય તે
              </button>

              {searchQuery && onSearchChange && (
                <button
                  onClick={() => onSearchChange('')}
                  className="ml-auto inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 font-bold cursor-pointer"
                >
                  <Search className="w-3 h-3" />
                  <span>"{searchQuery}"</span>
                  <X className="w-3.5 h-3.5 text-rose-600" />
                </button>
              )}
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 space-y-3">
              <ShoppingBag className="w-12 h-12 text-slate-300 mx-auto" />
              <h3 className="font-black text-slate-800">આ ફિલ્ટર મુજબ કોઈ વસ્તુ મળી નથી</h3>
              <button
                onClick={() => {
                  setSelectedBrand('all');
                  setInStockOnly(false);
                  if (onSearchChange) onSearchChange('');
                }}
                className="bg-village-green text-white px-4 py-2 rounded-xl text-xs font-bold cursor-pointer"
              >
                ફિલ્ટર સાફ કરો
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
              {filtered.map((product) => {
                const qty = cartItems.find((c) => c.id === product.id)?.quantity || 0;
                return (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={onAddToCart}
                    onUpdateQuantity={onUpdateQuantity}
                    cartQuantity={qty}
                    currentLang={currentLang}
                    isFavorite={favoriteIds.includes(product.id)}
                    onToggleFavorite={onToggleFavorite}
                  />
                );
              })}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
