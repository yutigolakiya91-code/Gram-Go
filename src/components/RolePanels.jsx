import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingBag, Bike, Store, CheckCircle2, ArrowRight, UserPlus, LogIn, Sparkles } from 'lucide-react';
import t from '../lib/i18n';

export default function RolePanels() {
  const navigate = useNavigate();
  const { heading, subtitle, subdesc, customer, delivery, shopkeeper } = t.rolesSection;

  const roleConfigs = [
    {
      ...customer,
      icon: ShoppingBag,
      gradientStrip: 'bg-gradient-to-r from-emerald-500 via-green-500 to-teal-500',
      iconBg: 'bg-emerald-50 text-emerald-700 border-emerald-200 group-hover:bg-emerald-100',
      badge: 'ગ્રાહક સેવા',
      badgeColor: 'bg-emerald-50 text-emerald-800 border-emerald-200',
      loginPath: '/login?role=customer',
      registerPath: '/login?role=customer&action=register',
    },
    {
      ...delivery,
      icon: Bike,
      gradientStrip: 'bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500',
      iconBg: 'bg-orange-50 text-village-orange border-orange-200 group-hover:bg-orange-100',
      badge: 'રોજગાર અવસર',
      badgeColor: 'bg-orange-50 text-orange-800 border-orange-200',
      loginPath: '/login?role=delivery',
      registerPath: '/login?role=delivery&action=register',
    },
    {
      ...shopkeeper,
      icon: Store,
      gradientStrip: 'bg-gradient-to-r from-pink-500 via-rose-500 to-red-400',
      iconBg: 'bg-rose-50 text-pink-600 border-rose-200 group-hover:bg-pink-100',
      badge: 'વેપારી મિત્ર',
      badgeColor: 'bg-rose-50 text-rose-800 border-rose-200',
      loginPath: '/login?role=shopkeeper',
      registerPath: '/login?role=shopkeeper&action=register',
    },
  ];

  return (
    <section className="relative overflow-hidden py-14 sm:py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 bg-emerald-100/70 border border-emerald-300/60 text-village-greenDark px-3.5 py-1 rounded-full text-xs font-bold mb-3 shadow-2xs backdrop-blur-xs">
            <Sparkles className="w-3.5 h-3.5 text-village-orange" />
            <span>{subtitle}</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
            {heading}
          </h2>

          <p className="mt-2 text-xs sm:text-base text-slate-600 font-medium leading-relaxed">
            {subdesc}
          </p>
        </div>

        {/* Three Big Role Panels: Side by Side on Desktop, Stacked on Mobile */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {roleConfigs.map((role) => {
            const Icon = role.icon;

            return (
              <div
                key={role.role}
                className="group relative bg-white/95 backdrop-blur-sm rounded-[24px] border border-emerald-100/90 shadow-sm hover:shadow-2xl transition-all duration-300 flex flex-col justify-between overflow-hidden hover:-translate-y-2 focus-within:ring-2 focus-within:ring-emerald-500"
              >
                {/* Colored Top Gradient Strip (Green for customer, Orange for delivery, Pink for shopkeeper) */}
                <div className={`h-2.5 w-full ${role.gradientStrip}`} />

                {/* Card Content Container */}
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                  
                  {/* Top Header with Large Icon in Circle */}
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      {/* Large Icon in circle with gentle hover bounce */}
                      <div className={`w-16 h-16 rounded-2xl flex items-center justify-center border shadow-xs transition-all duration-300 group-hover:scale-110 group-hover:-translate-y-1 ${role.iconBg}`}>
                        <Icon className="w-8 h-8 stroke-[2.2] transition-transform duration-300" />
                      </div>

                      {/* Role Pill Badge */}
                      <span className={`text-[11px] font-bold px-3 py-1 rounded-full border shadow-2xs ${role.badgeColor}`}>
                        {role.badge}
                      </span>
                    </div>

                    {/* Role Title and Tagline */}
                    <h3 className="text-xl sm:text-2xl font-black text-slate-900 group-hover:text-village-greenDark transition-colors">
                      {role.title}
                    </h3>

                    <p className="mt-2 text-xs sm:text-sm text-slate-600 font-semibold leading-snug">
                      {role.shortText}
                    </p>

                    {/* 3 Feature Bullets with Check Icons */}
                    <div className="mt-6 pt-5 border-t border-slate-100 space-y-2.5">
                      {role.features.map((feature, idx) => (
                        <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-[13px] text-slate-700 leading-snug">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5 stroke-[2.5]" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons: Login and Soft Pink Register/Join button */}
                  <div className="mt-8 pt-5 border-t border-slate-100 flex items-center gap-3">
                    
                    {/* Login Button */}
                    <button
                      onClick={() => navigate(role.loginPath)}
                      className="flex-1 flex items-center justify-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-150 active:scale-95 border border-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                    >
                      <LogIn className="w-4 h-4 text-slate-500" />
                      <span>{role.loginBtn}</span>
                    </button>

                    {/* Soft Pink Primary Action Button */}
                    <button
                      onClick={() => navigate(role.registerPath)}
                      className="flex-1.2 flex items-center justify-center gap-1.5 bg-village-pink hover:bg-village-pinkHover text-white px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-150 shadow-xs shadow-pink-200 hover:shadow-md active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400"
                    >
                      <span>{role.actionBtn}</span>
                      <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
                    </button>

                  </div>

                </div>

              </div>
            );
          })}
        </div>

      </div>

      {/* Subtle Swaying Grass Silhouette at bottom of this section */}
      <div 
        className="pointer-events-none absolute bottom-0 left-0 right-0 w-full overflow-hidden select-none opacity-20 z-0"
        aria-hidden="true"
        style={{ height: '40px' }}
      >
        <svg
          viewBox="0 0 1440 60"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="w-full h-full"
        >
          <g className="grass-sway-1" fill="#1E6F43">
            <path d="M0,60 L0,35 Q60,10 120,40 Q180,5 240,45 Q300,15 360,40 Q420,5 480,38 Q540,2 600,48 Q660,15 720,38 Q780,10 840,45 Q900,5 960,38 Q1020,12 1080,42 Q1140,5 1200,38 Q1260,12 1320,45 Q1380,18 1440,35 L1440,60 Z" />
          </g>
          <g className="grass-sway-2" fill="#144D2E">
            <path d="M40,60 Q50,25 65,10 Q58,35 55,60 Z" />
            <path d="M180,60 Q192,20 210,5 Q200,35 195,60 Z" />
            <path d="M340,60 Q350,25 365,12 Q358,38 350,60 Z" />
            <path d="M520,60 Q532,18 550,5 Q540,35 532,60 Z" />
            <path d="M700,60 Q710,25 728,10 Q718,38 710,60 Z" />
            <path d="M880,60 Q892,18 910,8 Q900,35 892,60 Z" />
            <path d="M1060,60 Q1070,22 1090,8 Q1080,38 1072,60 Z" />
            <path d="M1240,60 Q1252,18 1270,5 Q1260,35 1252,60 Z" />
            <path d="M1380,60 Q1390,25 1408,12 Q1398,38 1390,60 Z" />
          </g>
        </svg>
      </div>

    </section>
  );
}
