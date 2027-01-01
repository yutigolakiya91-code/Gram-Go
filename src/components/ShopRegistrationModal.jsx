import React, { useState } from 'react';
import { 
  Store, 
  User, 
  Phone, 
  MapPin, 
  Clock, 
  CreditCard, 
  X, 
  AlertCircle, 
  CheckCircle2,
  Layers 
} from 'lucide-react';
import { registerShopInDb } from '../lib/api';

export default function ShopRegistrationModal({ isOpen, onClose, onSuccess }) {
  const [formData, setFormData] = useState({
    shopName: '',
    ownerName: '',
    phone: '',
    category: 'રોજિંદી જરૂરિયાત (કરિયાણું)',
    address: '',
    village: 'કલોલ બજાર (આસપાસના ગામો માટે)',
    openingHours: 'સવારે 8:00 થી રાત્રે 8:30',
    upiId: '',
    gstNumber: '',
  });

  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation: All required details must be filled
    if (!formData.shopName.trim()) {
      setError('કૃપા કરી દુકાનનું પૂરું નામ દાખલ કરો.');
      return;
    }
    if (!formData.ownerName.trim()) {
      setError('કૃપા કરી દુકાનદાર/માલિકનું પૂરું નામ દાખલ કરો.');
      return;
    }
    if (!formData.phone || formData.phone.length < 10) {
      setError('કૃપા કરી ૧૦ અંકનો માન્ય મોબાઇલ નંબર દાખલ કરો.');
      return;
    }
    if (!formData.address.trim()) {
      setError('કૃપા કરી દુકાનનું સરનામું, દુકાન નંબર અને બજારનું નામ દાખલ કરો.');
      return;
    }
    if (!formData.upiId.trim()) {
      setError('ગ્રાહકોના ઓનલાઇન પેમેન્ટ જમા કરવા માટે UPI ID દાખલ કરો.');
      return;
    }

    setError('');
    setIsSubmitting(true);

    // Save registration profile in SQLite DB + localStorage
    const res = await registerShopInDb(formData);
    const savedRecord = res?.shop || {
      ...formData,
      status: 'approved',
      registeredAt: new Date().toISOString(),
    };
    localStorage.setItem('ghardwar_shopkeeper', JSON.stringify(savedRecord));
    setIsSubmitting(false);
    if (onSuccess) onSuccess(savedRecord);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-[28px] max-w-lg w-full p-6 sm:p-7 shadow-2xl border border-rose-200 overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-rose-100 text-village-pink flex items-center justify-center shadow-xs">
              <Store className="w-5 h-5 stroke-[2.3]" />
            </div>
            <div>
              <h3 className="font-extrabold text-slate-900 text-base sm:text-lg">
                દુકાનદાર નોંધણી (Shop Registration)
              </h3>
              <p className="text-xs text-slate-500">
                પોર્ટલમાં પ્રવેશવા માટે દુકાનની વિગતો ભરવી ફરજિયાત છે
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Error message banner */}
        {error && (
          <div className="mt-3 p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-700 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="mt-4 overflow-y-auto space-y-3.5 pr-1 flex-1 text-xs">
          
          {/* Shop Name */}
          <div>
            <label className="font-bold text-slate-700 block mb-1">
              ૧. દુકાનનું પૂરું નામ (Shop Name) *
            </label>
            <input
              type="text"
              name="shopName"
              placeholder="દા.ત. શ્રી રાધે કરિયાણા & પ્રોવિઝન સ્ટોર"
              value={formData.shopName}
              onChange={handleChange}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-village-pink focus:ring-2 focus:ring-pink-100 outline-none transition-all"
              required
            />
          </div>

          {/* Owner Name */}
          <div>
            <label className="font-bold text-slate-700 block mb-1">
              ૨. માલિકનું પૂરું નામ (Owner Name) *
            </label>
            <input
              type="text"
              name="ownerName"
              placeholder="દા.ત. કમલેશભાઈ શાંતિલાલ શાહ"
              value={formData.ownerName}
              onChange={handleChange}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-village-pink outline-none transition-all"
              required
            />
          </div>

          {/* Mobile Phone */}
          <div>
            <label className="font-bold text-slate-700 block mb-1">
              ૩. મોબાઇલ નંબર (ઓર્ડર નોટિફિકેશન માટે) *
            </label>
            <input
              type="tel"
              name="phone"
              maxLength={10}
              placeholder="98250 99887"
              value={formData.phone}
              onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value.replace(/\D/g, '') }))}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-village-pink outline-none font-mono tracking-wider transition-all"
              required
            />
          </div>

          {/* Category */}
          <div>
            <label className="font-bold text-slate-700 block mb-1">
              ૪. મુખ્ય સામાનની કેટેગરી *
            </label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-village-pink font-bold text-slate-700 outline-none"
            >
              <option value="રોજિંદી જરૂરિયાત (કરિયાણું)">રોજિંદી જરૂરિયાત (કરિયાણું & પૂજા સામાન)</option>
              <option value="તાજા શાકભાજી & ફળો">તાજા શાકભાજી & ફળો</option>
              <option value="મેડિકલ સ્ટોર & દવાઓ">મેડિકલ સ્ટોર & દવાઓ</option>
              <option value="ખેડૂત મિત્ર (બિયારણ & ખાતર)">ખેડૂત મિત્ર (બિયારણ & ખાતર)</option>
              <option value="નાસ્તો, ફરસાણ & સ્વીટ્સ">નાસ્તો, ફરસાણ & સ્વીટ્સ</option>
              <option value="વિદ્યાર્થી સાધન & સ્ટેશનરી">વિદ્યાર્થી સાધન & સ્ટેશનરી</option>
            </select>
          </div>

          {/* Shop Address & Market */}
          <div>
            <label className="font-bold text-slate-700 block mb-1">
              ૫. દુકાનનું પૂરું સરનામું (દુકાન નં., બજાર, શહેર/ગામ) *
            </label>
            <textarea
              name="address"
              rows={2}
              placeholder="દુકાન નં. 12, જૂના બસ સ્ટેન્ડ સામે, સ્ટેશન રોડ, કલોલ"
              value={formData.address}
              onChange={handleChange}
              className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-village-pink outline-none resize-none"
              required
            />
          </div>

          {/* Opening Hours */}
          <div>
            <label className="font-bold text-slate-700 block mb-1">
              ૬. દુકાનનો સમય (Opening Hours) *
            </label>
            <input
              type="text"
              name="openingHours"
              placeholder="સવારે 8:00 થી રાત્રે 8:30"
              value={formData.openingHours}
              onChange={handleChange}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-village-pink outline-none"
              required
            />
          </div>

          {/* UPI ID */}
          <div>
            <label className="font-bold text-slate-700 block mb-1">
              ૭. વેચાણના પૈસા જમા કરવા માટે UPI ID (Google Pay / PhonePe) *
            </label>
            <input
              type="text"
              name="upiId"
              placeholder="radhestore@okaxis"
              value={formData.upiId}
              onChange={handleChange}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-village-pink outline-none font-mono"
              required
            />
          </div>

          {/* GST optional */}
          <div>
            <label className="font-bold text-slate-700 block mb-1">
              ૮. GST નંબર / ગુમાસ્તા લાયસન્સ (મરજિયાત)
            </label>
            <input
              type="text"
              name="gstNumber"
              placeholder="24AAAAA0000A1Z5 (જો હોય તો)"
              value={formData.gstNumber}
              onChange={handleChange}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-village-pink outline-none font-mono uppercase"
            />
          </div>

          {/* Submit Button */}
          <div className="pt-3">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full flex items-center justify-center gap-2 bg-village-pink hover:bg-village-pinkHover text-white font-extrabold py-3.5 px-4 rounded-2xl text-xs sm:text-sm transition-all shadow-md active:scale-95 disabled:opacity-50"
            >
              {isSubmitting ? (
                <span>દુકાન ચકાસણી ચાલુ છે...</span>
              ) : (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>દુકાન નોંધાવો & ઓર્ડર પોર્ટલમાં પ્રવેશ કરો</span>
                </>
              )}
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}
