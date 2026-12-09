import React, { useState, useEffect } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Gamepad2,
  Sparkles,
  Play,
  ArrowRight,
  Award,
  Clock,
  Zap,
  Send,
  Flame,
  Video
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { lmsService } from '../../services/lmsService';
import { Course, Enrollment, TestAttempt, GameSession } from '../../types';
import academyHeroImg from '../../assets/images/english_academy_hero_1794991545304.jpg';

interface StudentDashboardProps {
  onNavigate: (tab: string) => void;
  onSelectCourse: (courseId: string) => void;
  onOpenLesson: (courseId: string, lessonId: string) => void;
}

export const StudentDashboard: React.FC<StudentDashboardProps> = ({
  onNavigate,
  onSelectCourse,
  onOpenLesson
}) => {
  const { user, profile } = useAuth();
  const { t } = useLanguage();
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [attempts, setAttempts] = useState<TestAttempt[]>([]);
  const [gameSessions, setGameSessions] = useState<GameSession[]>([]);
  const [loading, setLoading] = useState(true);

  const [aiQuestion, setAiQuestion] = useState('');
  const [aiAnswer, setAiAnswer] = useState<string | null>(null);
  const [aiLoading, setAiLoading] = useState(false);

  useEffect(() => {
    if (user) {
      loadStudentData();
    }
  }, [user]);

  const loadStudentData = async () => {
    setLoading(true);
    try {
      const [allCourses, myEnrollments, myAttempts, myGames] = await Promise.all([
        lmsService.getCourses(),
        lmsService.getStudentEnrollments(user!.uid),
        lmsService.getStudentTestAttempts(user!.uid),
        lmsService.getStudentGameSessions(user!.uid)
      ]);

      setCourses(allCourses);
      setEnrollments(myEnrollments);
      setAttempts(myAttempts);
      setGameSessions(myGames);

      if (myEnrollments.length === 0 && allCourses.length > 0) {
        const welcomeCourse = allCourses[0];
        const newEnrollment = await lmsService.enrollStudent(
          user!.uid,
          profile?.displayName || 'Scholar',
          welcomeCourse
        );
        setEnrollments([newEnrollment]);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const totalXp = gameSessions.reduce((acc, s) => acc + (s.xpEarned || 0), 0) + attempts.length * 30;
  const avgProgress =
    enrollments.length > 0
      ? Math.round(enrollments.reduce((acc, e) => acc + e.progress, 0) / enrollments.length)
      : 0;

  const primaryEnrollment = enrollments[0];
  const primaryCourse = courses.find(c => c.id === primaryEnrollment?.courseId) || courses[0];
  const firstLesson = primaryCourse?.modules?.[0]?.lessons?.[0];

  const handleAskAiTutor = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiQuestion.trim()) return;

    setAiLoading(true);
    setAiAnswer(null);
    try {
      const res = await fetch('/api/ai/lesson-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lessonTitle: primaryCourse?.title || 'English Grammar & Academic Fluency',
          question: aiQuestion.trim()
        })
      });
      const data = await res.json();
      if (data.success) {
        setAiAnswer(data.answer);
      } else {
        setAiAnswer(t('Kechirasiz, javob olishda xatolik yuz berdi.', 'Sorry, could not retrieve an explanation right now.'));
      }
    } catch {
      setAiAnswer(t("Server bilan bog'lanishda xatolik yuz berdi.", 'Connection error while reaching AI Tutor.'));
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="space-y-7 animate-in fade-in max-w-6xl mx-auto pb-8">
      {/* Scholar Welcome Header */}
      <section className="rounded-3xl bg-[#0F172A] border border-slate-800 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div>
          <p className="text-xs font-mono text-sky-400 mb-1.5">
            {t("O'quvchi Kabineti · Scholar Hub", 'Scholar Hub · /ˈskɒlər hʌb/')}
          </p>
          <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-white tracking-tight">
            {t('Xush kelibsiz', 'Welcome back')}, {profile?.displayName || t("O'quvchi", 'Scholar')}
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1.5 max-w-xl leading-relaxed">
            {t(
              "Bugun ingliz tilida yangi bosqichga chiqish uchun ajoyib kun. CEFR darslar, jonli mashg'ulotlar va amaliyotni davom ettiring.",
              'Keep your daily English momentum strong—resume your CEFR lessons, practice speaking live, and sharpen vocabulary.'
            )}
          </p>
        </div>

        <div className="flex items-center gap-3 self-start sm:self-auto">
          <div className="px-4 py-2.5 rounded-2xl bg-slate-900 border border-slate-800 flex items-center gap-2.5">
            <Flame className="w-5 h-5 text-amber-400" />
            <div>
              <span className="text-[11px] text-slate-400 block leading-none">{t('Ketma-ketlik', 'Study Streak')}</span>
              <span className="text-sm font-bold text-white tabular-nums">{t('3 kun', '3 days')}</span>
            </div>
          </div>

          <div className="px-4 py-2.5 rounded-2xl bg-slate-900 border border-slate-800 flex items-center gap-2.5">
            <Zap className="w-5 h-5 text-sky-400" />
            <div>
              <span className="text-[11px] text-slate-400 block leading-none">{t('Jami Tajriba', 'Total XP')}</span>
              <span className="text-sm font-bold text-amber-300 tabular-nums">{totalXp} XP</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Gateway: English Center A1-C1 + Live Studio */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        <div
          onClick={() => onNavigate('english-center')}
          className="lg:col-span-3 cursor-pointer group relative overflow-hidden rounded-3xl border border-amber-500/30 bg-[#0B1221] p-6 flex flex-col justify-between min-h-[190px]"
        >
          <img
            src={academyHeroImg}
            alt="CEFR A1-C1 Track"
            className="absolute inset-0 w-full h-full object-cover opacity-25 group-hover:opacity-35 transition-opacity"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#090F1D]/95 via-[#090F1D]/85 to-[#090F1D]/65" />

          <div className="relative z-10 space-y-2">
            <p className="text-xs font-mono text-amber-300">
              {t('CEFR A1 — C1 Markaziy Dastur · Cambridge Method', 'CEFR A1 — C1 Flagship Track · Cambridge Method')}
            </p>
            <h2 className="font-editorial text-xl sm:text-2xl font-bold text-white group-hover:text-amber-200 transition-colors">
              {t("Ingliz Tilini Mutlaqo Noldan C1 Darajagacha O'rganing", 'Master English Step-by-Step from A1 to C1')}
            </h2>
            <p className="text-xs text-slate-300 max-w-xl leading-relaxed">
              {t(
                "13 bosqichli darslar, talaffuz audio mashqlari, tinglab tushunish, insho yozish va o'qituvchining shaxsiy tahlili.",
                '13-part modules with IPA phonetics, listening dialogues, essay tasks, and personalized instructor rubric reviews.'
              )}
            </p>
          </div>

          <div className="relative z-10 pt-4">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-400 group-hover:bg-amber-300 text-slate-950 text-xs font-bold transition-colors">
              {t("English Centerga O'tish", 'Enter English Center')}
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </span>
          </div>
        </div>

        <div className="lg:col-span-2 rounded-3xl bg-[#0F172A] border border-emerald-500/25 p-6 flex flex-col justify-between">
          <div className="space-y-2.5">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center">
              <Video className="w-5 h-5" />
            </div>
            <h3 className="font-editorial text-lg font-bold text-white">
              {t("Sinxron Ta'lim — Jonli Darslar", 'Live Speaking Studio')}
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              {t(
                "Ustozingiz bilan real vaqtda kamera, ovoz, sinxron doska va jonli so'rovnomalar orqali muloqot qiling.",
                'Join live video speaking workshops with synced whiteboards, collaborative notes, and instant polls.'
              )}
            </p>
          </div>
          <button
            onClick={() => onNavigate('live-sessions')}
            className="mt-4 w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-colors flex items-center justify-center gap-1.5"
          >
            <span>{t("Jonli Studiyaga Kirish", 'Open Live Studio')}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Continue Next Lesson */}
      {primaryCourse && firstLesson && (
        <div className="p-6 rounded-3xl bg-[#0F172A] border border-sky-500/25 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-semibold text-sky-400">
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>{t("O'rganishni davom ettiring", 'Resume Syllabus')}: {primaryCourse.title}</span>
            </div>
            <h3 className="font-editorial text-xl font-bold text-white">{firstLesson.title}</h3>
            <p className="text-xs text-slate-400 line-clamp-2">{firstLesson.theory?.slice(0, 160)}...</p>
            <div className="flex items-center gap-3 text-xs text-slate-400 pt-1">
              <span className="flex items-center gap-1 tabular-nums">
                <Clock className="w-3.5 h-3.5 text-slate-500" /> {firstLesson.durationMinutes} {t('daqiqa', 'min')}
              </span>
              <span aria-hidden="true">·</span>
              <span className="flex items-center gap-1 text-emerald-400">
                <CheckCircle2 className="w-3.5 h-3.5" /> {t('15 bosqichli amaliy dars', '15-Part Guided Lesson')}
              </span>
            </div>
          </div>

          <button
            onClick={() => onOpenLesson(primaryCourse.id, firstLesson.id)}
            className="w-full md:w-auto px-6 py-3 text-xs font-bold text-white bg-sky-600 hover:bg-sky-500 rounded-xl flex items-center justify-center gap-2 transition-colors flex-shrink-0"
          >
            {t('Darsni Boshlash', 'Resume Lesson')} <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* 4 Quick Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <button
          onClick={() => onNavigate('my-courses')}
          className="text-left p-5 rounded-2xl bg-[#0F172A] border border-slate-800 hover:border-sky-500/40 transition-colors"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-400">{t('Mening Kurslarim', 'Enrolled Tracks')}</span>
            <BookOpen className="w-4 h-4 text-sky-400" />
          </div>
          <div className="text-2xl font-bold text-white tabular-nums">{enrollments.length}</div>
          <div className="text-[11px] text-sky-400 mt-1 tabular-nums">
            {t("O'rtacha o'zlashtirish", 'Avg mastery')}: {avgProgress}%
          </div>
        </button>

        <button
          onClick={() => onNavigate('tests')}
          className="text-left p-5 rounded-2xl bg-[#0F172A] border border-slate-800 hover:border-emerald-500/40 transition-colors"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-400">{t('Test Natijalari', 'Exam Attempts')}</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-bold text-white tabular-nums">{attempts.length}</div>
          <div className="text-[11px] text-slate-400 mt-1 tabular-nums">
            {t('Oxirgi natija', 'Latest score')}: {attempts[0] ? `${attempts[0].percentage}%` : t('Mavjud emas', 'None yet')}
          </div>
        </button>

        <button
          onClick={() => onNavigate('games')}
          className="text-left p-5 rounded-2xl bg-[#0F172A] border border-slate-800 hover:border-rose-500/40 transition-colors"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-400">{t("O'yinlar Markazi", 'Wordcraft Atelier')}</span>
            <Gamepad2 className="w-4 h-4 text-rose-400" />
          </div>
          <div className="text-2xl font-bold text-white tabular-nums">14</div>
          <div className="text-[11px] text-rose-300 mt-1 tabular-nums">
            {gameSessions.length} {t("seans o'ynaldi", 'sessions played')}
          </div>
        </button>

        <button
          onClick={() => onNavigate('results')}
          className="text-left p-5 rounded-2xl bg-[#0F172A] border border-slate-800 hover:border-amber-500/40 transition-colors"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-400">{t('Rivojlanish & XP', 'Fluency XP')}</span>
            <Award className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-bold text-white tabular-nums">{totalXp} XP</div>
          <div className="text-[11px] text-amber-400 mt-1">{t("Faol o'quvchi", 'Active Academy Scholar')}</div>
        </button>
      </div>

      {/* Enrolled Courses Progress */}
      <div className="bg-[#0F172A] rounded-3xl border border-slate-800 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-editorial text-lg font-bold text-white flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-sky-400" />
            {t("Yozilgan Kurslarim va O'quv Progressi", 'Active Study Tracks & Mastery')}
          </h2>
          <button
            onClick={() => onNavigate('catalog')}
            className="text-xs text-sky-400 hover:text-sky-300 font-semibold flex items-center gap-1"
          >
            {t('Yangi kurs kashf qilish', 'Browse syllabus')} <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {loading ? (
          <div className="py-10 text-center text-xs text-slate-400">
            {t('Kurslar yuklanmoqda...', 'Loading study tracks...')}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {enrollments.map(enr => {
              const course = courses.find(c => c.id === enr.courseId);
              const isEnglish = enr.courseId.startsWith('eng-');
              const coverSrc = course?.coverImage || academyHeroImg;
              return (
                <div
                  key={enr.id}
                  onClick={() => (isEnglish ? onNavigate('english-center') : onSelectCourse(enr.courseId))}
                  className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-sky-500/40 transition-colors cursor-pointer group"
                >
                  <div className="h-32 rounded-xl overflow-hidden mb-3 bg-slate-800">
                    <img
                      src={coverSrc}
                      alt={enr.courseTitle}
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).src = academyHeroImg;
                      }}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <h4 className="font-bold text-white text-xs sm:text-sm group-hover:text-sky-300 transition-colors line-clamp-1">
                    {enr.courseTitle}
                  </h4>

                  <div className="mt-3">
                    <div className="flex justify-between text-[11px] font-semibold mb-1 tabular-nums">
                      <span className="text-slate-400">{t('Progress', 'Progress')}</span>
                      <span className="text-sky-400">{enr.progress}%</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                      <div
                        className="h-full bg-sky-500 rounded-full transition-all duration-500"
                        style={{ width: `${Math.max(5, enr.progress)}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-800 text-[11px] text-slate-400 tabular-nums">
                    <span>
                      {enr.completedLessons?.length || 0} {t('ta dars yakunlangan', 'lessons completed')}
                    </span>
                    <span className="text-amber-300 font-semibold group-hover:underline">
                      {t('Davom etish →', 'Continue →')}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Interactive AI English Coach */}
      <div className="p-6 rounded-3xl bg-[#0F172A] border border-amber-500/25">
        <div className="flex items-center gap-2 mb-1.5">
          <Sparkles className="w-5 h-5 text-amber-400" />
          <h2 className="font-editorial text-lg font-bold text-white">
            {t('AI Ingliz Tili Repetitori', 'AI Grammar & Fluency Coach')}
          </h2>
        </div>
        <p className="text-xs text-slate-400 mb-4">
          {t(
            "Grammatika qoidasi, so'z farqi yoki insho tuzilishi haqida istalgan savolingizni yozing.",
            'Ask any question about English grammar, phrasal verbs, IELTS structure, or vocabulary nuances.'
          )}
        </p>

        <form onSubmit={handleAskAiTutor} className="flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            placeholder={t(
              "masalan: Present Perfect va Past Simple farqi nimada?",
              'e.g., What is the difference between Present Perfect and Past Simple?'
            )}
            value={aiQuestion}
            onChange={(e) => setAiQuestion(e.target.value)}
            className="flex-1 px-4 py-2.5 text-xs bg-slate-900 text-white rounded-xl border border-slate-800 focus:border-amber-500/60 focus:outline-none"
          />
          <button
            type="submit"
            disabled={aiLoading}
            className="px-5 py-2.5 text-xs font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-xl flex items-center justify-center gap-1.5 transition-colors disabled:opacity-50"
          >
            {aiLoading ? t("O'ylanmoqda...", 'Analyzing...') : <><Send className="w-3.5 h-3.5" /> {t("So'rash", 'Ask Coach')}</>}
          </button>
        </form>

        {aiAnswer && (
          <div className="mt-4 p-4 rounded-2xl bg-slate-900 border border-slate-800 text-xs text-slate-200 leading-relaxed whitespace-pre-line animate-in fade-in">
            <span className="font-bold text-amber-300 block mb-1">
              {t('AI Repetitor javobi:', 'Coach Explanation:')}
            </span>
            {aiAnswer}
          </div>
        )}
      </div>
    </div>
  );
};
