import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, ArrowRight, ShoppingBag, Store } from 'lucide-react';
import t from '../lib/i18n';

export default function SplashScreen({ onFinish }) {
  const navigate = useNavigate();
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    // Start splitting animation after initial pause
    const startTimer = setTimeout(() => {
      setAnimating(true);
    }, 500);

    // Auto transition to login portal after animation
    const completeTimer = setTimeout(() => {
      if (onFinish) onFinish();
    }, 3800);

    return () => {
      clearTimeout(startTimer);
      clearTimeout(completeTimer);
    };
  }, [onFinish]);

  const handleGuestEnter = () => {
    sessionStorage.setItem('ghardwar_splash_seen', 'true');
    if (onFinish) onFinish();
    navigate('/home');
  };

  const handleLoginGateway = () => {
    sessionStorage.setItem('ghardwar_splash_seen', 'true');
    if (onFinish) onFinish();
    navigate('/login');
  };

  return (
    <div className="fixed inset-0 z-50 bg-gradient-to-b from-slate-950 via-emerald-950 to-village-greenDark text-white flex flex-col items-center justify-center p-4 overflow-hidden select-none">
      
      {/* Background radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.3)_0%,transparent_70%)] pointer-events-none" />

      {/* Top Action Buttons: Skip to Login or Enter Direct as Guest */}
      <div className="absolute top-5 right-5 sm:top-6 sm:right-6 z-40 flex items-center gap-2">
        {/* Direct Guest Store Entry without Login */}
        <button
          onClick={handleGuestEnter}
          className="flex items-center gap-1.5 text-xs font-bold bg-village-pink hover:bg-village-pinkHover text-white px-3.5 sm:px-4 py-2 rounded-full shadow-lg shadow-pink-900/40 backdrop-blur-md transition-all active:scale-95 cursor-pointer"
        >
          <ShoppingBag className="w-3.5 h-3.5" />
          <span>લૉગિન વગર ખરીદી કરો</span>
        </button>

        {/* Skip to Login Portal */}
        <button
          onClick={handleLoginGateway}
          className="flex items-center gap-1.5 text-xs font-bold text-emerald-200/90 hover:text-white bg-white/10 hover:bg-white/20 px-3.5 py-2 rounded-full border border-white/20 backdrop-blur-md transition-all active:scale-95 cursor-pointer"
        >
          <span>લૉગિન ગેટવે</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Center Cinematic Stage: Splitting Doors & Grocery Basket Inside */}
      <div className="relative w-80 h-80 sm:w-96 sm:h-96 flex items-center justify-center perspective-[1200px]">
        
        {/* Radiant Golden Glow behind the basket */}
        <div className={`absolute w-72 h-72 rounded-full bg-gradient-to-r from-amber-400/30 via-emerald-400/40 to-amber-300/30 blur-2xl pointer-events-none transition-all duration-1000 ${
          animating ? 'animate-sunburst opacity-100 scale-125' : 'opacity-0 scale-50'
        }`} />

        {/* REVEALED CONTENT INSIDE: GROCERY BASKET (ટોપલી) + BRAND NAME */}
        <div className={`absolute z-10 flex flex-col items-center text-center transition-all duration-700 max-w-xs ${
          animating ? 'animate-title-reveal scale-100' : 'opacity-0 scale-75'
        }`}>
          
          {/* Grocery Basket in Golden Circular Frame - Click to Enter Directly! */}
          <div 
            onClick={handleGuestEnter}
            title="ક્લિક કરીને સીધા મુખ્ય સ્ટોરમાં પ્રવેશ કરો"
            className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-full p-1.5 bg-gradient-to-tr from-amber-400 via-emerald-400 to-yellow-300 shadow-2xl shadow-amber-500/50 mb-3 group cursor-pointer transition-transform hover:scale-105 active:scale-95"
          >
            <div className="w-full h-full rounded-full overflow-hidden border-2 border-amber-300 bg-emerald-950/80 flex items-center justify-center relative">
              <img
                src="/grocery-basket.jpg"
                alt="કરિયાણું અને શાકભાજીની ટોપલી"
                className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500"
                onError={(e) => {
                  // Fallback if image fails to load
                  e.target.style.display = 'none';
                  e.target.parentElement.innerHTML = '<span class="text-5xl">🧺</span>';
                }}
              />
              {/* Badge overlay on basket */}
              <div className="absolute bottom-1 bg-emerald-900/90 border border-amber-300/60 text-amber-300 text-[10px] font-bold px-2 py-0.5 rounded-full shadow-xs">
                તાજું કરિયાણું & શાકભાજી
              </div>
            </div>
          </div>

          {/* Full Brand Name */}
          <div className="px-6 py-1">
            <h1 className="text-3xl sm:text-4xl font-black text-white tracking-normal drop-shadow-lg whitespace-nowrap">
              ગ્રામ ગો (Gram Go)
            </h1>
            <p className="text-xs sm:text-sm text-amber-300 font-bold mt-1 tracking-wide whitespace-nowrap">
              {t.app.tagline}
            </p>
          </div>
        </div>

        {/* ================================================================= */}
        {/* LEFT DOOR (Displays 'ગ્રામ' cleanly without clipping)              */}
        {/* ================================================================= */}
        <div className={`absolute top-0 left-0 w-1/2 h-full z-20 flex items-center justify-end pr-0.5 transition-transform ${
          animating ? 'animate-door-left' : ''
        }`}>
          <div className="w-full h-full bg-gradient-to-br from-emerald-800 via-village-greenDark to-emerald-950 rounded-l-[32px] border-y-2 border-l-2 border-r border-amber-400/40 shadow-2xl flex items-center justify-end relative overflow-hidden">
            
            {/* Left Door Center Ornament Plate */}
            <div className="absolute right-0 top-1/2 -translate-y-1/2 min-w-[85px] sm:min-w-[95px] h-28 border-y-2 border-l-2 border-amber-300/80 rounded-l-full flex items-center justify-end pr-3 bg-emerald-900/90 shadow-md">
              <span className="text-2xl sm:text-3xl font-black text-amber-300 drop-shadow-md whitespace-nowrap">
                ગ્રામ
              </span>
            </div>

            {/* Left Door Carving Trim */}
            <div className="absolute left-3 top-4 bottom-4 w-1.5 bg-amber-400/30 rounded-full" />
            <div className="absolute left-6 top-6 text-amber-400/40 text-[10px] uppercase font-bold tracking-widest rotate-90 origin-left">
              GRAM
            </div>
          </div>
        </div>

        {/* ================================================================= */}
        {/* RIGHT DOOR (Displays 'ગો' cleanly without clipping)                 */}
        {/* ================================================================= */}
        <div className={`absolute top-0 right-0 w-1/2 h-full z-20 flex items-center justify-start pl-0.5 transition-transform ${
          animating ? 'animate-door-right' : ''
        }`}>
          <div className="w-full h-full bg-gradient-to-bl from-emerald-800 via-village-greenDark to-emerald-950 rounded-r-[32px] border-y-2 border-r-2 border-l border-amber-400/40 shadow-2xl flex items-center justify-start relative overflow-hidden">
            
            {/* Right Door Center Ornament Plate */}
            <div className="absolute left-0 top-1/2 -translate-y-1/2 min-w-[75px] sm:min-w-[85px] h-28 border-y-2 border-r-2 border-amber-300/80 rounded-r-full flex items-center justify-start pl-3.5 bg-emerald-900/90 shadow-md">
              <span className="text-2xl sm:text-3xl font-black text-amber-300 drop-shadow-md whitespace-nowrap">
                ગો
              </span>
            </div>

            {/* Right Door Carving Trim */}
            <div className="absolute right-3 top-4 bottom-4 w-1.5 bg-amber-400/30 rounded-full" />
            <div className="absolute right-6 top-6 text-amber-400/40 text-[10px] uppercase font-bold tracking-widest -rotate-90 origin-right">
              GO
            </div>
          </div>
        </div>

      </div>

      {/* Bottom Option Bar */}
      <div className="mt-6 text-center z-20 max-w-md px-4 space-y-3">
        {/* Direct Guest Button */}
        <button
          onClick={handleGuestEnter}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-600 to-village-green hover:from-emerald-500 hover:to-emerald-600 text-white font-black text-xs sm:text-sm py-2.5 px-6 rounded-2xl border border-emerald-400/40 shadow-lg shadow-emerald-900/50 active:scale-95 transition-all"
        >
          <ShoppingBag className="w-4 h-4 text-amber-300" />
          <span>ગ્રાહક તરીકે સીધા બજારમાં પ્રવેશ કરો (મુક્ત ખરીદી)</span>
          <ArrowRight className="w-4 h-4" />
        </button>

        <p className="text-[11px] text-emerald-300/80">
          દરવાજો ખુલી રહ્યો છે • તમામ સામાન એક જ ટોપલીમાં તમારા ઘર આંગણે!
        </p>
      </div>

    </div>
  );
}
