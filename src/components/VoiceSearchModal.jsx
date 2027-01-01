import React, { useState, useEffect } from 'react';
import { Mic, MicOff, X, Sparkles, Volume2 } from 'lucide-react';
import { translations } from '../lib/i18n';

export default function VoiceSearchModal({ isOpen, onClose, onSearch, currentLang = 'gu' }) {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [supported, setSupported] = useState(true);

  const tLang = translations[currentLang] || translations.gu;

  // Common quick village search chips for easy 1-tap voice simulation
  const quickVoiceChips = {
    gu: [
      { label: '🥔 બટાકા', query: 'બટાકા' },
      { label: '🛢️ સીંગતેલ', query: 'તેલ' },
      { label: '🌱 બાજરી બિયારણ', query: 'બિયારણ' },
      { label: '💊 તાવની દવા', query: 'દવા' },
      { label: '🐄 પશુ આહાર / ખોળ', query: 'ખોળ' },
      { label: '🌾 ખાતર', query: 'ખાતર' },
      { label: '🥛 અમૂલ દૂધ', query: 'દૂધ' },
      { label: '☕ વાઘ બકરી ચા', query: 'ચા' },
    ],
    hi: [
      { label: '🥔 आलू', query: 'आलू' },
      { label: '🛢️ तेल', query: 'तेल' },
      { label: '🌱 बाजरा बीज', query: 'बीज' },
      { label: '💊 बुखार दवा', query: 'दवा' },
      { label: '🐄 पशु आहार', query: 'पशु आहार' },
      { label: '🌾 जैविक खाद', query: 'खाद' },
      { label: '🥛 ताजा दूध', query: 'दूध' },
      { label: '☕ चाय', query: 'चाय' },
    ],
    en: [
      { label: '🥔 Potatoes', query: 'potato' },
      { label: '🛢️ Cooking Oil', query: 'oil' },
      { label: '🌱 Crop Seeds', query: 'seeds' },
      { label: '💊 Medicines', query: 'medicine' },
      { label: '🐄 Cattle Feed', query: 'cattle' },
      { label: '🌾 Fertilizer', query: 'fertilizer' },
      { label: '🥛 Fresh Milk', query: 'milk' },
      { label: '☕ Tea', query: 'tea' },
    ],
  }[currentLang] || [];

  useEffect(() => {
    if (!isOpen) {
      setIsListening(false);
      setTranscript('');
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setSupported(false);
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = currentLang === 'gu' ? 'gu-IN' : currentLang === 'hi' ? 'hi-IN' : 'en-IN';

      recognition.onstart = () => {
        setIsListening(true);
      };

      recognition.onresult = (event) => {
        const text = Array.from(event.results)
          .map((r) => r[0].transcript)
          .join('');
        setTranscript(text);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.onerror = () => {
        setIsListening(false);
      };

      recognition.start();

      return () => {
        recognition.stop();
      };
    } catch (e) {
      setIsListening(false);
    }
  }, [isOpen, currentLang]);

  if (!isOpen) return null;

  const handleApplySearch = (queryText) => {
    const finalQuery = queryText || transcript;
    if (finalQuery.trim()) {
      onSearch(finalQuery.trim());
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-[28px] max-w-md w-full p-6 shadow-2xl border border-emerald-100 flex flex-col items-center text-center relative overflow-hidden">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal Title */}
        <div className="flex items-center gap-1.5 text-xs font-bold text-village-orange uppercase tracking-wider mb-2">
          <Sparkles className="w-3.5 h-3.5" />
          <span>{tLang.voice.title}</span>
        </div>

        <h3 className="text-lg font-black text-slate-900">
          તમારે શું જોઈએ છે તે બોલો
        </h3>
        
        <p className="text-xs text-slate-500 mt-1 max-w-xs">
          {tLang.voice.listening}
        </p>

        {/* Animated Microphone Icon with pulsating soundwaves */}
        <div className="relative my-7 flex items-center justify-center">
          {isListening && (
            <>
              <div className="absolute w-28 h-28 rounded-full bg-rose-400/20 animate-ping" />
              <div className="absolute w-24 h-24 rounded-full bg-rose-500/30 animate-pulse" />
            </>
          )}

          <div className={`w-20 h-20 rounded-full flex items-center justify-center shadow-lg transition-transform ${
            isListening 
              ? 'bg-rose-500 text-white scale-110 shadow-rose-300' 
              : 'bg-emerald-600 text-white shadow-emerald-200'
          }`}>
            <Mic className="w-9 h-9 stroke-[2.3]" />
          </div>
        </div>

        {/* Live Recognized Speech Transcript */}
        <div className="w-full min-h-[44px] p-3 bg-slate-50 border border-slate-200 rounded-2xl flex items-center justify-center text-sm font-bold text-slate-800">
          {transcript ? (
            <span className="text-emerald-800">"{transcript}"</span>
          ) : isListening ? (
            <span className="text-rose-600 animate-pulse flex items-center gap-1.5 text-xs">
              <Volume2 className="w-4 h-4 animate-bounce" />
              <span>હમણાં બોલો... અમે સાંભળી રહ્યા છીએ</span>
            </span>
          ) : (
            <span className="text-xs text-slate-400">નીચે આપેલા શબ્દો પર પણ ક્લિક કરી શકો છો:</span>
          )}
        </div>

        {/* Action Button: Search Recognized Text */}
        {transcript && (
          <button
            onClick={() => handleApplySearch(transcript)}
            className="w-full mt-3 bg-village-green hover:bg-village-greenDark text-white py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold shadow-md transition-all active:scale-95"
          >
            શોધો: "{transcript}"
          </button>
        )}

        {/* Quick Voice Chips (Tap to search directly) */}
        <div className="mt-5 pt-4 border-t border-slate-100 w-full">
          <span className="text-[11px] font-bold text-slate-500 block mb-2 text-left">
            ગામમાં સૌથી વધુ બોલાતી વસ્તુઓ (એક ક્લિકે શોધો):
          </span>
          <div className="flex flex-wrap gap-1.5 justify-center">
            {quickVoiceChips.map((chip, idx) => (
              <button
                key={idx}
                onClick={() => handleApplySearch(chip.query)}
                className="text-xs bg-slate-100 hover:bg-emerald-100 text-slate-700 hover:text-village-greenDark font-semibold px-2.5 py-1 rounded-xl border border-slate-200 transition-all active:scale-95"
              >
                {chip.label}
              </button>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
