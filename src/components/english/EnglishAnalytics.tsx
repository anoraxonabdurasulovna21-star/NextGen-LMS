import React, { useState, useEffect } from 'react';
import {
  BarChart3,
  TrendingUp,
  Target,
  BookOpen,
  FileEdit,
  Volume2,
  Headphones,
  PenTool,
  Mic
} from 'lucide-react';
import { englishService } from '../../services/englishService';
import { EnglishSkillScores, EnglishSubmission, CEFRLevel } from '../../types';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';

export const EnglishAnalytics: React.FC<{
  onOpenTeacherReview?: () => void;
}> = ({ onOpenTeacherReview }) => {
  const { user } = useAuth();
  const { t } = useLanguage();
  const [skillScores, setSkillScores] = useState<EnglishSkillScores | null>(null);
  const [submissions, setSubmissions] = useState<EnglishSubmission[]>([]);

  useEffect(() => {
    const scores = englishService.getSkillScoresForStudent(user?.uid || 'student-malika');
    setSkillScores(scores);
    englishService.getSubmissions().then(subs => setSubmissions(subs));
  }, [user]);

  if (!skillScores) return null;

  const skillsList = [
    {
      key: 'grammar',
      label: t('Grammar (Grammatika)', 'Grammar Accuracy'),
      value: skillScores.grammar,
      icon: FileEdit,
      barBg: 'bg-sky-500',
      text: 'text-sky-300'
    },
    {
      key: 'vocabulary',
      label: t("Vocabulary (Lug'at)", 'Lexical Range'),
      value: skillScores.vocabulary,
      icon: Volume2,
      barBg: 'bg-emerald-500',
      text: 'text-emerald-300'
    },
    {
      key: 'listening',
      label: t('Listening (Tinglash)', 'Listening Comprehension'),
      value: skillScores.listening,
      icon: Headphones,
      barBg: 'bg-cyan-500',
      text: 'text-cyan-300'
    },
    {
      key: 'reading',
      label: t("Reading (O'qish)", 'Academic Reading'),
      value: skillScores.reading,
      icon: BookOpen,
      barBg: 'bg-amber-400',
      text: 'text-amber-300'
    },
    {
      key: 'writing',
      label: t('Writing (Yozish)', 'Writing Craft'),
      value: skillScores.writing,
      icon: PenTool,
      barBg: 'bg-rose-500',
      text: 'text-rose-300'
    },
    {
      key: 'speaking',
      label: t('Speaking (Nutq)', 'Spoken Fluency'),
      value: skillScores.speaking,
      icon: Mic,
      barBg: 'bg-emerald-400',
      text: 'text-emerald-300'
    }
  ];

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="bg-[#0F172A] border border-slate-800 p-6 rounded-3xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-mono text-emerald-400 mb-1">
            {t('CEFR Ko‘rsatkichlar Tahlili', 'Proficiency Observatory · CEFR Matrix')}
          </p>
          <h1 className="font-editorial text-xl sm:text-2xl font-bold text-white flex items-center gap-2.5">
            <BarChart3 className="w-6 h-6 text-emerald-400" />
            {t("Ingliz Tili Ko'nikmalari Tahlili", 'English Skill Proficiency Matrix')}
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-2xl">
            {t(
              "6 ta asosiy ko'nikma (Grammar, Vocabulary, Listening, Reading, Writing, Speaking) bo'yicha shaxsiy rivojlanish.",
              'Real-time mastery breakdown across all six core English communication dimensions.'
            )}
          </p>
        </div>

        <div className="px-5 py-3.5 rounded-2xl bg-slate-900 border border-emerald-500/30 text-center">
          <div className="text-[11px] uppercase font-mono text-slate-400">{t("Umumiy Ko'rsatkich", 'Overall Band')}</div>
          <div className="text-2xl sm:text-3xl font-bold text-emerald-400 tabular-nums">{skillScores.overall}%</div>
        </div>
      </div>

      {/* CEFR Level Ladder */}
      <div className="p-6 rounded-3xl bg-[#0F172A] border border-slate-800 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
            <Target className="w-4 h-4 text-emerald-400" />
            {t("CEFR Darajalari Bo'yicha O'sish Bosqichlari", 'CEFR Level Trajectory')}
          </h3>
          <span className="text-xs font-semibold text-amber-300">
            {t('Joriy: Beginner (A1) → Maqsad: Elementary (A2)', 'Current: A1 Foundation → Target: A2 Elementary')}
          </span>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5 pt-2">
          {(['A1', 'A2', 'B1', 'B1+', 'B2', 'C1'] as CEFRLevel[]).map((lvl, idx) => {
            const isCompleted = idx === 0;
            const isCurrent = idx === 1;
            return (
              <div
                key={lvl}
                className={`p-3 rounded-2xl border text-center transition-colors ${
                  isCompleted
                    ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300 font-bold'
                    : isCurrent
                    ? 'bg-amber-400/15 border-amber-400 text-amber-300 font-bold'
                    : 'bg-slate-900/70 border-slate-800 text-slate-500 font-semibold'
                }`}
              >
                <div className="font-mono text-xs sm:text-sm font-bold">{lvl}</div>
                <div className="text-[10px] mt-0.5 hidden sm:block">
                  {isCompleted
                    ? t("O'zlashtirildi", 'Mastered')
                    : isCurrent
                    ? t('Jarayonda', 'In Progress')
                    : t('Keyingi', 'Upcoming')}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 6 Skill Proficiency Progress Bars */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {skillsList.map(skill => {
          const Icon = skill.icon;
          return (
            <div key={skill.key} className="p-5 rounded-3xl bg-[#0F172A] border border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className={`p-2.5 rounded-xl bg-slate-900 border border-slate-800 ${skill.text}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-xs sm:text-sm font-bold text-white">{skill.label}</span>
                </div>
                <span className={`text-base font-mono font-bold tabular-nums ${skill.text}`}>{skill.value}%</span>
              </div>

              <div className="w-full h-2.5 bg-slate-900 rounded-full overflow-hidden">
                <div
                  className={`h-full ${skill.barBg} transition-all duration-700 rounded-full`}
                  style={{ width: `${skill.value}%` }}
                />
              </div>

              <div className="flex items-center justify-between text-[11px] text-slate-400 tabular-nums">
                <span>{t('Standart talab: 70%', 'Target Benchmark: 70%')}</span>
                <span className="text-emerald-400 font-semibold flex items-center gap-1">
                  <TrendingUp className="w-3.5 h-3.5" /> {t("Barqaror o'sish", 'Steady Progress')}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Evaluated Submissions History */}
      <div className="p-6 rounded-3xl bg-[#0F172A] border border-slate-800 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-300">
            {t("So'nggi Baholangan Topshiriqlar va Ustoz Sharhlari", 'Recently Graded Tasks & Instructor Remarks')}
          </h3>
          {onOpenTeacherReview && (
            <button
              onClick={onOpenTeacherReview}
              className="text-xs text-amber-300 hover:text-amber-200 font-bold"
            >
              {t("Barchasini ko'rish →", 'Open Review Desk →')}
            </button>
          )}
        </div>

        <div className="space-y-2.5">
          {submissions
            .filter(s => s.status === 'graded')
            .slice(0, 3)
            .map(sub => (
              <div
                key={sub.id}
                className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800 flex items-start justify-between gap-3 text-xs"
              >
                <div className="space-y-1">
                  <div className="font-bold text-white flex items-center gap-2">
                    <span>{sub.taskTitle || sub.title}</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-sky-500/15 text-sky-300 uppercase">
                      {sub.taskType}
                    </span>
                  </div>
                  <div className="text-slate-400 text-[11px]">
                    {t('Ustoz izohi:', 'Feedback:')}{' '}
                    <span className="text-slate-200 italic">&quot;{sub.teacherFeedback}&quot;</span>
                  </div>
                </div>
                <div className="text-right flex-shrink-0 tabular-nums">
                  <div className="text-sm font-mono font-bold text-emerald-400">
                    {sub.score} / {sub.maxScore}
                  </div>
                  <div className="text-[10px] text-slate-500">{new Date(sub.submittedAt).toLocaleDateString()}</div>
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};
