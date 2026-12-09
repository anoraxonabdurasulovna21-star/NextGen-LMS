import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, 
  Sparkles, 
  Save, 
  Plus, 
  Trash2, 
  HelpCircle, 
  CheckCircle2, 
  Layers,
  Clock,
  Award
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { lmsService } from '../../services/lmsService';
import { Course, Test, Question } from '../../types';

interface TestCreatorProps {
  onBack: () => void;
  onTestCreated: (testId: string) => void;
}

export const TestCreator: React.FC<TestCreatorProps> = ({ onBack, onTestCreated }) => {
  const { user } = useAuth();
  const [courses, setCourses] = useState<Course[]>([]);
  
  // Form State
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [selectedCourseId, setSelectedCourseId] = useState('');
  const [timeLimitMinutes, setTimeLimitMinutes] = useState<number>(15);
  const [passingScore, setPassingScore] = useState<number>(75);
  const [maxAttempts, setMaxAttempts] = useState<number>(3);
  
  const [questions, setQuestions] = useState<Question[]>([
    {
      id: `q-${Date.now()}-1`,
      type: 'single',
      prompt: '1-Savol matni...',
      options: ['Variant A', 'Variant B', 'Variant C', 'Variant D'],
      correctAnswer: 0,
      points: 5,
      explanation: 'To\'g\'ri javob tushuntirishi...'
    }
  ]);

  // AI Modal State
  const [aiModalOpen, setAiModalOpen] = useState(false);
  const [aiTopic, setAiTopic] = useState('');
  const [aiCount, setAiCount] = useState<number>(5);
  const [aiDifficulty, setAiDifficulty] = useState<string>('o\'rta');
  const [aiGenerating, setAiGenerating] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    lmsService.getCourses().then(list => {
      setCourses(list);
      if (list.length > 0) setSelectedCourseId(list[0].id);
    });
  }, []);

  const handleAddQuestion = () => {
    const newQ: Question = {
      id: `q-${Date.now()}-${questions.length + 1}`,
      type: 'single',
      prompt: 'Yangi savol matnini kiriting...',
      options: ['Variant 1', 'Variant 2', 'Variant 3', 'Variant 4'],
      correctAnswer: 0,
      points: 5,
      explanation: ''
    };
    setQuestions([...questions, newQ]);
  };

  const handleRemoveQuestion = (idx: number) => {
    setQuestions(questions.filter((_, i) => i !== idx));
  };

  const handleOptionTextChange = (qIdx: number, optIdx: number, text: string) => {
    const updated = [...questions];
    if (updated[qIdx].options) {
      updated[qIdx].options![optIdx] = text;
      setQuestions(updated);
    }
  };

  // AI Question Generation via Server Gemini API
  const handleGenerateWithAi = async () => {
    if (!aiTopic.trim()) {
      setAiError("Iltimos, test mavzusini kiriting.");
      return;
    }

    setAiGenerating(true);
    setAiError(null);

    const selectedCourse = courses.find(c => c.id === selectedCourseId);
    try {
      const res = await fetch('/api/ai/generate-quiz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          courseTitle: selectedCourse?.title || "Umumiy ta'lim",
          topic: aiTopic.trim(),
          count: aiCount,
          difficulty: aiDifficulty
        })
      });

      const data = await res.json();
      if (data.success && Array.isArray(data.questions) && data.questions.length > 0) {
        setTitle(`${aiTopic.trim()} bo'yicha Sinov Testi`);
        setDescription(`Gemini AI yordamida yaratilgan ${aiDifficulty} darajadagi test savollari to'plami.`);
        setQuestions(data.questions);
        setAiModalOpen(false);
      } else {
        setAiError(data.error || "Savollarni yaratishda xatolik bo'ldi.");
      }
    } catch (err: any) {
      setAiError("Server bilan ulanishda xatolik yuz berdi.");
    } finally {
      setAiGenerating(false);
    }
  };

  const handleSaveTest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || questions.length === 0) {
      setError("Iltimos, test nomi va kamida bitta savol kiriting.");
      return;
    }

    setSaving(true);
    setError(null);

    try {
      const newTest: Omit<Test, 'id'> = {
        title: title.trim(),
        description: description.trim(),
        courseId: selectedCourseId,
        teacherId: user?.uid || 'teacher-default',
        timeLimitMinutes: Number(timeLimitMinutes),
        passingScore: Number(passingScore),
        maxAttempts: Number(maxAttempts),
        questions,
        createdAt: new Date().toISOString()
      };

      const newId = await lmsService.saveTest(newTest);
      onTestCreated(newId);
    } catch (err: any) {
      setError(err.message || "Testni saqlashda xatolik yuz berdi.");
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
        <ArrowLeft className="w-4 h-4" /> Testlar markaziga qaytish
      </button>

      <div className="p-6 sm:p-8 rounded-3xl bg-[#0F172A] border border-indigo-950/80 shadow-2xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800 mb-6">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
              <HelpCircle className="w-6 h-6 text-indigo-400" />
              Yangi Test & Imtihon Yaratish
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              Savollarni qo'lda kiriting yoki Gemini AI yordamida bir zumda tayyorlatib oling.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setAiModalOpen(true)}
            className="px-4 py-2.5 text-xs font-bold text-cyan-300 bg-gradient-to-r from-indigo-950 to-purple-950 border border-cyan-500/40 hover:border-cyan-400 rounded-xl flex items-center gap-2 shadow-lg shadow-cyan-500/10 transition-all self-start sm:self-auto"
          >
            <Sparkles className="w-4 h-4 text-cyan-400 animate-spin" />
            AI Bilan Test Yaratish
          </button>
        </div>

        {error && (
          <div className="mb-6 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-300">
            {error}
          </div>
        )}

        <form onSubmit={handleSaveTest} className="space-y-6">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1.5">Test nomi:</label>
              <input
                type="text"
                required
                placeholder="masalan: Python Shart Operatorlari Sinov Testi"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-4 py-2 text-xs bg-slate-900 text-white rounded-xl border border-indigo-950 focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1.5">Tegishli kurs:</label>
              <select
                value={selectedCourseId}
                onChange={(e) => setSelectedCourseId(e.target.value)}
                className="w-full px-4 py-2 text-xs bg-slate-900 text-white rounded-xl border border-indigo-950 focus:outline-none"
              >
                {courses.map(c => (
                  <option key={c.id} value={c.id}>{c.title}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1.5">Tavsif va ko'rsatmalar:</label>
            <textarea
              rows={2}
              placeholder="Test haqida qisqacha ko'rsatma..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-4 py-2 text-xs bg-slate-900 text-white rounded-xl border border-indigo-950 focus:border-indigo-500 focus:outline-none"
            />
          </div>

          {/* Test parameters */}
          <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-slate-900/60 border border-slate-800">
            <div>
              <label className="block text-[11px] font-bold text-slate-400 mb-1">Vaqt (daqiqa):</label>
              <input
                type="number"
                min="0"
                value={timeLimitMinutes}
                onChange={(e) => setTimeLimitMinutes(parseInt(e.target.value) || 0)}
                className="w-full px-3 py-1.5 text-xs bg-slate-950 text-white rounded-lg border border-slate-800"
              />
              <span className="text-[10px] text-slate-500">0 = cheklovsiz</span>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-400 mb-1">O'tish bali (%):</label>
              <input
                type="number"
                min="1"
                max="100"
                value={passingScore}
                onChange={(e) => setPassingScore(parseInt(e.target.value) || 70)}
                className="w-full px-3 py-1.5 text-xs bg-slate-950 text-white rounded-lg border border-slate-800"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-400 mb-1">Urinishlar soni:</label>
              <input
                type="number"
                min="1"
                max="10"
                value={maxAttempts}
                onChange={(e) => setMaxAttempts(parseInt(e.target.value) || 1)}
                className="w-full px-3 py-1.5 text-xs bg-slate-950 text-white rounded-lg border border-slate-800"
              />
            </div>
          </div>

          {/* Questions List */}
          <div className="space-y-4 pt-4 border-t border-slate-800">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-cyan-400" />
                Savollar Ro'yxati ({questions.length} ta savol)
              </h3>
              <button
                type="button"
                onClick={handleAddQuestion}
                className="px-3 py-1.5 text-xs font-bold text-indigo-300 bg-indigo-950/60 hover:bg-indigo-900/60 border border-indigo-800/60 rounded-xl flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" /> Savol Qo'shish
              </button>
            </div>

            {questions.map((q, qIdx) => (
              <div key={q.id} className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <label className="block text-[11px] font-bold text-indigo-400 mb-1">
                      {qIdx + 1}-Savol:
                    </label>
                    <input
                      type="text"
                      value={q.prompt}
                      onChange={(e) => {
                        const updated = [...questions];
                        updated[qIdx].prompt = e.target.value;
                        setQuestions(updated);
                      }}
                      className="w-full px-3 py-2 text-xs font-medium bg-slate-950 text-white rounded-xl border border-slate-800"
                    />
                  </div>
                  {questions.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveQuestion(qIdx)}
                      className="text-rose-400 hover:text-rose-300 p-1 mt-5"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {/* Options and radio for correct answer */}
                <div className="space-y-2 pt-2">
                  <span className="text-[11px] text-slate-400 block font-semibold">
                    Variantlar (to'g'ri javobni belgilang):
                  </span>
                  {q.options?.map((opt, optIdx) => (
                    <div key={optIdx} className="flex items-center gap-2">
                      <input
                        type="radio"
                        name={`correct-${q.id}`}
                        checked={q.correctAnswer === optIdx}
                        onChange={() => {
                          const updated = [...questions];
                          updated[qIdx].correctAnswer = optIdx;
                          setQuestions(updated);
                        }}
                        className="text-indigo-600 bg-slate-950 border-slate-700"
                      />
                      <input
                        type="text"
                        value={opt}
                        onChange={(e) => handleOptionTextChange(qIdx, optIdx, e.target.value)}
                        className="flex-1 px-3 py-1.5 text-xs bg-slate-950 text-slate-200 rounded-lg border border-slate-800"
                      />
                    </div>
                  ))}
                </div>

                {/* Explanation */}
                <div>
                  <input
                    type="text"
                    placeholder="To'g'ri javob izohi (ixtiyoriy)..."
                    value={q.explanation || ''}
                    onChange={(e) => {
                      const updated = [...questions];
                      updated[qIdx].explanation = e.target.value;
                      setQuestions(updated);
                    }}
                    className="w-full px-3 py-1.5 text-[11px] bg-slate-950 text-slate-400 rounded-lg border border-slate-800"
                  />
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
              {saving ? "Saqlanmoqda..." : "Testni Saqlash & E'lon Qilish"}
            </button>
          </div>

        </form>
      </div>

      {/* AI GENERATION MODAL */}
      {aiModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-md bg-[#0F172A] border border-indigo-900/60 rounded-3xl p-6 shadow-2xl relative">
            <h3 className="text-base font-bold text-white flex items-center gap-2 mb-2">
              <Sparkles className="w-5 h-5 text-cyan-400" />
              Gemini AI Yordamida Test Loyihasi Yaratish
            </h3>
            <p className="text-xs text-slate-400 mb-4">
              Mavzu va parametrlarini kiriting, sun'iy intellekt darsga mos test savollarini kalitlari bilan tuzib beradi.
            </p>

            {aiError && (
              <div className="mb-4 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-300">
                {aiError}
              </div>
            )}

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Dars Mavzusi:</label>
                <input
                  type="text"
                  placeholder="masalan: Python List metodlari yoki Kvadrat tenglamalar"
                  value={aiTopic}
                  onChange={(e) => setAiTopic(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-slate-900 text-white rounded-xl border border-slate-800 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Savollar soni:</label>
                  <select
                    value={aiCount}
                    onChange={(e) => setAiCount(parseInt(e.target.value))}
                    className="w-full px-3 py-2 text-xs bg-slate-900 text-white rounded-xl border border-slate-800"
                  >
                    <option value={3}>3 ta savol</option>
                    <option value={5}>5 ta savol</option>
                    <option value={8}>8 ta savol</option>
                    <option value={10}>10 ta savol</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Qiyinlik darajasi:</label>
                  <select
                    value={aiDifficulty}
                    onChange={(e) => setAiDifficulty(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-slate-900 text-white rounded-xl border border-slate-800"
                  >
                    <option value="boshlang'ich">Boshlang'ich</option>
                    <option value="o'rta">O'rta</option>
                    <option value="murakkab">Murakkab / Ilg'or</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <button
                  type="button"
                  onClick={() => setAiModalOpen(false)}
                  className="px-4 py-2 text-xs text-slate-400 hover:text-white"
                >
                  Bekor qilish
                </button>
                <button
                  type="button"
                  disabled={aiGenerating}
                  onClick={handleGenerateWithAi}
                  className="px-5 py-2 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500 rounded-xl flex items-center gap-1.5 shadow-lg shadow-indigo-600/30 disabled:opacity-50"
                >
                  {aiGenerating ? (
                    <>
                      <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Yaratilmoqda...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
                      Testni Yaratish
                    </>
                  )}
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
};
