import React from 'react';
import { Phone, Heart, ShieldCheck, Truck, Clock } from 'lucide-react';
import t from '../lib/i18n';

export default function Footer() {
  const footerLinks = t?.footer?.links || [
    { name: 'મુખ્ય બજાર (Store)', path: '/home' },
    { name: 'ગ્રાહક લૉગિન', path: '/login' },
    { name: 'દુકાનદાર પોર્ટલ', path: '/login?role=shopkeeper' },
    { name: 'ડિલિવરી પાર્ટનર', path: '/login?role=delivery' },
  ];

  return (
    <footer className="relative bg-white border-t border-emerald-100 mt-16 pt-12 pb-24 text-slate-600 z-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Value Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pb-10 border-b border-slate-100">
          <div className="flex items-center gap-3 p-3 bg-emerald-50/50 rounded-2xl border border-emerald-100/50">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-slate-800 text-sm">ગામડે પહોંચાડવું</h4>
              <p className="text-xs text-slate-500">સીધા તમારા ઘરના ઓટલે સુધી</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 bg-rose-50/50 rounded-2xl border border-rose-100/50">
            <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-800 flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-slate-800 text-sm">નક્કી કરેલા સમયે</h4>
              <p className="text-xs text-slate-500">સાંજે 5 થી 7 ના સ્લોટમાં ડિલિવરી</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 bg-amber-50/50 rounded-2xl border border-amber-100/50">
            <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-slate-800 text-sm">હાથોહાથ રોકડ (COD)</h4>
              <p className="text-xs text-slate-500">સામાન ચકાસીને પૈસા આપો</p>
            </div>
          </div>
        </div>

        {/* Footer Main Links & Info */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 py-10">
          
          {/* Brand Info */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5">
              <img
                src="/gramgo-logo.jpg"
                alt="Gram Go Logo"
                className="h-11 sm:h-12 w-auto object-contain rounded-xl"
              />
            </div>
            <p className="text-xs sm:text-sm text-slate-600 mt-3 max-w-md leading-relaxed">
              {t?.footer?.aboutText || 'ગ્રામ ગો એ ગ્રામીણ અને અર્ધ-શહેરી વિસ્તારો માટે બનાવેલ ખાસ ક્વિક-ડિલિવરી પ્લેટફોર્મ છે.'}
            </p>
            <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-village-greenDark bg-emerald-50 px-3 py-2 rounded-xl w-fit border border-emerald-200">
              <Phone className="w-4 h-4 text-village-orange" />
              <span>{t?.footer?.whatsappHelp || 'વોટ્સએપ હેલ્પલાઇન: +91 98765 43210'}</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-slate-900 text-sm mb-3">
              {t?.footer?.quickLinks || 'ઝડપી લિંક્સ'}
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              {footerLinks.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.path}
                    className="text-slate-600 hover:text-village-green font-medium transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Area */}
          <div>
            <h4 className="font-bold text-slate-900 text-sm mb-3">
              {t?.footer?.coverageTitle || 'સેવા વિસ્તાર'}
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              {t?.footer?.coverageDesc || 'ગુજરાતના માણસા, કલોલ અને ગાંધીનગર તાલુકાના તમામ ગ્રામીણ વિસ્તારોમાં ડિલિવરી.'}
            </p>
            <div className="mt-3 p-2.5 bg-slate-50 rounded-xl border border-slate-200 text-[11px] text-slate-500">
              <span className="font-semibold text-slate-700 block mb-1">સેવા સમય:</span>
              {t?.footer?.timing || 'રોજ સવારે 7:00 થી રાત્રે 9:00 સુધી'}
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 text-center sm:text-left">
          <p>{t?.footer?.copyright || '© 2026 ગ્રામ ગો (Gram Go). સર્વાધિકાર સુરક્ષિત.'}</p>
          <div className="flex items-center gap-1 text-village-greenDark font-medium">
            <span>{t?.footer?.ruralTag || 'ગુજરાતના ગામડાઓની સમૃદ્ધિ માટે સમર્પિત 🌾'}</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
