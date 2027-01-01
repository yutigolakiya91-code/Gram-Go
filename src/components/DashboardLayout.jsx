import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  ArrowLeft, 
  Home, 
  ShoppingBag, 
  Bike, 
  Store, 
  User, 
  Sparkles,
  LogOut
} from 'lucide-react';
import t from '../lib/i18n';

export default function DashboardLayout({ 
  roleTitle, 
  roleBadge, 
  roleColor = 'emerald', // emerald, orange, pink
  tabs = [], 
  activeTab, 
  onTabChange, 
  children 
}) {
  const navigate = useNavigate();
  const location = useLocation();

  const colorStyles = {
    emerald: {
      strip: 'bg-gradient-to-r from-emerald-500 via-green-600 to-teal-600',
      badge: 'bg-emerald-100 text-emerald-900 border-emerald-300',
      activeTab: 'bg-emerald-600 text-white shadow-xs',
      hoverTab: 'hover:bg-emerald-50 text-slate-700',
      border: 'border-emerald-200',
    },
    orange: {
      strip: 'bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500',
      badge: 'bg-orange-100 text-orange-900 border-orange-300',
      activeTab: 'bg-village-orange text-white shadow-xs',
      hoverTab: 'hover:bg-orange-50 text-slate-700',
      border: 'border-orange-200',
    },
    pink: {
      strip: 'bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600',
      badge: 'bg-pink-100 text-pink-900 border-pink-300',
      activeTab: 'bg-village-pink text-white shadow-xs',
      hoverTab: 'hover:bg-pink-50 text-slate-700',
      border: 'border-pink-200',
    },
  }[roleColor];

  return (
    <div className="min-h-screen bg-village-bg flex flex-col font-gujarati text-slate-800 pb-20 md:pb-8">
      
      {/* Top Header / Role Switcher Demo Bar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-2xs">
        {/* Color accent strip */}
        <div className={`h-1.5 w-full ${colorStyles.strip}`} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex items-center justify-between gap-3">
          
          {/* Back to Home & Brand */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/')}
              className="flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-village-greenDark bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-xl transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">મુખ્ય પેજ</span>
            </button>

            <div className="flex items-center gap-2">
              <img
                src="/gramgo-icon.png"
                alt="Gram Go"
                className="w-8 h-8 rounded-xl object-cover border border-emerald-200 shadow-2xs"
              />
              <span className="text-lg font-black text-village-greenDark">
                {t.app.name}
              </span>
              <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${colorStyles.badge}`}>
                {roleBadge}
              </span>
            </div>
          </div>

          {/* Quick Role Switcher (For Demo & Testing between Customer / Delivery / Shop) */}
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-2xl border border-slate-200 text-xs font-bold">
            <button
              onClick={() => navigate('/customer')}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-xl transition-all ${
                location.pathname === '/customer' 
                  ? 'bg-emerald-600 text-white shadow-2xs' 
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">ગ્રાહક</span>
            </button>

            <button
              onClick={() => navigate('/delivery')}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-xl transition-all ${
                location.pathname === '/delivery' 
                  ? 'bg-village-orange text-white shadow-2xs' 
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Bike className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">ડિલિવરી</span>
            </button>

            <button
              onClick={() => navigate('/shop')}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-xl transition-all ${
                location.pathname === '/shop' 
                  ? 'bg-village-pink text-white shadow-2xs' 
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Store className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">દુકાનદાર</span>
            </button>
          </div>

          {/* Logout / Exit */}
          <button
            onClick={() => navigate('/')}
            title="લૉગઆઉટ"
            className="text-slate-400 hover:text-rose-600 p-1.5 rounded-xl transition-colors"
          >
            <LogOut className="w-4 h-4" />
          </button>

        </div>
      </header>

      {/* Main Dashboard Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex-1 w-full flex flex-col md:flex-row gap-6">
        
        {/* Desktop Sidebar */}
        <aside className="hidden md:block w-64 shrink-0">
          <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-xs sticky top-20">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 px-2">
              મેનૂ નેવિગેશન
            </h3>
            <nav className="space-y-1.5">
              {tabs.map((tab) => {
                const TabIcon = tab.icon;
                const isActive = activeTab === tab.id;

                return (
                  <button
                    key={tab.id}
                    onClick={() => onTabChange(tab.id)}
                    className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs font-bold transition-all text-left ${
                      isActive ? colorStyles.activeTab : colorStyles.hoverTab
                    }`}
                  >
                    <TabIcon className="w-4 h-4 shrink-0" />
                    <span>{tab.label}</span>
                    {tab.badge && (
                      <span className="ml-auto bg-village-pink text-white text-[10px] px-1.5 py-0.2 rounded-full">
                        {tab.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>

            <div className="mt-8 pt-5 border-t border-slate-100 text-[11px] text-slate-500 px-2">
              <p className="font-semibold text-slate-700">સહાયતા હેલ્પલાઇન:</p>
              <p className="text-village-green font-bold mt-0.5">+91 98765 43210</p>
            </div>
          </div>
        </aside>

        {/* Dynamic Dashboard Page Content */}
        <main className="flex-1 min-w-0">
          {children}
        </main>

      </div>

      {/* Mobile Bottom Tab Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 px-2 py-2 flex items-center justify-around shadow-lg">
        {tabs.slice(0, 4).map((tab) => {
          const TabIcon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex flex-col items-center gap-1 py-1 px-3 rounded-xl text-[10px] font-bold transition-all relative ${
                isActive ? 'text-village-greenDark' : 'text-slate-400'
              }`}
            >
              <TabIcon className={`w-5 h-5 ${isActive ? 'stroke-[2.5]' : ''}`} />
              <span className="line-clamp-1">{tab.label}</span>
              {isActive && (
                <div className="w-1.5 h-1.5 rounded-full bg-village-pink" />
              )}
            </button>
          );
        })}
      </div>

    </div>
  );
}
