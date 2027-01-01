import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { MapPin, Search, ShoppingBag, User, Sparkles, Mic, Globe, Heart, X } from 'lucide-react';
import { translations } from '../lib/i18n';
import { getMergedCatalogProducts } from '../lib/catalogStore';

const SEARCH_HINTS = [
  'દૂધ, પનીર, દહીં શોધો...',
  'કેરી, સફરજન, કેળા શોધો...',
  'લોટ, ચોખા, દાળ અને તેલ...',
  'બિસ્કિટ, ગાંઠિયા, ચોકલેટ...',
  'Search "Amul Butter", "Wheat"...',
];

export default function Navbar({ 
  selectedVillage, 
  onOpenVillageModal, 
  cartCount = 0, 
  cartTotal = 0,
  onOpenCart,
  currentLang = 'gu',
  onLanguageChange,
  searchQuery = '',
  onSearchChange,
  onOpenVoiceModal,
  dbConnected = false,
  dbEngine = '',
  favoriteCount = 0,
  authUser = null,
}) {
  const navigate = useNavigate();
  const location = useLocation();
  const t = translations[currentLang] || translations.gu;
  const [hintIdx, setHintIdx] = useState(0);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const searchBoxRef = useRef(null);
  const mobileSearchBoxRef = useRef(null);

  useEffect(() => {
    const id = setInterval(() => {
      setHintIdx((prev) => (prev + 1) % SEARCH_HINTS.length);
    }, 2800);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      const inDesktop = searchBoxRef.current && searchBoxRef.current.contains(e.target);
      const inMobile = mobileSearchBoxRef.current && mobileSearchBoxRef.current.contains(e.target);
      if (!inDesktop && !inMobile) {
        setIsSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const searchSuggestions = useMemo(() => {
    const q = (searchQuery || '').trim().toLowerCase();
    if (q.length < 1) return [];
    const list = getMergedCatalogProducts();
    return list
      .filter((p) =>
        (p.name_gu && p.name_gu.toLowerCase().includes(q)) ||
        (p.name_en && p.name_en.toLowerCase().includes(q)) ||
        (p.name_hi && p.name_hi.toLowerCase().includes(q)) ||
        (p.brand && p.brand.toLowerCase().includes(q))
      )
      .slice(0, 7);
  }, [searchQuery]);

  const handleSelectSuggestion = (prodId) => {
    setIsSearchFocused(false);
    navigate(`/product/${prodId}`);
  };

  const handleSearchKeyDown = (e) => {
    if (e.key === 'Enter' && (searchQuery || '').trim()) {
      setIsSearchFocused(false);
      if (location.pathname !== '/' && location.pathname !== '/home' && !location.pathname.startsWith('/category')) {
        navigate('/category/all');
      }
    }
  };

  const renderSuggestionsDropdown = () => {
    if (!isSearchFocused || searchQuery.trim().length === 0) return null;
    return (
      <div className="absolute left-0 right-0 top-full mt-2 bg-white rounded-2xl border border-emerald-100 shadow-2xl overflow-hidden z-50">
        {searchSuggestions.length > 0 ? (
          <div className="divide-y divide-slate-100 max-h-80 overflow-y-auto">
            {searchSuggestions.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => handleSelectSuggestion(p.id)}
                className="w-full px-3.5 py-2.5 flex items-center justify-between gap-3 hover:bg-emerald-50/70 text-left transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  {p.image ? (
                    <img src={p.image} alt={p.name_gu} className="w-10 h-10 rounded-xl object-cover border border-slate-100 shrink-0" />
                  ) : (
                    <div className="w-10 h-10 rounded-xl bg-emerald-50 shrink-0" />
                  )}
                  <div className="min-w-0">
                    <p className="text-xs font-black text-slate-900 truncate">{p.name_gu}</p>
                    <p className="text-[10px] text-slate-500 font-semibold truncate">
                      {p.name_en} {p.brand ? `• ${p.brand}` : ''} ({p.unit})
                    </p>
                  </div>
                </div>
                <span className="text-xs font-black text-emerald-700 shrink-0">₹{p.price}</span>
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setIsSearchFocused(false);
                navigate('/category/all');
              }}
              className="w-full py-2.5 bg-emerald-50 text-emerald-800 text-xs font-black hover:bg-emerald-100 transition-colors cursor-pointer"
            >
              "{searchQuery}" ના બધા પરિણામો જુઓ →
            </button>
          </div>
        ) : (
          <div className="p-4 text-center text-xs font-bold text-slate-500">
            "{searchQuery}" માટે કોઈ વસ્તુ મળી નથી
          </div>
        )}
      </div>
    );
  };

  const languages = [
    { code: 'gu', label: 'ગુજરાતી' },
    { code: 'hi', label: 'हिंदी' },
    { code: 'en', label: 'English' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-emerald-100 shadow-xs">
      
      {/* Top village announcement ticker + Language Switcher */}
      <div className="bg-gradient-to-r from-village-greenDark via-village-green to-emerald-700 text-white text-[11px] sm:text-xs py-1.5 px-4 flex items-center justify-between">
        
        <div className="flex items-center gap-2 mx-auto sm:mx-0">
          <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse shrink-0" />
          <span className="font-medium line-clamp-1">
            {t.app.tagline} • ગામડાઓ માટે વિશેષ હોમ ડિલિવરી!
          </span>
        </div>

        {/* Trilingual Language Selector (ગુજરાતી | हिंदी | English) */}
        <div className="flex items-center gap-1 shrink-0 ml-2">
          <Globe className="w-3 h-3 text-amber-300 hidden sm:inline" />
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => onLanguageChange && onLanguageChange(lang.code)}
              className={`px-2 py-0.5 rounded-md text-[10px] font-bold transition-all ${
                currentLang === lang.code
                  ? 'bg-amber-400 text-slate-950 shadow-2xs font-black'
                  : 'text-emerald-100 hover:text-white hover:bg-white/10'
              }`}
            >
              {lang.label}
            </button>
          ))}
        </div>

      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3">
        <div className="flex items-center justify-between gap-3">
          
          {/* Brand Logo */}
          <div 
            onClick={() => navigate('/')} 
            className="flex items-center gap-2 cursor-pointer shrink-0 group"
          >
            <img
              src="/gramgo-logo.jpg"
              alt="Gram Go - Order Track Enjoy"
              className="h-9 sm:h-11 w-auto object-contain rounded-xl group-hover:scale-[1.02] transition-transform"
            />
            {dbConnected && (
              <span
                title={`${dbEngine || 'Database'} Connected`}
                className="hidden lg:inline-flex items-center gap-1 text-[9px] font-black text-emerald-800 bg-emerald-100 border border-emerald-300 px-1.5 py-0.5 rounded-md"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
                {dbEngine.includes('Supabase') ? 'Supabase લાઈવ' : 'DB લાઈવ'}
              </span>
            )}
          </div>

          {/* Village Selector Pill (Blinkit style Delivery in 15 mins + Location) */}
          <button
            onClick={onOpenVillageModal}
            className="flex items-center gap-2 bg-emerald-50 hover:bg-emerald-100/90 border border-emerald-300 text-village-greenDark px-3 py-1.5 rounded-2xl text-xs sm:text-sm font-semibold transition-all shadow-2xs group shrink-0 cursor-pointer text-left"
          >
            <div className="w-7 h-7 rounded-xl bg-village-green text-white flex items-center justify-center shrink-0">
              <MapPin className="w-3.5 h-3.5 group-hover:scale-110 transition-transform" />
            </div>
            <div className="leading-tight">
              <span className="text-[10px] text-slate-500 font-extrabold uppercase block">
                ૧૫ મિનિટ ડિલિવરી
              </span>
              <span className="text-village-greenDark font-black truncate max-w-[140px] sm:max-w-[220px] block" title={selectedVillage?.fullAddress || selectedVillage?.name}>
                {selectedVillage 
                  ? (selectedVillage.faliyuSociety || selectedVillage.houseAddress 
                      ? `${selectedVillage.name_gu || selectedVillage.name} (${selectedVillage.faliyuSociety || selectedVillage.houseAddress})` 
                      : (selectedVillage.name_gu || selectedVillage.name))
                  : t.header.selectVillage} ▼
              </span>
            </div>
          </button>

          {/* Desktop Search Bar with Voice Microphone & Live Suggestions */}
          <div className="hidden md:flex flex-1 max-w-lg mx-3" ref={searchBoxRef}>
            <div className="relative w-full">
              <input
                type="text"
                value={searchQuery}
                onFocus={() => setIsSearchFocused(true)}
                onKeyDown={handleSearchKeyDown}
                onChange={(e) => {
                  setIsSearchFocused(true);
                  if (onSearchChange) onSearchChange(e.target.value);
                }}
                placeholder={SEARCH_HINTS[hintIdx] || t.header.searchPlaceholder}
                className="w-full pl-10 pr-24 py-2.5 bg-slate-50 border border-slate-200 focus:bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 rounded-2xl text-xs sm:text-sm outline-none transition-all shadow-inner"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />

              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange && onSearchChange('')}
                  className="absolute right-[72px] top-2.5 p-1 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-200/70 cursor-pointer"
                  title="શોધ સાફ કરો"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
              
              {/* Microphone Voice Search Button */}
              <button
                type="button"
                onClick={onOpenVoiceModal}
                title={t.header.voiceSearchTooltip}
                className="absolute right-1.5 top-1.5 px-2.5 py-1 rounded-xl bg-emerald-100 hover:bg-emerald-200 text-village-greenDark flex items-center gap-1 text-[11px] font-black transition-all active:scale-95 shadow-2xs cursor-pointer"
              >
                <Mic className="w-3.5 h-3.5 text-village-orange animate-pulse" />
                <span>માઇક</span>
              </button>

              {/* Live Blinkit-style Search Results Dropdown */}
              {renderSuggestionsDropdown()}
            </div>
          </div>

          {/* Right Action Icons: Wishlist, Cart & Login */}
          <div className="flex items-center gap-2 shrink-0">
            
            {/* Wishlist Shortcut Button */}
            <button
              type="button"
              onClick={() => navigate('/customer?tab=favourites')}
              title="મનપસંદ સામાન (Wishlist)"
              className="hidden sm:flex relative items-center justify-center w-10 h-10 rounded-2xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-600 transition-all active:scale-95 cursor-pointer"
            >
              <Heart className={`w-4 h-4 ${favoriteCount > 0 ? 'fill-rose-500 text-rose-500' : ''}`} />
              {favoriteCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-600 text-white text-[9px] font-black flex items-center justify-center">
                  {favoriteCount}
                </span>
              )}
            </button>
            
            {/* Cart Button (Blinkit style showing item count & amount) */}
            <button
              onClick={onOpenCart}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-black transition-all shadow-md active:scale-95 cursor-pointer ${
                cartCount > 0
                  ? 'bg-gradient-to-r from-emerald-600 to-village-green text-white shadow-emerald-200 hover:from-emerald-700 hover:to-emerald-800'
                  : 'bg-emerald-50 hover:bg-emerald-100 text-village-greenDark border border-emerald-300 shadow-2xs'
              }`}
            >
              <ShoppingBag className="w-4 h-4" />
              {cartCount > 0 ? (
                <div className="flex items-center gap-1.5 leading-tight">
                  <span>{cartCount} વસ્તુ</span>
                  <span>•</span>
                  <span>₹{cartTotal}</span>
                </div>
              ) : (
                <span>{t.header.cart}</span>
              )}
            </button>

            {/* Authenticated Account Pill or Guest Login Button */}
            <button
              onClick={() => navigate('/login')}
              className={`flex items-center gap-1.5 px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm font-black transition-all shadow-md active:scale-95 cursor-pointer ${
                authUser
                  ? 'bg-emerald-700 hover:bg-emerald-800 text-white shadow-emerald-200'
                  : 'bg-village-pink hover:bg-village-pinkHover text-white shadow-pink-200'
              }`}
              title={authUser ? `લૉગિન ખાતું: ${authUser.phone || authUser.email}` : 'લૉગિન કરો અથવા ખાતું ખોલો'}
            >
              <User className="w-4 h-4 shrink-0" />
              <span className="max-w-[95px] truncate">
                {authUser ? (authUser.phone || authUser.email?.split('@')[0] || 'ખાતું ✓') : t.header.login}
              </span>
            </button>
          </div>

        </div>

        {/* Mobile Search Input with Voice Microphone Button & Live Dropdown */}
        <div className="mt-2.5 md:hidden" ref={mobileSearchBoxRef}>
          <div className="relative w-full">
            <input
              type="text"
              value={searchQuery}
              onFocus={() => setIsSearchFocused(true)}
              onKeyDown={handleSearchKeyDown}
              onChange={(e) => {
                setIsSearchFocused(true);
                if (onSearchChange) onSearchChange(e.target.value);
              }}
              placeholder={SEARCH_HINTS[hintIdx] || t.header.searchPlaceholder}
              className="w-full pl-9 pr-20 py-2.5 bg-slate-50 border border-slate-200 focus:bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 rounded-xl text-xs outline-none transition-all"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            
            {/* Mobile Microphone Button */}
            <button
              type="button"
              onClick={onOpenVoiceModal}
              title={t.header.voiceSearchTooltip}
              className="absolute right-1.5 top-1.5 px-2.5 py-1 rounded-lg bg-emerald-100 hover:bg-emerald-200 text-village-greenDark flex items-center gap-1 text-[11px] font-bold active:scale-95 shadow-2xs"
            >
              <Mic className="w-3.5 h-3.5 text-village-orange animate-pulse" />
              <span>બોલો</span>
            </button>

            {renderSuggestionsDropdown()}
          </div>
        </div>

      </div>
    </header>
  );
}
