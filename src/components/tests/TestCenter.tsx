import React, { useState, useEffect } from 'react';
import {
  HelpCircle,
  Clock,
  CheckCircle2,
  XCircle,
  Award,
  RotateCcw,
  Sparkles,
  Search
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { lmsService } from '../../services/lmsService';
import { Test, TestAttempt } from '../../types';
import examHallImg from '../../assets/images/english_exam_hall_1794993678342.jpg';

interface TestCenterProps {
  onStartTest: (testId: string) => void;
  onNavigate: (tab: string) => void;
}

export const TestCenter: React.FC<TestCenterProps> = ({
  onStartTest,
  onNavigate
}) => {
  const { user, isTeacher } = useAuth();
  const { t, lang } = useLanguage();
  const [tests, setTests] = useState<Test[]>([]);
  const [attempts, setAttempts] = useState<TestAttempt[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterType, setFilterType] = useState<'all' | 'timed' | 'untimed'>('all');
  const [search, setSearch] = useState('');

  useEffect(() => {
    loadTests();
  }, [user]);

  const loadTests = async () => {
    setLoading(true);
    try {
      const tList = await lmsService.getTests();
      setTests(tList);
      if (user) {
        const aList = await lmsService.getStudentTestAttempts(user.uid);
        setAttempts(aList);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const filteredTests = tests.filter(test => {
    const matchSearch =
      test.title.toLowerCase().includes(search.toLowerCase()) ||
      test.description.toLowerCase().includes(search.toLowerCase());
    const matchType =
      filterType === 'all'
        ? true
        : filterType === 'timed'
        ? test.timeLimitMinutes > 0
        : test.timeLimitMinutes === 0;
    return matchSearch && matchType;
  });

  return (
    <div className="space-y-8 animate-in fade-in">
      {/* Examination Hall Header with Bespoke Photography */}
      <section className="relative overflow-hidden rounded-2xl bg-[#0F172A] border border-amber-900/40 p-6 sm:p-8 shadow-xl">
        <img
          src={examHallImg}
          alt="Cambridge Examination Hall"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-right opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080D1A] via-[#080D1A]/95 to-[#080D1A]/75" />

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-amber-400">
              <Award className="w-3.5 h-3.5" />
              <span>{t('Rasmiy Imtihon Zali · Cambridge & IELTS Standarti', 'Cambridge & IELTS Examination Hall')}</span>
            </div>
            <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-white tracking-tight">
              {t('Test Markazi & Avtomatik Baholash', 'Examination Hall & Diagnostics')}
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
              {t(
                'Dars testlari, imtihonlar va vaqtli sinovlarni topshiring. Natijalar xatolar tahlili bilan avtomatik saqlanadi.',
                'Sit timed placement mocks, CEFR grammar diagnostics, and unit assessments with instant answer-key review.'
              )}
            </p>
          </div>

          {isTeacher && (
            <button
              type="button"
              onClick={() => onNavigate('create-test')}
              className="px-5 py-2.5 text-xs font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-xl shadow-lg flex items-center gap-2 self-start sm:self-auto transition-all"
            >
              <Sparkles className="w-4 h-4" />
              {t('Yangi Test Yaratish (AI)', 'Author New Exam (AI)')}
            </button>
          )}
        </div>
      </section>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#0F172A] p-4 rounded-2xl border border-slate-800">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder={t("Test nomi bo'yicha qidirish...", 'Search examination title...')}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs bg-slate-950 text-white rounded-xl border border-slate-800 focus:border-amber-500 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5 self-start sm:self-auto text-xs font-semibold">
          <button
            type="button"
            onClick={() => setFilterType('all')}
            className={`px-3.5 py-1.5 rounded-lg border transition-all tabular-nums ${
              filterType === 'all'
                ? 'bg-amber-400 text-slate-950 border-amber-300'
                : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white'
            }`}
          >
            {t('Barchasi', 'All')} ({tests.length})
          </button>
          <button
            type="button"
            onClick={() => setFilterType('timed')}
            className={`px-3.5 py-1.5 rounded-lg border transition-all ${
              filterType === 'timed'
                ? 'bg-amber-400 text-slate-950 border-amber-300'
                : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white'
            }`}
          >
            {t('Vaqtli Imtihonlar', 'Timed Exams')}
          </button>
          <button
            type="button"
            onClick={() => setFilterType('untimed')}
            className={`px-3.5 py-1.5 rounded-lg border transition-all ${
              filterType === 'untimed'
                ? 'bg-amber-400 text-slate-950 border-amber-300'
                : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white'
            }`}
          >
            {t('Mashq Testlari', 'Practice Drills')}
          </button>
        </div>
      </div>

      {/* Tests Grid */}
      {loading ? (
        <div className="py-16 text-center text-xs text-slate-400">
          {t('Imtihonlar yuklanmoqda...', 'Loading examinations...')}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTests.map(test => {
            const lastAttempt = attempts.find(a => a.testId === test.id);

            return (
              <div
                key={test.id}
                className="p-6 rounded-2xl bg-[#0F172A] border border-slate-800 hover:border-amber-500/40 shadow-xl flex flex-col justify-between group transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3 text-xs font-mono tabular-nums">
                    <span className="px-2.5 py-0.5 rounded-md text-[10px] font-bold bg-amber-500/10 border border-amber-500/30 text-amber-300">
                      {test.questions?.length || 0} {t('ta savol', 'Questions')}
                    </span>
                    <div className="flex items-center gap-1 text-[11px] text-slate-400">
                      <Clock className="w-3.5 h-3.5 text-amber-400" />
                      <span>
                        {test.timeLimitMinutes > 0
                          ? `${test.timeLimitMinutes} ${t('daq', 'min')}`
                          : t('Cheklovsiz', 'Untimed')}
                      </span>
                    </div>
                  </div>

                  <h3 className="font-bold text-white text-base group-hover:text-amber-300 transition-colors">
                    {test.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-2 line-clamp-2 leading-relaxed">
                    {test.description}
                  </p>

                  <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400 tabular-nums">
                    <span>
                      {t("O'tish bali:", 'Pass mark:')}{' '}
                      <strong className="text-white">{test.passingScore}%</strong>
                    </span>
                    <span>
                      {t('Urinishlar:', 'Max attempts:')} {test.maxAttempts}
                    </span>
                  </div>

                  {lastAttempt && (
                    <div className="mt-3 p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between text-xs tabular-nums">
                      <span className="text-slate-400">
                        {t('Oxirgi natijangiz:', 'Last score:')}
                      </span>
                      <span className={`font-bold ${lastAttempt.passed ? 'text-emerald-400' : 'text-rose-400'}`}>
                        {lastAttempt.percentage}% (
                        {lastAttempt.passed ? t("O'tdingiz", 'Passed') : t("O'tolmadingiz", 'Needs Review')})
                      </span>
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => onStartTest(test.id)}
                  className="mt-6 w-full py-2.5 px-4 text-xs font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-xl shadow-md flex items-center justify-center gap-1.5 transition-all"
                >
                  {lastAttempt ? (
                    <>
                      <RotateCcw className="w-3.5 h-3.5" />
                      {t('Qayta Topshirish', 'Retake Exam')}
                    </>
                  ) : (
                    <>
                      <HelpCircle className="w-3.5 h-3.5" />
                      {t('Testni Boshlash', 'Begin Exam')}
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* Attempt History Section */}
      {attempts.length > 0 && (
        <div className="bg-[#0F172A] rounded-2xl border border-slate-800 p-6 shadow-xl">
          <h2 className="font-editorial text-lg font-bold text-white flex items-center gap-2 mb-4">
            <Award className="w-5 h-5 text-amber-400" />
            {t('Oldingi Urinishlar Tarixi', 'Examination Transcript & Attempts')}
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300 tabular-nums">
              <thead className="text-[11px] uppercase tracking-wider text-slate-400 bg-slate-950/60 border-y border-slate-800">
                <tr>
                  <th className="py-3 px-4">{t('Test Nomi', 'Examination')}</th>
                  <th className="py-3 px-4">{t('Ball', 'Score')}</th>
                  <th className="py-3 px-4">{t('Foiz', 'Percent')}</th>
                  <th className="py-3 px-4">{t('Holat', 'Status')}</th>
                  <th className="py-3 px-4">{t('Sarflangan Vaqt', 'Duration')}</th>
                  <th className="py-3 px-4">{t('Topshirilgan Sana', 'Date')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {attempts.map(att => (
                  <tr key={att.id} className="hover:bg-slate-900/40">
                    <td className="py-3 px-4 font-bold text-white">{att.testTitle}</td>
                    <td className="py-3 px-4 font-mono">
                      {att.score} / {att.maxScore}
                    </td>
                    <td className="py-3 px-4 font-bold">{att.percentage}%</td>
                    <td className="py-3 px-4">
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold border ${
                          att.passed
                            ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                            : 'bg-rose-500/10 text-rose-400 border-rose-500/30'
                        }`}
                      >
                        {att.passed ? <CheckCircle2 className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                        {att.passed ? t('Muvaffaqiyatli', 'Passed') : t('Yetarli emas', 'Review')}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-slate-400 font-mono">
                      {att.timeSpentSeconds} {t('soniya', 'sec')}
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
      )}
    </div>
  );
};
