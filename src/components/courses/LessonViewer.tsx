import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, 
  CheckCircle2, 
  Clock, 
  BookOpen, 
  Target, 
  Lightbulb, 
  Code, 
  HelpCircle, 
  Gamepad2, 
  ClipboardList, 
  Sparkles, 
  Send, 
  Award,
  ChevronRight,
  ListOrdered,
  FileText,
  Video,
  Volume2,
  ExternalLink,
  PlayCircle
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useAuth } from '../../context/AuthContext';
import { lmsService } from '../../services/lmsService';
import { Course, Lesson, Enrollment, Submission } from '../../types';

interface LessonViewerProps {
  courseId: string;
  lessonId: string;
  onBack: () => void;
  onOpenTest?: (testId: string) => void;
  onOpenGame?: (gameType: string) => void;
}

export const LessonViewer: React.FC<LessonViewerProps> = ({
  courseId,
  lessonId,
  onBack,
  onOpenTest,
  onOpenGame
}) => {
  const { user, profile } = useAuth();
  const [course, setCourse] = useState<Course | null>(null);
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [enrollment, setEnrollment] = useState<Enrollment | null>(null);
  const [isCompleted, setIsCompleted] = useState(false);
  const [activeTab, setActiveTab] = useState<'content' | 'ai' | 'homework'>('content');

  // Homework submission state
  const [submissionContent, setSubmissionContent] = useState('');
  const [submissionSuccess, setSubmissionSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // AI Tutor Q&A for this specific lesson
  const [aiQuestion, setAiQuestion] = useState('');
  const [aiChat, setAiChat] = useState<{ q: string; a: string }[]>([]);
  const [aiLoading, setAiLoading] = useState(false);

  // Korean speech pronunciation feedback
  const [speakingPhrase, setSpeakingPhrase] = useState<string | null>(null);

  useEffect(() => {
    setIsCompleted(false);
    setSpeakingPhrase(null);
    loadData();
    return () => {
      try {
        window.speechSynthesis?.cancel();
      } catch {
        // ignore
      }
    };
  }, [courseId, lessonId, user]);

  const playKoreanSpeech = (text: string) => {
    try {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'ko-KR';
      utterance.rate = 0.85;
      utterance.onstart = () => setSpeakingPhrase(text);
      utterance.onend = () => setSpeakingPhrase(prev => (prev === text ? null : prev));
      utterance.onerror = () => setSpeakingPhrase(prev => (prev === text ? null : prev));
      setSpeakingPhrase(text);
      window.speechSynthesis.speak(utterance);
    } catch {
      setSpeakingPhrase(null);
    }
  };

  const loadData = async () => {
    try {
      const c = await lmsService.getCourseById(courseId);
      setCourse(c);
      if (c && c.modules) {
        for (const mod of c.modules) {
          const found = mod.lessons?.find(l => l.id === lessonId);
          if (found) {
            setLesson(found);
            break;
          }
        }
      }

      if (user && c) {
        const enr = await lmsService.checkEnrollment(user.uid, c.id);
        setEnrollment(enr);
        if (enr && enr.completedLessons?.includes(lessonId)) {
          setIsCompleted(true);
        }
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleMarkComplete = async () => {
    if (!enrollment || !lesson || !course) return;
    try {
      const totalLessons = course.modules?.reduce((acc, m) => acc + (m.lessons?.length || 0), 0) || 1;
      await lmsService.updateLessonProgress(enrollment.id, lesson.id, totalLessons);
      setIsCompleted(true);
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.7 }
      });
    } catch (e) {
      console.error(e);
    }
  };

  const handleHomeworkSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !submissionContent.trim() || !course || !lesson) return;
    setSubmitting(true);
    try {
      await lmsService.submitAssignment({
        assignmentId: lesson.assignmentId || `assign-${lesson.id}`,
        courseId: course.id,
        studentId: user.uid,
        studentName: profile?.displayName || 'O\'quvchi',
        content: submissionContent.trim(),
        status: 'submitted',
        submittedAt: new Date().toISOString()
      });
      setSubmissionSuccess(true);
    } catch (e) {
      console.error(e);
    } finally {
      setSubmitting(false);
    }
  };

  const handleAskLessonAi = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiQuestion.trim() || !lesson) return;

    const q = aiQuestion.trim();
    setAiQuestion('');
    setAiLoading(true);

    try {
      const res = await fetch('/api/ai/lesson-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lessonTitle: lesson.title,
          lessonContext: `${lesson.theory}\n\nTushunchalar: ${lesson.concepts.map(c => `${c.term}: ${c.definition}`).join('; ')}`,
          question: q
        })
      });
      const data = await res.json();
      if (data.success) {
        setAiChat(prev => [...prev, { q, a: data.answer }]);
      } else {
        setAiChat(prev => [...prev, { q, a: "Kechirasiz, javob olishda xatolik bo'ldi." }]);
      }
    } catch (err: any) {
      setAiChat(prev => [...prev, { q, a: "Server bilan bog'lanishda xatolik yuz berdi." }]);
    } finally {
      setAiLoading(false);
    }
  };

  if (!lesson || !course) {
    return (
      <div className="py-20 text-center text-xs text-slate-400">
        Dars ma'lumotlari yuklanmoqda...
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-in fade-in pb-12">
      
      {/* Top Bar Navigation */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-indigo-950">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> {course.title} kursiga qaytish
        </button>

        <div className="flex items-center gap-3">
          {/* Complete button */}
          <button
            onClick={handleMarkComplete}
            disabled={isCompleted}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
              isCompleted
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/30'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            {isCompleted ? "Dars o'zlashtirildi ✓" : "Darsni yakunlash"}
          </button>
        </div>
      </div>

      {/* Main Tabs (Dars Mazmuni / AI Repetitor / Uy Vazifasi) */}
      <div className="flex bg-[#0F172A] p-1 rounded-2xl border border-indigo-950 text-xs font-bold">
        <button
          onClick={() => setActiveTab('content')}
          className={`flex-1 py-2.5 rounded-xl transition-all flex items-center justify-center gap-2 ${
            activeTab === 'content'
              ? 'bg-indigo-600 text-white shadow-md'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <BookOpen className="w-4 h-4" /> 15 Bosqichli Dars Mazmuni
        </button>
        <button
          onClick={() => setActiveTab('ai')}
          className={`flex-1 py-2.5 rounded-xl transition-all flex items-center justify-center gap-2 ${
            activeTab === 'ai'
              ? 'bg-indigo-600 text-white shadow-md'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Sparkles className="w-4 h-4 text-cyan-300" /> AI Repetitor Savol-Javob
        </button>
        <button
          onClick={() => setActiveTab('homework')}
          className={`flex-1 py-2.5 rounded-xl transition-all flex items-center justify-center gap-2 ${
            activeTab === 'homework'
              ? 'bg-indigo-600 text-white shadow-md'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <ClipboardList className="w-4 h-4" /> Uy Vazifasini Topshirish
        </button>
      </div>

      {/* TAB 1: 15-PART LESSON CONTENT */}
      {activeTab === 'content' && (
        <div className="space-y-6">
          
          {/* 1. Dars Nomi va Raqami */}
          <div className="p-6 sm:p-8 rounded-3xl bg-[#0F172A] border border-indigo-950/80 shadow-xl">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-cyan-400">
                <Clock className="w-3.5 h-3.5" /> Davomiyligi: {lesson.durationMinutes} daqiqa · 1-Bosqich
              </div>
              {lesson.videoLesson && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-rose-500/15 text-rose-300 border border-rose-500/30 text-[11px] font-bold">
                  <Video className="w-3.5 h-3.5" /> Video darslik mavjud · {lesson.videoLesson.durationMinutes} daq
                </span>
              )}
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              {lesson.title}
            </h1>
          </div>

          {/* Video Darslik */}
          {lesson.videoLesson && (
            <div className="p-6 sm:p-8 rounded-3xl bg-[#0F172A] border border-indigo-900/70 shadow-xl space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 text-xs font-bold text-rose-400 uppercase tracking-wider mb-1">
                    <PlayCircle className="w-4 h-4" />
                    Mavzuga Mos Video Darslik · {lesson.videoLesson.durationMinutes} daqiqa
                  </div>
                  <h2 className="text-base sm:text-lg font-bold text-white">
                    {lesson.videoLesson.title}
                  </h2>
                </div>

                <a
                  href={lesson.videoLesson.watchUrl || lesson.videoLesson.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-cyan-300 transition-colors self-start sm:self-auto"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  YouTube orqali ochish
                </a>
              </div>

              <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 shadow-inner">
                <iframe
                  src={lesson.videoLesson.videoUrl}
                  title={lesson.videoLesson.title}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>

              <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-1.5">
                <h3 className="text-xs font-bold text-cyan-400">
                  O'qituvchi izohi (O'zbek tilida yo'riqnoma):
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {lesson.videoLesson.instructorNoteUz}
                </p>
              </div>

              {lesson.videoLesson.transcript && (
                <div className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800/90 space-y-1.5">
                  <h3 className="text-xs font-bold text-indigo-300">
                    Video darslik qisqacha konspekti:
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed whitespace-pre-line">
                    {lesson.videoLesson.transcript}
                  </p>
                </div>
              )}

              {lesson.videoLesson.keyPhrases && lesson.videoLesson.keyPhrases.length > 0 && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-xs font-bold text-white flex items-center gap-2">
                      <Volume2 className="w-4 h-4 text-emerald-400" />
                      Videodagi asosiy koreys iboralari — bosib talaffuzini tinglang
                    </h3>
                    <span className="text-[11px] text-slate-500">Audio: ko-KR</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {lesson.videoLesson.keyPhrases.map((phrase, idx) => {
                      const isActive = speakingPhrase === phrase.korean;
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => playKoreanSpeech(phrase.korean)}
                          className={`text-left p-3.5 rounded-2xl border transition-all flex items-start justify-between gap-3 ${
                            isActive
                              ? 'bg-emerald-500/15 border-emerald-500/60 shadow-md shadow-emerald-950/40'
                              : 'bg-slate-900/80 hover:bg-slate-900 border-slate-800 hover:border-indigo-700/70'
                          }`}
                        >
                          <div className="space-y-1 min-w-0">
                            <div className="text-sm sm:text-base font-bold text-white">
                              {phrase.korean}
                            </div>
                            <div className="text-[11px] font-mono text-cyan-300">
                              [{phrase.pronunciation}]
                            </div>
                            <div className="text-xs text-slate-400">
                              {phrase.meaningUz}
                            </div>
                          </div>

                          <span
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold flex-shrink-0 ${
                              isActive
                                ? 'bg-emerald-500 text-slate-950'
                                : 'bg-indigo-600/20 text-indigo-300 border border-indigo-500/30'
                            }`}
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                            {isActive ? 'Ijro...' : 'Tinglash'}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* 2. O'quv Maqsadlari */}
          {lesson.goals && (
            <div className="p-6 rounded-3xl bg-[#0F172A] border border-indigo-950/80 shadow-lg">
              <h2 className="text-base font-bold text-white flex items-center gap-2 mb-3">
                <Target className="w-5 h-5 text-indigo-400" />
                2. Darsning O'quv Maqsadlari
              </h2>
              <ul className="space-y-2">
                {lesson.goals.map((goal, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                    <span>{goal}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* 3. Batafsil Nazariya */}
          <div className="p-6 sm:p-8 rounded-3xl bg-[#0F172A] border border-indigo-950/80 shadow-lg">
            <h2 className="text-base font-bold text-white flex items-center gap-2 mb-4">
              <BookOpen className="w-5 h-5 text-violet-400" />
              3. Batafsil Nazariya
            </h2>
            <div className="text-xs sm:text-sm text-slate-300 leading-relaxed whitespace-pre-line">
              {lesson.theory}
            </div>
          </div>

          {/* 4. Asosiy Tushunchalar (Concepts) */}
          {lesson.concepts && (
            <div className="p-6 rounded-3xl bg-[#0F172A] border border-indigo-950/80 shadow-lg">
              <h2 className="text-base font-bold text-white flex items-center gap-2 mb-4">
                <Lightbulb className="w-5 h-5 text-amber-400" />
                4. Asosiy Tushunchalar va Terminlar
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {lesson.concepts.map((c, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
                    <h3 className="text-xs font-bold text-cyan-300">{c.term}</h3>
                    <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">{c.definition}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 5. Bosqichma-bosqich Tushuntirish */}
          {lesson.stepByStep && (
            <div className="p-6 rounded-3xl bg-[#0F172A] border border-indigo-950/80 shadow-lg">
              <h2 className="text-base font-bold text-white flex items-center gap-2 mb-4">
                <ListOrdered className="w-5 h-5 text-emerald-400" />
                5. Bosqichma-bosqich Tushuntirish va Qadamlar
              </h2>
              <div className="space-y-3">
                {lesson.stepByStep.map((step, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 text-xs text-slate-200 flex items-center gap-3">
                    <span className="w-6 h-6 rounded-lg bg-indigo-600/30 text-indigo-300 text-xs font-bold flex items-center justify-center flex-shrink-0">
                      {idx + 1}
                    </span>
                    <span>{step}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 6 & 7 & 8: Kamida 3 ta Ishlangan Misol, Hayotiy senariy va Kod/Formula */}
          {lesson.examples && (
            <div className="p-6 sm:p-8 rounded-3xl bg-[#0F172A] border border-indigo-950/80 shadow-lg space-y-6">
              <div>
                <h2 className="text-base font-bold text-white flex items-center gap-2">
                  <Code className="w-5 h-5 text-cyan-400" />
                  6, 7 & 8. Ishlangan Misollar, Hayotiy Amaliyot va Kod/Formulalar
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Mavzuni to'liq tushunish uchun real hayotdan va kasbiy amaliyotdan misollar.
                </p>
              </div>

              <div className="space-y-4">
                {lesson.examples.map((ex, idx) => (
                  <div key={idx} className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs sm:text-sm font-bold text-indigo-300">{ex.title}</h4>
                      <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-slate-800 text-slate-400">
                        Misol #{idx + 1}
                      </span>
                    </div>

                    <p className="text-xs text-slate-300 bg-slate-950/50 p-3 rounded-xl border border-slate-800/80">
                      <strong className="text-cyan-400">Holat (Vaziyat):</strong> {ex.scenario}
                    </p>

                    <p className="text-xs text-slate-400">
                      <strong className="text-slate-300">Yechim tushuntirishi:</strong> {ex.solution}
                    </p>

                    {ex.codeOrFormula && (
                      <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-emerald-400 whitespace-pre-line overflow-x-auto">
                        {ex.codeOrFormula}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 9. Mustaqil Mashqlar */}
          {lesson.practicalExercises && (
            <div className="p-6 rounded-3xl bg-[#0F172A] border border-indigo-950/80 shadow-lg">
              <h2 className="text-base font-bold text-white flex items-center gap-2 mb-3">
                <Award className="w-5 h-5 text-amber-400" />
                9. Mustaqil Mashqlar
              </h2>
              <div className="space-y-2">
                {lesson.practicalExercises.map((ex, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 text-xs text-slate-300 flex items-center gap-2.5">
                    <span className="text-indigo-400 font-bold">#{idx + 1}</span>
                    <span>{ex}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 10 & 11: Dars Yakunidagi Test va Interaktiv O'yin Kartochkalari */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* 10. Dars Testi */}
            <div className="p-6 rounded-3xl bg-gradient-to-br from-indigo-950/60 to-slate-900 border border-indigo-900/60 shadow-lg flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-bold text-indigo-400 uppercase tracking-wider block mb-1">
                  10-Qadam · Bilimni Tekshirish
                </span>
                <h3 className="text-base font-bold text-white">Dars Yakunidagi Test</h3>
                <p className="text-xs text-slate-400 mt-1">
                  Ushbu dars bo'yicha test topshirib, tushunchangizni mustahkamlang.
                </p>
              </div>

              <button
                onClick={() => onOpenTest?.(lesson.quizId || 'quiz-py-1')}
                className="mt-4 px-4 py-2.5 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500 rounded-xl flex items-center justify-center gap-2 transition-all shadow-md"
              >
                <HelpCircle className="w-4 h-4" /> Testni Boshlash
              </button>
            </div>

            {/* 11. Interaktiv O'yin */}
            <div className="p-6 rounded-3xl bg-gradient-to-br from-purple-950/60 to-slate-900 border border-purple-900/60 shadow-lg flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-bold text-purple-400 uppercase tracking-wider block mb-1">
                  11-Qadam · Ta'limiy Gamifikatsiya
                </span>
                <h3 className="text-base font-bold text-white">Mavzuga Mos Interaktiv O'yin</h3>
                <p className="text-xs text-slate-400 mt-1">
                  O'yin o'ynab XP to'plang va bilimingizni amalda sinang.
                </p>
              </div>

              <button
                onClick={() => onOpenGame?.(lesson.gameType || 'code-assembler')}
                className="mt-4 px-4 py-2.5 text-xs font-bold text-white bg-purple-600 hover:bg-purple-500 rounded-xl flex items-center justify-center gap-2 transition-all shadow-md"
              >
                <Gamepad2 className="w-4 h-4" /> O'yinni O'ynash (XP)
              </button>
            </div>

          </div>

          {/* 12 & 13: Amaliy Topshiriq va Uy Vazifasi */}
          <div className="p-6 rounded-3xl bg-[#0F172A] border border-indigo-950/80 shadow-lg">
            <h2 className="text-base font-bold text-white flex items-center gap-2 mb-2">
              <ClipboardList className="w-5 h-5 text-cyan-400" />
              12 & 13. Amaliy Topshiriq va Uy Vazifasi
            </h2>
            <p className="text-xs text-slate-300 leading-relaxed mb-4">
              Ushbu dars bo'yicha belgilangan amaliy topshiriqni bajaring va kod yoki javob matnini yuklang. O'qituvchi va AI uni tekshirib baholaydi.
            </p>
            <button
              onClick={() => setActiveTab('homework')}
              className="px-4 py-2 text-xs font-bold text-cyan-300 bg-cyan-950/60 hover:bg-cyan-900/60 border border-cyan-800/60 rounded-xl transition-all"
            >
              Vazifani yozish va yuborish bo'limiga o'tish →
            </button>
          </div>

          {/* 14. Dars Xulosasi */}
          {lesson.keyTakeaways && (
            <div className="p-6 rounded-3xl bg-[#0F172A] border border-indigo-950/80 shadow-lg">
              <h2 className="text-base font-bold text-white flex items-center gap-2 mb-3">
                <FileText className="w-5 h-5 text-violet-400" />
                14. Dars Xulosasi (Key Takeaways)
              </h2>
              <ul className="space-y-2">
                {lesson.keyTakeaways.map((takeaway, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                    <span className="text-cyan-400 font-bold">•</span>
                    <span>{takeaway}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* 15. Keyingi Darsga O'tish Mezoni */}
          <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-[11px] font-bold text-slate-400 block mb-0.5">
                15. Keyingi darsga o'tish mezoni:
              </span>
              <p className="text-xs font-semibold text-white">
                {lesson.completionCriteria}
              </p>
            </div>

            <button
              onClick={handleMarkComplete}
              disabled={isCompleted}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all self-start sm:self-auto ${
                isCompleted
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                  : 'bg-indigo-600 hover:bg-indigo-500 text-white'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              {isCompleted ? "Yakunlangan ✓" : "Darsni O'zlashtirdim"}
            </button>
          </div>

        </div>
      )}

      {/* TAB 2: AI REPETITOR Q&A */}
      {activeTab === 'ai' && (
        <div className="p-6 rounded-3xl bg-[#0F172A] border border-indigo-950/80 shadow-xl space-y-6">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-cyan-400" />
              AI Repetitor bilan Muloqot (Gemini 2.5)
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              "{lesson.title}" darsi bo'yicha tushunmagan joyingizni so'rang. AI sizga amaliy misollar bilan batafsil tushuntirib beradi.
            </p>
          </div>

          {/* Chat history */}
          <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
            {aiChat.length === 0 ? (
              <div className="py-12 text-center text-slate-500 text-xs">
                Savolingizni pastdagi maydonga yozing va jo'nating.
              </div>
            ) : (
              aiChat.map((msg, idx) => (
                <div key={idx} className="space-y-2">
                  <div className="p-3.5 rounded-2xl bg-indigo-600/20 border border-indigo-500/30 text-xs text-indigo-200 ml-auto max-w-xl">
                    <strong className="block text-[10px] text-indigo-400 mb-0.5">Sizning savolingiz:</strong>
                    {msg.q}
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-xs text-slate-200 leading-relaxed whitespace-pre-line mr-auto max-w-2xl">
                    <strong className="block text-[10px] text-cyan-400 mb-1 flex items-center gap-1">
                      <Sparkles className="w-3 h-3" /> AI Repetitor javobi:
                    </strong>
                    {msg.a}
                  </div>
                </div>
              ))
            )}
            {aiLoading && (
              <div className="p-3 text-xs text-cyan-400 flex items-center gap-2 animate-pulse">
                <Sparkles className="w-4 h-4 animate-spin" />
                AI javob tayyorlamoqda...
              </div>
            )}
          </div>

          {/* Input field */}
          <form onSubmit={handleAskLessonAi} className="flex gap-2 pt-2 border-t border-slate-800">
            <input
              type="text"
              placeholder="Masalan: Ushbu darsdagi 2-misol qanday ishlanganini soddaroq tushuntiring..."
              value={aiQuestion}
              onChange={(e) => setAiQuestion(e.target.value)}
              className="flex-1 px-4 py-2.5 text-xs bg-slate-900 text-white rounded-xl border border-slate-800 focus:border-indigo-500 focus:outline-none"
            />
            <button
              type="submit"
              disabled={aiLoading}
              className="px-5 py-2.5 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500 rounded-xl flex items-center gap-1.5 shadow-lg shadow-indigo-600/30 transition-all disabled:opacity-50"
            >
              <Send className="w-3.5 h-3.5" /> Jo'natish
            </button>
          </form>
        </div>
      )}

      {/* TAB 3: HOMEWORK SUBMISSION */}
      {activeTab === 'homework' && (
        <div className="p-6 sm:p-8 rounded-3xl bg-[#0F172A] border border-indigo-950/80 shadow-xl space-y-6">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <ClipboardList className="w-5 h-5 text-indigo-400" />
              Amaliy Vazifa va Uy Ishini Topshirish
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Yozgan kodingizni yoki mustaqil yechimingizni shu yerga kiritib yuboring.
            </p>
          </div>

          {submissionSuccess ? (
            <div className="p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-2">
              <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
              <h3 className="text-sm font-bold text-white">Topshirig'ingiz qabul qilindi!</h3>
              <p className="text-xs text-slate-400">
                O'qituvchi tekshirib, baho va tahliliy izoh bergandan so'ng xabarnoma olasiz.
              </p>
              <button
                onClick={() => setSubmissionSuccess(false)}
                className="mt-3 text-xs text-cyan-400 font-semibold hover:underline"
              >
                Qayta tahrirlash yoki yangi javob yuborish
              </button>
            </div>
          ) : (
            <form onSubmit={handleHomeworkSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Javob matni yoki dastur kodi:
                </label>
                <textarea
                  rows={8}
                  required
                  placeholder="Yechim kodi, hisob-kitoblar yoki tahlil matnini shu yerga yozing..."
                  value={submissionContent}
                  onChange={(e) => setSubmissionContent(e.target.value)}
                  className="w-full p-4 text-xs font-mono bg-slate-900 text-white rounded-2xl border border-slate-800 focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setActiveTab('content')}
                  className="px-4 py-2 text-xs text-slate-400 hover:text-white"
                >
                  Darsga qaytish
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-6 py-2.5 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500 rounded-xl shadow-lg shadow-indigo-600/30 transition-all disabled:opacity-50"
                >
                  {submitting ? "Yuborilmoqda..." : "Topshiriqni Yuborish"}
                </button>
              </div>
            </form>
          )}
        </div>
      )}

    </div>
  );
};
