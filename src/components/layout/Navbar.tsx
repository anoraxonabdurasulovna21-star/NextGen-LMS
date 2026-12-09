import React, { useState } from 'react';
import {
  BookOpenText,
  Search,
  Bell,
  User,
  LogOut,
  Shield,
  Menu,
  X,
  LogIn
} from 'lucide-react';
import { useAuth, isCreatorAdminEmail } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { UserRole } from '../../types';

interface NavbarProps {
  currentTab: string;
  onNavigate: (tab: string) => void;
  unreadNotificationsCount: number;
  onOpenNotifications: () => void;
  onOpenAuth: (mode?: 'login' | 'register') => void;
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  onNavigate,
  unreadNotificationsCount,
  onOpenNotifications,
  onOpenAuth,
  sidebarOpen,
  setSidebarOpen,
  searchQuery,
  setSearchQuery
}) => {
  const { user, profile, role, logout, switchSimulatedRole } = useAuth();
  const { lang, setLang, t } = useLanguage();
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);

  const getRoleLabel = (r: UserRole) => {
    switch (r) {
      case 'admin':
        return { label: t('Administrator', 'Administrator'), bg: 'bg-rose-500/10 border-rose-500/30 text-rose-300' };
      case 'teacher':
        return { label: t("O'qituvchi", 'Instructor'), bg: 'bg-amber-500/10 border-amber-500/30 text-amber-300' };
      case 'student':
        return { label: t("O'quvchi", 'Scholar'), bg: 'bg-sky-500/10 border-sky-500/30 text-sky-300' };
    }
  };

  const badge = getRoleLabel(role);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#080D1A]/95 backdrop-blur-md border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 sm:gap-6">
        {/* Zone 1: Brand Wordmark + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="md:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/70 focus:outline-none"
            aria-label={t('Menyu', 'Menu')}
          >
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <button
            onClick={() => onNavigate('dashboard')}
            className="flex items-center gap-2.5 text-left group focus:outline-none whitespace-nowrap shrink-0"
          >
            <div className="w-9 h-9 rounded-xl bg-[#0F172A] border border-amber-500/35 flex items-center justify-center group-hover:border-amber-400/70 transition-colors">
              <BookOpenText className="w-4 h-4 text-amber-400" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-editorial text-lg font-bold tracking-tight text-slate-100 whitespace-nowrap">
                NextGen English
              </span>
              <span className="text-[10px] font-mono text-amber-400/90 tracking-wider uppercase hidden sm:block">
                CEFR A1–C1 Academy
              </span>
            </div>
          </button>
        </div>

        {/* Zone 2: Search + Clean Single-line Academy Links */}
        <div className="flex-1 flex items-center justify-center gap-6 min-w-0">
          <div className="w-full max-w-sm hidden md:block">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder={t("Kurslar, CEFR darslar, jonli mashg'ulotlar...", 'Search CEFR tracks, grammar, live studio...')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-1.5 text-xs bg-slate-900/90 text-slate-200 placeholder-slate-500 rounded-xl border border-slate-800 focus:border-amber-500/60 focus:outline-none transition-colors"
              />
            </div>
          </div>

          <nav className="hidden lg:flex items-center gap-5 text-xs font-semibold shrink-0">
            <button
              onClick={() => onNavigate('english-center')}
              className={`whitespace-nowrap transition-colors pb-0.5 border-b-2 ${
                currentTab === 'english-center'
                  ? 'text-amber-300 border-amber-400'
                  : 'text-slate-300 border-transparent hover:text-white'
              }`}
            >
              English Center
            </button>
            <button
              onClick={() => onNavigate('live-sessions')}
              className={`whitespace-nowrap transition-colors pb-0.5 border-b-2 ${
                currentTab === 'live-sessions'
                  ? 'text-emerald-300 border-emerald-400'
                  : 'text-slate-300 border-transparent hover:text-white'
              }`}
            >
              {t('Live Studio', 'Live Studio')}
            </button>
            <button
              onClick={() => onNavigate('catalog')}
              className={`whitespace-nowrap transition-colors pb-0.5 border-b-2 ${
                currentTab === 'catalog'
                  ? 'text-sky-300 border-sky-400'
                  : 'text-slate-300 border-transparent hover:text-white'
              }`}
            >
              {t('Katalog', 'Curriculum')}
            </button>
          </nav>
        </div>

        {/* Zone 3: Language Switcher + Notifications + Auth/Profile */}
        <div className="flex items-center gap-2.5 shrink-0">
          {/* EN / UZ Immersion Switcher */}
          <div
            className="flex items-center p-0.5 rounded-lg bg-slate-900 border border-slate-800 text-[11px] font-semibold"
            role="group"
            aria-label="Interface language"
          >
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`px-2 py-1 rounded-md transition-colors ${
                lang === 'en' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang('uz')}
              className={`px-2 py-1 rounded-md transition-colors ${
                lang === 'uz' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              UZ
            </button>
          </div>

          {user && (
            <button
              onClick={onOpenNotifications}
              className="relative p-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800/70 transition-colors"
              title={t('Bildirishnomalar', 'Notifications')}
            >
              <Bell className="w-4 h-4" />
              {unreadNotificationsCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                  {unreadNotificationsCount > 9 ? '9+' : unreadNotificationsCount}
                </span>
              )}
            </button>
          )}

          {user ? (
            <div className="relative">
              <button
                onClick={() => setProfileMenuOpen(!profileMenuOpen)}
                className="flex items-center gap-2 p-1 pr-2.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-colors"
              >
                <img
                  src={profile?.avatarUrl || `https://api.dicebear.com/7.x/initials/svg?seed=${profile?.displayName || 'U'}`}
                  alt="Avatar"
                  className="w-7 h-7 rounded-lg bg-slate-800 object-cover"
                />
                <span className="text-xs font-semibold text-slate-200 hidden sm:inline-block max-w-[115px] truncate">
                  {profile?.displayName || user.email?.split('@')[0]}
                </span>
              </button>

              {profileMenuOpen && (
                <div
                  className="absolute right-0 mt-2 w-64 bg-[#0F172A] rounded-2xl border border-slate-800 shadow-2xl p-2 z-50 animate-in fade-in zoom-in-95"
                  onClick={() => setProfileMenuOpen(false)}
                >
                  <div className="px-3 py-2.5 border-b border-slate-800 space-y-1">
                    <p className="text-sm font-bold text-white truncate">{profile?.displayName}</p>
                    <p className="text-xs text-slate-400 truncate">
                      @{profile?.username} · {badge.label}
                    </p>
                  </div>

                  {isCreatorAdminEmail(profile?.email) && !user?.isAnonymous && (
                    <div className="px-3 py-2.5 border-b border-slate-800">
                      <p className="text-[11px] font-semibold text-slate-400 mb-1.5">
                        {t('Rolni almashtirib sinash:', 'Preview role:')}
                      </p>
                      <div className="grid grid-cols-3 gap-1">
                        {(['student', 'teacher', 'admin'] as UserRole[]).map((r) => (
                          <button
                            key={r}
                            onClick={(e) => {
                              e.stopPropagation();
                              switchSimulatedRole?.(r);
                            }}
                            className={`px-2 py-1 rounded text-[11px] font-semibold transition-colors ${
                              role === r
                                ? 'bg-sky-600 text-white'
                                : 'bg-slate-800 text-slate-400 hover:text-white'
                            }`}
                          >
                            {r === 'admin' ? 'Admin' : r === 'teacher' ? t("O'qituvchi", 'Teacher') : t("O'quvchi", 'Student')}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="py-1">
                    <button
                      onClick={() => onNavigate('profile')}
                      className="w-full flex items-center gap-2.5 px-3 py-2 text-xs text-slate-300 hover:text-white hover:bg-slate-800/70 rounded-xl transition-colors"
                    >
                      <User className="w-4 h-4 text-slate-400" />
                      {t('Profil va Sozlamalar', 'Profile & Settings')}
                    </button>
                    {role === 'admin' && (
                      <button
                        onClick={() => onNavigate('admin-panel')}
                        className="w-full flex items-center gap-2.5 px-3 py-2 text-xs text-rose-300 hover:bg-rose-500/10 rounded-xl transition-colors"
                      >
                        <Shield className="w-4 h-4 text-rose-400" />
                        {t('Administrator Paneli', 'Admin Console')}
                      </button>
                    )}
                    <button
                      onClick={logout}
                      className="w-full flex items-center gap-2.5 px-3 py-2 text-xs text-rose-400 hover:bg-rose-500/10 rounded-xl transition-colors"
                    >
                      <LogOut className="w-4 h-4 text-rose-400" />
                      {t('Tizimdan chiqish', 'Sign Out')}
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={() => onOpenAuth('login')}
                className="px-3.5 py-2 text-xs font-bold text-white bg-sky-600 hover:bg-sky-500 rounded-xl transition-colors flex items-center gap-1.5 whitespace-nowrap"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>{t('Kirish', 'Sign In')}</span>
              </button>
              <button
                onClick={() => onOpenAuth('register')}
                className="hidden sm:flex px-3.5 py-2 text-xs font-semibold text-slate-200 hover:text-white bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded-xl transition-colors whitespace-nowrap"
              >
                {t("Ro'yxatdan o'tish", 'Join Free')}
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
