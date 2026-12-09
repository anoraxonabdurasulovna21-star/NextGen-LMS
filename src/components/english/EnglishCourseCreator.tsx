import React, { useState } from 'react';
import { PlusCircle, Image as ImageIcon, ArrowLeft, CheckCircle2, Code } from 'lucide-react';
import { EnglishCourse, CEFRLevel } from '../../types';
import { englishService } from '../../services/englishService';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';

export const EnglishCourseCreator: React.FC<{
  onBack: () => void;
  onCreated: (courseId: string) => void;
}> = ({ onBack, onCreated }) => {
  const { user, profile } = useAuth();
  const { t } = useLanguage();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [level, setLevel] = useState<CEFRLevel>('A1');
  const [coverImage, setCoverImage] = useState(
    'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&w=800&q=80'
  );
  const [teacherName, setTeacherName] = useState(profile?.displayName || 'Marjona Abdurasulova');
  const [startDate, setStartDate] = useState('2025-03-01');
  const [endDate, setEndDate] = useState('2025-06-30');
  const [capacity, setCapacity] = useState(30);
  const [durationWeeks, setDurationWeeks] = useState(14);
  const [lessonsCount] = useState(48);
  const [status, setStatus] = useState<'active' | 'draft' | 'completed'>('active');
  const [courseCode, setCourseCode] = useState(`ENG-${level}-${Math.floor(1000 + Math.random() * 9000)}`);
  const [saving, setSaving] = useState(false);

  const handleLevelChange = (newLevel: CEFRLevel) => {
    setLevel(newLevel);
    setCourseCode(`ENG-${newLevel}-${Math.floor(1000 + Math.random() * 9000)}`);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    setSaving(true);
    const newCourse: EnglishCourse = {
      id: `eng-course-${Date.now()}`,
      title: title.trim(),
      description: description.trim(),
      level,
      coverImage: coverImage.trim(),
      teacherId: user?.uid || 'teacher-current',
      teacherName: teacherName.trim(),
      startDate,
      endDate,
      capacity: Number(capacity),
      enrolledCount: 0,
      durationWeeks: Number(durationWeeks),
      lessonsCount: Number(lessonsCount),
      courseCode: courseCode.trim().toUpperCase(),
      status,
      modules: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isEnglishCenter: true
    };

    const savedId = await englishService.saveCourse(newCourse);
    setSaving(false);
    onCreated(savedId);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between bg-[#0F172A] border border-slate-800 p-6 rounded-3xl">
        <div className="flex items-center gap-3.5">
          <button
            onClick={onBack}
            className="p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-300 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h1 className="font-editorial text-xl font-bold text-white flex items-center gap-2">
              <PlusCircle className="w-5 h-5 text-amber-400" />
              {t('Yangi Ingliz Tili Kursi Yaratish', 'Author New CEFR English Track')}
            </h1>
            <p className="text-xs text-slate-400">
              {t(
                "CEFR darajalari (A1 — C1) bo'yicha to'liq o'quv dasturi va darslar rejasini shakllantiring.",
                'Configure CEFR level, cohort capacity, and course invite code.'
              )}
            </p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-[#0F172A] rounded-3xl border border-slate-800 p-6 sm:p-8 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2 space-y-1.5">
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wide">
              {t('Kurs Nomi *', 'Track Title *')}
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="General English: Complete Beginner (A1)"
              className="w-full text-xs sm:text-sm bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-amber-500/60"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wide">
              {t('Daraja (CEFR Level) *', 'CEFR Band *')}
            </label>
            <select
              value={level}
              onChange={(e) => handleLevelChange(e.target.value as CEFRLevel)}
              className="w-full text-xs sm:text-sm bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-amber-300 focus:outline-none focus:border-amber-500/60 font-bold"
            >
              <option value="A1">Beginner (A1)</option>
              <option value="A2">Elementary (A2)</option>
              <option value="B1">Pre-Intermediate (B1)</option>
              <option value="B1+">Intermediate (B1+)</option>
              <option value="B2">Upper-Intermediate (B2)</option>
              <option value="C1">Advanced (C1)</option>
            </select>
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-300 uppercase tracking-wide">
            {t('Kurs Tavsifi *', 'Syllabus Overview *')}
          </label>
          <textarea
            required
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder={t(
              "Kurs maqsadi va o'quv dasturi haqida ma'lumot...",
              'Describe learning outcomes, CEFR target competencies, and weekly pace...'
            )}
            className="w-full text-xs sm:text-sm bg-slate-900 border border-slate-800 rounded-2xl p-4 text-white focus:outline-none focus:border-amber-500/60 leading-relaxed"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wide flex items-center gap-1.5">
              <Code className="w-3.5 h-3.5 text-sky-400" /> {t('Unikal Kurs Kodi', 'Course Invite Code')}
            </label>
            <input
              type="text"
              required
              value={courseCode}
              onChange={(e) => setCourseCode(e.target.value)}
              className="w-full text-xs sm:text-sm font-mono font-bold bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-sky-300 focus:outline-none focus:border-amber-500/60"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wide">
              {t("O'qituvchi", 'Lead Instructor')}
            </label>
            <input
              type="text"
              required
              value={teacherName}
              onChange={(e) => setTeacherName(e.target.value)}
              className="w-full text-xs sm:text-sm bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-amber-500/60"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wide">
              {t('Boshlanish', 'Start Date')}
            </label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full text-xs bg-slate-900 border border-slate-800 rounded-xl px-3 py-2.5 text-white tabular-nums"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wide">
              {t('Tugash', 'End Date')}
            </label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-full text-xs bg-slate-900 border border-slate-800 rounded-xl px-3 py-2.5 text-white tabular-nums"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wide">
              {t("Sig'imi", 'Capacity')}
            </label>
            <input
              type="number"
              min="5"
              max="200"
              value={capacity}
              onChange={(e) => setCapacity(parseInt(e.target.value, 10))}
              className="w-full text-xs bg-slate-900 border border-slate-800 rounded-xl px-3 py-2.5 text-white tabular-nums"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wide">
              {t('Hafta', 'Duration (wks)')}
            </label>
            <input
              type="number"
              min="1"
              max="52"
              value={durationWeeks}
              onChange={(e) => setDurationWeeks(parseInt(e.target.value, 10))}
              className="w-full text-xs bg-slate-900 border border-slate-800 rounded-xl px-3 py-2.5 text-white tabular-nums"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="sm:col-span-2 space-y-1.5">
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wide flex items-center gap-1.5">
              <ImageIcon className="w-3.5 h-3.5 text-amber-400" /> {t('Kurs Rasmi URL', 'Cover Image URL')}
            </label>
            <input
              type="url"
              value={coverImage}
              onChange={(e) => setCoverImage(e.target.value)}
              className="w-full text-xs bg-slate-900 border border-slate-800 rounded-xl px-3 py-2.5 text-white"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wide">
              {t('Kurs Holati', 'Track Status')}
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as any)}
              className="w-full text-xs bg-slate-900 border border-slate-800 rounded-xl px-3 py-2.5 text-white font-bold"
            >
              <option value="active">{t('Faol', 'Active')}</option>
              <option value="draft">{t('Qoralama', 'Draft')}</option>
              <option value="completed">{t('Tugatilgan', 'Completed')}</option>
            </select>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
          <button
            type="button"
            onClick={onBack}
            className="px-5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-300 hover:text-white text-xs font-bold transition-colors"
          >
            {t('Bekor qilish', 'Cancel')}
          </button>

          <button
            type="submit"
            disabled={saving}
            className="px-6 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold transition-colors flex items-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4" />
            {saving ? t('Saqlanmoqda...', 'Publishing...') : t('Kursni Saqlash', 'Publish CEFR Track')}
          </button>
        </div>
      </form>
    </div>
  );
};
