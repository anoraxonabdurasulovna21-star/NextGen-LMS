import React, { useState, useEffect } from 'react';
import {
  BookOpen,
  PlusCircle,
  UserPlus,
  ClipboardList,
  FileCheck2,
  HelpCircle,
  BarChart3,
  MessageSquare,
  Sparkles,
  ArrowRight,
  Video
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { lmsService, isCourseOwnedByUser } from '../../services/lmsService';
import { Course, Submission, Test } from '../../types';
import academyHeroImg from '../../assets/images/english_academy_hero_1794991545304.jpg';

interface TeacherDashboardProps {
  onNavigate: (tab: string) => void;
  onSelectCourse: (courseId: string) => void;
}

export const TeacherDashboard: React.FC<TeacherDashboardProps> = ({
  onNavigate,
  onSelectCourse
}) => {
  const { user, profile } = useAuth();
  const { t } = useLanguage();
  const [courses, setCourses] = useState<Course[]>([]);
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [tests, setTests] = useState<Test[]>([]);
  const [loading, setLoading] = useState(true);

  const [gradingSubmission, setGradingSubmission] = useState<Submission | null>(null);
  const [evaluatingAi, setEvaluatingAi] = useState(false);
  const [aiResult, setAiResult] = useState<any | null>(null);
  const [gradeInput, setGradeInput] = useState<number>(85);
  const [feedbackInput, setFeedbackInput] = useState<string>('');

  useEffect(() => {
    loadTeacherData();
  }, [user]);

  const loadTeacherData = async () => {
    setLoading(true);
    try {
      const allCourses = await lmsService.getCourses();
      const teacherCourses =
        profile?.role === 'admin'
          ? allCourses
          : allCourses.filter(c => isCourseOwnedByUser(user, c));
      setCourses(teacherCourses || []);

      const allSubs = user ? await lmsService.getSubmissions() : [];
      setSubmissions(allSubs || []);

      const allTests = await lmsService.getTests();
      setTests(allTests || []);
    } catch (e) {
      console.error('Teacher data load warning:', e);
    } finally {
      setLoading(false);
    }
  };

  const pendingSubmissions = submissions.filter(s => s.status === 'submitted');

  const handleRequestAiGrading = async (sub: Submission) => {
    setGradingSubmission(sub);
    setEvaluatingAi(true);
    setAiResult(null);
    try {
      const res = await fetch('/api/ai/grade-submission', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          assignmentTitle: "English Essay & Practical Task",
          submissionContent: sub.content,
          maxPoints: 100
        })
      });
      const data = await res.json();
      if (data.success && data.evaluation) {
        setAiResult(data.evaluation);
        setGradeInput(data.evaluation.suggestedGrade || 85);
        setFeedbackInput(data.evaluation.detailedFeedback || '');
      }
    } catch (e) {
      console.error(e);
    } finally {
      setEvaluatingAi(false);
    }
  };

  const handleSaveGrade = async () => {
    if (!gradingSubmission) return;
    try {
      await lmsService.gradeSubmission(gradingSubmission.id, gradeInput, feedbackInput, 'graded');
      setSubmissions(
        submissions.map(s =>
          s.id === gradingSubmission.id
            ? { ...s, grade: gradeInput, feedback: feedbackInput, status: 'graded' }
            : s
        )
      );
      setGradingSubmission(null);
    } catch (e) {
      console.error(e);
    }
  };

  const actionCards = [
    {
      id: 'live-sessions',
      title: t("Sinxron Ta'lim (Jonli Dars)", 'Live Speaking Studio'),
      icon: Video,
      count: t("Doska, Efir & So'rovnoma", 'Video, whiteboard & live polls'),
      badgeStyle: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
    },
    {
      id: 'english-center',
      title: 'English Center (A1–C1)',
      icon: Sparkles,
      count: t('CEFR darslar & Tekshiruv', 'CEFR modules & essay review'),
      badgeStyle: 'bg-amber-500/15 text-amber-400 border-amber-500/30'
    },
    {
      id: 'invitations',
      title: t("O'quvchilar & Login-Parol", 'Roster & Student Logins'),
      icon: UserPlus,
      count: t("Ro'yxat, parol & guruh boshqaruvi", 'Emails, passwords & group removal'),
      badgeStyle: 'bg-sky-500/15 text-sky-400 border-sky-500/30'
    },
    {
      id: 'my-courses',
      title: t('Mening kurslarim', 'My Syllabi'),
      icon: BookOpen,
      count: `${courses.length} ${t('ta faol', 'active courses')}`,
      badgeStyle: 'bg-sky-500/15 text-sky-400 border-sky-500/30'
    },
    {
      id: 'create-course',
      title: t('Yangi kurs yaratish', 'Author New Course'),
      icon: PlusCircle,
      count: t('Modullar & Darslar', 'Modules & CEFR lessons'),
      badgeStyle: 'bg-amber-500/15 text-amber-400 border-amber-500/30'
    },
    {
      id: 'assignments',
      title: t('Vazifa yaratish', 'Writing Desk'),
      icon: ClipboardList,
      count: `${submissions.length} ${t('topshirilgan', 'submissions')}`,
      badgeStyle: 'bg-amber-500/15 text-amber-400 border-amber-500/30'
    },
    {
      id: 'create-test',
      title: t('Test yaratish (AI)', 'AI Exam Builder'),
      icon: FileCheck2,
      count: t('Tezkor test generatsiyasi', 'Generate proficiency quizzes'),
      badgeStyle: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
    },
    {
      id: 'tests',
      title: t('Testlarim', 'Examination Hall'),
      icon: HelpCircle,
      count: `${tests.length} ${t('ta faol', 'published exams')}`,
      badgeStyle: 'bg-amber-500/15 text-amber-400 border-amber-500/30'
    },
    {
      id: 'results',
      title: t('Natijalar va statistika', 'Cohort Analytics'),
      icon: BarChart3,
      count: t("O'zlashtirish tahlili", 'CEFR progress metrics'),
      badgeStyle: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
    },
    {
      id: 'chat',
      title: t('Shaxsiy chatlar', 'Tutor Lounge'),
      icon: MessageSquare,
      count: t('Talabalar bilan muloqot', 'Direct coaching messages'),
      badgeStyle: 'bg-sky-500/15 text-sky-400 border-sky-500/30'
    }
  ];

  return (
    <div className="space-y-7 animate-in fade-in max-w-6xl mx-auto pb-8">
      {/* Faculty Studio Header */}
      <div className="rounded-3xl bg-[#0F172A] border border-slate-800 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-mono text-amber-300 mb-1.5">
            {t("O'qituvchi Studiyasi · Faculty Desk", 'Faculty Studio · /ˈfækəlti ˈstjuːdiəʊ/')}
          </p>
          <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-white tracking-tight">
            {t('Assalomu alaykum', 'Welcome back')}, {profile?.displayName || t('Ustoz', 'Instructor')}
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-2xl leading-relaxed">
            {t(
              "Ingliz tili kurslaringiz, sinxron jonli darslar, testlar va o'quvchilar natijalarini shu yerdan boshqaring.",
              'Manage your English syllabi, host synchronous live speaking sessions, provision student logins, and grade essays.'
            )}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
          <button
            onClick={() => onNavigate('live-sessions')}
            className="px-4 py-2.5 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-500 rounded-xl flex items-center gap-1.5 transition-colors"
          >
            <Video className="w-4 h-4" /> {t('Jonli Dars Boshlash', 'Host Live Class')}
          </button>
          <button
            onClick={() => onNavigate('create-course')}
            className="px-4 py-2.5 text-xs font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-xl flex items-center gap-1.5 transition-colors"
          >
            <PlusCircle className="w-4 h-4" /> {t('Yangi Kurs Yaratish', 'New Syllabus')}
          </button>
        </div>
      </div>

      {/* Flagship English Center & Review Gateway */}
      <div
        onClick={() => onNavigate('english-center')}
        className="cursor-pointer group rounded-3xl bg-[#0F172A] border border-amber-500/30 hover:border-amber-400/60 p-6 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div className="space-y-1.5">
          <p className="text-xs font-mono text-amber-300">
            {t('English Learning Center · A1–C1 Tekshiruv Markazi', 'English Learning Center · A1–C1 Curriculum & Grading')}
          </p>
          <h2 className="font-editorial text-lg sm:text-xl font-bold text-white group-hover:text-amber-200 transition-colors">
            {t(
              "Ingliz Tili Kurslari, O'quvchilar Topshiriqlarini Tekshirish & Takliflar",
              'Inspect CEFR Modules, Grade Student Essays & Approve Enrollments'
            )}
          </h2>
          <p className="text-xs text-slate-400 max-w-xl">
            {t(
              "O'quvchilar javoblarini tekshiring, xatolarni belgilang, ball qo'ying va taklif havolalari orqali yangi o'quvchilarni qabul qiling.",
              'Provide inline writing feedback, assign scores, and manage join requests for English Center tracks.'
            )}
          </p>
        </div>

        <button
          onClick={() => onNavigate('english-center')}
          className="self-start sm:self-center px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold transition-colors flex items-center gap-2 flex-shrink-0"
        >
          {t("Markazni Ochish", 'Open Review Console')} <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Faculty Workspace Tiles */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3.5">
        {actionCards.map(c => {
          const Icon = c.icon;
          return (
            <button
              key={c.id}
              onClick={() => onNavigate(c.id)}
              className="p-4 rounded-2xl bg-[#0F172A] border border-slate-800 hover:border-amber-500/40 text-left group transition-colors"
            >
              <div className={`w-9 h-9 rounded-xl border ${c.badgeStyle} flex items-center justify-center mb-3`}>
                <Icon className="w-4 h-4" />
              </div>
              <h3 className="text-xs sm:text-sm font-bold text-white group-hover:text-amber-300 transition-colors leading-snug">
                {c.title}
              </h3>
              <p className="text-[11px] text-slate-400 mt-1 line-clamp-1">{c.count}</p>
            </button>
          );
        })}
      </div>

      {/* Pending Student Submissions */}
      <div className="bg-[#0F172A] rounded-3xl border border-slate-800 p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <h2 className="font-editorial text-lg font-bold text-white flex items-center gap-2">
              <ClipboardList className="w-5 h-5 text-amber-400" />
              {t("Tekshirilishi Kerak Bo'lgan Topshiriqlar", 'Pending Submissions Queue')}
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              {t(
                "O'quvchilar yuborgan amaliy ishlar va tezkor AI baholash tavsiyalari",
                'Review student submissions with rubric evaluation and instant grading assistance'
              )}
            </p>
          </div>
          <span className="text-xs font-mono font-bold text-amber-300 tabular-nums">
            {pendingSubmissions.length} {t('ta kutilmoqda', 'pending')}
          </span>
        </div>

        {loading ? (
          <div className="py-8 text-center text-slate-400 text-xs">{t('Yuklanmoqda...', 'Loading submissions...')}</div>
        ) : pendingSubmissions.length === 0 ? (
          <div className="py-8 text-center text-slate-500 text-xs">
            {t("Barcha topshiriqlar tekshirib bo'lingan! Yangi topshiriqlar bu yerda ko'rinadi.", 'All caught up! New student work will appear here.')}
          </div>
        ) : (
          <div className="space-y-3">
            {pendingSubmissions.map(sub => (
              <div
                key={sub.id}
                className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-white text-xs sm:text-sm">{sub.studentName}</span>
                    <span className="text-[11px] text-slate-400 tabular-nums">
                      · {new Date(sub.submittedAt).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 mt-1 line-clamp-2 bg-slate-950/60 p-2.5 rounded-lg border border-slate-800/80 font-mono">
                    {sub.content}
                  </p>
                </div>

                <button
                  onClick={() => handleRequestAiGrading(sub)}
                  className="px-4 py-2 text-xs font-bold text-amber-300 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 rounded-xl flex items-center gap-1.5 transition-colors flex-shrink-0"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  {t('Tekshirish & Baholash', 'Evaluate & Grade')}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Instructor Syllabi Overview */}
      <div className="bg-[#0F172A] rounded-3xl border border-slate-800 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-editorial text-lg font-bold text-white flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-sky-400" />
            {t('Mening Kurslarim', 'Authored Syllabi')}
          </h2>
          <button
            onClick={() => onNavigate('my-courses')}
            className="text-xs text-sky-400 hover:text-sky-300 font-semibold flex items-center gap-1"
          >
            {t("Barchasini ko'rish", 'View all')} <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {courses.length === 0 ? (
          <div className="py-10 text-center space-y-3">
            <p className="text-xs text-slate-400">
              {t(
                "Siz hali kurs yaratmagansiz. Yangi kurs yaratib, o'quvchilarga login va parol berishingiz mumkin.",
                'No authored courses yet. Create your first syllabus and invite learners with personal credentials.'
              )}
            </p>
            <button
              onClick={() => onNavigate('create-course')}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-xl"
            >
              <PlusCircle className="w-4 h-4" /> {t('Yangi Kurs Yaratish', 'Author First Course')}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {courses.slice(0, 3).map(course => (
              <div
                key={course.id}
                onClick={() => onSelectCourse(course.id)}
                className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-amber-500/40 transition-colors cursor-pointer group"
              >
                <div className="h-32 rounded-xl overflow-hidden mb-3 bg-slate-800">
                  <img
                    src={course.coverImage || academyHeroImg}
                    alt={course.title}
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src = academyHeroImg;
                    }}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                </div>
                <h4 className="font-bold text-white text-xs sm:text-sm group-hover:text-amber-300 transition-colors line-clamp-1">
                  {course.title}
                </h4>
                <p className="text-[11px] text-slate-400 line-clamp-2 mt-1">{course.description}</p>
                <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-800 text-[11px] text-slate-400 tabular-nums">
                  <span>
                    {course.modules?.length || 0} {t('ta modul', 'modules')}
                  </span>
                  <span className="text-sky-400 font-semibold">
                    {course.enrolledCount || 0} {t("o'quvchi", 'scholars')}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Grading Modal */}
      {gradingSubmission && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-lg bg-[#0F172A] border border-slate-800 rounded-3xl p-6 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-4">
              <h3 className="font-editorial text-lg font-bold text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400" /> {t('Topshiriqni Baholash', 'Grade Submission')}
              </h3>
              <button onClick={() => setGradingSubmission(null)} className="text-slate-400 hover:text-white text-xs">
                {t('Yopish', 'Close')}
              </button>
            </div>

            <div className="mb-4">
              <p className="text-xs font-semibold text-slate-400">{t('Talaba javobi:', 'Student Response:')}</p>
              <div className="mt-1 p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 font-mono max-h-36 overflow-y-auto">
                {gradingSubmission.content}
              </div>
            </div>

            {evaluatingAi ? (
              <div className="py-8 text-center text-xs text-amber-300 flex flex-col items-center gap-2">
                <div className="w-6 h-6 border-2 border-amber-400 border-t-transparent rounded-full animate-spin" />
                <span>{t('Topshiriq tahlil qilinmoqda...', 'Analyzing response against rubric...')}</span>
              </div>
            ) : aiResult ? (
              <div className="mb-4 p-3.5 rounded-2xl bg-slate-900 border border-amber-500/30 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-amber-300">{t('Tavsiya etilgan ball:', 'Suggested Score:')}</span>
                  <span className="font-mono font-bold text-white tabular-nums">{aiResult.suggestedGrade}/100</span>
                </div>
                {aiResult.strengths && (
                  <p className="text-emerald-300">
                    <strong className="text-emerald-400">{t('Yutuqlari:', 'Strengths:')}</strong> {aiResult.strengths}
                  </p>
                )}
                {aiResult.improvements && (
                  <p className="text-amber-200">
                    <strong className="text-amber-400">{t('Takomillashtirish:', 'To Improve:')}</strong> {aiResult.improvements}
                  </p>
                )}
              </div>
            ) : null}

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  {t("Qo'yiladigan ball (0 - 100):", 'Final Score (0–100):')}
                </label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={gradeInput}
                  onChange={(e) => setGradeInput(parseInt(e.target.value) || 0)}
                  className="w-full px-3 py-2 text-xs bg-slate-900 text-white rounded-xl border border-slate-800 focus:border-amber-500/60 focus:outline-none tabular-nums"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  {t("O'qituvchi izohi va tavsiyalari:", 'Instructor Feedback:')}
                </label>
                <textarea
                  rows={3}
                  value={feedbackInput}
                  onChange={(e) => setFeedbackInput(e.target.value)}
                  placeholder={t('Talabaga beriladigan xolis xulosa...', 'Write constructive feedback on grammar, vocabulary, and clarity...')}
                  className="w-full px-3 py-2 text-xs bg-slate-900 text-white rounded-xl border border-slate-800 focus:border-amber-500/60 focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button onClick={() => setGradingSubmission(null)} className="px-4 py-2 text-xs text-slate-400 hover:text-white">
                  {t('Bekor qilish', 'Cancel')}
                </button>
                <button
                  onClick={handleSaveGrade}
                  className="px-4 py-2 text-xs font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-xl"
                >
                  {t('Bahoni Tasdiqlash', 'Confirm Grade')}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
