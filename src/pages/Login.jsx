import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  ShoppingBag,
  ChevronRight,
  Phone,
  Lock,
  CheckCircle2,
  AlertCircle,
  Play,
  Mail,
  LogOut,
  Loader2,
  RefreshCw,
  Info,
  User
} from 'lucide-react';
import GrassSilhouette from '../components/GrassSilhouette';
import DeliveryRegistrationModal from '../components/DeliveryRegistrationModal';
import ShopRegistrationModal from '../components/ShopRegistrationModal';
import { logAuthSessionInDb } from '../lib/api';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

function formatE164IndianPhone(raw) {
  const trimmed = (raw || '').trim();
  if (trimmed.startsWith('+')) {
    return '+' + trimmed.slice(1).replace(/\D/g, '');
  }
  const digits = trimmed.replace(/\D/g, '').replace(/^0+/, '');
  if (digits.length === 10) return `+91${digits}`;
  if (digits.length === 12 && digits.startsWith('91')) return `+${digits}`;
  return digits ? `+${digits}` : '';
}

export default function Login({ onReplaySplash }) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const defaultRole = searchParams.get('role') || 'customer';

  const [selectedRole, setSelectedRole] = useState(defaultRole);
  const [authMode, setAuthMode] = useState('phone_otp'); // 'phone_otp' | 'email_otp' | 'password'

  // Mobile Phone OTP State
  const [phone, setPhone] = useState('');
  const [phoneOtpSent, setPhoneOtpSent] = useState(false);
  const [phoneOtp, setPhoneOtp] = useState('');
  const [phoneNeedsProviderSetup, setPhoneNeedsProviderSetup] = useState(false);

  // Email OTP State
  const [otpEmail, setOtpEmail] = useState('');
  const [emailOtpSent, setEmailOtpSent] = useState(false);
  const [emailOtp, setEmailOtp] = useState('');

  // Email + Password Auth & Signup 6-Digit OTP Verification State
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const [signupOtpPending, setSignupOtpPending] = useState(false);
  const [signupOtp, setSignupOtp] = useState('');

  // Shared Feedback, Cooldown & Session State
  const [resendCooldown, setResendCooldown] = useState(0);
  const [authLoading, setAuthLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [activeUser, setActiveUser] = useState(null);

  // Modals for mandatory role registration
  const [isDeliveryModalOpen, setIsDeliveryModalOpen] = useState(false);
  const [isShopModalOpen, setIsShopModalOpen] = useState(false);

  useEffect(() => {
    if (!isSupabaseConfigured()) return;
    supabase.auth.getSession().then(({ data }) => {
      const u = data?.session?.user;
      if (u && (u.email_confirmed_at || u.phone_confirmed_at || u.confirmed_at)) {
        setActiveUser(u);
      } else {
        setActiveUser(null);
      }
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      const u = session?.user;
      if (u && (u.email_confirmed_at || u.phone_confirmed_at || u.confirmed_at)) {
        setActiveUser(u);
      } else {
        setActiveUser(null);
      }
    });
    return () => {
      sub?.subscription?.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (resendCooldown <= 0) return;
    const tId = setInterval(() => {
      setResendCooldown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(tId);
  }, [resendCooldown]);

  const handleDeliveryClick = () => {
    const isRegistered = localStorage.getItem('ghardwar_delivery_partner');
    if (!isRegistered) setIsDeliveryModalOpen(true);
    else navigate('/delivery');
  };

  const handleShopkeeperClick = () => {
    const isRegistered = localStorage.getItem('ghardwar_shopkeeper');
    if (!isRegistered) setIsShopModalOpen(true);
    else navigate('/shop');
  };

  const redirectByRole = (role) => {
    if (role === 'customer') navigate('/home');
    else if (role === 'delivery') handleDeliveryClick();
    else if (role === 'shopkeeper') handleShopkeeperClick();
    else if (role === 'admin') navigate('/admin');
  };

  const switchMode = (mode) => {
    setAuthMode(mode);
    setError('');
    setSuccessMsg('');
    setPhoneNeedsProviderSetup(false);
    setSignupOtpPending(false);
  };

  // 1. REAL MOBILE NUMBER SMS OTP (via Supabase signInWithOtp + verifyOtp)
  const handleSendPhoneOtp = async (e) => {
    e?.preventDefault();
    setError('');
    setSuccessMsg('');
    setPhoneNeedsProviderSetup(false);

    const e164Phone = formatE164IndianPhone(phone);
    if (!/^\+\d{10,14}$/.test(e164Phone)) {
      setError('કૃપા કરી માન્ય ૧૦ અંકનો મોબાઇલ નંબર દાખલ કરો (દા.ત. 9825099887).');
      return;
    }

    if (!isSupabaseConfigured()) {
      setError('Supabase કનેક્શન સેટ નથી.');
      return;
    }

    setAuthLoading(true);
    try {
      const { error: otpErr } = await supabase.auth.signInWithOtp({
        phone: e164Phone,
        options: {
          shouldCreateUser: true,
          data: { role: selectedRole },
        },
      });

      if (otpErr) {
        const msg = (otpErr.message || '').toLowerCase();
        if (
          msg.includes('phone') ||
          msg.includes('sms') ||
          msg.includes('provider') ||
          msg.includes('disabled')
        ) {
          setPhoneNeedsProviderSetup(true);
          setError(
            'Supabase માં Real SMS (Twilio / MSG91) હજી એક્ટિવેટ નથી — નીચેની સેટિંગ પૂરી કરો અથવા હાલ "ઈમેલ OTP" થી અસલ OTP મેળવો.'
          );
        } else if (msg.includes('rate') || otpErr.status === 429) {
          setError('થોડી રાહ જુઓ — ૬૦ સેકન્ડ પછી ફરી OTP મોકલી શકાશે.');
        } else {
          setError(otpErr.message || 'મોબાઇલ પર OTP મોકલવામાં નિષ્ફળ રહ્યું.');
        }
      } else {
        setPhoneOtpSent(true);
        setResendCooldown(60);
        setSuccessMsg(`✓ તમારા મોબાઇલ (${e164Phone}) પર અસલ 6-અંકનો SMS OTP મોકલાઈ ગયો છે!`);
      }
    } catch {
      setError('નેટવર્ક સમસ્યા — કૃપા કરી ફરી પ્રયાસ કરો.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleVerifyPhoneOtp = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');
    const cleanOtp = phoneOtp.replace(/\D/g, '').trim();
    if (cleanOtp.length < 6) {
      setError('મોબાઇલ SMS માં આવેલો પૂરો 6 અંકનો OTP દાખલ કરો.');
      return;
    }
    const e164Phone = formatE164IndianPhone(phone);

    setAuthLoading(true);
    try {
      const { data, error: verErr } = await supabase.auth.verifyOtp({
        phone: e164Phone,
        token: cleanOtp,
        type: 'sms',
      });

      if (verErr) {
        setError('OTP ખોટો છે અથવા સમય પૂરો થઈ ગયો છે. કૃપા કરી ફરી ચકાસો.');
      } else {
        if (data?.user) setActiveUser(data.user);
        await logAuthSessionInDb(selectedRole, e164Phone);
        setSuccessMsg('✓ મોબાઇલ OTP ચકાસણી સફળ! તમને અંદર લઈ જઈ રહ્યા છીએ...');
        setTimeout(() => redirectByRole(selectedRole), 600);
      }
    } catch {
      setError('ચકાસણી દરમિયાન નેટવર્ક સમસ્યા આવી.');
    } finally {
      setAuthLoading(false);
    }
  };

  // 2. REAL EMAIL OTP (via Supabase signInWithOtp({ email }) + verifyOtp({ type: 'email' }))
  const handleSendEmailOtp = async (e) => {
    e?.preventDefault();
    setError('');
    setSuccessMsg('');

    const cleanEmail = otpEmail.trim().toLowerCase();
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError('કૃપા કરી માન્ય ઈમેલ એડ્રેસ દાખલ કરો (દા.ત. name@gmail.com).');
      return;
    }

    if (!isSupabaseConfigured()) {
      setError('Supabase કનેક્શન સેટ નથી.');
      return;
    }

    setAuthLoading(true);
    try {
      const { error: otpErr } = await supabase.auth.signInWithOtp({
        email: cleanEmail,
        options: {
          shouldCreateUser: true,
          emailRedirectTo: `${window.location.origin}/home`,
          data: { role: selectedRole },
        },
      });

      if (otpErr) {
        const msg = (otpErr.message || '').toLowerCase();
        if (msg.includes('rate') || otpErr.status === 429) {
          setError('થોડી રાહ જુઓ — ૬૦ સેકન્ડ પછી ફરી ઈમેલ OTP મોકલી શકાશે.');
        } else {
          setError(otpErr.message || 'ઈમેલ પર OTP મોકલવામાં સમસ્યા આવી.');
        }
      } else {
        setEmailOtpSent(true);
        setResendCooldown(60);
        setSuccessMsg(
          `✓ ${cleanEmail} પર રિયલ વેરિફિકેશન ઈમેલ મોકલાઈ ગયો છે! તમારા Gmail માં આવેલી "Sign in" લિંક પર ક્લિક કરીને સીધું લૉગિન કરો (અથવા 6-અંકનો કોડ હોય તો નીચે નાખો).`
        );
      }
    } catch {
      setError('નેટવર્ક સમસ્યા — ફરી પ્રયાસ કરો.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleVerifyEmailOtp = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    const cleanEmail = otpEmail.trim().toLowerCase();
    const cleanOtp = emailOtp.replace(/\s+/g, '').trim();
    if (cleanOtp.length < 6) {
      setError('ઈમેલમાં આવેલો 6 અંકનો (અથવા પૂરો) OTP કોડ દાખલ કરો.');
      return;
    }

    setAuthLoading(true);
    try {
      let { data, error: verErr } = await supabase.auth.verifyOtp({
        email: cleanEmail,
        token: cleanOtp,
        type: 'email',
      });

      // Fallback for brand-new user signup tokens depending on Supabase template settings
      if (verErr) {
        const retry = await supabase.auth.verifyOtp({
          email: cleanEmail,
          token: cleanOtp,
          type: 'signup',
        });
        data = retry.data;
        verErr = retry.error;
      }

      if (verErr) {
        setError(
          'કોડ ખોટો છે અથવા એક્સપાયર થયો છે. (નોંધ: જો ઈમેલમાં લિંક આવી હોય તો સીધી લિંક પર ક્લિક કરી શકો છો, અથવા Template માં {{ .Token }} ઉમેરો.)'
        );
      } else {
        if (data?.user) setActiveUser(data.user);
        await logAuthSessionInDb(selectedRole, cleanEmail);
        setSuccessMsg('✓ ઈમેલ OTP ચકાસણી સફળ! તમને અંદર લઈ જઈ રહ્યા છીએ...');
        setTimeout(() => redirectByRole(selectedRole), 600);
      }
    } catch {
      setError('ચકાસણી દરમિયાન નેટવર્ક સમસ્યા આવી.');
    } finally {
      setAuthLoading(false);
    }
  };

  // 3. EMAIL + PASSWORD SIGNUP (WITH 6-DIGIT EMAIL OTP) & SIGN IN
  const handleSupabaseAuth = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    const cleanEmail = email.trim().toLowerCase();
    const cleanName = fullName.trim();

    if (isSignUp && cleanName.length < 2) {
      setError('કૃપા કરી તમારું પૂરું નામ દાખલ કરો.');
      return;
    }
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError('કૃપા કરી માન્ય ઈમેલ એડ્રેસ દાખલ કરો.');
      return;
    }
    if (!password || password.length < 6) {
      setError('કૃપા કરી ઓછામાં ઓછા 6 અક્ષરનો પાસવર્ડ દાખલ કરો.');
      return;
    }
    if (!isSupabaseConfigured()) {
      setError('Supabase કનેક્શન સેટ નથી.');
      return;
    }

    setAuthLoading(true);
    try {
      if (isSignUp) {
        const res = await supabase.auth.signUp({
          email: cleanEmail,
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/home`,
            data: { full_name: cleanName, role: selectedRole },
          },
        });

        if (res.error) {
          const msg = (res.error.message || '').toLowerCase();
          if (msg.includes('rate') || res.error.status === 429) {
            setError('થોડી રાહ જુઓ — ૬૦ સેકન્ડ પછી ફરી OTP મોકલી શકાશે.');
          } else {
            setError(res.error.message || 'નવું ખાતું બનાવવામાં સમસ્યા આવી.');
          }
          return;
        }

        const user = res.data?.user;
        const isConfirmed = Boolean(user?.email_confirmed_at || user?.confirmed_at);

        // Supabase returns empty identities if confirmed account already exists
        if (user && Array.isArray(user.identities) && user.identities.length === 0) {
          setError('આ ઈમેલ પહેલેથી રજિસ્ટર થયેલું છે. કૃપા કરી પાસવર્ડ વડે લૉગિન કરો.');
          return;
        }

        if (!res.data?.session || !isConfirmed) {
          // Enforce email verification via 6-digit OTP before granting access
          setActiveUser(null);
          setSignupOtpPending(true);
          setSignupOtp('');
          setResendCooldown(60);
          setSuccessMsg(
            `✓ ${cleanEmail} પર 6 અંકનો વેરિફિકેશન OTP મોકલાયો છે! ખાતું ચાલુ કરવા નીચે OTP દાખલ કરો.`
          );
          return;
        }

        setActiveUser(user);
        await logAuthSessionInDb(selectedRole, cleanEmail);
        setSuccessMsg('✓ ખાતું સફળતાપૂર્વક બની ગયું! આગળ વધી રહ્યા છીએ...');
        setTimeout(() => redirectByRole(selectedRole), 600);
      } else {
        const res = await supabase.auth.signInWithPassword({
          email: cleanEmail,
          password,
        });

        if (res.error) {
          const msg = (res.error.message || '').toLowerCase();
          if (msg.includes('email not confirmed')) {
            await supabase.auth.resend({
              type: 'signup',
              email: cleanEmail,
              options: { emailRedirectTo: `${window.location.origin}/home` },
            });
            setActiveUser(null);
            setIsSignUp(true);
            setSignupOtpPending(true);
            setSignupOtp('');
            setResendCooldown(60);
            setError('તમારું ઈમેલ હજી વેરિફાય થયું નથી! અમે ફરી 6-અંકનો OTP મોકલ્યો છે — નીચે ચકાસો.');
          } else {
            setError(res.error.message || 'ઈમેલ અથવા પાસવર્ડ ખોટો છે.');
          }
          return;
        }

        const user = res.data?.user;
        if (!user || (!user.email_confirmed_at && !user.confirmed_at)) {
          await supabase.auth.signOut();
          setActiveUser(null);
          setError('કૃપા કરી પહેલા ઈમેલ વેરિફિકેશન પૂર્ણ કરો.');
          return;
        }

        setActiveUser(user);
        await logAuthSessionInDb(selectedRole, cleanEmail);
        setSuccessMsg('✓ લૉગિન સફળ રહ્યું! આગળ વધી રહ્યા છીએ...');
        setTimeout(() => redirectByRole(selectedRole), 600);
      }
    } catch {
      setError('નેટવર્ક સમસ્યા — ફરી પ્રયાસ કરો.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleVerifySignupOtp = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    const cleanEmail = email.trim().toLowerCase();
    const cleanOtp = signupOtp.replace(/\D/g, '').trim();
    if (cleanOtp.length !== 6) {
      setError('ઈમેલમાં આવેલો પૂરો 6 અંકનો OTP કોડ દાખલ કરો.');
      return;
    }

    setAuthLoading(true);
    try {
      const { data, error: verErr } = await supabase.auth.verifyOtp({
        email: cleanEmail,
        token: cleanOtp,
        type: 'signup',
      });

      if (verErr || !data?.session || !data?.user) {
        setError('OTP ખોટો છે અથવા સમય પૂરો થઈ ગયો છે. કૃપા કરી ફરી ચકાસો અથવા Resend દબાવો.');
        return;
      }

      setActiveUser(data.user);
      setSignupOtpPending(false);
      await logAuthSessionInDb(selectedRole, cleanEmail);
      setSuccessMsg('✓ ઈમેલ વેરિફિકેશન સફળ! તમારું Gram Go ખાતું ચાલુ થઈ ગયું છે...');
      setTimeout(() => redirectByRole(selectedRole), 700);
    } catch {
      setError('ચકાસણી દરમિયાન નેટવર્ક સમસ્યા આવી.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleResendSignupOtp = async () => {
    setError('');
    setSuccessMsg('');
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail) return;

    setAuthLoading(true);
    try {
      const { error: resendErr } = await supabase.auth.resend({
        type: 'signup',
        email: cleanEmail,
        options: { emailRedirectTo: `${window.location.origin}/home` },
      });
      if (resendErr) {
        setError(resendErr.message || 'OTP ફરી મોકલવામાં સમસ્યા આવી.');
      } else {
        setResendCooldown(60);
        setSuccessMsg(`✓ ${cleanEmail} પર નવો 6 અંકનો OTP ફરી મોકલાયો છે!`);
      }
    } catch {
      setError('નેટવર્ક સમસ્યા — ફરી પ્રયાસ કરો.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    setActiveUser(null);
    setSuccessMsg('તમે સફળતાપૂર્વક લૉગઆઉટ થયા છો.');
  };

  const roles = [
    {
      id: 'customer',
      title: '૧. ગ્રાહક એપ્લિકેશન (Customer App)',
      desc: '૨૪ કેટેગરીઝ, ૧૫-મિનિટ ડિલિવરી & સીધા મુખ્ય સ્ટોરમાં પ્રવેશ',
      icon: '🛒',
      borderHover: 'hover:border-emerald-500 hover:bg-emerald-50/40',
      directAction: () => navigate('/home'),
      actionLabel: 'મુખ્ય સ્ટોરમાં જાઓ',
    },
    {
      id: 'shopkeeper',
      title: '૨. દુકાનદાર પેનલ (Shopkeeper Panel)',
      desc: 'ઓર્ડર પેકિંગ, સ્ટોક કંટ્રોલ (નોંધણી વિગતો ભર્યા પછી જ પ્રવેશ)',
      icon: '🏪',
      borderHover: 'hover:border-rose-500 hover:bg-rose-50/40',
      directAction: () => handleShopkeeperClick(),
      actionLabel: 'દુકાન પોર્ટલ',
    },
    {
      id: 'delivery',
      title: '૩. ડિલિવરી પાર્ટનર એપ (Delivery Partner)',
      desc: 'પિકઅપ/ડ્રોપ રૂટ, COD કેશ વોલ્ટ (વિગતો ભર્યા પછી જ પ્રવેશ)',
      icon: '🛵',
      borderHover: 'hover:border-orange-500 hover:bg-orange-50/40',
      directAction: () => handleDeliveryClick(),
      actionLabel: 'ડિલિવરી પોર્ટલ',
    },
    {
      id: 'admin',
      title: '૪. સુપર એડમિન ડેશબોર્ડ (Super Admin)',
      desc: '૭ મોડ્યુલ્સ, GMV એનાલિટિક્સ, ગામડાં KYC & કૂપન્સ',
      icon: '👑',
      borderHover: 'hover:border-amber-500 hover:bg-amber-50/40',
      directAction: () => navigate('/admin'),
      actionLabel: 'એડમિન પેનલ',
    },
  ];

  return (
    <div className="min-h-screen bg-village-bg flex flex-col items-center justify-center p-4 relative font-gujarati selection:bg-pink-100 selection:text-pink-700 pb-16">
      {/* Top Controls */}
      <div className="w-full max-w-md mb-3 flex items-center justify-between z-20">
        {onReplaySplash && (
          <button
            onClick={onReplaySplash}
            className="flex items-center gap-1.5 text-xs font-bold text-emerald-800 hover:text-emerald-950 bg-emerald-100/80 hover:bg-emerald-200 px-3.5 py-1.5 rounded-full border border-emerald-300 shadow-2xs transition-all active:scale-95 cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 text-village-orange fill-village-orange" />
            <span>લોગો એનિમેશન જુઓ</span>
          </button>
        )}

        <span className="text-[11px] font-bold text-emerald-800 bg-white border border-emerald-200 px-3 py-1 rounded-full shadow-2xs ml-auto">
          રિયલ OTP લૉગિન પોર્ટલ
        </span>
      </div>

      {/* Main Login Card */}
      <div className="w-full max-w-md bg-white rounded-[28px] shadow-xl border border-emerald-100/90 p-6 sm:p-7 space-y-5 relative z-10">
        {/* Brand Header */}
        <div className="text-center space-y-1.5">
          <img
            src="/gramgo-logo.jpg"
            alt="Gram Go - Order Track Enjoy"
            className="h-16 sm:h-20 w-auto mx-auto object-contain rounded-2xl mb-1"
          />
          <h1 className="text-2xl font-black text-village-greenDark tracking-tight">
            Gram Go (ગ્રામ ગો)
          </h1>
          <p className="text-xs text-slate-500 font-semibold">
            “તમારા દરવાજે, તમારા ગામમાં” • Delivering to Your Doorstep
          </p>
        </div>

        {/* REAL MOBILE OTP + EMAIL OTP + PASSWORD AUTH SECTION */}
        <div className="p-4 rounded-2xl bg-slate-50/80 border border-emerald-200 space-y-3">
          {/* 3 Auth Tabs */}
          <div className="grid grid-cols-3 gap-1 bg-slate-200/70 p-1 rounded-xl">
            <button
              type="button"
              onClick={() => switchMode('phone_otp')}
              className={`py-1.5 px-1 rounded-lg text-[11px] font-black transition-all cursor-pointer ${
                authMode === 'phone_otp' ? 'bg-white text-village-greenDark shadow-2xs' : 'text-slate-600'
              }`}
            >
              📱 મોબાઇલ OTP
            </button>
            <button
              type="button"
              onClick={() => switchMode('email_otp')}
              className={`py-1.5 px-1 rounded-lg text-[11px] font-black transition-all cursor-pointer ${
                authMode === 'email_otp' ? 'bg-white text-village-greenDark shadow-2xs' : 'text-slate-600'
              }`}
            >
              📧 ઈમેલ OTP
            </button>
            <button
              type="button"
              onClick={() => switchMode('password')}
              className={`py-1.5 px-1 rounded-lg text-[11px] font-black transition-all cursor-pointer ${
                authMode === 'password' ? 'bg-white text-village-greenDark shadow-2xs' : 'text-slate-600'
              }`}
            >
              🔐 પાસવર્ડ
            </button>
          </div>

          {/* Active Verified User Banner */}
          {activeUser && (
            <div className="p-2.5 bg-emerald-100/80 border border-emerald-300 rounded-xl flex items-center justify-between gap-2 text-xs">
              <div className="truncate">
                <span className="font-black text-emerald-950 block">✓ વેરિફાઇડ ખાતું (Active):</span>
                <span className="text-[11px] text-emerald-800 font-bold">
                  {activeUser.phone || activeUser.email}
                </span>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => redirectByRole(selectedRole)}
                  className="px-2.5 py-1 bg-emerald-700 text-white rounded-lg text-[11px] font-black cursor-pointer"
                >
                  આગળ વધો →
                </button>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="p-1.5 bg-white border border-rose-200 text-rose-700 rounded-lg cursor-pointer"
                  title="લૉગઆઉટ"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

          {/* Error & Success Alerts */}
          {error && (
            <div className="p-2.5 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-700 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {successMsg && (
            <div className="p-2.5 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-800 flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{successMsg}</span>
            </div>
          )}

          {/* Phone SMS Provider Setup Hint (shown cleanly ONLY when Supabase reports Phone SMS disabled) */}
          {phoneNeedsProviderSetup && (
            <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-[11px] text-amber-950 space-y-2">
              <div className="flex items-center gap-1.5 font-black">
                <Info className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                <span>ફોન પર રિયલ SMS OTP ચાલુ કરવા માટે:</span>
              </div>
              <ol className="list-decimal pl-4 space-y-0.5 text-amber-900">
                <li>Supabase Dashboard → <strong>Authentication → Providers → Phone</strong> ખોલો.</li>
                <li>Phone Sign-in <strong>Enable</strong> કરી <strong>Twilio / MSG91</strong> નો SID & Token નાખો.</li>
              </ol>
              <button
                type="button"
                onClick={() => switchMode('email_otp')}
                className="w-full py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-black text-[11px] cursor-pointer"
              >
                અત્યારે ઈમેલ પર રિયલ OTP મેળવી લૉગિન કરો →
              </button>
            </div>
          )}

          {/* Role selector */}
          <div className="flex items-center gap-2 text-xs">
            <span className="text-slate-500 text-[11px] font-semibold">ભૂમિકા:</span>
            <select
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value)}
              className="flex-1 px-3 py-1.5 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-700 focus:outline-none focus:border-emerald-500"
            >
              <option value="customer">ગ્રાહક (Customer)</option>
              <option value="delivery">ડિલિવરી બોય (Delivery Partner)</option>
              <option value="shopkeeper">દુકાનદાર (Shopkeeper)</option>
              <option value="admin">સુપર એડમિન (Super Admin)</option>
            </select>
          </div>

          {/* TAB 1: REAL MOBILE PHONE OTP */}
          {authMode === 'phone_otp' &&
            (!phoneOtpSent ? (
              <form onSubmit={handleSendPhoneOtp} className="space-y-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="px-2.5 py-2 bg-emerald-50 border border-emerald-200 rounded-xl text-xs font-black text-emerald-800 shrink-0">
                    🇮🇳 +91
                  </span>
                  <div className="relative flex-1">
                    <input
                      type="tel"
                      placeholder="10 અંકનો મોબાઇલ નંબર"
                      maxLength={10}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                      className="w-full pl-8 pr-3 py-2 text-xs rounded-xl bg-white border border-slate-300 focus:outline-none focus:border-emerald-600 font-mono tracking-wider"
                      required
                    />
                    <Phone className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={authLoading}
                  className="w-full py-2.5 bg-village-green hover:bg-village-greenDark text-white rounded-xl text-xs font-black shadow-xs transition active:scale-95 flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-60"
                >
                  {authLoading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  <span>મોબાઇલ પર અસલ OTP મોકલો</span>
                </button>
              </form>
            ) : (
              <form onSubmit={handleVerifyPhoneOtp} className="space-y-2.5 animate-in fade-in">
                <div className="relative">
                  <input
                    type="text"
                    inputMode="numeric"
                    placeholder="SMS માં આવેલો 6 અંકનો OTP"
                    maxLength={6}
                    value={phoneOtp}
                    onChange={(e) => setPhoneOtp(e.target.value.replace(/\D/g, ''))}
                    className="w-full pl-8 pr-3 py-2.5 text-sm rounded-xl bg-white border-2 border-emerald-400 focus:outline-none font-mono tracking-widest text-center font-black"
                    autoFocus
                    required
                  />
                  <Lock className="w-3.5 h-3.5 text-emerald-600 absolute left-2.5 top-3" />
                </div>
                <button
                  type="submit"
                  disabled={authLoading}
                  className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-black shadow-xs transition flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-60"
                >
                  {authLoading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  <span>OTP ચકાસી લૉગિન કરો</span>
                </button>
                <div className="flex items-center justify-between text-[11px] pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setPhoneOtpSent(false);
                      setPhoneOtp('');
                      setError('');
                      setSuccessMsg('');
                    }}
                    className="text-slate-500 hover:underline cursor-pointer"
                  >
                    નંબર બદલો
                  </button>
                  <button
                    type="button"
                    disabled={resendCooldown > 0 || authLoading}
                    onClick={handleSendPhoneOtp}
                    className="text-emerald-700 font-bold hover:underline flex items-center gap-1 disabled:opacity-50 cursor-pointer"
                  >
                    <RefreshCw className="w-3 h-3" />
                    <span>{resendCooldown > 0 ? `ફરી મોકલો (${resendCooldown}s)` : 'ફરી OTP મોકલો'}</span>
                  </button>
                </div>
              </form>
            ))}

          {/* TAB 2: REAL EMAIL 6-DIGIT OTP */}
          {authMode === 'email_otp' &&
            (!emailOtpSent ? (
              <form onSubmit={handleSendEmailOtp} className="space-y-2.5">
                <div className="relative">
                  <input
                    type="email"
                    placeholder="તમારું ઈમેલ (દા.ત. ramesh@gmail.com)"
                    value={otpEmail}
                    onChange={(e) => setOtpEmail(e.target.value)}
                    className="w-full pl-8 pr-3 py-2 text-xs rounded-xl bg-white border border-slate-300 focus:outline-none focus:border-emerald-600"
                    required
                  />
                  <Mail className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
                </div>
                <button
                  type="submit"
                  disabled={authLoading}
                  className="w-full py-2.5 bg-village-green hover:bg-village-greenDark text-white rounded-xl text-xs font-black shadow-xs transition active:scale-95 flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-60"
                >
                  {authLoading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  <span>ઈમેલ પર અસલ OTP મોકલો</span>
                </button>
              </form>
            ) : (
              <form onSubmit={handleVerifyEmailOtp} className="space-y-2.5 animate-in fade-in">
                <div className="relative">
                  <input
                    type="text"
                    inputMode="numeric"
                    placeholder="ઈમેલમાં આવેલો 6 અંકનો OTP કોડ"
                    maxLength={8}
                    value={emailOtp}
                    onChange={(e) => setEmailOtp(e.target.value.replace(/\s+/g, ''))}
                    className="w-full pl-8 pr-3 py-2.5 text-sm rounded-xl bg-white border-2 border-emerald-400 focus:outline-none font-mono tracking-widest text-center font-black"
                    autoFocus
                    required
                  />
                  <Lock className="w-3.5 h-3.5 text-emerald-600 absolute left-2.5 top-3" />
                </div>
                <button
                  type="submit"
                  disabled={authLoading}
                  className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-black shadow-xs transition flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-60"
                >
                  {authLoading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  <span>ઈમેલ OTP ચકાસી લૉગિન કરો</span>
                </button>
                <div className="flex items-center justify-between text-[11px] pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setEmailOtpSent(false);
                      setEmailOtp('');
                      setError('');
                      setSuccessMsg('');
                    }}
                    className="text-slate-500 hover:underline cursor-pointer"
                  >
                    ઈમેલ બદલો
                  </button>
                  <button
                    type="button"
                    disabled={resendCooldown > 0 || authLoading}
                    onClick={handleSendEmailOtp}
                    className="text-emerald-700 font-bold hover:underline flex items-center gap-1 disabled:opacity-50 cursor-pointer"
                  >
                    <RefreshCw className="w-3 h-3" />
                    <span>{resendCooldown > 0 ? `ફરી મોકલો (${resendCooldown}s)` : 'ફરી OTP મોકલો'}</span>
                  </button>
                </div>
              </form>
            ))}

          {/* TAB 3: EMAIL + PASSWORD (SIGN UP WITH 6-DIGIT OTP VERIFICATION & SIGN IN) */}
          {authMode === 'password' &&
            (signupOtpPending ? (
              <form onSubmit={handleVerifySignupOtp} className="space-y-2.5 animate-in fade-in">
                <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-[11px] text-emerald-900">
                  <span className="font-black block">📧 ઈમેલ OTP ચકાસણી (Email Verification)</span>
                  <span className="text-emerald-700">
                    <strong>{email.trim().toLowerCase()}</strong> પર મોકલેલો 6 અંકનો કોડ નીચે દાખલ કરો:
                  </span>
                </div>
                <div className="relative">
                  <input
                    type="text"
                    inputMode="numeric"
                    placeholder="6 અંકનો OTP કોડ (દા.ત. 482910)"
                    maxLength={6}
                    value={signupOtp}
                    onChange={(e) => setSignupOtp(e.target.value.replace(/\D/g, ''))}
                    className="w-full pl-8 pr-3 py-2.5 text-sm rounded-xl bg-white border-2 border-emerald-400 focus:outline-none font-mono tracking-widest text-center font-black"
                    autoFocus
                    required
                  />
                  <Lock className="w-3.5 h-3.5 text-emerald-600 absolute left-2.5 top-3" />
                </div>
                <button
                  type="submit"
                  disabled={authLoading}
                  className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-black shadow-xs transition flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-60"
                >
                  {authLoading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  <span>OTP ચકાસી ખાતું સક્રિય કરો (Verify)</span>
                </button>
                <div className="flex items-center justify-between text-[11px] pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setSignupOtpPending(false);
                      setSignupOtp('');
                      setError('');
                      setSuccessMsg('');
                    }}
                    className="text-slate-500 hover:underline cursor-pointer"
                  >
                    વિગતો બદલો
                  </button>
                  <button
                    type="button"
                    disabled={resendCooldown > 0 || authLoading}
                    onClick={handleResendSignupOtp}
                    className="text-emerald-700 font-bold hover:underline flex items-center gap-1 disabled:opacity-50 cursor-pointer"
                  >
                    <RefreshCw className="w-3 h-3" />
                    <span>{resendCooldown > 0 ? `ફરી મોકલો (${resendCooldown}s)` : 'ફરી OTP મોકલો (Resend)'}</span>
                  </button>
                </div>
              </form>
            ) : (
              <form onSubmit={handleSupabaseAuth} className="space-y-2 animate-in fade-in">
                {isSignUp && (
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="તમારું પૂરું નામ (Full Name)"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full pl-8 pr-3 py-2 text-xs rounded-xl bg-white border border-slate-300 focus:outline-none focus:border-emerald-600"
                      required
                    />
                    <User className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
                  </div>
                )}
                <div className="relative">
                  <input
                    type="email"
                    placeholder="તમારું ઈમેલ (દા.ત. ramesh@gmail.com)"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-8 pr-3 py-2 text-xs rounded-xl bg-white border border-slate-300 focus:outline-none focus:border-emerald-600"
                    required
                  />
                  <Mail className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
                </div>
                <div className="relative">
                  <input
                    type="password"
                    placeholder="પાસવર્ડ (ઓછામાં ઓછા 6 અક્ષર)"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-8 pr-3 py-2 text-xs rounded-xl bg-white border border-slate-300 focus:outline-none focus:border-emerald-600"
                    required
                  />
                  <Lock className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
                </div>
                <button
                  type="submit"
                  disabled={authLoading}
                  className="w-full py-2.5 bg-village-green hover:bg-village-greenDark text-white rounded-xl text-xs font-black shadow-xs transition flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-60"
                >
                  {authLoading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  <span>
                    {authLoading
                      ? 'પ્રક્રિયા ચાલુ છે...'
                      : isSignUp
                      ? 'સાઇન અપ કરો & ઈમેલ OTP મેળવો'
                      : 'પાસવર્ડ વડે લૉગિન કરો'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsSignUp((v) => !v);
                    setError('');
                    setSuccessMsg('');
                    setSignupOtpPending(false);
                  }}
                  className="text-[11px] font-bold text-village-orange hover:underline block text-center w-full cursor-pointer"
                >
                  {isSignUp ? 'પહેલેથી ખાતું છે? લૉગિન કરો' : 'નવું ખાતું બનાવવું છે? અહીં ક્લિક કરો'}
                </button>
              </form>
            ))}
        </div>

        {/* Guest Shopping Entry */}
        <button
          onClick={() => navigate('/')}
          className="w-full flex items-center justify-center gap-2 bg-village-pink hover:bg-village-pinkHover text-white py-3 px-4 rounded-2xl text-xs sm:text-sm font-black shadow-md shadow-pink-200 active:scale-95 transition-all cursor-pointer"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>લૉગિન વગર સીધા ખરીદી કરો (Enter Store)</span>
          <ArrowRight className="w-4 h-4 stroke-[2.5]" />
        </button>

        {/* Role Portals */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-black text-slate-700 uppercase tracking-wider">
            <span>રોલ પોર્ટલ પસંદ કરો:</span>
            <span className="text-[10px] text-village-orange font-bold">Gram Go</span>
          </div>
          {roles.map((role) => (
            <div
              key={role.id}
              onClick={role.directAction}
              className={`p-3 rounded-2xl border border-slate-200/90 bg-slate-50/60 hover:bg-white transition-all duration-200 flex items-center justify-between group shadow-2xs cursor-pointer ${role.borderHover}`}
            >
              <div className="flex items-center gap-2.5">
                <span className="text-xl">{role.icon}</span>
                <div>
                  <span className="text-xs font-black text-slate-900 group-hover:text-village-greenDark block">
                    {role.title}
                  </span>
                  <p className="text-[10px] text-slate-500 line-clamp-1">{role.desc}</p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-village-greenDark group-hover:translate-x-1 transition-transform shrink-0" />
            </div>
          ))}
        </div>

        <div className="text-center text-[11px] text-slate-400 pt-2 border-t border-slate-100">
          Gram Go Rural Commerce Platform © 2026. સર્વાધિકાર સુરક્ષિત.
        </div>
      </div>

      <GrassSilhouette />

      <DeliveryRegistrationModal
        isOpen={isDeliveryModalOpen}
        onClose={() => setIsDeliveryModalOpen(false)}
        onSuccess={() => {
          setIsDeliveryModalOpen(false);
          navigate('/delivery');
        }}
      />

      <ShopRegistrationModal
        isOpen={isShopModalOpen}
        onClose={() => setIsShopModalOpen(false)}
        onSuccess={() => {
          setIsShopModalOpen(false);
          navigate('/shop');
        }}
      />
    </div>
  );
}
