import React, { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  MapPin,
  Search,
  X,
  ShoppingBag,
  ChevronRight,
  Bike,
  HeartPulse,
  Wheat,
  Milk,
  Store,
  Star,
  Navigation
} from 'lucide-react';
import { villageCategories, localShops } from '../lib/villageCatalog';
import { getMergedCatalogProducts, CATALOG_UPDATED_EVENT, matchesProductCategory } from '../lib/catalogStore';
import ProductCard from '../components/ProductCard';

function BlinkitShelf({
  title,
  categoryId,
  products,
  cartItems,
  onAddToCart,
  onUpdateQuantity,
  currentLang,
  favoriteIds,
  onToggleFavorite,
}) {
  const navigate = useNavigate();
  if (!products || products.length === 0) return null;

  const getQty = (pid) => {
    const found = cartItems.find((item) => item.id === pid);
    return found ? found.quantity || 1 : 0;
  };

  return (
    <section className="space-y-3.5">
      <div className="flex items-center justify-between px-0.5">
        <h2 className="text-base sm:text-xl font-black text-slate-900 tracking-tight">
          {title}
        </h2>
        <button
          onClick={() => navigate(`/category/${categoryId}`)}
          className="text-xs sm:text-sm font-black text-emerald-700 hover:text-emerald-900 flex items-center gap-0.5 cursor-pointer transition-colors"
        >
          <span>બધા જુઓ ({products.length})</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Horizontal row on mobile, clean 6-col Blinkit shelf on desktop */}
      <div className="flex md:grid md:grid-cols-6 gap-3 overflow-x-auto no-scrollbar pb-1">
        {products.slice(0, 6).map((prod) => (
          <div key={prod.id} className="w-[44%] sm:w-[30%] md:w-auto shrink-0">
            <ProductCard
              product={prod}
              onAddToCart={onAddToCart}
              onUpdateQuantity={onUpdateQuantity}
              cartQuantity={getQty(prod.id)}
              currentLang={currentLang}
              isFavorite={favoriteIds.includes(prod.id)}
              onToggleFavorite={onToggleFavorite}
            />
          </div>
        ))}
      </div>
    </section>
  );
}

export default function Home({
  selectedVillage,
  onOpenVillageModal,
  onAddToCart,
  onUpdateQuantity,
  cartItems = [],
  currentLang = 'gu',
  searchQuery = '',
  onClearSearch,
  onOpenCart,
  activeOrder,
  onOpenOrderTracking,
  favoriteIds = [],
  onToggleFavorite,
}) {
  const navigate = useNavigate();
  const [products, setProducts] = useState(() => getMergedCatalogProducts());

  useEffect(() => {
    const syncCatalog = () => setProducts(getMergedCatalogProducts());
    window.addEventListener(CATALOG_UPDATED_EVENT, syncCatalog);
    window.addEventListener('storage', syncCatalog);
    return () => {
      window.removeEventListener(CATALOG_UPDATED_EVENT, syncCatalog);
      window.removeEventListener('storage', syncCatalog);
    };
  }, []);

  const searchResults = useMemo(() => {
    const q = (searchQuery || '').trim().toLowerCase();
    if (!q) return [];
    return products.filter(
      (p) =>
        (p.name_gu && p.name_gu.toLowerCase().includes(q)) ||
        (p.name_hi && p.name_hi.toLowerCase().includes(q)) ||
        (p.name_en && p.name_en.toLowerCase().includes(q)) ||
        (p.brand && p.brand.toLowerCase().includes(q)) ||
        (p.keywords && p.keywords.toLowerCase().includes(q))
    );
  }, [products, searchQuery]);

  const getProductCartQuantity = (productId) => {
    const found = cartItems.find((item) => item.id === productId);
    return found ? found.quantity || 1 : 0;
  };

  const getCategoryName = (cat) => {
    if (currentLang === 'hi') return cat.name_hi || cat.name_gu;
    if (currentLang === 'en') return cat.name_en || cat.name_gu;
    return cat.name_gu;
  };

  const totalCartCount = cartItems.reduce((sum, item) => sum + (item.quantity || 1), 0);
  const totalCartAmount = cartItems.reduce((sum, item) => sum + item.price * (item.quantity || 1), 0);

  // Organized Blinkit Shelves
  const dairyProducts = useMemo(() => products.filter((p) => matchesProductCategory(p, 'dairy')), [products]);
  const vegProducts = useMemo(() => products.filter((p) => matchesProductCategory(p, 'vegetables')), [products]);
  const fruitProducts = useMemo(() => products.filter((p) => matchesProductCategory(p, 'fruits')), [products]);
  const snackProducts = useMemo(() => products.filter((p) => matchesProductCategory(p, 'snacks')), [products]);
  const beverageProducts = useMemo(() => products.filter((p) => matchesProductCategory(p, 'beverages')), [products]);
  const groceryProducts = useMemo(() => products.filter((p) => matchesProductCategory(p, 'grocery')), [products]);
  const breakfastProducts = useMemo(() => products.filter((p) => matchesProductCategory(p, 'breakfast')), [products]);
  const medicineProducts = useMemo(() => products.filter((p) => matchesProductCategory(p, 'medicines')), [products]);
  const farmingProducts = useMemo(() => products.filter((p) => matchesProductCategory(p, 'farming')), [products]);

  const hasSearch = (searchQuery || '').trim().length > 0;

  return (
    <div className="bg-white min-h-screen pb-28 font-gujarati selection:bg-emerald-100 selection:text-emerald-900">
      {/* Compact Live Order Status Bar */}
      {activeOrder && (
        <div className="bg-emerald-900 text-white px-4 py-1.5 border-b border-emerald-800">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 text-[11px] sm:text-xs">
            <div className="flex items-center gap-2 min-w-0">
              <Bike className="w-3.5 h-3.5 text-amber-300 shrink-0" />
              <span className="font-bold truncate">
                ચાલુ ઓર્ડર #{activeOrder.id || 'GG-284733'} • {selectedVillage?.name_gu || selectedVillage?.name || 'વિહાર'}
              </span>
            </div>
            <button
              onClick={() => (onOpenOrderTracking ? onOpenOrderTracking() : navigate('/customer'))}
              className="inline-flex items-center gap-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black px-2.5 py-0.5 rounded-full text-[10px] shrink-0 cursor-pointer"
            >
              <Navigation className="w-3 h-3" />
              <span>LIVE ટ્રેક</span>
            </button>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-3 sm:px-6 pt-4 space-y-7">
        {/* LIVE SEARCH RESULTS VIEW (When user types in Navbar Search Bar) */}
        {hasSearch ? (
          <section className="space-y-4">
            <div className="flex items-center justify-between bg-emerald-50/70 border border-emerald-200 rounded-2xl p-3.5">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-black text-slate-800">
                <Search className="w-4 h-4 text-emerald-700" />
                <span>
                  "<span className="text-emerald-700">{searchQuery}</span>" — {searchResults.length} વસ્તુઓ મળી
                </span>
              </div>
              {onClearSearch && (
                <button
                  onClick={onClearSearch}
                  className="inline-flex items-center gap-1 text-xs font-bold text-slate-600 hover:text-rose-600 bg-white px-3 py-1 rounded-xl border border-slate-200 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>સાફ કરો</span>
                </button>
              )}
            </div>

            {searchResults.length === 0 ? (
              <div className="py-16 text-center space-y-3 bg-slate-50 rounded-3xl border border-slate-200">
                <ShoppingBag className="w-14 h-14 text-slate-300 mx-auto" />
                <h3 className="font-black text-slate-800 text-base">આ શોધ માટે કોઈ વસ્તુ મળી નથી</h3>
                <button
                  onClick={onClearSearch}
                  className="bg-emerald-600 text-white px-5 py-2 rounded-xl text-xs font-bold cursor-pointer"
                >
                  હોમ પેજ પર જાઓ
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6 gap-3">
                {searchResults.map((prod) => (
                  <ProductCard
                    key={prod.id}
                    product={prod}
                    onAddToCart={onAddToCart}
                    onUpdateQuantity={onUpdateQuantity}
                    cartQuantity={getProductCartQuantity(prod.id)}
                    currentLang={currentLang}
                    isFavorite={favoriteIds.includes(prod.id)}
                    onToggleFavorite={onToggleFavorite}
                  />
                ))}
              </div>
            )}
          </section>
        ) : (
          <>
            {/* 1. CLEAN BLINKIT HERO BANNER */}
            <section className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-[#0d6e32] via-[#138840] to-[#3aa55d] text-white px-6 py-6 sm:px-10 sm:py-8 shadow-md">
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="space-y-3 max-w-2xl text-center md:text-left">
                  <span className="inline-block bg-white/20 backdrop-blur-xs text-white text-[11px] font-black px-3 py-1 rounded-full">
                    ⚡ ૧૫ મિનિટમાં ગામડે હોમ ડિલિવરી
                  </span>
                  <h1 className="text-2xl sm:text-4xl font-black leading-tight tracking-tight">
                    રોજિંદો સામાન, શાકભાજી & કરિયાણું
                  </h1>
                  <p className="text-xs sm:text-base text-emerald-50/95 font-medium">
                    તાજા ફળો, શાકભાજી, અમૂલ ડેરી, ખેતીનું બિયારણ & દવાઓ સીધા તમારા ઘરના ઓટલે
                  </p>
                  <div className="pt-1 flex flex-wrap items-center justify-center md:justify-start gap-2.5">
                    <button
                      onClick={() => navigate('/category/all')}
                      className="inline-flex items-center gap-1.5 bg-white text-slate-900 hover:bg-emerald-50 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-black shadow-sm cursor-pointer active:scale-95 transition-all"
                    >
                      <span>ખરીદી કરો (Shop Now)</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      onClick={onOpenVillageModal}
                      className="inline-flex items-center gap-1.5 bg-emerald-950/35 hover:bg-emerald-950/50 text-white border border-white/25 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold cursor-pointer transition-colors"
                    >
                      <MapPin className="w-4 h-4 text-amber-300" />
                      <span>{selectedVillage?.name_gu || selectedVillage?.name || 'ગામ પસંદ કરો'}</span>
                    </button>
                  </div>
                </div>

                <div className="hidden md:block w-52 h-44 rounded-2xl overflow-hidden shadow-lg border-2 border-white/25 shrink-0 bg-emerald-900/40">
                  <img
                    src="/grocery-basket.jpg"
                    alt="Gram Go તાજું કરિયાણું અને શાકભાજી"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.src = '/categories/all.jpg';
                    }}
                  />
                </div>
              </div>
            </section>

            {/* 2. THREE CLEAN BLINKIT PROMO CARDS */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
              {/* Promo 1: Pharmacy & Medicines */}
              <div
                onClick={() => navigate('/category/medicines')}
                className="rounded-2xl p-5 bg-gradient-to-br from-[#0ea5a4] to-[#0f766e] text-white cursor-pointer hover:shadow-md transition-all flex flex-col justify-between min-h-[152px] group"
              >
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-black leading-snug">દવાઓ & ફર્સ્ટ એઇડ</h3>
                    <HeartPulse className="w-6 h-6 text-teal-100 shrink-0" />
                  </div>
                  <p className="text-xs text-teal-50/90">
                    તાવ-દુખાવાની દવા, બામ, ORS અને ફર્સ્ટ એઇડ કીટ
                  </p>
                </div>
                <div className="pt-3">
                  <span className="inline-block bg-white text-slate-900 text-xs font-black px-3.5 py-1.5 rounded-lg shadow-xs group-hover:bg-teal-50">
                    મંગાવો (Order Now)
                  </span>
                </div>
              </div>

              {/* Promo 2: Farming & Pet Care */}
              <div
                onClick={() => navigate('/category/farming')}
                className="rounded-2xl p-5 bg-gradient-to-br from-[#f59e0b] to-[#d97706] text-slate-950 cursor-pointer hover:shadow-md transition-all flex flex-col justify-between min-h-[152px] group"
              >
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-black leading-snug">ખેડૂત મિત્ર & પશુ આહાર</h3>
                    <Wheat className="w-6 h-6 text-amber-950/80 shrink-0" />
                  </div>
                  <p className="text-xs text-amber-950/90 font-semibold">
                    બિયારણ, ઓર્ગેનિક ખાતર અને પશુ ખોળ ૧૫ મિનિટમાં
                  </p>
                </div>
                <div className="pt-3">
                  <span className="inline-block bg-slate-900 text-white text-xs font-black px-3.5 py-1.5 rounded-lg shadow-xs group-hover:bg-slate-800">
                    ખેતી સામાન જુઓ
                  </span>
                </div>
              </div>

              {/* Promo 3: Baby Care & Fresh Dairy */}
              <div
                onClick={() => navigate('/category/dairy')}
                className="rounded-2xl p-5 bg-gradient-to-br from-[#dbeafe] to-[#bfdbfe] text-slate-900 cursor-pointer hover:shadow-md transition-all flex flex-col justify-between min-h-[152px] border border-blue-200 group"
              >
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-black leading-snug">તાજી ડેરી, દૂધ & બેકરી</h3>
                    <Milk className="w-6 h-6 text-blue-700 shrink-0" />
                  </div>
                  <p className="text-xs text-slate-700 font-medium">
                    ગાય-ભેંસનું દૂધ, દહીં, પનીર, બટર, બ્રેડ અને ઘી
                  </p>
                </div>
                <div className="pt-3">
                  <span className="inline-block bg-slate-900 text-white text-xs font-black px-3.5 py-1.5 rounded-lg shadow-xs group-hover:bg-slate-800">
                    ડેરી વિભાગ ખોલો
                  </span>
                </div>
              </div>
            </section>

            {/* 3. CLEAN BLINKIT 24-CATEGORY PHOTO TILES GRID */}
            <section className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-base sm:text-lg font-black text-slate-900">
                  કેટેગરી પ્રમાણે ખરીદી કરો (Shop by Category)
                </h2>
                <button
                  onClick={() => navigate('/category/all')}
                  className="text-xs font-black text-emerald-700 hover:text-emerald-900 flex items-center gap-0.5 cursor-pointer"
                >
                  <span>બધો સામાન ({products.length})</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-x-2.5 gap-y-4">
                {villageCategories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => navigate(`/category/${cat.id}`)}
                    className="group flex flex-col items-center text-center cursor-pointer"
                  >
                    <div className="w-full aspect-square rounded-2xl bg-[#eef4ff] group-hover:bg-[#dfecff] p-1.5 overflow-hidden flex items-center justify-center transition-colors shadow-2xs">
                      <img
                        src={cat.image || '/categories/all.jpg'}
                        alt={getCategoryName(cat)}
                        className="w-full h-full object-cover rounded-xl group-hover:scale-105 transition-transform duration-200"
                        loading="lazy"
                      />
                    </div>
                    <span className="mt-1.5 text-[11px] sm:text-xs font-bold text-slate-800 leading-tight line-clamp-2 group-hover:text-emerald-700">
                      {getCategoryName(cat)}
                    </span>
                  </button>
                ))}
              </div>
            </section>

            {/* 4. BLINKIT PRODUCT SHELVES (CLEAN, HORIZONTAL, CLICKABLE) */}
            <BlinkitShelf
              title="ડેરી, દૂધ, બ્રેડ & ઘી (Dairy & Bakery)"
              categoryId="dairy"
              products={dairyProducts}
              cartItems={cartItems}
              onAddToCart={onAddToCart}
              onUpdateQuantity={onUpdateQuantity}
              currentLang={currentLang}
              favoriteIds={favoriteIds}
              onToggleFavorite={onToggleFavorite}
            />

            <BlinkitShelf
              title="તાજા શાકભાજી (Fresh Vegetables)"
              categoryId="vegetables"
              products={vegProducts}
              cartItems={cartItems}
              onAddToCart={onAddToCart}
              onUpdateQuantity={onUpdateQuantity}
              currentLang={currentLang}
              favoriteIds={favoriteIds}
              onToggleFavorite={onToggleFavorite}
            />

            <BlinkitShelf
              title="તાજા મીઠા ફળો (Fresh Fruits)"
              categoryId="fruits"
              products={fruitProducts}
              cartItems={cartItems}
              onAddToCart={onAddToCart}
              onUpdateQuantity={onUpdateQuantity}
              currentLang={currentLang}
              favoriteIds={favoriteIds}
              onToggleFavorite={onToggleFavorite}
            />

            <BlinkitShelf
              title="નાસ્તો, ફરસાણ & ગાંઠિયા (Snacks & Munchies)"
              categoryId="snacks"
              products={snackProducts}
              cartItems={cartItems}
              onAddToCart={onAddToCart}
              onUpdateQuantity={onUpdateQuantity}
              currentLang={currentLang}
              favoriteIds={favoriteIds}
              onToggleFavorite={onToggleFavorite}
            />

            <BlinkitShelf
              title="ઠંડા પીણાં, જ્યુસ & ચા-કોફી (Cold Drinks & Juices)"
              categoryId="beverages"
              products={beverageProducts}
              cartItems={cartItems}
              onAddToCart={onAddToCart}
              onUpdateQuantity={onUpdateQuantity}
              currentLang={currentLang}
              favoriteIds={favoriteIds}
              onToggleFavorite={onToggleFavorite}
            />

            <BlinkitShelf
              title="કરિયાણું, લોટ, દાળ & તેલ (Grocery & Staples)"
              categoryId="grocery"
              products={groceryProducts}
              cartItems={cartItems}
              onAddToCart={onAddToCart}
              onUpdateQuantity={onUpdateQuantity}
              currentLang={currentLang}
              favoriteIds={favoriteIds}
              onToggleFavorite={onToggleFavorite}
            />

            <BlinkitShelf
              title="સવારનો નાસ્તો & ઇન્સ્ટન્ટ ફૂડ (Breakfast & Instant)"
              categoryId="breakfast"
              products={breakfastProducts}
              cartItems={cartItems}
              onAddToCart={onAddToCart}
              onUpdateQuantity={onUpdateQuantity}
              currentLang={currentLang}
              favoriteIds={favoriteIds}
              onToggleFavorite={onToggleFavorite}
            />

            <BlinkitShelf
              title="દવાઓ & ફર્સ્ટ એઇડ (Pharmacy & Wellness)"
              categoryId="medicines"
              products={medicineProducts}
              cartItems={cartItems}
              onAddToCart={onAddToCart}
              onUpdateQuantity={onUpdateQuantity}
              currentLang={currentLang}
              favoriteIds={favoriteIds}
              onToggleFavorite={onToggleFavorite}
            />

            <BlinkitShelf
              title="ખેડૂત મિત્ર, બિયારણ & ખાતર (Farming & Seeds)"
              categoryId="farming"
              products={farmingProducts}
              cartItems={cartItems}
              onAddToCart={onAddToCart}
              onUpdateQuantity={onUpdateQuantity}
              currentLang={currentLang}
              favoriteIds={favoriteIds}
              onToggleFavorite={onToggleFavorite}
            />

            {/* 5. COMPACT VERIFIED LOCAL SHOPS DIRECTORY */}
            <section className="bg-slate-50/90 rounded-3xl p-5 border border-slate-200/80 space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Store className="w-5 h-5 text-emerald-700" />
                  <h2 className="text-base sm:text-lg font-black text-slate-900">
                    તમારા ગામની ચકાસેલી દુકાનો (Local Shops)
                  </h2>
                </div>
                <button
                  onClick={() => navigate('/shop')}
                  className="text-xs font-black text-emerald-800 bg-white hover:bg-emerald-50 border border-slate-200 px-3 py-1.5 rounded-xl cursor-pointer transition-colors"
                >
                  દુકાનદાર પોર્ટલ (/shop) →
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                {localShops.map((shop) => (
                  <div
                    key={shop.id}
                    onClick={() => navigate(`/shop/${shop.id}`)}
                    className="p-3.5 rounded-2xl bg-white hover:border-emerald-400 border border-slate-200 transition-all cursor-pointer flex flex-col justify-between group"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-1 mb-1.5">
                        <span className="text-[10px] font-black bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
                          ● Open
                        </span>
                        <span className="text-[11px] font-black text-amber-600 flex items-center gap-0.5">
                          <Star className="w-3 h-3 fill-amber-400 text-amber-500" />
                          {shop.rating}
                        </span>
                      </div>
                      <h3 className="text-xs sm:text-sm font-black text-slate-900 group-hover:text-emerald-700 line-clamp-1">
                        {shop.name_gu}
                      </h3>
                      <p className="text-[11px] text-slate-500 mt-0.5 truncate">{shop.type_gu}</p>
                    </div>
                    <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] font-bold text-slate-600">
                      <span>⚡ {shop.deliveryTime} • {shop.distance}</span>
                      <span className="text-emerald-700">દુકાન જુઓ →</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}
      </div>

      {/* Floating Bottom Cart Pill on Mobile */}
      {totalCartCount > 0 && (
        <div className="md:hidden fixed bottom-4 left-3 right-3 z-40">
          <div
            onClick={onOpenCart}
            className="bg-emerald-600 text-white rounded-2xl p-3.5 shadow-2xl flex items-center justify-between border border-emerald-500 cursor-pointer active:scale-98"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center">
                <ShoppingBag className="w-4 h-4 text-white" />
              </div>
              <div>
                <div className="text-xs font-black">
                  {totalCartCount} વસ્તુઓ • ₹{totalCartAmount}
                </div>
                <div className="text-[10px] text-emerald-100">ડિલિવરી: ૧૫ મિનિટમાં</div>
              </div>
            </div>
            <div className="flex items-center gap-1 text-xs font-black bg-white text-emerald-800 px-3 py-1.5 rounded-xl">
              <span>કાર્ટ જુઓ</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
