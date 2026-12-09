import React from 'react';
import {
  LayoutDashboard,
  BookOpen,
  Compass,
  PlusCircle,
  FileCheck2,
  HelpCircle,
  Gamepad2,
  ClipboardList,
  BarChart3,
  UserPlus,
  MessageSquare,
  Settings,
  ShieldCheck,
  GraduationCap,
  Languages,
  LogIn,
  Key,
  Video
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';

interface SidebarProps {
  currentTab: string;
  onNavigate: (tab: string) => void;
  isOpen: boolean;
  onCloseMobile: () => void;
  unreadChatCount?: number;
  onOpenAuth?: (mode?: 'login' | 'register') => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentTab,
  onNavigate,
  isOpen,
  onCloseMobile,
  unreadChatCount = 0,
  onOpenAuth
}) => {
  const { user, profile, role } = useAuth();
  const { t } = useLanguage();

  const handleNav = (tab: string) => {
    onNavigate(tab);
    onCloseMobile();
  };

  const guestNavItems = [
    { id: 'dashboard', label: t('Bosh sahifa (Kirish)', 'Academy Home'), icon: LayoutDashboard, accent: 'amber' },
    { id: 'english-center', label: 'English Center (A1–C1)', icon: Languages, isHighlight: true, accent: 'amber' },
    { id: 'live-sessions', label: t("Sinxron Ta'lim (Jonli)", 'Live Speaking Studio'), icon: Video, isHighlight: true, accent: 'emerald' },
    { id: 'catalog', label: t('Kurslar katalogi', 'Course Syllabus'), icon: Compass, accent: 'sky' },
    { id: 'invitations', label: t('Taklif kodi bilan kirish', 'Admissions Invite'), icon: Key, accent: 'amber' },
    { id: 'games', label: t("Ta'limiy o'yinlar (14)", 'Wordcraft Games (14)'), icon: Gamepad2, accent: 'rose' },
    { id: 'tests', label: t('Test markazi', 'Examination Hall'), icon: HelpCircle, accent: 'amber' }
  ];

  const studentNavItems = [
    { id: 'dashboard', label: t("O'quvchi Kabineti", 'Scholar Hub'), icon: LayoutDashboard, accent: 'sky' },
    { id: 'english-center', label: 'English Center (A1–C1)', icon: Languages, isHighlight: true, accent: 'amber' },
    { id: 'live-sessions', label: t("Sinxron Ta'lim (Jonli)", 'Live Speaking Studio'), icon: Video, isHighlight: true, accent: 'emerald' },
    { id: 'my-courses', label: t('Mening kurslarim', 'My Enrolled Tracks'), icon: BookOpen, accent: 'sky' },
    { id: 'catalog', label: t('Kurslar katalogi', 'Syllabus Library'), icon: Compass, accent: 'sky' },
    { id: 'assignments', label: t('Mening vazifalarim', 'Writing Desk'), icon: ClipboardList, accent: 'amber' },
    { id: 'tests', label: t('Testlar markazi', 'Exam Hall'), icon: HelpCircle, accent: 'amber' },
    { id: 'games', label: t("Ta'limiy o'yinlar", 'Wordcraft Atelier'), icon: Gamepad2, accent: 'rose' },
    { id: 'results', label: t('Mening natijalarim', 'CEFR Observatory'), icon: BarChart3, accent: 'emerald' },
    { id: 'invitations', label: t("Taklif kodi bilan qo'shilish", 'Redeem Invite Code'), icon: Key, accent: 'amber' },
    { id: 'chat', label: t('Ustoz bilan chat', 'Tutor Lounge'), icon: MessageSquare, count: unreadChatCount, accent: 'sky' },
    { id: 'profile', label: t('Mening profilim', 'Scholar Dossier'), icon: Settings, accent: 'slate' }
  ];

  const teacherNavItems = [
    { id: 'dashboard', label: t("O'qituvchi Kabineti", 'Faculty Studio'), icon: LayoutDashboard, accent: 'amber' },
    { id: 'english-center', label: 'English Center (A1–C1)', icon: Languages, isHighlight: true, accent: 'amber' },
    { id: 'live-sessions', label: t("Sinxron Ta'lim (Jonli)", 'Live Speaking Studio'), icon: Video, isHighlight: true, accent: 'emerald' },
    { id: 'invitations', label: t("O'quvchilarga Login & Parol", 'Admissions & Credentials'), icon: UserPlus, isHighlight: true, accent: 'amber' },
    { id: 'my-courses', label: t('Mening kurslarim', 'My Syllabi'), icon: BookOpen, accent: 'sky' },
    { id: 'create-course', label: t('Yangi kurs yaratish', 'Author New Course'), icon: PlusCircle, isAction: true, accent: 'amber' },
    { id: 'assignments', label: t('Vazifalarni tekshirish', 'Editorial Grading'), icon: ClipboardList, accent: 'amber' },
    { id: 'create-test', label: t('Test yaratish (AI)', 'AI Exam Builder'), icon: FileCheck2, accent: 'amber' },
    { id: 'tests', label: t('Testlar bazasi', 'Examination Hall'), icon: HelpCircle, accent: 'amber' },
    { id: 'results', label: t("Natijalar monitoringi", 'Cohort Analytics'), icon: BarChart3, accent: 'emerald' },
    { id: 'catalog', label: t('Ochiq katalog', 'Syllabus Library'), icon: Compass, accent: 'sky' },
    { id: 'chat', label: t("O'quvchilar bilan muloqot", 'Tutor Lounge'), icon: MessageSquare, count: unreadChatCount, accent: 'sky' },
    { id: 'profile', label: t("O'qituvchi profili", 'Faculty Dossier'), icon: Settings, accent: 'slate' }
  ];

  const adminNavItems = [
    { id: 'admin-panel', label: t('Administrator Paneli', 'Chancellor Console'), icon: ShieldCheck, isDanger: true, accent: 'rose' },
    { id: 'dashboard', label: t('Bosh sahifa (Umumiy)', 'Academy Overview'), icon: LayoutDashboard, accent: 'amber' },
    { id: 'english-center', label: 'English Center (A1–C1)', icon: Languages, isHighlight: true, accent: 'amber' },
    { id: 'live-sessions', label: t("Sinxron Ta'lim (Jonli)", 'Live Speaking Studio'), icon: Video, isHighlight: true, accent: 'emerald' },
    { id: 'invitations', label: t("O'quvchilarga Login & Parol", 'Registrar Desk'), icon: UserPlus, isHighlight: true, accent: 'amber' },
    { id: 'my-courses', label: t('Barcha kurslar', 'All Syllabi'), icon: BookOpen, accent: 'sky' },
    { id: 'create-course', label: t('Yangi kurs yaratish', 'Author New Course'), icon: PlusCircle, accent: 'amber' },
    { id: 'assignments', label: t('Vazifalar nazorati', 'Writing Desk'), icon: ClipboardList, accent: 'amber' },
    { id: 'tests', label: t('Testlar markazi', 'Examination Hall'), icon: HelpCircle, accent: 'amber' },
    { id: 'create-test', label: t('Test yaratish (AI)', 'AI Exam Builder'), icon: FileCheck2, accent: 'amber' },
    { id: 'games', label: t("O'yinlar boshqaruvi", 'Wordcraft Atelier'), icon: Gamepad2, accent: 'rose' },
    { id: 'results', label: t('Natijalar monitoringi', 'CEFR Observatory'), icon: BarChart3, accent: 'emerald' },
    { id: 'chat', label: t('Tizim xabarlari', 'Tutor Lounge'), icon: MessageSquare, count: unreadChatCount, accent: 'sky' },
    { id: 'profile', label: t('Tizim sozlamalari', 'Academy Settings'), icon: Settings, accent: 'slate' }
  ];

  const activeItems = !user
    ? guestNavItems
    : role === 'admin'
    ? adminNavItems
    : role === 'teacher'
    ? teacherNavItems
    : studentNavItems;

  return (
    <>
      {isOpen && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-30 md:hidden animate-in fade-in"
        />
      )}

      <aside
        className={`
          fixed md:sticky top-16 bottom-0 left-0 z-40
          w-64 bg-[#0A101F] border-r border-slate-800/80
          flex flex-col flex-shrink-0 transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        `}
      >
        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-2.5">
          {/* Guest Login / Register Top Card */}
          {!user && (
            <div className="mb-3 p-4 rounded-2xl bg-[#0F172A] border border-slate-800 space-y-3">
              <div>
                <h4 className="text-xs font-bold text-white">
                  {t('Akademiyaga Kirish', 'Academy Portal')}
                </h4>
                <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">
                  {t(
                    "Darslar, jonli efir va natijalaringiz uchun profilingizga kiring.",
                    'Sign in to unlock CEFR A1–C1 tracks, live speaking rooms, and grading.'
                  )}
                </p>
              </div>

              <div className="space-y-1.5">
                <button
                  onClick={() => {
                    onOpenAuth?.('login');
                    onCloseMobile();
                  }}
                  className="w-full py-2 px-3 text-xs font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-xl transition-colors flex items-center justify-center gap-1.5"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  <span>{t('Kirish (Login)', 'Sign In')}</span>
                </button>

                <button
                  onClick={() => {
                    onOpenAuth?.('register');
                    onCloseMobile();
                  }}
                  className="w-full py-2 px-3 text-xs font-semibold text-slate-200 hover:text-white bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded-xl transition-colors"
                >
                  {t("Ro'yxatdan O'tish", 'Enroll Free')}
                </button>
              </div>
            </div>
          )}

          {/* Authenticated User Header */}
          {user && profile && (
            <div className="mb-2 p-3 rounded-2xl bg-[#0F172A] border border-slate-800 flex items-center gap-2.5">
              <img
                src={profile.avatarUrl || `https://api.dicebear.com/7.x/initials/svg?seed=${profile.displayName}`}
                alt="Avatar"
                className="w-9 h-9 rounded-xl bg-slate-800 object-cover flex-shrink-0"
              />
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold text-white truncate">{profile.displayName}</p>
                <p className="text-[11px] text-slate-400 mt-0.5 truncate">
                  {role === 'admin'
                    ? 'Admin'
                    : role === 'teacher'
                    ? t("O'qituvchi", 'Instructor')
                    : t("O'quvchi", 'Scholar')}{' '}
                  · @{profile.username}
                </p>
              </div>
            </div>
          )}

          {/* Section Title */}
          <div className="px-3 pt-1 pb-0.5 text-[11px] font-semibold text-slate-500 flex items-center justify-between">
            <span>
              {!user
                ? t('Umumiy bo‘limlar', 'Curriculum')
                : role === 'admin'
                ? t('Boshqaruv', 'Dean’s Office')
                : role === 'teacher'
                ? t("O'qituvchi muhiti", 'Faculty Studio')
                : t("O'quvchi muhiti", 'Study Wings')}
            </span>
            <span className="font-mono text-[10px] text-amber-400">CEFR A1–C1</span>
          </div>

          {/* Navigation List */}
          <nav className="space-y-1">
            {activeItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentTab === item.id;
              const accentClass =
                item.accent === 'emerald'
                  ? 'bg-emerald-500/15 text-emerald-200 border-emerald-500/35'
                  : item.accent === 'amber'
                  ? 'bg-amber-500/15 text-amber-200 border-amber-500/35'
                  : item.accent === 'rose'
                  ? 'bg-rose-500/15 text-rose-200 border-rose-500/35'
                  : 'bg-sky-500/15 text-sky-200 border-sky-500/35';

              const iconActiveColor =
                item.accent === 'emerald'
                  ? 'text-emerald-400'
                  : item.accent === 'amber'
                  ? 'text-amber-400'
                  : item.accent === 'rose'
                  ? 'text-rose-400'
                  : 'text-sky-400';

              return (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  className={`
                    w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold
                    transition-colors group text-left border
                    ${
                      isActive
                        ? accentClass
                        : (item as any).isHighlight
                        ? 'text-slate-200 hover:text-white hover:bg-slate-900 border-transparent'
                        : (item as any).isAction
                        ? 'text-amber-300 hover:text-amber-200 hover:bg-slate-900 border-transparent'
                        : 'text-slate-400 hover:text-slate-100 hover:bg-slate-900/80 border-transparent'
                    }
                  `}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Icon
                      className={`w-4 h-4 flex-shrink-0 transition-colors ${
                        isActive
                          ? iconActiveColor
                          : (item as any).isHighlight
                          ? item.accent === 'emerald'
                            ? 'text-emerald-400'
                            : 'text-amber-400'
                          : 'text-slate-500 group-hover:text-slate-300'
                      }`}
                    />
                    <span className="truncate">{item.label}</span>
                  </div>

                  {(item as any).count && (item as any).count > 0 ? (
                    <span className="w-5 h-5 rounded-full bg-sky-500 text-slate-950 font-bold text-[10px] flex items-center justify-center flex-shrink-0 tabular-nums">
                      {(item as any).count}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Footer Academy Card */}
        <div className="p-3 border-t border-slate-800/80 bg-[#080D1A]/60">
          <div className="p-3 rounded-xl bg-[#0F172A] border border-slate-800">
            <div className="flex items-center gap-2 mb-1">
              <GraduationCap className="w-4 h-4 text-amber-400" />
              <span className="font-editorial text-xs font-bold text-white">English Academy</span>
            </div>
            <p className="text-[11px] text-slate-400 leading-snug">
              {t(
                'Sinxron darslar, CEFR A1–C1 bosqichlari va nutq amaliyoti.',
                'Synchronous classes, CEFR A1–C1 tracks, and fluency practice.'
              )}
            </p>
          </div>
        </div>
      </aside>
    </>
  );
};
