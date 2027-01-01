
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import GrassSilhouette from './components/GrassSilhouette';
import VillageModal, { sampleVillages } from './components/VillageModal';
import SplashScreen from './components/SplashScreen';
import VoiceSearchModal from './components/VoiceSearchModal';
import CartDrawer from './components/CartDrawer';
import OrderTrackingModal from './components/OrderTrackingModal';
import { getMergedCatalogProducts, syncCatalogFromDb } from './lib/catalogStore';
import {
  fetchDbHealth,
  fetchOrdersFromDb,
  createOrderInDb,
  updateOrderInDb,
  fetchCartFromDb,
  saveCartToDb,
  fetchCustomerFromDb,
  saveCustomerToDb,
  fetchFavoritesFromDb,
  toggleFavoriteInDb,
} from './lib/api';
import { subscribeOrdersRealtime, playOrderChime } from './lib/realtime';
import { supabase, isSupabaseConfigured } from './lib/supabase';
import { haversineKm, reverseGeocodeCoords, buildRealGpsLocation } from './lib/location';
import Home from './pages/Home';
import Login from './pages/Login';
import CustomerDashboard from './pages/CustomerDashboard';
import DeliveryDashboard from './pages/DeliveryDashboard';
import ShopDashboard from './pages/ShopDashboard';
import AdminDashboard from './pages/AdminDashboard';
import CategoryPage from './pages/CategoryPage';
import ProductDetailsPage from './pages/ProductDetailsPage';
import ShopDetailsPage from './pages/ShopDetailsPage';
import CartPage from './pages/CartPage';

// Sub-component to manage routing, splash screen, and layout
function AppContent({
  selectedVillage,
  setIsVillageModalOpen,
  cartItems,
  handleAddToCart,
  handleUpdateQuantity,
  handleClearCart,
  handleSelectVillage,
  isVillageModalOpen,
  showToast,
  notification,
  orders,
  activeOrder,
  onPlaceOrder,
  onAdvanceOrderStep,
  isOrderTrackingOpen,
  setIsOrderTrackingOpen,
  dbConnected,
  dbEngine,
  favoriteIds,
  onToggleFavorite,
  authUser
}) {
  const location = useLocation();

  // Language State: gu (ગુજરાતી), hi (हिंदी), en (English)
  const [currentLang, setCurrentLang] = useState(() => {
    return localStorage.getItem('ghardwar_lang') || 'gu';
  });

  const handleLanguageChange = (langCode) => {
    setCurrentLang(langCode);
    localStorage.setItem('ghardwar_lang', langCode);
    showToast(
      langCode === 'gu' ? 'ભાષા બદલાઈ: ગુજરાતી' :
        langCode === 'hi' ? 'भाषा बदली: हिंदी' :
          'Language changed: English'
    );
  };

  // Search Query & Voice Search Modal State
  const [searchQuery, setSearchQuery] = useState('');
  const [isVoiceModalOpen, setIsVoiceModalOpen] = useState(false);
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);

  // Cart total sum
  const cartTotalAmount = cartItems.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);
  const totalItemCount = cartItems.reduce((sum, item) => sum + (item.quantity || 1), 0);

  // Cinematic Logo Splitting Splash Screen (Only triggered on manual replay so store '/' opens immediately like Blinkit)
  const [showSplash, setShowSplash] = useState(false);

  const handleSplashFinish = () => {
    setShowSplash(false);
    sessionStorage.setItem('ghardwar_splash_seen', 'true');
  };

  // Automatically prompt for location once on store entry if not set yet
  useEffect(() => {
    if (!showSplash && (location.pathname === '/' || location.pathname === '/home') && !sessionStorage.getItem('ghardwar_location_prompted')) {
      const timer = setTimeout(() => {
        setIsVillageModalOpen(true);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [showSplash, location.pathname, setIsVillageModalOpen]);

  const handleReplaySplash = () => {
    setShowSplash(true);
  };

  // Standalone pages that don't need the general store Navbar and Footer
  const isSpecialRoute = ['/login', '/customer', '/delivery', '/shop', '/admin'].includes(location.pathname);

  const storeHomeElement = (
    <Home
      selectedVillage={selectedVillage}
      onOpenVillageModal={() => setIsVillageModalOpen(true)}
      onAddToCart={handleAddToCart}
      onUpdateQuantity={handleUpdateQuantity}
      cartItems={cartItems}
      currentLang={currentLang}
      searchQuery={searchQuery}
      onClearSearch={() => setSearchQuery('')}
      onOpenCart={() => setIsCartDrawerOpen(true)}
      activeOrder={activeOrder}
      onOpenOrderTracking={() => setIsOrderTrackingOpen(true)}
      showToast={showToast}
      favoriteIds={favoriteIds}
      onToggleFavorite={onToggleFavorite}
    />
  );

  return (
    <div className="min-h-screen flex flex-col bg-village-bg font-gujarati text-slate-800 relative selection:bg-pink-100 selection:text-pink-700">

      {/* Cinematic Splitting Logo Splash Screen Effect */}
      {showSplash && (
        <SplashScreen onFinish={handleSplashFinish} />
      )}

      {/* Navigation Bar (Shown on Main Store Website /home) */}
      {!isSpecialRoute && (
        <Navbar
          selectedVillage={selectedVillage}
          onOpenVillageModal={() => setIsVillageModalOpen(true)}
          cartCount={totalItemCount}
          cartTotal={cartTotalAmount}
          onOpenCart={() => setIsCartDrawerOpen(true)}
          currentLang={currentLang}
          onLanguageChange={handleLanguageChange}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onOpenVoiceModal={() => setIsVoiceModalOpen(true)}
          dbConnected={dbConnected}
          dbEngine={dbEngine}
          favoriteCount={favoriteIds.length}
          authUser={authUser}
        />
      )}

      {/* Global Toast Notification */}
      {notification && (
        <div className="fixed top-20 right-4 z-50 bg-slate-900 text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-2xl shadow-xl border border-slate-700 animate-in slide-in-from-top-4 duration-200">
          {notification}
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1">
        <Routes>
          {/* FIRST PAGE: Direct Blinkit-style Store Home */}
          <Route path="/" element={storeHomeElement} />
          <Route path="/home" element={storeHomeElement} />
          <Route
            path="/login"
            element={<Login onReplaySplash={handleReplaySplash} />}
          />
          <Route
            path="/store"
            element={<Navigate to="/" replace />}
          />

          {/* Blinkit-style Clickable Supermarket Pages */}
          <Route
            path="/category/:categoryId"
            element={
              <CategoryPage
                cartItems={cartItems}
                onAddToCart={handleAddToCart}
                onUpdateQuantity={handleUpdateQuantity}
                favoriteIds={favoriteIds}
                onToggleFavorite={onToggleFavorite}
                currentLang={currentLang}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
              />
            }
          />
          <Route
            path="/product/:productId"
            element={
              <ProductDetailsPage
                cartItems={cartItems}
                onAddToCart={handleAddToCart}
                onUpdateQuantity={handleUpdateQuantity}
                favoriteIds={favoriteIds}
                onToggleFavorite={onToggleFavorite}
                currentLang={currentLang}
                onOpenCart={() => setIsCartDrawerOpen(true)}
                selectedVillage={selectedVillage}
              />
            }
          />
          <Route
            path="/shop/:shopId"
            element={
              <ShopDetailsPage
                cartItems={cartItems}
                onAddToCart={handleAddToCart}
                onUpdateQuantity={handleUpdateQuantity}
                favoriteIds={favoriteIds}
                onToggleFavorite={onToggleFavorite}
                currentLang={currentLang}
              />
            }
          />
          <Route
            path="/cart"
            element={
              <CartPage
                cartItems={cartItems}
                onUpdateQuantity={handleUpdateQuantity}
                onClearCart={handleClearCart}
                selectedVillage={selectedVillage}
                onOpenVillageModal={() => setIsVillageModalOpen(true)}
                currentLang={currentLang}
                onPlaceOrder={(orderData) => {
                  handleClearCart();
                  onPlaceOrder(orderData);
                }}
              />
            }
          />

          {/* Protected Role Dashboards */}
          <Route
            path="/customer"
            element={
              <CustomerDashboard
                selectedVillage={selectedVillage}
                onOpenVillageModal={() => setIsVillageModalOpen(true)}
                orders={orders}
                onAdvanceOrderStep={onAdvanceOrderStep}
                favoriteIds={favoriteIds}
                onToggleFavorite={onToggleFavorite}
                onAddToCart={handleAddToCart}
              />
            }
          />
          <Route
            path="/delivery"
            element={<DeliveryDashboard />}
          />
          <Route
            path="/shop"
            element={<ShopDashboard />}
          />
          <Route
            path="/admin"
            element={<AdminDashboard />}
          />
        </Routes>
      </main>

      {/* Swaying Grass Silhouettes at bottom */}
      {!isSpecialRoute && <GrassSilhouette />}

      {/* Footer (Shown on Main Store Website) */}
      {!isSpecialRoute && <Footer />}

      {/* Village Selection Modal */}
      <VillageModal
        isOpen={isVillageModalOpen}
        onClose={() => setIsVillageModalOpen(false)}
        onSelectVillage={handleSelectVillage}
        currentVillage={selectedVillage}
      />

      {/* Voice Search Microphone Modal */}
      <VoiceSearchModal
        isOpen={isVoiceModalOpen}
        onClose={() => setIsVoiceModalOpen(false)}
        onSearch={(recognizedQuery) => {
          setSearchQuery(recognizedQuery);
          showToast(`શોધી રહ્યા છીએ: "${recognizedQuery}"`);
        }}
        currentLang={currentLang}
      />

      {/* Slide-over Cart Drawer (Blinkit Style) */}
      <CartDrawer
        isOpen={isCartDrawerOpen}
        onClose={() => setIsCartDrawerOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onClearCart={handleClearCart}
        selectedVillage={selectedVillage}
        onOpenVillageModal={() => {
          setIsCartDrawerOpen(false);
          setIsVillageModalOpen(true);
        }}
        currentLang={currentLang}
        onCheckoutSuccess={(orderData) => {
          setIsCartDrawerOpen(false);
          handleClearCart();
          onPlaceOrder(orderData);
        }}
      />

      {/* Live GPS Order Tracking Modal */}
      <OrderTrackingModal
        isOpen={isOrderTrackingOpen}
        onClose={() => setIsOrderTrackingOpen(false)}
        activeOrder={activeOrder}
        onAdvanceOrderStep={onAdvanceOrderStep}
        selectedVillage={selectedVillage}
      />

    </div>
  );
}

const DEFAULT_DEMO_ORDER = {
  id: 'GG-284733',
  createdAt: 'આજે, હમણાં',
  currentStep: 3,
  paymentMethod: 'UPI (GPay)',
  paymentStatus: 'PAID',
  transactionId: 'GGPAY-8473301',
  total: 345,
  items: [
    { id: 101, name: 'શુદ્ધ સીંગતેલ (1 લિટર ડબ્બી)', qty: 1, price: 185 },
    { id: 201, name: 'દેશી બટાકા (તાજા)', qty: 2, price: 70 },
    { id: 501, name: 'તાજા ભાવનગરી ગાંઠિયા', qty: 1, price: 90 },
  ],
};

export default function App() {
  // Village state with localStorage persistence
  const [selectedVillage, setSelectedVillage] = useState(() => {
    const saved = localStorage.getItem('ghardwar_village');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return sampleVillages[0];
      }
    }
    return sampleVillages[0]; // Default to Vihar
  });

  const [isVillageModalOpen, setIsVillageModalOpen] = useState(false);
  const [isOrderTrackingOpen, setIsOrderTrackingOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const [notification, setNotification] = useState(null);
  const [dbStatus, setDbStatus] = useState(null);
  const [favoriteIds, setFavoriteIds] = useState([101, 201]);
  const [authUser, setAuthUser] = useState(null);

  useEffect(() => {
    if (!isSupabaseConfigured()) return;
    const isVerified = (u) => Boolean(u && (u.email_confirmed_at || u.phone_confirmed_at || u.confirmed_at));
    supabase.auth.getSession().then(({ data }) => {
      const u = data?.session?.user;
      setAuthUser(isVerified(u) ? u : null);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      const u = session?.user;
      setAuthUser(isVerified(u) ? u : null);
    });
    return () => sub?.subscription?.unsubscribe();
  }, []);

  // Continuous Live Phone GPS Watcher when Auto-GPS is enabled (updates automatically as phone moves)
  useEffect(() => {
    if (!selectedVillage?.isAutoGps || !navigator.geolocation) return;
    let lastCheckedAt = 0;

    const watchId = navigator.geolocation.watchPosition(
      async (pos) => {
        const now = Date.now();
        if (now - lastCheckedAt < 15000) return;
        const { latitude, longitude, accuracy } = pos.coords;
        const prevLat = Number(selectedVillage?.lat);
        const prevLng = Number(selectedVillage?.lng);
        const movedKm =
          Number.isFinite(prevLat) && Number.isFinite(prevLng)
            ? haversineKm(prevLat, prevLng, latitude, longitude)
            : 999;

        if (movedKm < 0.12) return; // Ignore tiny GPS drift under 120m
        lastCheckedAt = now;

        const geoInfo = await reverseGeocodeCoords(latitude, longitude);
        const realLoc = buildRealGpsLocation(latitude, longitude, geoInfo, { accuracy });
        setSelectedVillage(realLoc);
        localStorage.setItem('ghardwar_village', JSON.stringify(realLoc));
      },
      () => { /* ignore transient background errors */ },
      { enableHighAccuracy: true, maximumAge: 10000, timeout: 12000 }
    );

    return () => {
      try { navigator.geolocation.clearWatch(watchId); } catch { /* ignore */ }
    };
  }, [selectedVillage?.isAutoGps, selectedVillage?.lat, selectedVillage?.lng]);

  // Persistent Live Orders State (loaded from SQLite DB with localStorage fallback)
  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem('gramgo_orders');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) { /* ignore */ }
    return [DEFAULT_DEMO_ORDER];
  });

  // Hydrate catalog, orders, cart, and customer village from SQLite Database
  useEffect(() => {
    let active = true;
    (async () => {
      const [health, dbOrders, dbCart, dbCustomer, dbFavs] = await Promise.all([
        fetchDbHealth(),
        fetchOrdersFromDb(),
        fetchCartFromDb(),
        fetchCustomerFromDb(),
        fetchFavoritesFromDb(),
        syncCatalogFromDb(),
      ]);
      if (!active) return;
      if (health && health.ok) setDbStatus(health);
      if (dbOrders && Array.isArray(dbOrders.orders) && dbOrders.orders.length > 0) {
        setOrders(dbOrders.orders);
        localStorage.setItem('gramgo_orders', JSON.stringify(dbOrders.orders));
      }
      if (dbCart && Array.isArray(dbCart.items) && dbCart.items.length > 0) {
        setCartItems(dbCart.items);
      }
      if (Array.isArray(dbFavs) && dbFavs.length > 0) {
        setFavoriteIds(dbFavs);
      }
      if (dbCustomer && dbCustomer.customer && dbCustomer.customer.village) {
        setSelectedVillage(dbCustomer.customer.village);
        localStorage.setItem('ghardwar_village', JSON.stringify(dbCustomer.customer.village));
      }
    })();

    // Feature 1: Live Supabase Realtime Orders Sync for Customer Tracking
    const unsubscribe = subscribeOrdersRealtime(async (payload) => {
      const dbOrders = await fetchOrdersFromDb();
      if (active && dbOrders && Array.isArray(dbOrders.orders) && dbOrders.orders.length > 0) {
        setOrders(dbOrders.orders);
        localStorage.setItem('gramgo_orders', JSON.stringify(dbOrders.orders));
        if (payload?.eventType === 'UPDATE') {
          playOrderChime();
        }
      }
    });

    return () => { active = false; unsubscribe(); };
  }, []);

  const handleToggleFavorite = async (productId) => {
    const nextIds = await toggleFavoriteInDb(productId, favoriteIds);
    setFavoriteIds(nextIds);
    const added = nextIds.includes(Number(productId));
    showToast(added ? '❤️ મનપસંદ વસ્તુઓમાં ઉમેરાયું!' : 'મનપસંદમાંથી દૂર કરાયું');
  };

  const activeOrder = orders[0] || DEFAULT_DEMO_ORDER;

  const handlePlaceOrder = async (orderData) => {
    setOrders((prev) => {
      const updated = [orderData, ...prev];
      localStorage.setItem('gramgo_orders', JSON.stringify(updated));
      return updated;
    });
    setIsOrderTrackingOpen(true);
    showToast(`🎉 ઓર્ડર #${orderData.id} કન્ફર્મ થયો! ડેટાબેઝમાં સેવ થયું.`);
    await createOrderInDb(orderData);
  };

  const handleAdvanceOrderStep = async (orderId) => {
    let nextStepVal = 2;
    setOrders((prev) => {
      const updated = prev.map((o) => {
        if (o.id === orderId) {
          nextStepVal = Math.min(4, (o.currentStep || 1) + 1);
          return { ...o, currentStep: nextStepVal };
        }
        return o;
      });
      localStorage.setItem('gramgo_orders', JSON.stringify(updated));
      return updated;
    });
    await updateOrderInDb(orderId, { currentStep: nextStepVal });
  };

  const handleSelectVillage = async (village) => {
    setSelectedVillage(village);
    localStorage.setItem('ghardwar_village', JSON.stringify(village));
    sessionStorage.setItem('ghardwar_location_prompted', 'true');
    const displayName = village.houseAddress
      ? `${village.name_gu || village.name} (${village.houseAddress})`
      : (village.name_gu || village.name);
    showToast(`📍 ડિલિવરી સરનામું નક્કી થયું: ${displayName}`);
    await saveCustomerToDb({
      village,
      houseAddress: village.houseAddress || village.faliyuSociety || '',
    });
  };

  const handleAddToCart = (product, addQty = 1) => {
    const qtyToAdd = Math.max(1, Number(addQty) || 1);
    const key = product.cartKey || product.id;
    setCartItems((prev) => {
      const exists = prev.find((item) => (item.cartKey || item.id) === key);
      const next = exists
        ? prev.map((item) =>
          (item.cartKey || item.id) === key ? { ...item, quantity: (item.quantity || 1) + qtyToAdd } : item
        )
        : [...prev, { ...product, quantity: qtyToAdd }];
      saveCartToDb(next);
      return next;
    });
    showToast(`${product.name_gu || product.name} કાર્ટમાં ઉમેરાયું!`);
  };

  const handleUpdateQuantity = (productKey, delta) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => (item.cartKey || item.id) === productKey || item.id === productKey);
      let next = prev;
      if (!existing) {
        if (delta > 0) {
          const product = getMergedCatalogProducts().find((p) => p.id === productKey);
          if (product) next = [...prev, { ...product, quantity: 1 }];
        }
      } else {
        const newQty = (existing.quantity || 1) + delta;
        next = newQty <= 0
          ? prev.filter((item) => !((item.cartKey || item.id) === productKey || item.id === productKey))
          : prev.map((item) =>
            ((item.cartKey || item.id) === productKey || item.id === productKey)
              ? { ...item, quantity: newQty }
              : item
          );
      }
      saveCartToDb(next);
      return next;
    });
  };

  const handleClearCart = () => {
    setCartItems([]);
    saveCartToDb([]);
  };

  const showToast = (message) => {
    setNotification(message);
    setTimeout(() => {
      setNotification(null);
    }, 3000);
  };

  return (
    <Router>
      <AppContent
        selectedVillage={selectedVillage}
        setIsVillageModalOpen={setIsVillageModalOpen}
        cartItems={cartItems}
        handleAddToCart={handleAddToCart}
        handleUpdateQuantity={handleUpdateQuantity}
        handleClearCart={handleClearCart}
        handleSelectVillage={handleSelectVillage}
        isVillageModalOpen={isVillageModalOpen}
        showToast={showToast}
        notification={notification}
        orders={orders}
        activeOrder={activeOrder}
        onPlaceOrder={handlePlaceOrder}
        onAdvanceOrderStep={handleAdvanceOrderStep}
        isOrderTrackingOpen={isOrderTrackingOpen}
        setIsOrderTrackingOpen={setIsOrderTrackingOpen}
        dbConnected={Boolean(dbStatus?.ok)}
        dbEngine={dbStatus?.engine || ''}
        favoriteIds={favoriteIds}
        onToggleFavorite={handleToggleFavorite}
        authUser={authUser}
      />
    </Router>
  );
}

