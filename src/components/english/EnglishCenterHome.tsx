import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  BookOpen,
  PlusCircle,
  Users,
  Clock,
  Search,
  Key,
  BarChart3,
  ClipboardCheck,
  ArrowRight,
  ShieldCheck,
  RefreshCw
} from 'lucide-react';
import { EnglishCourse, CEFRLevel, EnglishLesson } from '../../types';
import {
  englishService,
  isMarjonaProfile,
  ENGLISH_CENTER_OWNER_NAME
} from '../../services/englishService';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { CEFR_LEVELS_INFO } from '../../data/englishCenterData';
import { EnglishCourseDetail } from './EnglishCourseDetail';
import { EnglishLessonViewer } from './EnglishLessonViewer';
import { EnglishTeacherReview } from './EnglishTeacherReview';
import { EnglishSkillsHub } from './EnglishSkillsHub';
import { EnglishCourseCreator } from './EnglishCourseCreator';
import { EnglishJoinRequests } from './EnglishJoinRequests';
import { EnglishAnalytics } from './EnglishAnalytics';
import cefrAtelierImg from '../../assets/images/english_cefr_atelier_1794993676549.jpg';

const CEFR_DARK_ACCENTS: Record<CEFRLevel, { badge: string; border: string; ring: string }> = {
  A1: { badge: 'text-emerald-300', border: 'border-emerald-500/30', ring: 'border-emerald-400 bg-emerald-500/10' },
  A2: { badge: 'text-sky-300', border: 'border-sky-500/30', ring: 'border-sky-400 bg-sky-500/10' },
  B1: { badge: 'text-cyan-300', border: 'border-cyan-500/30', ring: 'border-cyan-400 bg-cyan-500/10' },
  'B1+': { badge: 'text-teal-300', border: 'border-teal-500/30', ring: 'border-teal-400 bg-teal-500/10' },
  B2: { badge: 'text-amber-300', border: 'border-amber-500/30', ring: 'border-amber-400 bg-amber-500/10' },
  C1: { badge: 'text-rose-300', border: 'border-rose-500/30', ring: 'border-rose-400 bg-rose-500/10' }
};

export const EnglishCenterHome: React.FC = () => {
  const { user, profile, isTeacher, isAdmin } = useAuth();
  const { t } = useLanguage();

  const [activeView, setActiveView] = useState<string>('hub');
  const [courses, setCourses] = useState<EnglishCourse[]>([]);
  const [selectedCourse, setSelectedCourse] = useState<EnglishCourse | null>(null);
  const [selectedLesson, setSelectedLesson] = useState<EnglishLesson | null>(null);
  const [selectedLevelFilter, setSelectedLevelFilter] = useState<CEFRLevel | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [pendingReviewsCount, setPendingReviewsCount] = useState<number>(0);

  const [fastCode, setFastCode] = useState('');
  const [fastCodeMsg, setFastCodeMsg] = useState('');
  const [transferBusy, setTransferBusy] = useState(false);
  const [transferNotice, setTransferNotice] = useState('');

  const isMarjona = isMarjonaProfile({
    displayName: profile?.displayName,
    username: profile?.username,
    email: user?.email
  });

  useEffect(() => {
    loadCourses();
  }, [user?.uid, user?.email, profile?.displayName]);

  const loadCourses = async () => {
    const list = await englishService.getCourses();
    setCourses(list);
    if (selectedCourse) {
      const updated = list.find(c => c.id === selectedCourse.id);
      if (updated) setSelectedCourse(updated);
    }
    const subs = await englishService.getSubmissions();
    setPendingReviewsCount(subs.filter(s => s.status === 'pending').length);
  };

  const handleOpenCourse = (course: EnglishCourse) => {
    setSelectedCourse(course);
    setActiveView('course-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenLesson = (lesson: EnglishLesson, course: EnglishCourse) => {
    setSelectedCourse(course);
    setSelectedLesson(lesson);
    setActiveView('lesson-viewer');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFastJoin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fastCode.trim()) return;
    const target = await englishService.getCourseByCode(fastCode.trim());
    if (target) {
      handleOpenCourse(target);
      setFastCodeMsg('');
    } else {
      setFastCodeMsg(
        t(`"${fastCode}" kodi bo'yicha kurs topilmadi.`, `No CEFR course found for code "${fastCode}".`)
      );
    }
  };

  const handleSyncTransferToMarjona = async () => {
    setTransferBusy(true);
    setTransferNotice('');
    try {
      const res = await englishService.transferEnglishCenterToMarjona(
        isMarjona && user?.uid ? user.uid : undefined,
        isMarjona && profile?.displayName ? profile.displayName : undefined
      );
      await loadCourses();
      setTransferNotice(
        t(
          `English Center (A1–C1) kurslari va huquqlari "${res.displayName}" profiliga muvaffaqiyatli o'tkazildi.`,
          `English Center (A1–C1) ownership & rights synced to "${res.displayName}".`
        )
      );
    } finally {
      setTransferBusy(false);
    }
  };

  const filteredCourses = courses.filter(c => {
    if (selectedLevelFilter !== 'all' && c.level !== selectedLevelFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        c.title.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.courseCode.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-8">
      {/* CAMBRIDGE FOLIO SUB-NAVIGATION BAR */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-[#0F172A] p-2.5 rounded-2xl border border-slate-800">
        <div className="flex items-center gap-1.5 overflow-x-auto py-1">
          {[
            { id: 'hub', label: t('Kurslar & Darajalar', 'CEFR Tracks'), icon: BookOpen },
            { id: 'skills', label: t("6 Asosiy Ko'nikma", '6 Fluency Skills'), icon: Sparkles },
            {
              id: 'teacher-review',
              label: t('Topshiriqlar Tekshiruvi', 'Teacher Review'),
              icon: ClipboardCheck,
              badge: pendingReviewsCount > 0 ? `${pendingReviewsCount}` : undefined
            },
            { id: 'join-requests', label: t("Takliflar & So'rovlar", 'Admissions & Invites'), icon: Users },
            { id: 'analytics', label: t("Ko'rsatkichlar", 'Proficiency'), icon: BarChart3 }
          ].map(tab => {
            const Icon = tab.icon;
            const isActive = activeView === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveView(tab.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-amber-400 text-slate-950 font-bold'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/70'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
                {tab.badge && (
                  <span
                    className={`ml-0.5 px-1.5 py-0.5 rounded-md text-[10px] font-mono font-bold tabular-nums ${
                      isActive ? 'bg-slate-950 text-amber-300' : 'bg-amber-500/20 text-amber-300'
                    }`}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {(isTeacher || isAdmin) && (
          <button
            onClick={() => {
              setActiveView('create-course');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold transition-colors whitespace-nowrap"
          >
            <PlusCircle className="w-4 h-4" />
            <span>{t('Yangi Kurs Yaratish', 'Author CEFR Course')}</span>
          </button>
        )}
      </div>

      {activeView === 'course-detail' && selectedCourse && (
        <EnglishCourseDetail
          course={selectedCourse}
          onBack={() => setActiveView('hub')}
          onSelectLesson={(lesson) => handleOpenLesson(lesson, selectedCourse)}
        />
      )}

      {activeView === 'lesson-viewer' && selectedLesson && selectedCourse && (
        <EnglishLessonViewer
          lesson={selectedLesson}
          course={selectedCourse}
          onBack={() => setActiveView('course-detail')}
        />
      )}

      {activeView === 'teacher-review' && <EnglishTeacherReview onBack={() => setActiveView('hub')} />}

      {activeView === 'skills' && (
        <EnglishSkillsHub onOpenTeacherReview={() => setActiveView('teacher-review')} />
      )}

      {activeView === 'create-course' && (
        <EnglishCourseCreator
          onBack={() => setActiveView('hub')}
          onCreated={async (newCourseId) => {
            const list = await englishService.getCourses();
            setCourses(list);
            const created = list.find(c => c.id === newCourseId);
            if (created) handleOpenCourse(created);
            else setActiveView('hub');
          }}
        />
      )}

      {activeView === 'join-requests' && (
        <EnglishJoinRequests
          onBack={() => setActiveView('hub')}
          onCreateCourse={() => setActiveView('create-course')}
        />
      )}

      {activeView === 'analytics' && (
        <EnglishAnalytics onOpenTeacherReview={() => setActiveView('teacher-review')} />
      )}

      {activeView === 'hub' && (
        <div className="space-y-7 animate-in fade-in">
          {/* CAMBRIDGE CURRICULUM FOLIO HERO BANNER */}
          <section className="relative overflow-hidden rounded-3xl border border-amber-500/25 bg-[#0B1221] min-h-[290px] flex items-end">
            <img
              src={cefrAtelierImg}
              alt="Cambridge CEFR English Curriculum Folio"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#070B16]/95 via-[#070B16]/85 to-[#070B16]/55" />

            <div className="relative z-10 p-6 sm:p-9 max-w-3xl space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-amber-300">
                <span>Cambridge Curriculum Folio</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono text-slate-300">/ˈkeɪmbrɪdʒ ˈsɪləbəs/</span>
                <span aria-hidden="true">·</span>
                <span className="text-sky-300">CEFR A1 — C1</span>
              </div>

              <h1 className="font-editorial text-2xl sm:text-4xl font-bold text-white tracking-tight leading-tight text-balance">
                {t(
                  "Ingliz Tilini Mutlaqo Noldan C1 Darajagacha O'rganing",
                  'Structured CEFR A1–C1 English Curriculum & Fluency Studio'
                )}
              </h1>

              <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
                {t(
                  "6 ta xalqaro CEFR darajasi, har bir darsda 15 bosqichli metodika, jonli talaffuz audiolari, fonetik transkripsiyalar va ustozning shaxsiy tahlili.",
                  'Six progressive proficiency stages with 15-part guided lessons, IPA phonetics, dialogue audio, writing drills, and direct instructor feedback.'
                )}
              </p>

              <form onSubmit={handleFastJoin} className="pt-1 flex flex-col sm:flex-row gap-2.5 max-w-lg">
                <div className="relative flex-1">
                  <Key className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={fastCode}
                    onChange={(e) => setFastCode(e.target.value)}
                    placeholder={t('Kurs kodi (masalan: ENG-A1-1001)...', 'Enter course code (e.g., ENG-A1-1001)...')}
                    className="w-full text-xs font-mono uppercase bg-slate-900/95 border border-slate-700 rounded-xl pl-9 pr-3 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-400"
                  />
                </div>
                <button
                  type="submit"
                  className="px-5 py-3 bg-amber-400 hover:bg-amber-300 text-slate-950 rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  <span>{t("Kursga O'tish", 'Open Track')}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
              {fastCodeMsg && (
                <p className="text-xs text-rose-300 font-semibold">{fastCodeMsg}</p>
              )}
            </div>
          </section>

          {/* PRESERVED: Ownership Status Strip for Marjona Abdurasulova / Admin */}
          {(isTeacher || isAdmin || isMarjona) && (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 py-3.5 rounded-2xl bg-[#0F172A] border border-emerald-500/30 text-xs">
              <div className="flex items-center gap-2.5 text-emerald-200">
                <ShieldCheck className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                <div>
                  <span className="font-semibold text-slate-300">
                    {t('English Center (A1–C1) Yaratuvchisi va Egasi: ', 'English Center (A1–C1) Creator & Owner: ')}
                  </span>
                  <strong className="font-bold text-emerald-300">{ENGLISH_CENTER_OWNER_NAME}</strong>
                  {isMarjona && (
                    <span className="ml-2 text-[11px] font-mono text-emerald-400">
                      · {t('Huquqlar faol', 'Owner Rights Active')}
                    </span>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-2">
                {transferNotice && <span className="text-[11px] font-semibold text-emerald-300">{transferNotice}</span>}
                {(isAdmin || isMarjona) && (
                  <button
                    onClick={handleSyncTransferToMarjona}
                    disabled={transferBusy}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-200 border border-emerald-500/35 font-semibold text-xs transition-colors disabled:opacity-60"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${transferBusy ? 'animate-spin' : ''}`} />
                    {isMarjona
                      ? t('Huquqlarni profilga sinxronlash', 'Sync Rights to My Profile')
                      : t('Marjona Abdurasulovaga sinxronlash', 'Sync Ownership to Marjona Abdurasulova')}
                  </button>
                )}
              </div>
            </div>
          )}

          {/* CEFR 6 LEVELS LADDER */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-editorial text-lg font-bold text-white">
                  {t('Kurs Darajalari (CEFR Framework)', 'CEFR Proficiency Ladder')}
                </h2>
                <p className="text-xs text-slate-400">
                  {t("Xalqaro standartdagi 6 ta ingliz tili bosqichi", 'Select any CEFR band to filter active tracks')}
                </p>
              </div>
              {selectedLevelFilter !== 'all' && (
                <button
                  onClick={() => setSelectedLevelFilter('all')}
                  className="text-xs text-amber-300 hover:text-amber-200 font-semibold"
                >
                  {t('Filtrni bekor qilish (Barchasi)', 'Show All Levels')}
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {(['A1', 'A2', 'B1', 'B1+', 'B2', 'C1'] as CEFRLevel[]).map(lvl => {
                const info = CEFR_LEVELS_INFO[lvl];
                const dark = CEFR_DARK_ACCENTS[lvl];
                const isSelected = selectedLevelFilter === lvl;
                const countForLevel = courses.filter(c => c.level === lvl).length;

                return (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setSelectedLevelFilter(isSelected ? 'all' : lvl)}
                    className={`p-4 rounded-2xl border text-left transition-colors ${
                      isSelected
                        ? dark.ring
                        : `bg-[#0F172A] ${dark.border} hover:bg-[#131C31]`
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className={`font-mono text-base font-bold ${dark.badge}`}>{lvl}</span>
                      <span className="text-[11px] font-mono text-slate-400 tabular-nums">{info.estimatedHours}h</span>
                    </div>

                    <div className="text-xs font-bold text-white line-clamp-1 mb-1">{info.badge}</div>
                    <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed">{info.description}</p>

                    <div className="mt-3 pt-2.5 border-t border-slate-800 text-[11px] font-semibold text-amber-300 flex items-center justify-between tabular-nums">
                      <span>
                        {countForLevel} {t('ta kurs', 'tracks')}
                      </span>
                      <span>→</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* ACTIVE ENGLISH COURSES GRID */}
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="font-editorial text-lg font-bold text-white flex items-center gap-2 tabular-nums">
                  <BookOpen className="w-5 h-5 text-amber-400" />
                  {t('Mavjud Ingliz Tili Kurslari', 'English Center Syllabi')} ({filteredCourses.length})
                </h2>
                <p className="text-xs text-slate-400">
                  {selectedLevelFilter === 'all'
                    ? t("Barcha darajalar bo'yicha faol o'quv dasturlari", 'Active programs across all CEFR bands')
                    : t(`${selectedLevelFilter} darajasiga oid dasturlar`, `Showing tracks for CEFR ${selectedLevelFilter}`)}
                </p>
              </div>

              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t("Kurs nomi yoki kodi bo'yicha...", 'Search by track name or code...')}
                  className="w-full text-xs bg-[#0F172A] border border-slate-800 rounded-xl pl-9 pr-3 py-2.5 text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-500/60"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredCourses.map(course => {
                const dark = CEFR_DARK_ACCENTS[course.level] || CEFR_DARK_ACCENTS.A1;
                return (
                  <div
                    key={course.id}
                    onClick={() => handleOpenCourse(course)}
                    className="rounded-3xl bg-[#0F172A] border border-slate-800 hover:border-amber-500/45 transition-colors overflow-hidden flex flex-col group cursor-pointer"
                  >
                    <div className="h-44 w-full relative overflow-hidden bg-slate-900">
                      <img
                        src={course.coverImage || cefrAtelierImg}
                        alt={course.title}
                        referrerPolicy="no-referrer"
                        onError={(e) => {
                          (e.currentTarget as HTMLImageElement).src = cefrAtelierImg;
                        }}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#080D1A]/95 via-[#080D1A]/25 to-transparent" />

                      <div className="absolute top-3 left-3 flex items-center gap-2 text-[11px] font-mono font-bold">
                        <span className={`px-2 py-0.5 rounded-md bg-slate-950/85 border border-slate-700 ${dark.badge}`}>
                          {course.level}
                        </span>
                        <span className="px-2 py-0.5 rounded-md bg-slate-950/85 border border-slate-700 text-slate-200">
                          {course.courseCode}
                        </span>
                      </div>

                      <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-slate-200 tabular-nums">
                        <span className="flex items-center gap-1 font-medium">
                          <Clock className="w-3.5 h-3.5 text-amber-400" /> {course.durationWeeks}{' '}
                          {t('hafta', 'wks')}
                        </span>
                        <span className="flex items-center gap-1 font-medium">
                          <Users className="w-3.5 h-3.5 text-sky-400" /> {course.enrolledCount}{' '}
                          {t("o'quvchi", 'scholars')}
                        </span>
                      </div>
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-2">
                        <h3 className="font-editorial text-base font-bold text-white group-hover:text-amber-300 transition-colors line-clamp-1">
                          {course.title}
                        </h3>
                        <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">{course.description}</p>
                      </div>

                      <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs tabular-nums">
                        <span className="text-slate-400">
                          {t('Ustoz:', 'Instructor:')}{' '}
                          <strong className="text-slate-200">{course.teacherName}</strong>
                        </span>
                        <span className="text-amber-300 font-bold flex items-center gap-1">
                          {course.lessonsCount} {t('ta dars', 'lessons')} →
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
