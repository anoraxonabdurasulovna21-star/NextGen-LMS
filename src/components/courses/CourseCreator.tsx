import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Save, 
  Plus, 
  Trash2, 
  BookOpen, 
  Layers, 
  FileText, 
  CheckCircle2, 
  Image as ImageIcon,
  Sparkles,
  Video
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { lmsService } from '../../services/lmsService';
import { CATEGORIES } from '../../data/categories';
import { Course, Module, Lesson } from '../../types';

interface CourseCreatorProps {
  onBack: () => void;
  onCourseCreated: (courseId: string) => void;
}

function buildLessonVideo(rawUrl: string, lessonTitle: string, durationMinutes: number) {
  const trimmed = rawUrl.trim();
  if (!trimmed) return undefined;

  let embedUrl = trimmed;
  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.replace(/^www\./, '');
    if (host === 'youtu.be') {
      const vid = parsed.pathname.replace('/', '').trim();
      if (vid) embedUrl = `https://www.youtube.com/embed/${vid}`;
    } else if (host.includes('youtube.com')) {
      if (parsed.pathname === '/watch') {
        const vid = parsed.searchParams.get('v');
        if (vid) embedUrl = `https://www.youtube.com/embed/${vid}`;
      } else if (parsed.pathname.startsWith('/shorts/')) {
        const vid = parsed.pathname.split('/')[2];
        if (vid) embedUrl = `https://www.youtube.com/embed/${vid}`;
      }
    }
  } catch {
    // retain raw URL if invalid
  }

  return {
    title: lessonTitle,
    videoUrl: embedUrl,
    watchUrl: trimmed,
    durationMinutes: Math.max(5, Math.min(durationMinutes, 45)),
    instructorNoteUz: "O'qituvchi tomonidan ushbu dars mavzusi bo'yicha biriktirilgan video darslik."
  };
}

export const CourseCreator: React.FC<CourseCreatorProps> = ({
  onBack,
  onCourseCreated
}) => {
  const { user, profile } = useAuth();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0].id);
  const [level, setLevel] = useState<'beginner' | 'intermediate' | 'advanced'>('beginner');
  const [coverImage, setCoverImage] = useState('https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop&q=60');
  const [published, setPublished] = useState(true);

  // Modules & lessons state
  const [modules, setModules] = useState<Module[]>([
    {
      id: `mod-${Date.now()}-1`,
      title: '1-Modul: Asosiy Tushunchalar va Kirish',
      order: 1,
      description: 'Mavzuning poydevor tamoyillari va asosiy metodologiya',
      lessons: [
        {
          id: `les-${Date.now()}-1`,
          title: '1-Dars: Kirish va Asosiy Qoidalar',
          order: 1,
          durationMinutes: 30,
          goals: ['Mavzuning mazmun-mohiyatini anglash', 'Amaliy vositalar bilan ishlashni o\'rganish'],
          theory: 'Ushbu darsda biz mavzuning poydevor tushunchalarini o\'rganamiz...',
          concepts: [{ term: 'Asosiy tushuncha', definition: 'Ushbu fanning fundamental elementi.' }],
          stepByStep: ['1-Qadam: Nazariyani o\'rganish', '2-Qadam: Amaliyotda sinab ko\'rish'],
          examples: [{ title: '1-Misol', scenario: 'Kundalik amaliyotda qo\'llanilishi', solution: 'Standart usul orqali yechim.' }],
          practicalExercises: ['Mavzuga oid mustaqil mini loyiha bajaring.'],
          keyTakeaways: ['Asosiy qoidani yodda tuting.'],
          completionCriteria: 'Dars testidan kamida 75% to\'plash.'
        }
      ]
    }
  ]);

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAddModule = () => {
    const newModOrder = modules.length + 1;
    const newMod: Module = {
      id: `mod-${Date.now()}-${newModOrder}`,
      title: `${newModOrder}-Modul: Yangi Mavzular Bo'limi`,
      order: newModOrder,
      description: 'Ushbu modul bo\'yicha darslar to\'plami',
      lessons: [
        {
          id: `les-${Date.now()}-1`,
          title: `1-Dars: Dars Mavzusi`,
          order: 1,
          durationMinutes: 30,
          goals: ['O\'quv maqsadi'],
          theory: 'Nazariya matni...',
          concepts: [{ term: 'Atama', definition: 'Ta\'rif' }],
          stepByStep: ['Qadam 1', 'Qadam 2'],
          examples: [{ title: 'Misol 1', scenario: 'Senariy', solution: 'Yechim' }],
          practicalExercises: ['Mashq 1'],
          keyTakeaways: ['Xulosa'],
          completionCriteria: 'Test topshirish.'
        }
      ]
    };
    setModules([...modules, newMod]);
  };

  const handleAddLesson = (moduleIndex: number) => {
    const targetModule = modules[moduleIndex];
    const newLessonOrder = targetModule.lessons.length + 1;
    const newLesson: Lesson = {
      id: `les-${Date.now()}-${newLessonOrder}`,
      title: `${newLessonOrder}-Dars: Yangi Dars`,
      order: newLessonOrder,
      durationMinutes: 30,
      goals: ['Dars maqsadi'],
      theory: 'Darsning to\'liq nazariyasi...',
      concepts: [{ term: 'Atama', definition: 'Ta\'rif' }],
      stepByStep: ['1-bosqich', '2-bosqich'],
      examples: [{ title: '1-Ishlangan misol', scenario: 'Amaliy holat', solution: 'Yechim' }],
      practicalExercises: ['Mustaqil topshiriq'],
      keyTakeaways: ['Muhim xulosa'],
      completionCriteria: 'Test va vazifani yakunlash.'
    };

    const updated = [...modules];
    updated[moduleIndex].lessons.push(newLesson);
    setModules(updated);
  };

  const handleRemoveModule = (modIdx: number) => {
    setModules(modules.filter((_, i) => i !== modIdx));
  };

  const handleSaveCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      setError("Iltimos, kurs nomi va tavsifini kiriting.");
      return;
    }

    setSaving(true);
    setError(null);

    try {
      const newCourse: Omit<Course, 'id'> = {
        title: title.trim(),
        description: description.trim(),
        category,
        level,
        teacherId: user?.uid || 'teacher-default',
        teacherName: profile?.displayName || 'O\'qituvchi',
        published,
        enrolledCount: 0,
        coverImage,
        modules,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      const newId = await lmsService.saveCourse(newCourse);
      onCourseCreated(newId);
    } catch (err: any) {
      setError(err.message || "Kursni saqlashda xatolik yuz berdi.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in pb-16">
      
      <button
        onClick={onBack}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-white"
      >
        <ArrowLeft className="w-4 h-4" /> Bosh sahifaga qaytish
      </button>

      <div className="p-6 sm:p-8 rounded-3xl bg-[#0F172A] border border-indigo-950/80 shadow-2xl">
        <div className="flex items-center justify-between pb-6 border-b border-slate-800 mb-6">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
              <BookOpen className="w-6 h-6 text-indigo-400" />
              Yangi Ta'lim Kursi Yaratish
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              Kurs ma'lumotlari, modullari va darslarini to'ldirib nashr qiling.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <label className="text-xs text-slate-300 font-semibold cursor-pointer flex items-center gap-2">
              <input
                type="checkbox"
                checked={published}
                onChange={(e) => setPublished(e.target.checked)}
                className="rounded border-slate-700 bg-slate-900 text-indigo-600"
              />
              Darhol nashr qilish
            </label>
          </div>
        </div>

        {error && (
          <div className="mb-6 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-300">
            {error}
          </div>
        )}

        <form onSubmit={handleSaveCourse} className="space-y-6">
          
          {/* Title */}
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1.5">Kurs nomi:</label>
            <input
              type="text"
              required
              placeholder="masalan: Sun'iy Intellekt va Gemini API bilan Ishlash"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-2.5 text-xs sm:text-sm bg-slate-900 text-white rounded-xl border border-indigo-950 focus:border-indigo-500 focus:outline-none"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1.5">Batafsil tavsif:</label>
            <textarea
              rows={3}
              required
              placeholder="Kurs kimlar uchun mo'ljallangan va o'quvchi nimalarni o'rganadi..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-4 py-2.5 text-xs sm:text-sm bg-slate-900 text-white rounded-xl border border-indigo-950 focus:border-indigo-500 focus:outline-none"
            />
          </div>

          {/* Category & Level */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1.5">Yo'nalish (20 toifa):</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-4 py-2.5 text-xs bg-slate-900 text-white rounded-xl border border-indigo-950 focus:outline-none"
              >
                {CATEGORIES.map(c => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1.5">Kurs darajasi:</label>
              <select
                value={level}
                onChange={(e) => setLevel(e.target.value as any)}
                className="w-full px-4 py-2.5 text-xs bg-slate-900 text-white rounded-xl border border-indigo-950 focus:outline-none"
              >
                <option value="beginner">Mutlaqo boshlang'ich bosqich</option>
                <option value="intermediate">O'rta bosqich</option>
                <option value="advanced">Ilg'or bosqich</option>
              </select>
            </div>
          </div>

          {/* Cover image URL */}
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1.5">Muqova rasmi (URL):</label>
            <input
              type="url"
              value={coverImage}
              onChange={(e) => setCoverImage(e.target.value)}
              className="w-full px-4 py-2.5 text-xs bg-slate-900 text-white rounded-xl border border-indigo-950 focus:outline-none"
            />
          </div>

          {/* Curriculum Modules & Lessons builder */}
          <div className="pt-4 border-t border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Layers className="w-4 h-4 text-cyan-400" />
                Modullar va Darslar Sillabusi ({modules.length} ta modul)
              </h3>
              <button
                type="button"
                onClick={handleAddModule}
                className="px-3 py-1.5 text-xs font-bold text-indigo-300 bg-indigo-950/60 hover:bg-indigo-900/60 border border-indigo-800/60 rounded-xl flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" /> Modul Qo'shish
              </button>
            </div>

            {modules.map((mod, modIdx) => (
              <div key={mod.id} className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <input
                    type="text"
                    value={mod.title}
                    onChange={(e) => {
                      const updated = [...modules];
                      updated[modIdx].title = e.target.value;
                      setModules(updated);
                    }}
                    className="flex-1 px-3 py-1.5 text-xs font-bold bg-slate-950 text-white rounded-lg border border-slate-800"
                  />
                  {modules.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveModule(modIdx)}
                      className="text-rose-400 hover:text-rose-300 p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {/* Lessons in module */}
                <div className="pl-4 border-l-2 border-indigo-900 space-y-2">
                  {mod.lessons.map((les, lesIdx) => (
                    <div key={les.id} className="space-y-1.5">
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] text-slate-500 font-mono w-4">{lesIdx + 1}.</span>
                        <input
                          type="text"
                          value={les.title}
                          onChange={(e) => {
                            const updated = [...modules];
                            updated[modIdx].lessons[lesIdx].title = e.target.value;
                            setModules(updated);
                          }}
                          className="flex-1 px-3 py-1 text-xs bg-slate-950 text-slate-200 rounded-lg border border-slate-800"
                        />
                      </div>
                      <div className="flex items-center gap-2 pl-6">
                        <Video className="w-3.5 h-3.5 text-rose-400 flex-shrink-0" />
                        <input
                          type="url"
                          placeholder="Video darslik YouTube URL (ixtiyoriy)"
                          value={les.videoLesson?.watchUrl || les.videoLesson?.videoUrl || ''}
                          onChange={(e) => {
                            const updated = [...modules];
                            const target = updated[modIdx].lessons[lesIdx];
                            target.videoLesson = buildLessonVideo(
                              e.target.value,
                              target.title,
                              target.durationMinutes
                            );
                            setModules(updated);
                          }}
                          className="flex-1 px-3 py-1 text-[11px] bg-slate-950/70 text-slate-300 rounded-lg border border-slate-800 focus:border-indigo-500 focus:outline-none"
                        />
                      </div>
                    </div>
                  ))}

                  <button
                    type="button"
                    onClick={() => handleAddLesson(modIdx)}
                    className="text-[11px] text-cyan-400 hover:text-cyan-300 font-semibold flex items-center gap-1 pt-1"
                  >
                    <Plus className="w-3 h-3" /> Ushbu modulga dars qo'shish
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Submit */}
          <div className="pt-4 flex justify-end gap-3">
            <button
              type="button"
              onClick={onBack}
              className="px-5 py-2.5 text-xs text-slate-400 hover:text-white"
            >
              Bekor qilish
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-8 py-2.5 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500 rounded-xl shadow-lg shadow-indigo-600/30 flex items-center gap-2 disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              {saving ? "Saqlanmoqda..." : "Kursni Saqlash & Nashr Qilish"}
            </button>
          </div>

        </form>
      </div>

    </div>
  );
};
