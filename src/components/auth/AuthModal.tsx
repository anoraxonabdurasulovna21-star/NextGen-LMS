import React, { useState, useEffect } from 'react';
import {
  X,
  Eye,
  EyeOff,
  Mail,
  Lock,
  User,
  AtSign,
  GraduationCap,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  BookOpen,
  Shield,
  Zap,
  ArrowRight
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { UserRole } from '../../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultMode?: 'login' | 'register';
  defaultRole?: 'student' | 'teacher';
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  defaultMode = 'login',
  defaultRole = 'student'
}) => {
  const { login, register, loginWithGoogle, loginAsDemo, resetPassword } = useAuth();
  const { t } = useLanguage();
  const [mode, setMode] = useState<'login' | 'register' | 'forgot'>(defaultMode);

  const [loginInput, setLoginInput] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [selectedRole, setSelectedRole] = useState<'student' | 'teacher'>(defaultRole);
  const [agreedTerms, setAgreedTerms] = useState(true);

  useEffect(() => {
    if (isOpen) {
      setMode(defaultMode);
      setSelectedRole(defaultRole);
      setError(null);
      setSuccessMessage(null);
      setLoading(false);
      setDemoLoading(null);
      setShowPassword(false);
    }
  }, [isOpen, defaultMode, defaultRole]);

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [demoLoading, setDemoLoading] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!loginInput.trim() || !password) {
      setError(t('Iltimos, login (yoki email) va parolni kiriting.', 'Please enter your username/email and password.'));
      return;
    }

    setLoading(true);
    try {
      await login(loginInput, password);
      onClose();
    } catch (err: any) {
      setError(err.message || t('Tizimga kirishda xatolik yuz berdi. Parol yoki loginni tekshiring.', 'Sign-in failed. Check your credentials.'));
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const cleanUser = username.trim().toLowerCase().replace(/[^a-z0-9_]/g, '');
    if (!fullName.trim() || !cleanUser || !email.trim() || !password) {
      setError(t("Iltimos, barcha maydonlarni to'ldiring.", 'Please fill out all required fields.'));
      return;
    }
    if (cleanUser.length < 3) {
      setError(t("Foydalanuvchi nomi (lotin harflari va raqamlar) kamida 3 ta belgidan iborat bo'lishi kerak.", 'Username must contain at least 3 letters/numbers.'));
      return;
    }
    if (password.length < 6) {
      setError(t("Parol kamida 6 ta belgidan iborat bo'lishi shart.", 'Password must be at least 6 characters.'));
      return;
    }
    if (password !== confirmPassword) {
      setError(t("Kiritilgan parollar bir-biriga mos kelmadi.", 'Passwords do not match.'));
      return;
    }
    if (!agreedTerms) {
      setError(t('Platformadan foydalanish shartlariga rozilik bildiring.', 'Please accept the terms of service.'));
      return;
    }

    setLoading(true);
    try {
      await register(fullName, username, email, password, selectedRole);
      onClose();
    } catch (err: any) {
      setError(err.message || t("Ro'yxatdan o'tishda xatolik yuz berdi.", 'Registration failed. Please retry.'));
    } finally {
      setLoading(false);
    }
  };

  const handleQuickDemo = async (demoRole: UserRole) => {
    setDemoLoading(demoRole);
    setError(null);
    try {
      await loginAsDemo(demoRole);
      onClose();
    } catch (err: any) {
      setError(err.message || t('Tezkor kirishda xatolik yuz berdi.', 'Quick demo sign-in failed.'));
    } finally {
      setDemoLoading(null);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!email.trim() || !email.includes('@')) {
      setError(t("Iltimos, to'g'ri elektron pochtangizni kiriting.", 'Please enter a valid email address.'));
      return;
    }

    setLoading(true);
    try {
      await resetPassword(email);
      setSuccessMessage(t('Parolni tiklash havolasi elektron pochtangizga yuborildi. Pochtani tekshiring!', 'Password reset link sent to your inbox.'));
    } catch (err: any) {
      setError(err.message || t('Parolni tiklashda xatolik yuz berdi.', 'Could not send reset email.'));
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async (withSelectedRole = false) => {
    setError(null);
    setLoading(true);
    try {
      await loginWithGoogle(withSelectedRole ? selectedRole : undefined);
      onClose();
    } catch (err: any) {
      setError(err.message || t('Google orqali kirishda xatolik yuz berdi.', 'Google sign-in failed.'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
      <div
        className="w-full max-w-lg bg-[#0F172A] border border-slate-800 rounded-3xl shadow-2xl p-6 sm:p-8 relative overflow-hidden max-h-[95vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-white p-1.5 rounded-lg hover:bg-slate-800/70 transition-colors"
          aria-label={t('Yopish', 'Close')}
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="text-center mb-5">
          <div className="w-12 h-12 mx-auto mb-3 rounded-2xl bg-slate-900 border border-amber-500/35 flex items-center justify-center">
            <GraduationCap className="w-6 h-6 text-amber-400" />
          </div>
          <h2 className="font-editorial text-xl sm:text-2xl font-bold text-white tracking-tight">
            NextGen English Academy
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            {t('Xavfsiz tizimga kirish yoki yangi ta’lim hisobini yaratish', 'Sign in with academy credentials or enroll as a new member')}
          </p>
        </div>

        {/* 1-Click Fast Demo Login */}
        <div className="mb-5 p-4 rounded-2xl bg-slate-900/90 border border-slate-800">
          <div className="flex items-center justify-between gap-2 mb-2.5">
            <div className="flex items-center gap-1.5 text-xs font-bold text-amber-300">
              <Zap className="w-3.5 h-3.5 fill-current" />
              <span>{t('1-Klik Bilan Sinov Kirish:', 'Instant Demo Access:')}</span>
            </div>
            <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-rose-300/90">
              <Shield className="w-3 h-3 text-rose-400" /> {t('Admin himoyalangan', 'Admin Locked')}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <button
              type="button"
              disabled={!!demoLoading}
              onClick={() => handleQuickDemo('teacher')}
              className="p-2.5 rounded-xl bg-[#0F172A] hover:bg-slate-800 border border-slate-800 hover:border-amber-500/40 text-left transition-colors group"
            >
              <span className="inline-flex items-center gap-1 text-[10px] font-bold text-amber-400 uppercase tracking-wide">
                <BookOpen className="w-3 h-3" /> {t("O'qituvchi", 'Instructor')}
              </span>
              <p className="text-xs font-bold text-white mt-0.5 group-hover:text-amber-300">
                Ustoz Akmal · {t('Kirish →', 'Preview →')}
              </p>
            </button>

            <button
              type="button"
              disabled={!!demoLoading}
              onClick={() => handleQuickDemo('student')}
              className="p-2.5 rounded-xl bg-[#0F172A] hover:bg-slate-800 border border-slate-800 hover:border-sky-500/40 text-left transition-colors group"
            >
              <span className="inline-flex items-center gap-1 text-[10px] font-bold text-sky-400 uppercase tracking-wide">
                <GraduationCap className="w-3 h-3" /> {t("O'quvchi", 'Scholar')}
              </span>
              <p className="text-xs font-bold text-white mt-0.5 group-hover:text-sky-300">
                Malika · {t('Kirish →', 'Preview →')}
              </p>
            </button>
          </div>
        </div>

        {/* Mode Switcher */}
        <div className="flex bg-slate-900 p-1 rounded-2xl border border-slate-800 mb-5 text-xs font-bold">
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setError(null);
            }}
            className={`flex-1 py-2.5 rounded-xl transition-colors ${
              mode === 'login' ? 'bg-sky-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            {t('Tizimga Kirish', 'Sign In')}
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('register');
              setError(null);
            }}
            className={`flex-1 py-2.5 rounded-xl transition-colors ${
              mode === 'register' ? 'bg-amber-400 text-slate-950' : 'text-slate-400 hover:text-white'
            }`}
          >
            {t("Ro'yxatdan O'tish", 'Enroll Free')}
          </button>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 flex items-start gap-2.5 text-xs text-rose-300">
            <AlertCircle className="w-4 h-4 flex-shrink-0 text-rose-400 mt-0.5" />
            <span>{error}</span>
          </div>
        )}
        {successMessage && (
          <div className="mb-4 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-start gap-2.5 text-xs text-emerald-300">
            <CheckCircle2 className="w-4 h-4 flex-shrink-0 text-emerald-400 mt-0.5" />
            <span>{successMessage}</span>
          </div>
        )}

        {/* 1. LOGIN FORM */}
        {mode === 'login' && (
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="p-3 rounded-xl bg-sky-500/10 border border-sky-500/20 text-sky-200 text-[11px] flex items-start gap-2">
              <Sparkles className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
              <span>
                <strong>{t("O'quvchilar diqqatiga:", 'Notice for Students:')}</strong>{' '}
                {t(
                  "O'qituvchingiz bergan shaxsiy Login va Parolni kiritib, darhol kursingizga kirishingiz mumkin.",
                  'Enter the personal username and password issued by your instructor to unlock your course immediately.'
                )}
              </span>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                {t('Login yoki Elektron pochta', 'Username or Email')}
              </label>
              <div className="relative">
                <AtSign className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  placeholder={t('masalan: akbar_2025 yoki email@gmail.com', 'e.g., akbar_2025 or scholar@academy.edu')}
                  value={loginInput}
                  onChange={(e) => setLoginInput(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm bg-slate-900 text-white placeholder-slate-500 rounded-xl border border-slate-800 focus:border-sky-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-semibold text-slate-300">{t('Parol', 'Password')}</label>
                <button
                  type="button"
                  onClick={() => setMode('forgot')}
                  className="text-[11px] text-amber-300 hover:text-amber-200 hover:underline"
                >
                  {t('Parolni unutdingizmi?', 'Forgot password?')}
                </button>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-10 py-2.5 text-xs sm:text-sm bg-slate-900 text-white placeholder-slate-500 rounded-xl border border-slate-800 focus:border-sky-500 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-4 text-xs sm:text-sm font-bold text-white bg-sky-600 hover:bg-sky-500 rounded-xl transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  {t('Kirilmoqda...', 'Signing in...')}
                </>
              ) : (
                <>
                  {t('Kirish', 'Sign In')} <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

            <div className="relative my-3">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-800" />
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="bg-[#0F172A] px-2 text-slate-500">{t('yoki', 'or')}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleGoogleSignIn(false)}
              disabled={loading}
              className="w-full py-2.5 px-4 flex items-center justify-center gap-2 text-xs font-semibold text-slate-200 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-xl transition-colors"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
              </svg>
              {t('Google orqali kirish', 'Continue with Google')}
            </button>
          </form>
        )}

        {/* 2. REGISTER FORM */}
        {mode === 'register' && (
          <form onSubmit={handleRegister} className="space-y-3.5">
            <div className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
              <label className="block text-xs font-bold text-white">
                {t("1. Kim sifatida ro'yxatdan o'tmoqchisiz? *", '1. Select your academy role *')}
              </label>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setSelectedRole('student')}
                  className={`p-3 rounded-xl text-left border transition-colors ${
                    selectedRole === 'student'
                      ? 'bg-sky-500/15 border-sky-400 text-white'
                      : 'bg-slate-950/70 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className={`inline-flex items-center gap-1.5 text-xs font-bold ${selectedRole === 'student' ? 'text-sky-300' : 'text-slate-300'}`}>
                      <GraduationCap className="w-4 h-4" />
                      {t("O'quvchi", 'Scholar')}
                    </span>
                    {selectedRole === 'student' && <CheckCircle2 className="w-4 h-4 text-sky-400" />}
                  </div>
                  <p className="text-[10px] text-slate-400 leading-tight">
                    {t("Kurslar, testlar & til o'yinlari", 'Courses, exams & live classes')}
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedRole('teacher')}
                  className={`p-3 rounded-xl text-left border transition-colors ${
                    selectedRole === 'teacher'
                      ? 'bg-amber-500/15 border-amber-400 text-white'
                      : 'bg-slate-950/70 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className={`inline-flex items-center gap-1.5 text-xs font-bold ${selectedRole === 'teacher' ? 'text-amber-300' : 'text-slate-300'}`}>
                      <BookOpen className="w-4 h-4" />
                      {t("O'qituvchi", 'Instructor')}
                    </span>
                    {selectedRole === 'teacher' && <CheckCircle2 className="w-4 h-4 text-amber-400" />}
                  </div>
                  <p className="text-[10px] text-slate-400 leading-tight">
                    {t("Kurs yaratish & o'quvchi qo'shish", 'Teach live & issue student logins')}
                  </p>
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                {t('Ism va Familiya', 'Full Name')}
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  placeholder={selectedRole === 'teacher' ? 'e.g., Akmal Qodirov' : 'e.g., Malika Karimova'}
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 text-xs bg-slate-900 text-white rounded-xl border border-slate-800 focus:border-amber-500/60 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                {t('Foydalanuvchi nomi (Username / Login)', 'Unique Username')}
              </label>
              <div className="relative">
                <AtSign className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  placeholder={selectedRole === 'teacher' ? 'e.g., ustoz_akmal' : 'e.g., malika_2025'}
                  value={username}
                  onChange={(e) => setUsername(e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, ''))}
                  className="w-full pl-9 pr-3 py-2 text-xs bg-slate-900 text-white rounded-xl border border-slate-800 focus:border-amber-500/60 focus:outline-none font-mono"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                {t('Elektron pochta', 'Email Address')}
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  placeholder="example@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 text-xs bg-slate-900 text-white rounded-xl border border-slate-800 focus:border-amber-500/60 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">{t('Parol', 'Password')}</label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    placeholder={t('kamida 6 belgi', '6+ chars')}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-3 pr-8 py-2 text-xs bg-slate-900 text-white rounded-xl border border-slate-800 focus:border-amber-500/60 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                  >
                    {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">{t('Tasdiqlash', 'Confirm')}</label>
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder={t('takrorlang', 'repeat')}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-slate-900 text-white rounded-xl border border-slate-800 focus:border-amber-500/60 focus:outline-none"
                />
              </div>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <input
                type="checkbox"
                id="terms"
                checked={agreedTerms}
                onChange={(e) => setAgreedTerms(e.target.checked)}
                className="rounded border-slate-700 bg-slate-900 text-amber-400 focus:ring-0"
              />
              <label htmlFor="terms" className="text-[11px] text-slate-400">
                {t('Foydalanish shartlari va maxfiylik siyosatiga roziman', 'I agree to the Academy terms and privacy policy')}
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`w-full py-3 px-4 text-xs sm:text-sm font-bold rounded-xl transition-colors disabled:opacity-50 flex items-center justify-center gap-2 ${
                selectedRole === 'teacher'
                  ? 'bg-amber-400 hover:bg-amber-300 text-slate-950'
                  : 'bg-sky-600 hover:bg-sky-500 text-white'
              }`}
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                  {t("Ro'yxatdan o'tilmoqda...", 'Creating account...')}
                </>
              ) : (
                <>
                  {selectedRole === 'teacher'
                    ? t("O'qituvchi sifatida ro'yxatdan o'tish", 'Register as Instructor')
                    : t("O'quvchi sifatida ro'yxatdan o'tish", 'Register as Scholar')}{' '}
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

            <div className="relative my-2">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-800" />
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="bg-[#0F172A] px-2 text-slate-500">{t('yoki', 'or')}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleGoogleSignIn(true)}
              disabled={loading}
              className="w-full py-2.5 px-4 flex items-center justify-center gap-2 text-xs font-semibold text-slate-200 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-xl transition-colors"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
              </svg>
              {selectedRole === 'teacher'
                ? t("Google orqali o'qituvchi sifatida kirish", 'Continue with Google as Instructor')
                : t("Google orqali o'quvchi sifatida kirish", 'Continue with Google as Scholar')}
            </button>
          </form>
        )}

        {/* 3. FORGOT PASSWORD FORM */}
        {mode === 'forgot' && (
          <form onSubmit={handleResetPassword} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                {t("Ro'yxatdan o'tgan elektron pochtangiz", 'Registered Email Address')}
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  placeholder="example@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm bg-slate-900 text-white rounded-xl border border-slate-800 focus:border-sky-500 focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 px-4 text-xs font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-xl transition-colors disabled:opacity-50"
            >
              {loading ? t('Yuborilmoqda...', 'Sending...') : t('Tiklash havolasini yuborish', 'Send Reset Link')}
            </button>

            <button
              type="button"
              onClick={() => {
                setMode('login');
                setError(null);
                setSuccessMessage(null);
              }}
              className="w-full text-center text-xs text-slate-400 hover:text-white"
            >
              {t('← Kirish sahifasiga qaytish', '← Back to Sign In')}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
