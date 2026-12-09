import React, { useState, useEffect } from 'react';
import {
  Award,
  TrendingUp,
  BookOpen,
  Sparkles,
  BrainCircuit
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { lmsService } from '../../services/lmsService';
import { Enrollment, TestAttempt, Submission, GameSession } from '../../types';

export const ResultsMonitoring: React.FC = () => {
  const { user, profile } = useAuth();
  const { t, lang } = useLanguage();
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [testAttempts, setTestAttempts] = useState<TestAttempt[]>([]);
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [gameSessions, setGameSessions] = useState<GameSession[]>([]);
  const [loading, setLoading] = useState(true);

  const [aiRecs, setAiRecs] = useState<string | null>(null);
  const [loadingRecs, setLoadingRecs] = useState(false);

  useEffect(() => {
    if (user) {
      loadData();
    } else {
      setLoading(false);
    }
  }, [user]);

  const loadData = async () => {
    setLoading(true);
    try {
      const [eList, tList, sList, gList] = await Promise.all([
        lmsService.getStudentEnrollments(user!.uid),
        lmsService.getStudentTestAttempts(user!.uid),
        lmsService.getSubmissions(user!.uid),
        lmsService.getStudentGameSessions(user!.uid)
      ]);
      setEnrollments(eList);
      setTestAttempts(tList);
      setSubmissions(sList);
      setGameSessions(gList);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const avgProgress =
    enrollments.length > 0
      ? Math.round(enrollments.reduce((acc, e) => acc + e.progress, 0) / enrollments.length)
      : 0;

  const avgTestScore =
    testAttempts.length > 0
      ? Math.round(testAttempts.reduce((acc, tItem) => acc + tItem.percentage, 0) / testAttempts.length)
      : 0;

  const totalCompletedLessons = enrollments.reduce(
    (acc, e) => acc + (e.completedLessons?.length || 0),
    0
  );
  const totalGameXp = gameSessions.reduce((acc, g) => acc + (g.xpEarned || 0), 0);

  const handleGenerateAiRecs = async () => {
    setLoadingRecs(true);
    try {
      const res = await fetch('/api/ai/learning-recommendations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentName: profile?.displayName || t("O'quvchi", 'Scholar'),
          averageScore: avgTestScore,
          coursesData: enrollments.map(e => ({
            course: e.courseTitle,
            progress: `${e.progress}%`,
            completedLessons: e.completedLessons?.length
          }))
        })
      });
      const data = await res.json();
      if (data.success) {
        setAiRecs(data.recommendations);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingRecs(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in">
      {/* CEFR Proficiency Observatory Banner */}
      <section className="relative overflow-hidden rounded-2xl bg-[#0F172A] border border-emerald-900/40 p-6 sm:p-8 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-emerald-400">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>{t("Proficiency Observatory · Ta'lim Tahlili", 'Proficiency Observatory · Telemetry & Outcomes')}</span>
            </div>
            <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-white tracking-tight">
              {t('Mening Natijalarim & Monitoring', 'Progress & Proficiency Observatory')}
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
              {t(
                "Haqiqiy o'quv progressi, test ballari, topshiriqlar va shaxsiy murabbiy tavsiyalari bilan o'sishingizni kuzating.",
                'Track verified syllabus mastery, exam trajectories, graded coursework, and personalized coaching insights.'
              )}
            </p>
          </div>

          <button
            type="button"
            onClick={handleGenerateAiRecs}
            disabled={loadingRecs}
            className="px-5 py-2.5 text-xs font-bold text-slate-950 bg-emerald-400 hover:bg-emerald-300 rounded-xl shadow-lg flex items-center gap-2 self-start sm:self-auto transition-all disabled:opacity-50"
          >
            <Sparkles className="w-4 h-4" />
            {loadingRecs
              ? t('Tahlil qilinmoqda...', 'Analyzing Outcomes...')
              : t('Shaxsiy Rivojlanish Tavsiyasi', 'Generate Study Coach Plan')}
          </button>
        </div>
      </section>

      {/* AI Study Coach Output */}
      {aiRecs && (
        <div className="p-6 rounded-2xl bg-[#0F172A] border border-emerald-500/40 shadow-xl space-y-2 animate-in fade-in">
          <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
            <BrainCircuit className="w-4 h-4" />
            {t('Shaxsiy O‘quv Murabbiyi Tavsiyalari', 'Personalized Academic Study Coach')}
          </div>
          <div className="text-xs text-slate-200 leading-relaxed whitespace-pre-line pt-2">
            {aiRecs}
          </div>
        </div>
      )}

      {/* 4 Tabular KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 tabular-nums">
        <div className="p-5 rounded-2xl bg-[#0F172A] border border-slate-800 shadow-lg">
          <span className="text-xs text-slate-400 block mb-1">
            {t("Umumiy O'quv Progressi", 'Average Course Progress')}
          </span>
          <div className="text-2xl font-black text-white">{avgProgress}%</div>
          <div className="text-[11px] text-sky-400 mt-1">
            {totalCompletedLessons} {t('dars yakunlangan', 'lessons completed')}
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-[#0F172A] border border-slate-800 shadow-lg">
          <span className="text-xs text-slate-400 block mb-1">
            {t("O'rtacha Test Bali", 'Mean Exam Score')}
          </span>
          <div className="text-2xl font-black text-white">{avgTestScore}%</div>
          <div className="text-[11px] text-slate-400 mt-1">
            {testAttempts.length} {t('ta topshirilgan test', 'exams completed')}
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-[#0F172A] border border-slate-800 shadow-lg">
          <span className="text-xs text-slate-400 block mb-1">
            {t('Bajarilgan Topshiriqlar', 'Coursework Submitted')}
          </span>
          <div className="text-2xl font-black text-white">{submissions.length}</div>
          <div className="text-[11px] text-emerald-400 mt-1">
            {submissions.filter(s => s.status === 'graded').length}{' '}
            {t('tasi baholangan', 'graded with feedback')}
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-[#0F172A] border border-slate-800 shadow-lg">
          <span className="text-xs text-slate-400 block mb-1">
            {t("O'yin Tajribasi (XP)", 'Wordcraft XP')}
          </span>
          <div className="text-2xl font-black text-amber-300">+{totalGameXp} XP</div>
          <div className="text-[11px] text-slate-400 mt-1">
            {gameSessions.length} {t("ta o'yin seansi", 'drill sessions')}
          </div>
        </div>
      </div>

      {/* Course-by-course Progress Breakdown */}
      <div className="bg-[#0F172A] rounded-2xl border border-slate-800 p-6 shadow-xl">
        <h2 className="font-editorial text-lg font-bold text-white flex items-center gap-2 mb-4">
          <BookOpen className="w-5 h-5 text-emerald-400" />
          {t("Kurslar Bo'yicha Bajarilish Foizi", 'Syllabus Completion Breakdown')}
        </h2>

        {loading ? (
          <div className="py-8 text-xs text-slate-400">{t('Yuklanmoqda...', 'Loading records...')}</div>
        ) : enrollments.length === 0 ? (
          <div className="py-8 text-xs text-slate-500">
            {t("Hozircha kurslarga yozilmagansiz.", 'No enrolled syllabi tracked yet.')}
          </div>
        ) : (
          <div className="space-y-4">
            {enrollments.map(enr => (
              <div
                key={enr.id}
                className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 space-y-2 tabular-nums"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-white text-xs sm:text-sm">{enr.courseTitle}</span>
                  <span className="text-xs font-bold text-emerald-400">{enr.progress}%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                  <div
                    className="h-full bg-emerald-500 rounded-full"
                    style={{ width: `${Math.max(5, enr.progress)}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-[11px] text-slate-500">
                  <span>
                    {enr.completedLessons?.length || 0}{' '}
                    {t("ta dars o'zlashtirildi", 'lessons mastered')}
                  </span>
                  <span>
                    {t('Yozilgan sana:', 'Enrolled:')}{' '}
                    {new Date(enr.enrolledAt).toLocaleDateString(lang === 'en' ? 'en-GB' : 'uz-UZ')}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Test Attempts Comparison */}
      <div className="bg-[#0F172A] rounded-2xl border border-slate-800 p-6 shadow-xl">
        <h2 className="font-editorial text-lg font-bold text-white flex items-center gap-2 mb-4">
          <Award className="w-5 h-5 text-emerald-400" />
          {t("Testlar Tarixi va O'sish Dinamikasi", 'Assessment History & Score Trend')}
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300 tabular-nums">
            <thead className="text-[11px] uppercase tracking-wider text-slate-400 bg-slate-950/60 border-y border-slate-800">
              <tr>
                <th className="py-3 px-4">{t('Test Nomi', 'Assessment')}</th>
                <th className="py-3 px-4">{t('Ball', 'Score')}</th>
                <th className="py-3 px-4">{t('Foiz', 'Percent')}</th>
                <th className="py-3 px-4">{t('Natija', 'Outcome')}</th>
                <th className="py-3 px-4">{t('Topshirilgan Vaqt', 'Date')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {testAttempts.map(att => (
                <tr key={att.id} className="hover:bg-slate-900/40">
                  <td className="py-3 px-4 font-bold text-white">{att.testTitle}</td>
                  <td className="py-3 px-4 font-mono">
                    {att.score} / {att.maxScore}
                  </td>
                  <td className="py-3 px-4 font-bold text-white">{att.percentage}%</td>
                  <td className="py-3 px-4">
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold border ${
                        att.passed
                          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                          : 'bg-rose-500/10 text-rose-400 border-rose-500/30'
                      }`}
                    >
                      {att.passed ? t("O'tdi", 'Passed') : t('Qayta topshirish', 'Review')}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-slate-400">
                    {new Date(att.completedAt).toLocaleDateString(lang === 'en' ? 'en-GB' : 'uz-UZ')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
