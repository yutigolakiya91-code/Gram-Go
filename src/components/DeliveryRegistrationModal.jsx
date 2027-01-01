import React, { useState } from 'react';
import { 
  Bike, 
  User, 
  Phone, 
  MapPin, 
  ShieldCheck, 
  CreditCard, 
  X, 
  AlertCircle, 
  CheckCircle2,
  Sparkles 
} from 'lucide-react';
import { registerDeliveryInDb } from '../lib/api';

export default function DeliveryRegistrationModal({ isOpen, onClose, onSuccess }) {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    vehicleType: 'મોટરસાઇકલ / સ્કૂટર',
    vehicleNumber: '',
    licenseNumber: '',
    assignedVillages: 'વિહાર, અંબોડ, છત્રાલ',
    upiId: '',
    emergencyPhone: '',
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
    if (!formData.fullName.trim()) {
      setError('કૃપા કરી તમારું પૂરું નામ દાખલ કરો.');
      return;
    }
    if (!formData.phone || formData.phone.length < 10) {
      setError('કૃપા કરી ૧૦ અંકનો માન્ય મોબાઇલ નંબર દાખલ કરો.');
      return;
    }
    if (!formData.vehicleNumber.trim()) {
      setError('કૃપા કરી વાહન નંબર દાખલ કરો (દા.ત. GJ-18-BQ-4912).');
      return;
    }
    if (!formData.licenseNumber.trim()) {
      setError('કૃપા કરી તમારો ડ્રાઇવિંગ લાયસન્સ નંબર દાખલ કરો.');
      return;
    }
    if (!formData.upiId.trim()) {
      setError('કમાણી જમા કરવા માટે Google Pay / PhonePe UPI ID દાખલ કરો.');
      return;
    }

    setError('');
    setIsSubmitting(true);

    // Save registration profile in SQLite DB + localStorage
    const res = await registerDeliveryInDb(formData);
    const savedRecord = res?.partner || {
      ...formData,
      status: 'approved',
      registeredAt: new Date().toISOString(),
    };
    localStorage.setItem('ghardwar_delivery_partner', JSON.stringify(savedRecord));
    setIsSubmitting(false);
    if (onSuccess) onSuccess(savedRecord);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-[28px] max-w-lg w-full p-6 sm:p-7 shadow-2xl border border-orange-200 overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-orange-100 text-village-orange flex items-center justify-center shadow-xs">
              <Bike className="w-5 h-5 stroke-[2.3]" />
            </div>
            <div>
              <h3 className="font-extrabold text-slate-900 text-base sm:text-lg">
                ડિલિવરી પાર્ટનર નોંધણી (Registration)
              </h3>
              <p className="text-xs text-slate-500">
                પોર્ટલમાં પ્રવેશવા માટે તમામ વિગતો ભરવી ફરજિયાત છે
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
          
          {/* Full Name */}
          <div>
            <label className="font-bold text-slate-700 block mb-1">
              ૧. તમારું પૂરું નામ (Full Name) *
            </label>
            <input
              type="text"
              name="fullName"
              placeholder="દા.ત. જયેશભાઈ મફતભાઈ ઠાકોર"
              value={formData.fullName}
              onChange={handleChange}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-village-orange focus:ring-2 focus:ring-orange-100 outline-none transition-all"
              required
            />
          </div>

          {/* Mobile Phone */}
          <div>
            <label className="font-bold text-slate-700 block mb-1">
              ૨. મોબાઇલ નંબર (WhatsApp & Call) *
            </label>
            <input
              type="tel"
              name="phone"
              maxLength={10}
              placeholder="98250 12345"
              value={formData.phone}
              onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value.replace(/\D/g, '') }))}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-village-orange focus:ring-2 focus:ring-orange-100 outline-none font-mono tracking-wider transition-all"
              required
            />
          </div>

          {/* Vehicle Type & Number */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="font-bold text-slate-700 block mb-1">
                ૩. વાહન પ્રકાર (Vehicle) *
              </label>
              <select
                name="vehicleType"
                value={formData.vehicleType}
                onChange={handleChange}
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-village-orange font-bold text-slate-700 outline-none"
              >
                <option value="મોટરસાઇકલ / સ્કૂટર">મોટરસાઇકલ / સ્કૂટર (Bike)</option>
                <option value="મોપેડ (Moped)">મોપેડ (Moped)</option>
                <option value="છકડો / ટેમ્પો">છકડો / લોડિંગ ટેમ્પો</option>
              </select>
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1">
                ૪. વાહન નંબર (Vehicle No.) *
              </label>
              <input
                type="text"
                name="vehicleNumber"
                placeholder="GJ-18-BQ-4912"
                value={formData.vehicleNumber}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-village-orange outline-none uppercase font-mono tracking-wider"
                required
              />
            </div>
          </div>

          {/* Driving License Number */}
          <div>
            <label className="font-bold text-slate-700 block mb-1">
              ૫. ડ્રાઇવિંગ લાયસન્સ નંબર (Driving License) *
            </label>
            <input
              type="text"
              name="licenseNumber"
              placeholder="GJ18 20220012345"
              value={formData.licenseNumber}
              onChange={handleChange}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-village-orange outline-none uppercase font-mono"
              required
            />
          </div>

          {/* Assigned Working Villages */}
          <div>
            <label className="font-bold text-slate-700 block mb-1">
              ૬. કયા ગામોમાં ડિલિવરી કરવા માંગો છો? *
            </label>
            <input
              type="text"
              name="assignedVillages"
              placeholder="વિહાર, અંબોડ, છત્રાલ, સેરથા..."
              value={formData.assignedVillages}
              onChange={handleChange}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-village-orange outline-none"
              required
            />
          </div>

          {/* UPI ID for daily payouts */}
          <div>
            <label className="font-bold text-slate-700 block mb-1">
              ૭. કમાણી જમા કરવા માટે UPI ID (Google Pay / PhonePe) *
            </label>
            <input
              type="text"
              name="upiId"
              placeholder="9825012345@okhdfcbank"
              value={formData.upiId}
              onChange={handleChange}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-village-orange outline-none font-mono"
              required
            />
          </div>

          {/* Emergency Phone */}
          <div>
            <label className="font-bold text-slate-700 block mb-1">
              ૮. કટોકટી સંપર્ક નંબર (Emergency Contact)
            </label>
            <input
              type="tel"
              name="emergencyPhone"
              maxLength={10}
              placeholder="ઘરનો કે મિત્રનો મોબાઇલ નંબર"
              value={formData.emergencyPhone}
              onChange={(e) => setFormData(prev => ({ ...prev, emergencyPhone: e.target.value.replace(/\D/g, '') }))}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-village-orange outline-none font-mono"
            />
          </div>

          {/* Submit Button */}
          <div className="pt-3">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full flex items-center justify-center gap-2 bg-village-orange hover:bg-orange-600 text-white font-extrabold py-3.5 px-4 rounded-2xl text-xs sm:text-sm transition-all shadow-md active:scale-95 disabled:opacity-50"
            >
              {isSubmitting ? (
                <span>ચકાસણી ચાલુ છે...</span>
              ) : (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>વિગતો સાચવો & ડિલિવરી પોર્ટલમાં પ્રવેશ કરો</span>
                </>
              )}
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}
