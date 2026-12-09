import React, { useState, useEffect } from 'react';
import {
  ClipboardCheck,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Clock,
  RotateCcw,
  Filter,
  MessageSquare,
  FileText,
  Award,
  Check,
  X,
  Volume2,
  Plus
} from 'lucide-react';
import { englishService } from '../../services/englishService';
import { EnglishSubmission, CorrectionItem } from '../../types';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';

export const EnglishTeacherReview: React.FC<{
  onBack?: () => void;
}> = ({ onBack }) => {
  const { profile } = useAuth();
  const { t } = useLanguage();
  const [submissions, setSubmissions] = useState<EnglishSubmission[]>([]);
  const [selectedSub, setSelectedSub] = useState<EnglishSubmission | null>(null);
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'graded' | 'needs_revision' | 'late'>('all');
  const [taskFilter, setTaskFilter] = useState<string>('all');
  const [loading, setLoading] = useState(false);

  const [gradeScore, setGradeScore] = useState<number>(85);
  const [teacherNotes, setTeacherNotes] = useState<string>('');
  const [corrections, setCorrections] = useState<CorrectionItem[]>([]);
  const [newOriginal, setNewOriginal] = useState('');
  const [newCorrected, setNewCorrected] = useState('');
  const [newExplanation, setNewExplanation] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  useEffect(() => {
    loadSubmissions();
  }, [statusFilter, taskFilter]);

  const loadSubmissions = async () => {
    setLoading(true);
    const list = await englishService.getSubmissions({ status: statusFilter });
    let filtered = list;
    if (taskFilter !== 'all') {
      filtered = filtered.filter(s => s.taskType === taskFilter);
    }
    setSubmissions(filtered);
    if (!selectedSub && filtered.length > 0) {
      handleSelectSubmission(filtered[0]);
    }
    setLoading(false);
  };

  const handleSelectSubmission = (sub: EnglishSubmission) => {
    setSelectedSub(sub);
    setGradeScore(sub.score || 85);
    setTeacherNotes(sub.teacherFeedback || '');
    setCorrections(sub.corrections || []);
  };

  const handleAddCorrection = () => {
    if (!newOriginal.trim() || !newCorrected.trim()) return;
    const item: CorrectionItem = {
      original: newOriginal.trim(),
      corrected: newCorrected.trim(),
      explanation: newExplanation.trim() || 'Grammatical & stylistic clarification',
      rule: 'Grammar rule'
    };
    setCorrections([...corrections, item]);
    setNewOriginal('');
    setNewCorrected('');
    setNewExplanation('');
  };

  const handleRemoveCorrection = (index: number) => {
    setCorrections(corrections.filter((_, idx) => idx !== index));
  };

  const handleAutoInspectWithAI = () => {
    if (!selectedSub) return;
    setAiLoading(true);
    setTimeout(() => {
      const suggestedCorrections: CorrectionItem[] = [
        {
          original: 'I go to library yesterday',
          corrected: 'I went to the library yesterday',
          explanation: 'Use irregular past form "went" with past time markers and definite article "the".',
          rule: 'Past Simple + Definite Article'
        },
        {
          original: 'She have two brother',
          corrected: 'She has two brothers',
          explanation: 'Third-person singular uses "has" and plural nouns take "-s".',
          rule: 'Subject-Verb Agreement'
        }
      ];
      setCorrections(suggestedCorrections);
      setTeacherNotes(
        'Strong coherence and ideas overall. Focus on irregular past tense forms and subject-verb agreement highlighted above.'
      );
      setGradeScore(84);
      setAiLoading(false);
    }, 800);
  };

  const handleSaveReview = async (isRevisionNeeded = false) => {
    if (!selectedSub) return;

    await englishService.gradeSubmission(selectedSub.id, {
      score: isRevisionNeeded ? Math.min(gradeScore, 65) : gradeScore,
      teacherFeedback: teacherNotes,
      corrections,
      highlightedAnswers: selectedSub.highlightedAnswers || [],
      status: isRevisionNeeded ? 'needs_revision' : 'graded',
      needsRedo: isRevisionNeeded,
      teacherName: profile?.displayName || 'Marjona Abdurasulova'
    });

    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
    await loadSubmissions();
  };

  const getStatusLabel = (status: EnglishSubmission['status']) => {
    switch (status) {
      case 'pending':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-300">
            <Clock className="w-3 h-3" /> {t('Kutilmoqda', 'Pending')}
          </span>
        );
      case 'graded':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-400">
            <CheckCircle2 className="w-3 h-3" /> {t('Baholangan', 'Graded')}
          </span>
        );
      case 'needs_revision':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-rose-400">
            <RotateCcw className="w-3 h-3" /> {t('Qayta ishlash', 'Needs Revision')}
          </span>
        );
      case 'late':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-400">
            <AlertCircle className="w-3 h-3" /> {t('Kechikkan', 'Late')}
          </span>
        );
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-[#0F172A] border border-slate-800 p-6 rounded-3xl">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/15 border border-amber-500/30 text-amber-400 flex items-center justify-center">
            <ClipboardCheck className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-mono text-amber-300">
              {t("O'qituvchi Tekshiruv Studiyasi", 'Instructor Rubric & Inline Correction Desk')}
            </p>
            <h1 className="font-editorial text-xl sm:text-2xl font-bold text-white">
              {t('Topshiriqlarni Tekshirish Markazi', 'Teacher Review Console')}
            </h1>
            <p className="text-xs sm:text-sm text-slate-400">
              {t(
                "O'quvchilar javoblaridagi xatolarni belgilang, to'g'ri variantini yozing va baho qo'ying.",
                'Inspect student writing & speaking tasks, annotate grammar corrections, and issue scores.'
              )}
            </p>
          </div>
        </div>

        {onBack && (
          <button
            onClick={onBack}
            className="px-4 py-2 text-xs font-bold text-slate-200 bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded-xl transition-colors self-start sm:self-auto"
          >
            ← {t('Orqaga', 'Back')}
          </button>
        )}
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center gap-2 bg-[#0F172A] p-2.5 rounded-2xl border border-slate-800">
        <div className="text-xs font-semibold text-slate-400 px-3 flex items-center gap-1.5">
          <Filter className="w-3.5 h-3.5 text-amber-400" /> {t('Holat:', 'Status:')}
        </div>
        {[
          { id: 'all', label: t('Barchasi', 'All') },
          { id: 'pending', label: t('Kutilmoqda', 'Pending') },
          { id: 'graded', label: t('Baholangan', 'Graded') },
          { id: 'needs_revision', label: t('Qayta ishlash', 'Needs Revision') }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setStatusFilter(tab.id as any)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
              statusFilter === tab.id ? 'bg-amber-400 text-slate-950' : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            {tab.label}
          </button>
        ))}

        <div className="ml-auto flex items-center gap-2">
          <span className="text-xs font-medium text-slate-400 hidden sm:inline">{t('Topshiriq turi:', 'Skill:')}</span>
          <select
            value={taskFilter}
            onChange={(e) => setTaskFilter(e.target.value)}
            className="text-xs bg-slate-900 border border-slate-800 text-white rounded-xl px-3 py-1.5 focus:outline-none font-semibold"
          >
            <option value="all">{t('Barcha turlar', 'All Skills')}</option>
            <option value="writing">Writing</option>
            <option value="speaking">Speaking</option>
            <option value="grammar">Grammar</option>
            <option value="vocabulary">Vocabulary</option>
          </select>
        </div>
      </div>

      {/* Main Split View */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Queue */}
        <div className="lg:col-span-5 space-y-3">
          <div className="flex items-center justify-between text-xs font-bold text-slate-300 px-1 tabular-nums">
            <span>
              {t('Navbatdagi topshiriqlar', 'Submissions Queue')} ({submissions.length})
            </span>
            <span className="text-amber-300">{t('Tanlash uchun bosing', 'Select to inspect')}</span>
          </div>

          <div className="space-y-2.5 max-h-[700px] overflow-y-auto pr-1">
            {loading ? (
              <div className="p-8 text-center bg-[#0F172A] rounded-3xl border border-slate-800 text-slate-400 text-xs">
                {t('Yuklanmoqda...', 'Loading queue...')}
              </div>
            ) : submissions.length === 0 ? (
              <div className="p-8 text-center bg-[#0F172A] rounded-3xl border border-slate-800 text-slate-500 text-xs">
                {t("Ushbu filtr bo'yicha topshiriq topilmadi.", 'No submissions match this filter.')}
              </div>
            ) : (
              submissions.map(sub => {
                const isSelected = selectedSub?.id === sub.id;
                return (
                  <div
                    key={sub.id}
                    onClick={() => handleSelectSubmission(sub)}
                    className={`p-4 rounded-2xl border text-left cursor-pointer transition-colors ${
                      isSelected
                        ? 'bg-slate-900 border-amber-400/70'
                        : 'bg-[#0F172A] border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2 mb-1.5">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-xs font-bold text-amber-300">
                          {sub.studentName.charAt(0)}
                        </div>
                        <div>
                          <div className="text-xs font-bold text-white leading-tight">{sub.studentName}</div>
                          <div className="text-[11px] text-slate-400">
                            {sub.courseTitle} · {sub.lessonTitle}
                          </div>
                        </div>
                      </div>
                      {getStatusLabel(sub.status)}
                    </div>

                    <div className="text-xs font-semibold text-slate-200 line-clamp-1 mt-2">
                      {sub.taskTitle || sub.title}
                    </div>

                    <div className="mt-2.5 pt-2 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400 tabular-nums">
                      <span>{sub.submittedAt.split('T')[0]}</span>
                      {sub.score !== undefined && (
                        <span className="font-mono font-bold text-amber-300">
                          {sub.score} / {sub.maxScore}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Right Inspector */}
        <div className="lg:col-span-7">
          {selectedSub ? (
            <div className="p-6 rounded-3xl bg-[#0F172A] border border-slate-800 space-y-6">
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-800">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded-md bg-amber-500/15 text-amber-300 uppercase">
                      {selectedSub.taskType}
                    </span>
                    <h2 className="font-editorial text-base sm:text-lg font-bold text-white">
                      {selectedSub.taskTitle || selectedSub.title}
                    </h2>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">
                    {t("O'quvchi:", 'Scholar:')} <strong className="text-white">{selectedSub.studentName}</strong> (
                    {selectedSub.studentEmail || 'scholar@academy.edu'})
                  </p>
                </div>

                <button
                  onClick={handleAutoInspectWithAI}
                  disabled={aiLoading}
                  className="px-3.5 py-2 rounded-xl bg-sky-500/15 text-sky-300 border border-sky-500/30 hover:bg-sky-500/25 text-xs font-bold transition-colors flex items-center gap-1.5 flex-shrink-0"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  {aiLoading ? t('Tahlil...', 'Inspecting...') : t('AI Yordamchi Tahlil', 'AI Grammar Suggest')}
                </button>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wide flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-sky-400" /> {t("O'quvchining yozgan javobi:", 'Student Submission:')}
                </label>
                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-slate-200 text-xs sm:text-sm leading-relaxed whitespace-pre-wrap">
                  {selectedSub.studentContent || selectedSub.studentAnswer}
                </div>

                {selectedSub.audioUrl && (
                  <div className="p-3 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between">
                    <span className="text-xs font-bold text-sky-300 flex items-center gap-1.5">
                      <Volume2 className="w-4 h-4" /> {t("O'quvchining audio yozuvi mavjud", 'Audio recording attached')}
                    </span>
                    <button
                      onClick={() => englishService.speak(selectedSub.studentContent || selectedSub.studentAnswer)}
                      className="px-3 py-1 rounded-lg bg-sky-600 text-white text-xs font-bold hover:bg-sky-500"
                    >
                      {t('Eshiting', 'Play Audio')}
                    </button>
                  </div>
                )}
              </div>

              {/* Inline Grammar Corrections */}
              <div className="space-y-3 pt-1">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wide flex items-center gap-1.5">
                  <AlertCircle className="w-4 h-4 text-amber-400" />
                  {t("Xatolar Ro'yxati va To'g'ri Shakl:", 'Inline Grammar & Vocabulary Corrections:')}
                </label>

                {corrections.length > 0 ? (
                  <div className="space-y-2">
                    {corrections.map((corr, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 rounded-2xl bg-slate-900/90 border border-amber-500/25 flex items-start justify-between gap-3 text-xs"
                      >
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="line-through text-rose-400 font-semibold">{corr.original}</span>
                            <span className="text-slate-500">→</span>
                            <span className="text-emerald-400 font-bold">{corr.corrected}</span>
                          </div>
                          <p className="text-[11px] text-slate-400">{corr.explanation}</p>
                        </div>
                        <button
                          onClick={() => handleRemoveCorrection(idx)}
                          className="text-slate-500 hover:text-rose-400 p-1"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-slate-500 italic">
                    {t('Hali xatolar belgilanmagan.', 'No inline corrections added yet.')}
                  </p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                  <input
                    type="text"
                    value={newOriginal}
                    onChange={(e) => setNewOriginal(e.target.value)}
                    placeholder={t("Xato qism (masalan: I didn't went)", "Original error (e.g., I didn't went)")}
                    className="text-xs bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500/60"
                  />
                  <input
                    type="text"
                    value={newCorrected}
                    onChange={(e) => setNewCorrected(e.target.value)}
                    placeholder={t("To'g'ri shakl (masalan: I didn't go)", "Correction (e.g., I didn't go)")}
                    className="text-xs bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-emerald-500/60"
                  />
                  <div className="sm:col-span-2 flex gap-2">
                    <input
                      type="text"
                      value={newExplanation}
                      onChange={(e) => setNewExplanation(e.target.value)}
                      placeholder={t('Qoida sababi va izohi...', 'Grammar rule or usage note...')}
                      className="flex-1 text-xs bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-sky-500/60"
                    />
                    <button
                      onClick={handleAddCorrection}
                      disabled={!newOriginal.trim() || !newCorrected.trim()}
                      className="px-4 py-2 bg-amber-400 hover:bg-amber-300 disabled:opacity-50 text-slate-950 rounded-xl text-xs font-bold transition-colors flex items-center gap-1"
                    >
                      <Plus className="w-3.5 h-3.5" /> {t("Qo'shish", 'Add')}
                    </button>
                  </div>
                </div>
              </div>

              {/* Scoring & Feedback */}
              <div className="space-y-4 pt-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5 uppercase tracking-wide tabular-nums">
                    <Award className="w-4 h-4 text-amber-400" />
                    {t('Ball', 'Score')} (0–{selectedSub.maxScore}):
                  </label>
                  <div className="flex items-center gap-3">
                    <input
                      type="range"
                      min="0"
                      max={selectedSub.maxScore}
                      value={gradeScore}
                      onChange={(e) => setGradeScore(parseInt(e.target.value, 10))}
                      className="w-32 accent-amber-400"
                    />
                    <span className="text-sm font-mono font-bold px-3 py-1 rounded-xl border bg-slate-900 border-slate-700 text-amber-300 tabular-nums">
                      {gradeScore} / {selectedSub.maxScore}
                    </span>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                    <MessageSquare className="w-3.5 h-3.5 text-sky-400" />
                    {t("O'qituvchining batafsil izohi:", 'Detailed Instructor Feedback:')}
                  </label>
                  <textarea
                    rows={4}
                    value={teacherNotes}
                    onChange={(e) => setTeacherNotes(e.target.value)}
                    placeholder={t(
                      "O'quvchiga kuchli tomonlari va to'g'rilashi kerak bo'lgan jihatlari haqida izoh yozing...",
                      'Highlight strengths and clear steps to reach the next CEFR band...'
                    )}
                    className="w-full text-xs bg-slate-900 border border-slate-800 rounded-2xl p-3.5 text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-500/60 leading-relaxed"
                  />
                </div>
              </div>

              {saveSuccess && (
                <div className="p-3.5 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-bold flex items-center gap-2 animate-in fade-in">
                  <Check className="w-4 h-4 text-emerald-400" />
                  {t("Topshiriq muvaffaqiyatli baholandi!", 'Grade and feedback saved!')}
                </div>
              )}

              <div className="flex flex-col sm:flex-row items-center justify-end gap-3 pt-4 border-t border-slate-800">
                <button
                  onClick={() => handleSaveReview(true)}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl border border-rose-500/35 text-rose-300 hover:bg-rose-500/10 text-xs font-bold transition-colors flex items-center justify-center gap-2"
                >
                  <RotateCcw className="w-4 h-4" />
                  {t('Qayta ishlashga qaytarish', 'Request Revision')}
                </button>

                <button
                  onClick={() => handleSaveReview(false)}
                  className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-colors flex items-center justify-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  {t('Tasdiqlash va Baholash', 'Approve & Publish Grade')}
                </button>
              </div>
            </div>
          ) : (
            <div className="h-full min-h-[350px] flex flex-col items-center justify-center p-8 text-center bg-[#0F172A] rounded-3xl border border-slate-800 text-slate-400">
              <ClipboardCheck className="w-12 h-12 text-slate-600 mb-3" />
              <p className="text-sm font-bold text-white">
                {t("Tekshirish uchun chapdagi ro'yxatdan topshiriqni tanlang", 'Select a submission from the queue')}
              </p>
              <p className="text-xs text-slate-400 mt-1 max-w-sm">
                {t(
                  "Har bir topshiriq bo'yicha xatolarni to'g'irlash, audio tinglash va baho qo'yish mumkin.",
                  'Inspect written responses, listen to audio tasks, and publish rubric scores.'
                )}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
