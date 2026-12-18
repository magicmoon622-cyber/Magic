import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  LocateFixed,
  MapPin,
  PenLine,
  ShieldCheck,
  Smartphone,
  UserCheck,
  UserPlus,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { HERO_IMAGE } from '../data/catalog';
import { t } from '../data/translations';

const ONBOARDING_SLIDES = [
  {
    title: 'Curated Everyday Goods',
    titleBn: 'প্রতিদিনের নির্বাচিত সেরা পণ্য',
    desc: 'Studio-grade audio, minimalist timepieces, and botanical skincare crafted for calm daily routines.',
    descBn: 'অডিও, ঘড়ি, স্কিনকেয়ার এবং লাইফস্টাইল পণ্যের প্রিমিয়াম কালেকশন এখন হাতের মুঠোয়।',
    image: HERO_IMAGE,
  },
  {
    title: 'Doorstep Delivery & Live Tracking',
    titleBn: 'দ্রুত ডেলিভারি ও লাইভ ট্র্যাকিং',
    desc: 'Pin your location in seconds, apply member coupons, and follow every milestone from dispatch to door.',
    descBn: 'লোকেশন সেট করুন, ডিসকাউন্ট কুপন ব্যবহার করুন এবং অর্ডারের প্রতিটি ধাপ লাইভ দেখুন।',
    image: '/src/assets/images/product_wireless_headphones_1797600940553.jpg',
  },
  {
    title: 'Effortless Reordering',
    titleBn: 'এক ট্যাপেই পুনরায় অর্ডার',
    desc: 'Save preferred addresses, payment methods, and favorite essentials for one-tap repeat checkout.',
    descBn: 'পছন্দের ঠিকানা ও পেমেন্ট মাধ্যম সেভ রাখুন এবং মুহূর্তেই অর্ডার সম্পন্ন করুন।',
    image: '/src/assets/images/product_minimalist_watch_1797600941503.jpg',
  },
];

export const SplashScreen: React.FC = () => {
  const { navigate, authReady, firebaseUser, language } = useStore();

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (authReady && firebaseUser) {
        navigate('home');
      } else {
        navigate('onboarding');
      }
    }, 1150);
    return () => window.clearTimeout(timer);
  }, [authReady, firebaseUser, navigate]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-between px-6 py-12 bg-[#171614] text-[#FBF9F6]">
      <div className="w-full flex justify-end">
        <button
          onClick={() => navigate(firebaseUser ? 'home' : 'onboarding')}
          className="text-xs font-medium text-[#A39E93] hover:text-white min-h-[44px] px-3 cursor-pointer"
        >
          {t(language, 'skip')}
        </button>
      </div>

      <div className="flex flex-col items-center text-center gap-4">
        <div className="w-16 h-16 rounded-2xl border border-white/15 bg-white/5 flex items-center justify-center">
          <span className="font-display text-3xl font-semibold tracking-tight">S</span>
        </div>
        <h1 className="font-display text-4xl font-semibold tracking-tight">{t(language, 'brand')}</h1>
        <p className="text-sm text-[#B7B2A9] max-w-xs">{t(language, 'splashSub')}</p>
      </div>

      <div className="w-40 h-1 rounded-full bg-white/10 overflow-hidden">
        <div className="h-full w-2/3 bg-[#FBF9F6] rounded-full transition-transform duration-700" />
      </div>
    </div>
  );
};

export const OnboardingScreen: React.FC = () => {
  const { navigate, language, setLanguage } = useStore();
  const [slideIdx, setSlideIdx] = useState(0);
  const slide = ONBOARDING_SLIDES[slideIdx];

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF9F6] dark:bg-[#111110]">
      <div className="max-w-3xl mx-auto w-full flex-1 flex flex-col justify-between p-5 sm:p-8">
        {/* Top bar */}
        <div className="flex items-center justify-between">
          <span className="font-display text-xl font-semibold tracking-tight">{t(language, 'brand')}</span>
          <div className="flex items-center gap-2">
            <div className="flex items-center bg-[#EFECE6] dark:bg-[#1F1E1B] rounded-lg p-1">
              <button
                onClick={() => setLanguage('en')}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                  language === 'en' ? 'bg-white dark:bg-[#2E2C28] text-[#171614] dark:text-white shadow-xs' : 'text-[#6A655D]'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => setLanguage('bn')}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                  language === 'bn' ? 'bg-white dark:bg-[#2E2C28] text-[#171614] dark:text-white shadow-xs' : 'text-[#6A655D]'
                }`}
              >
                বাংলা
              </button>
            </div>
            <button
              onClick={() => navigate('auth-choice')}
              className="min-h-[44px] px-3 text-sm font-medium text-[#5E5951] dark:text-[#A39E93] hover:text-[#171614] dark:hover:text-white cursor-pointer"
            >
              {t(language, 'skip')}
            </button>
          </div>
        </div>

        {/* Visual Showcase */}
        <div className="my-6 space-y-6">
          <div className="aspect-[4/3] sm:aspect-[16/10] w-full rounded-3xl overflow-hidden bg-[#EFECE6] dark:bg-[#1F1E1B] border border-[#E6E0D6] dark:border-[#2E2C28]">
            <img
              src={slide.image}
              alt={language === 'bn' ? slide.titleBn : slide.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-2">
              {ONBOARDING_SLIDES.map((_, i) => (
                <button
                  key={i}
                  aria-label={`Slide ${i + 1}`}
                  onClick={() => setSlideIdx(i)}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    i === slideIdx ? 'w-8 bg-[#1D4ED8]' : 'w-2 bg-[#D8D2C8] dark:bg-[#3A3732]'
                  }`}
                />
              ))}
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-balance">
              {language === 'bn' ? slide.titleBn : slide.title}
            </h2>
            <p className="text-sm sm:text-base text-[#5E5951] dark:text-[#A39E93] leading-relaxed max-w-xl">
              {language === 'bn' ? slide.descBn : slide.desc}
            </p>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="pt-4">
          <button
            onClick={() => {
              if (slideIdx < ONBOARDING_SLIDES.length - 1) {
                setSlideIdx(slideIdx + 1);
              } else {
                navigate('auth-choice');
              }
            }}
            className="w-full h-12 rounded-xl bg-[#171614] dark:bg-[#F5F2EC] text-white dark:text-[#171614] text-sm font-semibold flex items-center justify-center gap-2 active:scale-[0.98] transition-transform cursor-pointer"
          >
            <span>{slideIdx < ONBOARDING_SLIDES.length - 1 ? t(language, 'next') : t(language, 'getStarted')}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export const AuthChoiceScreen: React.FC = () => {
  const { navigate, enterGuestMode, language } = useStore();

  return (
    <div className="min-h-screen flex flex-col justify-between p-5 sm:p-8 max-w-lg mx-auto">
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate('onboarding')}
          className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl border border-[#E6E0D6] dark:border-[#2E2C28] cursor-pointer"
          aria-label="Back"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <span className="font-display text-lg font-semibold">{t(language, 'brand')}</span>
        <div className="w-11" />
      </div>

      <div className="my-auto py-8 space-y-6">
        <div className="space-y-2">
          <p className="text-xs font-medium text-[#1D4ED8] dark:text-[#60A5FA]">Account Gate</p>
          <h1 className="font-display text-3xl font-semibold tracking-tight">{t(language, 'existingUserPrompt')}</h1>
          <p className="text-sm text-[#5E5951] dark:text-[#A39E93]">{t(language, 'existingUserSub')}</p>
        </div>

        <div className="grid gap-3">
          <button
            onClick={() => navigate('login')}
            className="w-full p-4 rounded-2xl bg-white dark:bg-[#1B1A18] border border-[#E6E0D6] dark:border-[#2E2C28] flex items-center gap-4 text-left hover:border-[#1D4ED8] transition-colors cursor-pointer"
          >
            <div className="w-11 h-11 rounded-xl bg-[#1D4ED8]/10 text-[#1D4ED8] dark:text-[#60A5FA] flex items-center justify-center shrink-0">
              <UserCheck className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-base font-semibold">{t(language, 'yesLogin')}</div>
              <div className="text-xs text-[#5E5951] dark:text-[#A39E93]">
                Sign in to access saved addresses, wishlist, and order history
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-[#8C867C]" />
          </button>

          <button
            onClick={() => navigate('register')}
            className="w-full p-4 rounded-2xl bg-white dark:bg-[#1B1A18] border border-[#E6E0D6] dark:border-[#2E2C28] flex items-center gap-4 text-left hover:border-[#1D4ED8] transition-colors cursor-pointer"
          >
            <div className="w-11 h-11 rounded-xl bg-[#171614]/5 dark:bg-white/10 text-[#171614] dark:text-white flex items-center justify-center shrink-0">
              <UserPlus className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-base font-semibold">{t(language, 'noRegister')}</div>
              <div className="text-xs text-[#5E5951] dark:text-[#A39E93]">
                Create profile, verify phone via OTP, and set delivery address
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-[#8C867C]" />
          </button>
        </div>

        <div className="pt-2 text-center">
          <button
            onClick={() => enterGuestMode(undefined, undefined, true)}
            className="min-h-[44px] px-4 text-sm font-medium text-[#5E5951] dark:text-[#A39E93] underline underline-offset-4 hover:text-[#171614] dark:hover:text-white cursor-pointer"
          >
            {t(language, 'browseGuest')}
          </button>
        </div>
      </div>

      <div className="text-center text-xs text-[#8C867C]">
        Secure Google authentication & local preview mode supported
      </div>
    </div>
  );
};

export const LoginScreen: React.FC = () => {
  const { navigate, signInWithGoogleFlow, enterGuestMode, language } = useStore();
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleGoogleLogin = async () => {
    setErrorMsg('');
    setLoading(true);
    try {
      await signInWithGoogleFlow('login');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to sign in with Google');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between p-5 sm:p-8 max-w-lg mx-auto">
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate('auth-choice')}
          className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl border border-[#E6E0D6] dark:border-[#2E2C28] cursor-pointer"
          aria-label="Back"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <span className="text-sm font-medium text-[#5E5951] dark:text-[#A39E93]">Login</span>
        <div className="w-11" />
      </div>

      <div className="my-auto py-8 space-y-6">
        <div className="space-y-2">
          <h1 className="font-display text-3xl font-semibold tracking-tight">{t(language, 'loginTitle')}</h1>
          <p className="text-sm text-[#5E5951] dark:text-[#A39E93]">{t(language, 'loginSub')}</p>
        </div>

        {errorMsg && (
          <div className="p-3.5 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900 text-xs text-red-700 dark:text-red-300">
            {errorMsg}
          </div>
        )}

        <div className="space-y-3">
          <button
            onClick={handleGoogleLogin}
            disabled={loading}
            className="w-full h-12 rounded-xl bg-[#171614] dark:bg-[#F5F2EC] text-white dark:text-[#171614] text-sm font-semibold flex items-center justify-center gap-3 active:scale-[0.98] transition-transform disabled:opacity-60 cursor-pointer"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="currentColor"
                d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27 3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10 5.35 0 9.25-3.67 9.25-9.09 0-1.15-.15-1.81-.15-1.81Z"
              />
            </svg>
            <span>{loading ? 'Signing in...' : t(language, 'continueGoogle')}</span>
          </button>

          <button
            onClick={() => enterGuestMode('Guest Shopper', '+880 1711-000000', true)}
            className="w-full h-12 rounded-xl border border-[#E6E0D6] dark:border-[#2E2C28] bg-white dark:bg-[#1B1A18] text-sm font-medium flex items-center justify-center cursor-pointer hover:bg-[#F4F1EA] dark:hover:bg-[#252320]"
          >
            {t(language, 'browseGuest')}
          </button>
        </div>

        <p className="text-center text-xs text-[#5E5951] dark:text-[#A39E93]">
          New to Soraia?{' '}
          <button onClick={() => navigate('register')} className="text-[#1D4ED8] dark:text-[#60A5FA] font-semibold cursor-pointer">
            Register
          </button>
        </p>
      </div>

      <div />
    </div>
  );
};

export const RegisterScreen: React.FC = () => {
  const { navigate, signInWithGoogleFlow, enterGuestMode, language } = useStore();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('+880 17');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const validateInputs = () => {
    if (name.trim().length < 2) {
      setErrorMsg('Please enter your full name.');
      return false;
    }
    if (phone.trim().length < 8) {
      setErrorMsg('Please enter a valid mobile number for OTP verification.');
      return false;
    }
    return true;
  };

  const handleGoogleRegister = async () => {
    setErrorMsg('');
    if (!validateInputs()) return;
    setLoading(true);
    try {
      await signInWithGoogleFlow('register', name.trim(), phone.trim());
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to register with Google');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoRegister = () => {
    setErrorMsg('');
    if (!validateInputs()) return;
    enterGuestMode(name.trim(), phone.trim(), false);
  };

  return (
    <div className="min-h-screen flex flex-col justify-between p-5 sm:p-8 max-w-lg mx-auto">
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate('auth-choice')}
          className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl border border-[#E6E0D6] dark:border-[#2E2C28] cursor-pointer"
          aria-label="Back"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <span className="text-sm font-medium text-[#5E5951] dark:text-[#A39E93]">Register</span>
        <div className="w-11" />
      </div>

      <div className="my-auto py-6 space-y-5">
        <div className="space-y-2">
          <h1 className="font-display text-3xl font-semibold tracking-tight">{t(language, 'registerTitle')}</h1>
          <p className="text-sm text-[#5E5951] dark:text-[#A39E93]">{t(language, 'registerSub')}</p>
        </div>

        {errorMsg && (
          <div className="p-3.5 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900 text-xs text-red-700 dark:text-red-300">
            {errorMsg}
          </div>
        )}

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-[#5E5951] dark:text-[#A39E93] mb-1.5">
              {t(language, 'fullName')}
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Amina Rahman"
              className="w-full h-12 px-4 rounded-xl bg-white dark:bg-[#1B1A18] border border-[#E6E0D6] dark:border-[#2E2C28] text-sm focus:outline-none focus:border-[#1D4ED8]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#5E5951] dark:text-[#A39E93] mb-1.5">
              {t(language, 'phoneNumber')}
            </label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+880 1711 234567"
              className="w-full h-12 px-4 rounded-xl bg-white dark:bg-[#1B1A18] border border-[#E6E0D6] dark:border-[#2E2C28] text-sm font-mono focus:outline-none focus:border-[#1D4ED8]"
            />
          </div>
        </div>

        <div className="space-y-3 pt-2">
          <button
            onClick={handleGoogleRegister}
            disabled={loading}
            className="w-full h-12 rounded-xl bg-[#171614] dark:bg-[#F5F2EC] text-white dark:text-[#171614] text-sm font-semibold flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
          >
            <span>{loading ? 'Connecting...' : `${t(language, 'continueGoogle')} & Verify OTP`}</span>
          </button>

          <button
            onClick={handleDemoRegister}
            className="w-full h-12 rounded-xl border border-[#E6E0D6] dark:border-[#2E2C28] bg-white dark:bg-[#1B1A18] text-sm font-medium flex items-center justify-center gap-2 cursor-pointer hover:bg-[#F4F1EA] dark:hover:bg-[#252320]"
          >
            <Smartphone className="w-4 h-4" />
            <span>Continue to Phone OTP (Preview Mode)</span>
          </button>
        </div>
      </div>

      <p className="text-center text-xs text-[#5E5951] dark:text-[#A39E93]">
        Already have an account?{' '}
        <button onClick={() => navigate('login')} className="text-[#1D4ED8] dark:text-[#60A5FA] font-semibold cursor-pointer">
          Login
        </button>
      </p>
    </div>
  );
};

export const VerifyOtpScreen: React.FC = () => {
  const { pendingPhone, profile, completePhoneVerification, navigate, language } = useStore();
  const targetPhone = pendingPhone || profile?.phone || '+880 1711 234567';
  const [expectedOtp, setExpectedOtp] = useState('482910');
  const [digits, setDigits] = useState<string[]>(['', '', '', '', '', '']);
  const [secondsLeft, setSecondsLeft] = useState(30);
  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const id = window.setInterval(() => setSecondsLeft((s) => Math.max(0, s - 1)), 1000);
    return () => window.clearInterval(id);
  }, [secondsLeft]);

  const handleDigitChange = (idx: number, val: string) => {
    const clean = val.replace(/\D/g, '').slice(-1);
    const next = [...digits];
    next[idx] = clean;
    setDigits(next);
    setErrorMsg('');
    if (clean && idx < 5) {
      inputRefs.current[idx + 1]?.focus();
    }
  };

  const handleKeyDown = (idx: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !digits[idx] && idx > 0) {
      inputRefs.current[idx - 1]?.focus();
    }
  };

  const handleAutofill = () => {
    setDigits(expectedOtp.split(''));
    setErrorMsg('');
  };

  const handleVerify = async () => {
    const entered = digits.join('');
    if (entered.length < 6) {
      setErrorMsg('Please enter all 6 digits.');
      return;
    }
    if (entered !== expectedOtp) {
      setErrorMsg(`Incorrect OTP code. Expected ${expectedOtp}.`);
      return;
    }
    setSubmitting(true);
    try {
      await completePhoneVerification(targetPhone);
    } finally {
      setSubmitting(false);
    }
  };

  const handleResend = () => {
    const fresh = String(Math.floor(100000 + Math.random() * 899999));
    setExpectedOtp(fresh);
    setDigits(['', '', '', '', '', '']);
    setSecondsLeft(30);
    setErrorMsg('');
  };

  return (
    <div className="min-h-screen flex flex-col justify-between p-5 sm:p-8 max-w-lg mx-auto">
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate('register')}
          className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl border border-[#E6E0D6] dark:border-[#2E2C28] cursor-pointer"
          aria-label="Back"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <span className="text-sm font-medium text-[#5E5951] dark:text-[#A39E93]">Step 1 of 2</span>
        <div className="w-11" />
      </div>

      <div className="my-auto py-8 space-y-6">
        <div className="space-y-2">
          <div className="w-11 h-11 rounded-xl bg-[#1D4ED8]/10 text-[#1D4ED8] dark:text-[#60A5FA] flex items-center justify-center">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h1 className="font-display text-3xl font-semibold tracking-tight">{t(language, 'verifyOtpTitle')}</h1>
          <p className="text-sm text-[#5E5951] dark:text-[#A39E93]">
            {t(language, 'verifyOtpSub')} <span className="font-mono font-semibold text-[#171614] dark:text-white">{targetPhone}</span>
          </p>
        </div>

        {/* Simulated SMS Delivery Hint */}
        <div className="p-3.5 rounded-xl bg-[#EFECE6] dark:bg-[#1F1E1B] border border-[#E6E0D6] dark:border-[#2E2C28] flex items-center justify-between gap-3">
          <div className="text-xs text-[#5E5951] dark:text-[#A39E93]">
            Verification code: <span className="font-mono font-semibold text-[#171614] dark:text-white">{expectedOtp}</span>
          </div>
          <button
            onClick={handleAutofill}
            className="text-xs font-semibold text-[#1D4ED8] dark:text-[#60A5FA] px-2.5 py-1.5 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer"
          >
            Autofill
          </button>
        </div>

        <div className="grid grid-cols-6 gap-2 sm:gap-3">
          {digits.map((digit, idx) => (
            <input
              key={idx}
              ref={(el) => {
                inputRefs.current[idx] = el;
              }}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleDigitChange(idx, e.target.value)}
              onKeyDown={(e) => handleKeyDown(idx, e)}
              className="h-13 text-center text-xl font-mono font-semibold rounded-xl bg-white dark:bg-[#1B1A18] border border-[#E6E0D6] dark:border-[#2E2C28] focus:outline-none focus:border-[#1D4ED8]"
              aria-label={`OTP digit ${idx + 1}`}
            />
          ))}
        </div>

        {errorMsg && <p className="text-xs text-red-600 dark:text-red-400">{errorMsg}</p>}

        <button
          onClick={handleVerify}
          disabled={submitting}
          className="w-full h-12 rounded-xl bg-[#171614] dark:bg-[#F5F2EC] text-white dark:text-[#171614] text-sm font-semibold flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
        >
          <span>{submitting ? 'Verifying...' : t(language, 'verifyAndContinue')}</span>
        </button>

        <div className="text-center">
          {secondsLeft > 0 ? (
            <span className="text-xs text-[#8C867C] font-mono tabular-nums">Resend code in 00:{String(secondsLeft).padStart(2, '0')}</span>
          ) : (
            <button onClick={handleResend} className="text-xs font-semibold text-[#1D4ED8] dark:text-[#60A5FA] cursor-pointer">
              {t(language, 'resendOtp')}
            </button>
          )}
        </div>
      </div>

      <div />
    </div>
  );
};

export const SetAddressScreen: React.FC = () => {
  const { profile, pendingPhone, saveAddress, navigate, language } = useStore();
  const [mode, setMode] = useState<'choose' | 'manual'>('choose');
  const [locating, setLocating] = useState(false);
  const [label, setLabel] = useState<'Home' | 'Work' | 'Other'>('Home');
  const [recipientName, setRecipientName] = useState(profile?.displayName || '');
  const [phone, setPhone] = useState(profile?.phone || pendingPhone || '+880 1711 234567');
  const [street, setStreet] = useState('');
  const [apartment, setApartment] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleUseCurrentLocation = () => {
    setLocating(true);
    setErrorMsg('');

    const fillDetected = (lat?: number, lng?: number) => {
      setStreet(lat ? `House 18, Road 7 (GPS ${lat.toFixed(3)}, ${lng?.toFixed(3)})` : 'House 18, Road 7, Dhanmondi');
      setApartment('Floor 4B');
      setCity('Dhaka');
      setPostalCode('1209');
      setMode('manual');
      setLocating(false);
    };

    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => fillDetected(pos.coords.latitude, pos.coords.longitude),
        () => fillDetected(),
        { timeout: 3500 }
      );
    } else {
      fillDetected();
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!recipientName.trim() || !street.trim() || !city.trim() || !phone.trim()) {
      setErrorMsg('Please fill out recipient name, phone, street, and city.');
      return;
    }
    setSaving(true);
    try {
      await saveAddress({
        label,
        recipientName: recipientName.trim(),
        phone: phone.trim(),
        street: street.trim(),
        apartment: apartment.trim(),
        city: city.trim(),
        postalCode: postalCode.trim(),
        isDefault: true,
      });
      navigate('home');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between p-5 sm:p-8 max-w-lg mx-auto">
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate('verify-otp')}
          className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl border border-[#E6E0D6] dark:border-[#2E2C28] cursor-pointer"
          aria-label="Back"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <span className="text-sm font-medium text-[#5E5951] dark:text-[#A39E93]">Step 2 of 2</span>
        <button
          onClick={() => navigate('home')}
          className="min-h-[44px] px-3 text-xs font-medium text-[#5E5951] dark:text-[#A39E93] cursor-pointer"
        >
          {t(language, 'skip')}
        </button>
      </div>

      <div className="my-auto py-6 space-y-6">
        <div className="space-y-2">
          <div className="w-11 h-11 rounded-xl bg-[#1D4ED8]/10 text-[#1D4ED8] dark:text-[#60A5FA] flex items-center justify-center">
            <MapPin className="w-5 h-5" />
          </div>
          <h1 className="font-display text-3xl font-semibold tracking-tight">{t(language, 'setAddressTitle')}</h1>
          <p className="text-sm text-[#5E5951] dark:text-[#A39E93]">{t(language, 'setAddressSub')}</p>
        </div>

        {/* Two explicit flowchart branches: Use Current Location vs Enter Manually */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={handleUseCurrentLocation}
            disabled={locating}
            className="p-4 rounded-2xl bg-white dark:bg-[#1B1A18] border border-[#E6E0D6] dark:border-[#2E2C28] flex items-center gap-3 text-left hover:border-[#1D4ED8] transition-colors cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-[#1D4ED8]/10 text-[#1D4ED8] dark:text-[#60A5FA] flex items-center justify-center shrink-0">
              <LocateFixed className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-semibold">{locating ? 'Locating...' : t(language, 'useCurrentLocation')}</div>
              <div className="text-xs text-[#5E5951] dark:text-[#A39E93]">Auto-detect GPS</div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setMode('manual')}
            className={`p-4 rounded-2xl border flex items-center gap-3 text-left transition-colors cursor-pointer ${
              mode === 'manual'
                ? 'bg-[#EFECE6] dark:bg-[#24221F] border-[#171614] dark:border-[#F5F2EC]'
                : 'bg-white dark:bg-[#1B1A18] border-[#E6E0D6] dark:border-[#2E2C28] hover:border-[#1D4ED8]'
            }`}
          >
            <div className="w-10 h-10 rounded-xl bg-[#171614]/5 dark:bg-white/10 flex items-center justify-center shrink-0">
              <PenLine className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-semibold">{t(language, 'enterManually')}</div>
              <div className="text-xs text-[#5E5951] dark:text-[#A39E93]">Type street & city</div>
            </div>
          </button>
        </div>

        {mode === 'manual' && (
          <form onSubmit={handleSave} className="space-y-3.5 pt-2">
            <div className="flex items-center gap-2">
              {(['Home', 'Work', 'Other'] as const).map((lbl) => (
                <button
                  key={lbl}
                  type="button"
                  onClick={() => setLabel(lbl)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                    label === lbl
                      ? 'bg-[#171614] dark:bg-[#F5F2EC] text-white dark:text-[#171614]'
                      : 'bg-[#EFECE6] dark:bg-[#1F1E1B] text-[#5E5951] dark:text-[#A39E93]'
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                value={recipientName}
                onChange={(e) => setRecipientName(e.target.value)}
                placeholder="Recipient Name"
                className="h-11 px-3.5 rounded-xl bg-white dark:bg-[#1B1A18] border border-[#E6E0D6] dark:border-[#2E2C28] text-sm"
              />
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Phone Number"
                className="h-11 px-3.5 rounded-xl bg-white dark:bg-[#1B1A18] border border-[#E6E0D6] dark:border-[#2E2C28] text-sm font-mono"
              />
            </div>

            <input
              type="text"
              value={street}
              onChange={(e) => setStreet(e.target.value)}
              placeholder="Street Address / House & Road"
              className="w-full h-11 px-3.5 rounded-xl bg-white dark:bg-[#1B1A18] border border-[#E6E0D6] dark:border-[#2E2C28] text-sm"
            />

            <div className="grid grid-cols-3 gap-3">
              <input
                type="text"
                value={apartment}
                onChange={(e) => setApartment(e.target.value)}
                placeholder="Apt / Floor"
                className="h-11 px-3.5 rounded-xl bg-white dark:bg-[#1B1A18] border border-[#E6E0D6] dark:border-[#2E2C28] text-sm"
              />
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="City"
                className="h-11 px-3.5 rounded-xl bg-white dark:bg-[#1B1A18] border border-[#E6E0D6] dark:border-[#2E2C28] text-sm"
              />
              <input
                type="text"
                value={postalCode}
                onChange={(e) => setPostalCode(e.target.value)}
                placeholder="Postal Code"
                className="h-11 px-3.5 rounded-xl bg-white dark:bg-[#1B1A18] border border-[#E6E0D6] dark:border-[#2E2C28] text-sm font-mono"
              />
            </div>

            {errorMsg && <p className="text-xs text-red-600 dark:text-red-400">{errorMsg}</p>}

            <button
              type="submit"
              disabled={saving}
              className="w-full h-12 rounded-xl bg-[#171614] dark:bg-[#F5F2EC] text-white dark:text-[#171614] text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{saving ? 'Saving...' : t(language, 'saveAddressContinue')}</span>
            </button>
          </form>
        )}
      </div>

      <div />
    </div>
  );
};
