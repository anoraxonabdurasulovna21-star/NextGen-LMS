import React, { useState, useEffect } from 'react';
import { ClipboardList, PlusCircle, Calendar } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { lmsService } from '../../services/lmsService';
import { Assignment, Submission, Course } from '../../types';
import writingDeskImg from '../../assets/images/english_writing_desk_1794993678651.jpg';

export const AssignmentsCenter: React.FC = () => {
  const { user, profile, isTeacher } = useAuth();
  const { t } = useLanguage();
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);

  // New assignment modal
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newCourseId, setNewCourseId] = useState('');
  const [newMaxPoints, setNewMaxPoints] = useState(100);
  const [newDueDate, setNewDueDate] = useState('');
  const [newRubric, setNewRubric] = useState('');

  // Submit modal
  const [selectedAssignment, setSelectedAssignment] = useState<Assignment | null>(null);
  const [submissionText, setSubmissionText] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    loadData();
  }, [user]);

  const loadData = async () => {
    setLoading(true);
    try {
      const [aList, sList, cList] = await Promise.all([
        lmsService.getAssignments(),
        lmsService.getSubmissions(user?.uid),
        lmsService.getCourses()
      ]);
      setAssignments(aList);
      setSubmissions(sList);
      setCourses(cList);
      if (cList.length > 0) setNewCourseId(cList[0].id);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateAssignment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newCourseId) return;

    const courseObj = courses.find(c => c.id === newCourseId);
    try {
      const created = await lmsService.createAssignment({
        title: newTitle.trim(),
        description: newDesc.trim(),
        courseId: newCourseId,
        courseTitle: courseObj?.title || t('Umumiy', 'General English'),
        teacherId: user?.uid || 'teacher-default',
        maxPoints: Number(newMaxPoints),
        dueDate: newDueDate || '2026-12-31',
        rubric: newRubric || t("To'liqlik, aniqlik va uslubiy to'g'rilik", 'Task achievement, coherence, lexical resource'),
        createdAt: new Date().toISOString()
      });
      setAssignments([created, ...assignments]);
      setCreateModalOpen(false);
      setNewTitle('');
      setNewDesc('');
    } catch (e) {
      console.error(e);
    }
  };

  const handleSubmitWork = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAssignment || !user || !submissionText.trim()) return;

    setSubmitting(true);
    try {
      const sub = await lmsService.submitAssignment({
        assignmentId: selectedAssignment.id,
        courseId: selectedAssignment.courseId,
        studentId: user.uid,
        studentName: profile?.displayName || t("O'quvchi", 'Scholar'),
        content: submissionText.trim(),
        status: 'submitted',
        submittedAt: new Date().toISOString()
      });
      setSubmissions([sub, ...submissions]);
      setSelectedAssignment(null);
      setSubmissionText('');
    } catch (e) {
      console.error(e);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in">
      {/* Editorial Writing & Manuscript Desk Banner */}
      <section className="relative overflow-hidden rounded-2xl bg-[#0F172A] border border-amber-900/40 p-6 sm:p-8 shadow-xl">
        <img
          src={writingDeskImg}
          alt="Academic Writing and Manuscript Desk"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-right opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080D1A] via-[#080D1A]/95 to-[#080D1A]/75" />

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-amber-400">
              <ClipboardList className="w-3.5 h-3.5" />
              <span>{t('Yozma Ishlar va Rubrika Stoli', 'Editorial Writing & Manuscript Desk')}</span>
            </div>
            <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-white tracking-tight">
              {t('Vazifalar va Topshiriqlar Markazi', 'Writing Desk & Practical Assignments')}
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
              {t(
                "Kurslar bo'yicha mustaqil topshiriqlar va esselarni bajaring, javoblaringizni yuboring va o'qituvchidan batafsil baho oling.",
                'Draft essays, analytical coursework, and practical exercises against transparent grading rubrics with instructor commentary.'
              )}
            </p>
          </div>

          {isTeacher && (
            <button
              type="button"
              onClick={() => setCreateModalOpen(true)}
              className="px-5 py-2.5 text-xs font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-xl shadow-lg flex items-center gap-2 self-start sm:self-auto transition-all"
            >
              <PlusCircle className="w-4 h-4" />
              {t('Yangi Vazifa Yaratish', 'Commission Assignment')}
            </button>
          )}
        </div>
      </section>

      {/* Assignments List */}
      {loading ? (
        <div className="py-16 text-center text-xs text-slate-400">
          {t('Vazifalar yuklanmoqda...', 'Loading assignments...')}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {assignments.map(assign => {
            const mySub = submissions.find(s => s.assignmentId === assign.id);

            return (
              <div
                key={assign.id}
                className="p-6 rounded-2xl bg-[#0F172A] border border-slate-800 hover:border-amber-500/40 transition-colors shadow-xl flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3 text-xs">
                    <span className="px-2.5 py-0.5 rounded-md text-[10px] font-bold bg-sky-500/10 border border-sky-500/30 text-sky-300">
                      {assign.courseTitle}
                    </span>
                    <div className="flex items-center gap-1 text-[11px] text-slate-400 tabular-nums">
                      <Calendar className="w-3.5 h-3.5 text-amber-400" />
                      <span>
                        {t('Muddati:', 'Due:')} {assign.dueDate}
                      </span>
                    </div>
                  </div>

                  <h3 className="font-bold text-white text-base">{assign.title}</h3>
                  <p className="text-xs text-slate-400 mt-2 leading-relaxed">{assign.description}</p>

                  <div className="mt-4 p-3 rounded-xl bg-slate-950 border border-slate-800 text-[11px] text-slate-400">
                    <strong className="text-amber-300">
                      {t('Baholash mezoni (Rubrika):', 'Grading Rubric:')}
                    </strong>{' '}
                    {assign.rubric}
                  </div>

                  {mySub && (
                    <div className="mt-4 p-3 rounded-xl bg-slate-950/90 border border-slate-800 text-xs space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-slate-300">
                          {t("Sizning topshirig'ingiz:", 'Your Submission:')}
                        </span>
                        <span
                          className={`font-bold px-2 py-0.5 rounded-md text-[10px] tabular-nums ${
                            mySub.status === 'graded'
                              ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                              : 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                          }`}
                        >
                          {mySub.status === 'graded'
                            ? `${t('Baholandi:', 'Graded:')} ${mySub.grade} pts`
                            : t('Tekshirilmoqda', 'Pending Review')}
                        </span>
                      </div>
                      {mySub.feedback && (
                        <p className="text-slate-400 text-[11px] pt-1">
                          <strong>{t("O'qituvchi izohi:", 'Instructor Note:')}</strong> {mySub.feedback}
                        </p>
                      )}
                    </div>
                  )}
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between">
                  <span className="text-xs text-slate-400 tabular-nums">
                    {t('Maksimal ball:', 'Max score:')}{' '}
                    <strong className="text-white">{assign.maxPoints}</strong>
                  </span>

                  <button
                    type="button"
                    onClick={() => setSelectedAssignment(assign)}
                    className="px-4 py-2 text-xs font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-xl transition-all"
                  >
                    {mySub ? t('Qayta Topshirish', 'Resubmit Work') : t('Vazifani Topshirish', 'Submit Draft')}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* CREATE ASSIGNMENT MODAL (FOR TEACHERS) */}
      {createModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-md bg-[#0F172A] border border-slate-800 rounded-2xl p-6 shadow-2xl relative">
            <h3 className="font-editorial text-lg font-bold text-white mb-4">
              {t("Yangi Vazifa E'lon Qilish", 'Commission New Assignment')}
            </h3>

            <form onSubmit={handleCreateAssignment} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  {t('Vazifa nomi:', 'Assignment Title:')}
                </label>
                <input
                  type="text"
                  required
                  placeholder={t('masalan: Essay — Modern Academic Writing', 'e.g. Persuasive Essay — Academic Tone')}
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-slate-950 text-white rounded-xl border border-slate-800 focus:border-amber-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  {t('Kursni tanlang:', 'Course Syllabus:')}
                </label>
                <select
                  value={newCourseId}
                  onChange={(e) => setNewCourseId(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-slate-950 text-white rounded-xl border border-slate-800 focus:border-amber-500 focus:outline-none"
                >
                  {courses.map(c => (
                    <option key={c.id} value={c.id}>
                      {c.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  {t("Topshiriq ko'rsatmasi:", 'Prompt & Instructions:')}
                </label>
                <textarea
                  rows={3}
                  required
                  placeholder={t('Talabalar nima qilishi kerakligini aniq yozing...', 'Outline requirements, word count, and objectives...')}
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-slate-950 text-white rounded-xl border border-slate-800 focus:border-amber-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    {t('Maksimal ball:', 'Max Points:')}
                  </label>
                  <input
                    type="number"
                    value={newMaxPoints}
                    onChange={(e) => setNewMaxPoints(parseInt(e.target.value, 10) || 100)}
                    className="w-full px-3 py-2 text-xs bg-slate-950 text-white rounded-xl border border-slate-800"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    {t('Oxirgi muddat:', 'Due Date:')}
                  </label>
                  <input
                    type="date"
                    value={newDueDate}
                    onChange={(e) => setNewDueDate(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-slate-950 text-white rounded-xl border border-slate-800"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  {t('Baholash mezoni (Rubrika):', 'Grading Rubric:')}
                </label>
                <input
                  type="text"
                  placeholder={t('masalan: Tuzilish (40), lug‘at boyligi (60)', 'e.g. Structure (40 pts), Accuracy & Lexis (60 pts)')}
                  value={newRubric}
                  onChange={(e) => setNewRubric(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-slate-950 text-white rounded-xl border border-slate-800"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setCreateModalOpen(false)}
                  className="px-4 py-2 text-xs text-slate-400 hover:text-white"
                >
                  {t('Bekor qilish', 'Cancel')}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-xl"
                >
                  {t("Vazifani E'lon Qilish", 'Publish Assignment')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* SUBMISSION MODAL (FOR STUDENTS) */}
      {selectedAssignment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-lg bg-[#0F172A] border border-slate-800 rounded-2xl p-6 shadow-2xl relative">
            <h3 className="font-editorial text-lg font-bold text-white mb-2">
              {selectedAssignment.title}
            </h3>
            <p className="text-xs text-slate-400 mb-4">{selectedAssignment.description}</p>

            <form onSubmit={handleSubmitWork} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  {t('Sizning yechimingiz yoki yozma ishingiz:', 'Your Manuscript or Solution:')}
                </label>
                <textarea
                  rows={6}
                  required
                  placeholder={t('Yechimni batafsil matn shaklida kiriting...', 'Compose your response clearly...')}
                  value={submissionText}
                  onChange={(e) => setSubmissionText(e.target.value)}
                  className="w-full p-3 font-mono text-xs bg-slate-950 text-white rounded-xl border border-slate-800 focus:border-amber-500 focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedAssignment(null)}
                  className="px-4 py-2 text-xs text-slate-400 hover:text-white"
                >
                  {t('Bekor qilish', 'Cancel')}
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-5 py-2 text-xs font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-xl disabled:opacity-50"
                >
                  {submitting ? t('Yuborilmoqda...', 'Submitting...') : t('Topshirish', 'Submit Work')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
