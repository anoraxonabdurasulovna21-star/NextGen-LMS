import React, { useState, useEffect } from 'react';
import { 
  BookOpen, 
  Target, 
  Lightbulb, 
  Volume2, 
  CheckCircle2, 
  FileEdit, 
  Mic, 
  Headphones, 
  Sparkles, 
  HelpCircle, 
  ArrowLeft, 
  ArrowRight, 
  Check, 
  X, 
  Clock, 
  Play, 
  Square, 
  Send, 
  Award, 
  ChevronDown, 
  ChevronUp, 
  Lock, 
  Eye, 
  EyeOff, 
  Flame, 
  Zap, 
  ShieldCheck, 
  Layers, 
  Video, 
  ListOrdered,
  Sun,
  Moon,
  Coffee
} from 'lucide-react';
import { EnglishLesson, EnglishCourse, StudentLearningProgress } from '../../types';
import { englishService } from '../../services/englishService';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { getAllA1Lessons, getNextLesson, getPreviousLesson } from '../../data/a1Modules';

interface EnglishLessonViewerProps {
  lesson: EnglishLesson;
  course: EnglishCourse;
  onBack: () => void;
  onOpenTestCenter?: () => void;
  onSelectLesson?: (lesson: EnglishLesson) => void;
}

type ThemeMode = 'daylight' | 'warm-paper' | 'night';

export const EnglishLessonViewer: React.FC<EnglishLessonViewerProps> = ({
  lesson: initialLesson,
  course,
  onBack,
  onSelectLesson
}) => {
  const { user, profile } = useAuth();
  const { t } = useLanguage();
  const studentId = user?.uid || 'student-current';

  // Eye-friendly theme mode: defaults to 'night' (Oxford Navy), with 'warm-paper' and 'daylight' reading options
  const [themeMode, setThemeMode] = useState<ThemeMode>('night');

  // Active Lesson State
  const [activeLesson, setActiveLesson] = useState<EnglishLesson>(initialLesson);

  useEffect(() => {
    setActiveLesson(initialLesson);
  }, [initialLesson]);

  // Student Progress State
  const [progress, setProgress] = useState<StudentLearningProgress>(() => 
    englishService.getStudentProgress(studentId, course.id)
  );

  // Active Section: 1 to 15
  const [activeSection, setActiveSection] = useState<number>(1);

  // Accordion open modules in left sidebar
  const [openModuleIds, setOpenModuleIds] = useState<Record<string, boolean>>({
    [activeLesson.moduleId || 'mod-1']: true
  });

  // Study timer (session seconds)
  const [sessionSeconds, setSessionSeconds] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => {
      setSessionSeconds(s => s + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTimer = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  // 15 Sections Definition
  const sections = [
    { num: 1, id: 'intro', label: t('1. Kirish & Maqsadlar', '1. Intro & Objectives'), icon: Target },
    { num: 2, id: 'video', label: t('2. Video Dars', '2. Video Lesson'), icon: Video },
    { num: 3, id: 'theory', label: t('3. Nazariya & Qoidalar', '3. Theory & Rules'), icon: Lightbulb },
    { num: 4, id: 'examples', label: t('4. Misollar & Audio', '4. Examples & Audio'), icon: BookOpen },
    { num: 5, id: 'vocab', label: t("5. Lug'at (20+ So'z)", '5. Lexicon (20+ Words)'), icon: Volume2 },
    { num: 6, id: 'listening', label: t('6. Listening (Tinglash)', '6. Listening Drill'), icon: Headphones },
    { num: 7, id: 'reading', label: t("7. Reading (O'qish)", '7. Reading Passage'), icon: BookOpen },
    { num: 8, id: 'speaking', label: t('8. Speaking Studiyasi', '8. Speaking Studio'), icon: Mic },
    { num: 9, id: 'writing', label: t('9. Writing (Yozish)', '9. Writing Task'), icon: FileEdit },
    { num: 10, id: 'exercises', label: t('10. 15 Interaktiv Mashq', '10. Interactive Drills'), icon: CheckCircle2 },
    { num: 11, id: 'gamification', label: t('11. XP & Mukofotlar', '11. XP & Milestones'), icon: Zap },
    { num: 12, id: 'quiz', label: t('12. Yakuniy Test (10 Savol)', '12. Mastery Quiz (10Q)'), icon: Award },
    { num: 13, id: 'homework', label: t('13. Uy Vazifasi', '13. Homework Prompt'), icon: ListOrdered },
    { num: 14, id: 'review', label: t("14. O'qituvchi Taqrizi & AI", '14. Review & AI Assist'), icon: Sparkles },
    { num: 15, id: 'complete', label: t('15. Darsni Yakunlash', '15. Complete Lesson'), icon: ShieldCheck }
  ];

  // Data normalization
  const intro = activeLesson.introduction || {
    description: activeLesson.explanation || 'Ushbu darsda yangi mavzuni puxta o\'rganasiz.',
    objectives: activeLesson.objectives || ['Yangi mavzuni tushunish', 'Grammatikani o\'rganish', 'Nutqda qo\'llash'],
    learningOutcomes: ['Mavzuni erkin qo\'llay olasiz', 'Yangi so\'zlarni talaffuz qilasiz']
  };

  const video = activeLesson.videoLesson || {
    videoUrl: 'https://www.youtube.com/embed/goxp_G6l6hE',
    title: `${activeLesson.title} - Video Tutorial`,
    durationMinutes: activeLesson.estimatedMinutes || 45,
    transcript: 'Welcome to this lesson! Follow the video carefully and practice along.',
    keySubtitlesUz: 'Darsga xush kelibsiz! Videoni diqqat bilan tomosha qiling va birga mashq qiling.',
    checkQuestions: ['Videodagi asosiy qoida nima?', 'Yangi so\'zlarni qanday qo\'llash kerak?']
  };

  const theory = activeLesson.theory || {
    explanationUz: activeLesson.explanation || 'Darsning nazariy tushuntirishi.',
    grammarRules: (activeLesson.grammarRules || []).map((r: any) => ({
      title: r.rule || r.title || 'Grammar Rule',
      formula: r.formula,
      explanation: r.explanationUz || r.explanation,
      examples: typeof r.examples?.[0] === 'string' ? r.examples as string[] : (r.examples as any[])?.map((e: any) => `${e.english} — ${e.uzbek}`) || [],
      commonMistakes: r.commonMistakes || []
    })),
    commonMistakes: ['I am agree -> I agree', 'She have -> She has']
  };

  const examples = activeLesson.examples || [];
  const vocabularyList = activeLesson.vocabulary || [];

  const listeningData = activeLesson.listening || {
    title: activeLesson.listeningDialogue?.title || 'Listening Dialogue',
    transcript: activeLesson.listeningDialogue?.lines?.map((l: any) => `${l.speaker}: ${l.text}`).join('\n') || '',
    dialogue: activeLesson.listeningDialogue?.lines || [],
    comprehensionQuestions: [
      {
        question: 'Who spoke first in the dialogue?',
        options: ['The first speaker', 'The second speaker', 'No one', 'The teacher'],
        correctAnswer: 0
      }
    ]
  };

  const readingData = activeLesson.reading || {
    title: activeLesson.readingText?.title || 'Reading Comprehension',
    passage: activeLesson.readingText?.content || 'Reading passage text goes here.',
    translationUz: activeLesson.readingText?.translationUz || 'O\'zbekcha tarjima bu yerda ko\'rinadi.',
    footnotes: [],
    questions: (activeLesson.readingText?.comprehensionQuestions || []).map((q: any) => ({
      question: q,
      options: ['To\'g\'ri javob variant', 'Ikkinchi variant', 'Uchinchi variant', 'To\'rtinchi variant'],
      correctAnswer: 0
    }))
  };

  const speakingData = activeLesson.speaking || {
    prompt: activeLesson.speakingPractice?.prompt || 'Speaking mashg\'ulotini bajaring.',
    modelDialogue: [activeLesson.speakingPractice?.modelAnswer || 'Hello, I am practicing English.'],
    pronunciationDrills: ['Practice speaking fluently every day.']
  };

  const writingData = activeLesson.writing || {
    taskDescription: activeLesson.writingAssignment?.instructionsUz || 'Qisqa insho yozing.',
    sentenceStarters: ['In my opinion...', 'Every day I...', 'I like...'],
    modelResponse: 'Here is a model answer for your writing practice.'
  };

  const practiceExercises = activeLesson.practice || activeLesson.interactivePractice || activeLesson.interactiveExercises || [];

  const quizData = activeLesson.quiz || {
    title: activeLesson.finalQuiz?.title || 'Final Quiz',
    questions: (activeLesson.finalQuiz?.questions || []).map((q: any) => ({
      question: q.question || q.prompt,
      options: q.options || [],
      correctAnswer: q.correctAnswer ?? q.correctIndex ?? 0,
      explanation: q.explanation || 'To\'g\'ri javob qoidaga asoslangan.'
    }))
  };

  const homeworkData = activeLesson.homework || {
    instructionsUz: 'Dars mavzusi bo\'yicha topshiriqni bajaring va yuboring.',
    submissionType: 'text-and-audio',
    gradingCriteria: ['Grammatika (40%)', 'Lug\'at (30%)', 'Ravonlik (30%)']
  };

  // State: Vocabulary Flashcards Flipping
  const [flippedCards, setFlippedCards] = useState<Record<number, boolean>>({});
  const toggleCardFlip = (idx: number) => {
    setFlippedCards(prev => ({ ...prev, [idx]: !prev[idx] }));
  };

  // State: Listening audio dialogue play
  const [isPlayingListening, setIsPlayingListening] = useState(false);
  const handlePlayDialogue = () => {
    if (isPlayingListening) {
      window.speechSynthesis.cancel();
      setIsPlayingListening(false);
      return;
    }
    const lines = listeningData.dialogue || [];
    if (lines.length === 0) {
      englishService.speak(listeningData.transcript || 'Listening dialogue');
      return;
    }
    setIsPlayingListening(true);
    let idx = 0;
    const playNext = () => {
      if (idx >= lines.length) {
        setIsPlayingListening(false);
        return;
      }
      const line = lines[idx];
      const utterance = new SpeechSynthesisUtterance(`${line.speaker}: ${line.text}`);
      utterance.lang = 'en-US';
      utterance.rate = 0.9;
      utterance.onend = () => {
        idx++;
        playNext();
      };
      window.speechSynthesis.speak(utterance);
    };
    playNext();
  };

  // State: Answers
  const [listeningAnswers, setListeningAnswers] = useState<Record<number, number>>({});
  const [showReadingTranslation, setShowReadingTranslation] = useState(false);
  const [readingAnswers, setReadingAnswers] = useState<Record<number, number>>({});

  // State: Speaking Simulator
  const [isRecording, setIsRecording] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [audioRecorded, setAudioRecorded] = useState(false);

  useEffect(() => {
    let interval: any;
    if (isRecording) {
      interval = setInterval(() => {
        setRecordingSeconds(s => s + 1);
      }, 1000);
    } else {
      setRecordingSeconds(0);
    }
    return () => clearInterval(interval);
  }, [isRecording]);

  const handleToggleRecording = () => {
    if (isRecording) {
      setIsRecording(false);
      setAudioRecorded(true);
    } else {
      setIsRecording(true);
      setAudioRecorded(false);
    }
  };

  // State: Writing Studio
  const [writingContent, setWritingContent] = useState('');
  const [showModelWriting, setShowModelWriting] = useState(false);
  const [writingSubmitted, setWritingSubmitted] = useState(false);

  // State: Practice Exercises
  const [exerciseAnswers, setExerciseAnswers] = useState<Record<string, any>>({});
  const [exerciseChecked, setExerciseChecked] = useState<Record<string, boolean>>({});
  const handleCheckExercise = (id: string) => {
    setExerciseChecked(prev => ({ ...prev, [id]: true }));
  };

  // State: Final Quiz
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizScore, setQuizScore] = useState(0);

  const handleSubmitQuiz = async () => {
    let correct = 0;
    quizData.questions.forEach((q: any, idx: number) => {
      if (quizAnswers[idx] === q.correctAnswer) {
        correct++;
      }
    });
    const finalScore = Math.round((correct / (quizData.questions.length || 1)) * 100);
    setQuizScore(finalScore);
    setQuizSubmitted(true);

    if (finalScore >= 70) {
      const updated = await englishService.markLessonCompleted(
        studentId,
        activeLesson.id,
        finalScore,
        activeLesson.gamification?.xpReward || 150,
        activeLesson.gamification?.badgeUnlocked,
        course.id
      );
      setProgress(updated);
    }
  };

  // State: Homework Submission & AI Review Assistant
  const [homeworkText, setHomeworkText] = useState('');
  const [isConsultingAi, setIsConsultingAi] = useState(false);
  const [aiFeedback, setAiFeedback] = useState<any>(null);
  const [homeworkSubmitted, setHomeworkSubmitted] = useState(false);

  const handleConsultAiReview = async () => {
    if (!homeworkText.trim()) return;
    setIsConsultingAi(true);
    try {
      const res = await englishService.consultAiReviewAssistant({
        studentAnswer: homeworkText,
        taskType: 'writing',
        level: activeLesson.level || 'A1',
        title: `${activeLesson.title} - Homework Submission`
      });
      setAiFeedback(res);
    } catch (e) {
      console.error(e);
    } finally {
      setIsConsultingAi(false);
    }
  };

  const handleSubmitHomework = async () => {
    if (!homeworkText.trim()) return;
    await englishService.submitHomework({
      courseId: course.id,
      courseTitle: course.title,
      level: activeLesson.level || 'A1',
      lessonId: activeLesson.id,
      lessonTitle: activeLesson.title,
      studentId,
      studentName: profile?.displayName || 'O\'quvchi',
      taskType: 'writing',
      title: `${activeLesson.title} - Homework`,
      studentAnswer: homeworkText,
      status: 'pending',
      maxScore: 100,
      corrections: aiFeedback?.corrections || []
    });
    setHomeworkSubmitted(true);
  };

  // Navigation handlers
  const handleNextLesson = () => {
    const next = getNextLesson(activeLesson.id);
    if (next) {
      setActiveLesson(next);
      setActiveSection(1);
      onSelectLesson?.(next);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrevLesson = () => {
    const prev = getPreviousLesson(activeLesson.id);
    if (prev) {
      setActiveLesson(prev);
      setActiveSection(1);
      onSelectLesson?.(prev);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const isCompleted = progress.completedLessonIds.includes(activeLesson.id);
  const allLessons = getAllA1Lessons();
  const overallCompletedCount = progress.completedLessonIds.length;
  const overallPercentage = Math.round((overallCompletedCount / (allLessons.length || 48)) * 100);

  // Dynamic Eye-Friendly Style Tokens based on themeMode
  const theme = {
    daylight: {
      canvasBg: 'bg-[#F6F8FB]',
      cardBg: 'bg-white',
      cardBorder: 'border-slate-200/90',
      subtleBg: 'bg-slate-50',
      subtleBorder: 'border-slate-200',
      textMain: 'text-slate-900',
      textBody: 'text-slate-700',
      textMuted: 'text-slate-500',
      activeTab: 'bg-indigo-600 text-white shadow-md shadow-indigo-600/25',
      inactiveTab: 'bg-white text-slate-600 border border-slate-200 hover:text-slate-900 hover:bg-slate-50',
      badgePrimary: 'bg-indigo-50 text-indigo-700 border-indigo-200',
      headerBg: 'bg-white/95 backdrop-blur-md border-slate-200 shadow-sm'
    },
    'warm-paper': {
      canvasBg: 'bg-[#FAF7F0]',
      cardBg: 'bg-[#FFFDF9]',
      cardBorder: 'border-[#E8E2D5]',
      subtleBg: 'bg-[#F4EFE6]',
      subtleBorder: 'border-[#E2DACB]',
      textMain: 'text-[#2D261E]',
      textBody: 'text-[#4A3F35]',
      textMuted: 'text-[#7D6E5F]',
      activeTab: 'bg-[#C26D2D] text-white shadow-md shadow-[#C26D2D]/25',
      inactiveTab: 'bg-[#FFFDF9] text-[#5C4F42] border border-[#E8E2D5] hover:text-[#2D261E] hover:bg-[#F4EFE6]',
      badgePrimary: 'bg-[#F2E8DC] text-[#784419] border-[#E2DACB]',
      headerBg: 'bg-[#FFFDF9]/95 backdrop-blur-md border-[#E8E2D5] shadow-sm'
    },
    night: {
      canvasBg: 'bg-[#080D1A]',
      cardBg: 'bg-[#0F172A]',
      cardBorder: 'border-slate-800',
      subtleBg: 'bg-[#0B1221]',
      subtleBorder: 'border-slate-800',
      textMain: 'text-white',
      textBody: 'text-slate-300',
      textMuted: 'text-slate-400',
      activeTab: 'bg-amber-400 text-slate-950 font-bold',
      inactiveTab: 'bg-[#0F172A] text-slate-300 border border-slate-800 hover:text-white hover:bg-slate-800',
      badgePrimary: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
      headerBg: 'bg-[#0F172A]/95 backdrop-blur-md border-slate-800 shadow-sm'
    }
  }[themeMode];

  return (
    <div className={`p-3 sm:p-5 rounded-3xl transition-colors duration-300 ${theme.canvasBg} ${theme.textMain}`}>
      
      {/* TOP HEADER BAR: Eye-Friendly & Luminous */}
      <div className={`flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 sm:p-5 rounded-2xl border transition-all ${theme.headerBg}`}>
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className={`p-2.5 rounded-xl border transition ${
              themeMode === 'night' 
                ? 'bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700' 
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100 hover:text-slate-900 shadow-sm'
            }`}
            title="Kursga qaytish"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${theme.badgePrimary}`}>
                Beginner A1 • Lesson {activeLesson.order} / 48
              </span>
              <span className={`text-xs font-medium hidden sm:inline ${theme.textMuted}`}>
                {course.title}
              </span>
            </div>
            <h1 className={`text-lg sm:text-xl font-extrabold tracking-tight flex items-center gap-2 mt-0.5 ${theme.textMain}`}>
              {activeLesson.title}
              {isCompleted && (
                <CheckCircle2 className="w-5 h-5 text-emerald-500 inline" />
              )}
            </h1>
          </div>
        </div>

        {/* Global Lesson Controls, Session Time & Theme Mode Switcher */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Eye-Comfort Theme Switcher */}
          <div className={`flex items-center p-1 rounded-xl border ${
            themeMode === 'night' ? 'bg-slate-800/80 border-slate-700' : 'bg-slate-100/90 border-slate-200'
          }`}>
            <button
              onClick={() => setThemeMode('daylight')}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold transition ${
                themeMode === 'daylight'
                  ? 'bg-white text-indigo-700 shadow-sm'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
              title="Yorug' va tiniq (Daylight)"
            >
              <Sun className="w-3.5 h-3.5 text-amber-500" />
              <span className="hidden sm:inline">Kunduzgi</span>
            </button>
            <button
              onClick={() => setThemeMode('warm-paper')}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold transition ${
                themeMode === 'warm-paper'
                  ? 'bg-[#FAF4EB] text-[#7A4B1D] shadow-sm border border-[#E0D5C3]'
                  : 'text-slate-500 hover:text-stone-900'
              }`}
              title="Iliq qog'oz - Ko'zga qulay va zararsiz (Reading Mode)"
            >
              <Coffee className="w-3.5 h-3.5 text-[#B86827]" />
              <span className="hidden sm:inline">Qog'oz</span>
            </button>
            <button
              onClick={() => setThemeMode('night')}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold transition ${
                themeMode === 'night'
                  ? 'bg-slate-900 text-indigo-400 shadow-sm'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
              title="Tungi rejim (Dark)"
            >
              <Moon className="w-3.5 h-3.5 text-indigo-400" />
              <span className="hidden sm:inline">Tungi</span>
            </button>
          </div>

          <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold ${
            themeMode === 'night' ? 'bg-slate-800/80 border-slate-700 text-slate-300' : 'bg-white border-slate-200 text-slate-700 shadow-sm'
          }`}>
            <Clock className="w-4 h-4 text-sky-500" />
            <span className="font-mono">{formatTimer(sessionSeconds)}</span>
          </div>

          <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold ${
            themeMode === 'warm-paper' 
              ? 'bg-amber-100/70 border-amber-300 text-amber-900' 
              : 'bg-amber-500/10 border-amber-500/30 text-amber-600 dark:text-amber-300'
          }`}>
            <Zap className="w-4 h-4 fill-amber-500 text-amber-500" />
            <span>+{activeLesson.gamification?.xpReward || 150} XP</span>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={handlePrevLesson}
              disabled={activeLesson.order <= 1}
              className={`p-2 rounded-xl border transition disabled:opacity-30 ${
                themeMode === 'night' ? 'bg-slate-800 border-slate-700 text-slate-200' : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100 shadow-sm'
              }`}
              title="Oldingi dars"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNextLesson}
              disabled={activeLesson.order >= 48}
              className="p-2 rounded-xl bg-indigo-600 text-white hover:bg-indigo-500 transition disabled:opacity-30 shadow-sm"
              title="Keyingi dars"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* 3-COLUMN RESPONSIVE LAYOUT */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start mt-5">
        
        {/* LEFT COLUMN: 48-Lesson Curriculum Accordion */}
        <div className={`lg:col-span-3 rounded-2xl border p-4 space-y-3.5 max-h-[85vh] overflow-y-auto scrollbar-thin transition ${theme.cardBg} ${theme.cardBorder}`}>
          <div className="flex items-center justify-between pb-2 border-b border-slate-200/80 dark:border-slate-800">
            <h3 className={`text-xs font-bold uppercase tracking-wider flex items-center gap-2 ${theme.textMuted}`}>
              <Layers className="w-4 h-4 text-indigo-500" />
              12 Modul • 48 Dars
            </h3>
            <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ${theme.badgePrimary}`}>
              {overallCompletedCount}/48
            </span>
          </div>

          {course.modules.map((mod) => {
            const isOpen = openModuleIds[mod.id] ?? false;
            const hasActiveLesson = mod.lessons.some(l => l.id === activeLesson.id);
            const completedInModule = mod.lessons.filter(l => progress.completedLessonIds.includes(l.id)).length;

            return (
              <div key={mod.id} className={`rounded-xl border overflow-hidden transition ${theme.subtleBorder} ${theme.subtleBg}`}>
                <button
                  onClick={() => setOpenModuleIds(prev => ({ ...prev, [mod.id]: !isOpen }))}
                  className={`w-full p-3 text-left flex items-center justify-between transition ${
                    hasActiveLesson 
                      ? 'bg-indigo-50 dark:bg-indigo-950/40 text-indigo-900 dark:text-indigo-200 font-bold' 
                      : 'hover:bg-black/5 dark:hover:bg-white/5'
                  }`}
                >
                  <div className="pr-2">
                    <div className="text-[10px] font-extrabold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
                      Modul {mod.order}
                    </div>
                    <div className={`text-xs font-bold line-clamp-1 ${theme.textMain}`}>
                      {mod.title}
                    </div>
                    <div className={`text-[10px] font-medium ${theme.textMuted}`}>
                      {completedInModule}/{mod.lessons.length} tugallandi
                    </div>
                  </div>
                  {isOpen ? <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" /> : <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />}
                </button>

                {isOpen && (
                  <div className={`divide-y transition ${themeMode === 'night' ? 'divide-slate-800 bg-slate-900/50' : 'divide-slate-200/80 bg-white'}`}>
                    {mod.lessons.map((les) => {
                      const isCurrent = les.id === activeLesson.id;
                      const isDone = progress.completedLessonIds.includes(les.id);
                      const isUnlocked = les.order === 1 || isDone || progress.completedLessonIds.includes(`a1-l${les.order - 1}`);

                      return (
                        <button
                          key={les.id}
                          onClick={() => {
                            if (isUnlocked) {
                              setActiveLesson(les);
                              setActiveSection(1);
                              onSelectLesson?.(les);
                            }
                          }}
                          disabled={!isUnlocked}
                          className={`w-full px-3 py-2.5 text-left flex items-center justify-between text-xs transition ${
                            isCurrent
                              ? 'bg-indigo-50/90 dark:bg-indigo-900/40 text-indigo-900 dark:text-white font-extrabold border-l-4 border-indigo-600'
                              : isUnlocked
                              ? `hover:bg-slate-50 dark:hover:bg-slate-800/50 ${theme.textBody}`
                              : 'opacity-40 cursor-not-allowed text-slate-400'
                          }`}
                        >
                          <div className="flex items-center gap-2 pr-2">
                            <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                              isDone 
                                ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-400' 
                                : isCurrent 
                                ? 'bg-indigo-600 text-white' 
                                : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                            }`}>
                              {les.order}
                            </span>
                            <span className="line-clamp-1">{les.title}</span>
                          </div>
                          <div className="shrink-0">
                            {isDone ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                            ) : isCurrent ? (
                              <Play className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 fill-indigo-600 dark:fill-indigo-400" />
                            ) : !isUnlocked ? (
                              <Lock className="w-3.5 h-3.5 text-slate-400" />
                            ) : null}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* CENTER COLUMN: 15 Sequential Tabs & Content */}
        <div className="lg:col-span-6 space-y-4">
          
          {/* Section Pills Carousel */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1.5 scrollbar-thin">
            {sections.map((sec) => {
              const Icon = sec.icon;
              const isActive = activeSection === sec.num;
              return (
                <button
                  key={sec.id}
                  onClick={() => setActiveSection(sec.num)}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                    isActive ? theme.activeTab : theme.inactiveTab
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{sec.label}</span>
                </button>
              );
            })}
          </div>

          {/* TAB 1: KIRISH & MAQSADLAR */}
          {activeSection === 1 && (
            <div className={`p-6 rounded-2xl border space-y-6 shadow-sm transition ${theme.cardBg} ${theme.cardBorder}`}>
              <div className="flex items-center justify-between">
                <span className={`text-xs font-bold px-3 py-1 rounded-full border ${theme.badgePrimary}`}>
                  1-Bo'lim • Darsga Kirish
                </span>
                <span className={`text-xs flex items-center gap-1 ${theme.textMuted}`}>
                  <Clock className="w-3.5 h-3.5" /> ~{activeLesson.estimatedMinutes || 45} daqiqa
                </span>
              </div>

              <div>
                <h2 className={`text-xl font-black mb-2 tracking-tight ${theme.textMain}`}>{activeLesson.title}</h2>
                <p className={`text-sm leading-relaxed ${theme.textBody}`}>{intro.description}</p>
              </div>

              <div className="space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-sky-700 dark:text-sky-400 flex items-center gap-2">
                  <Target className="w-4 h-4" /> Darsning Asosiy Maqsadlari:
                </h3>
                <div className="grid grid-cols-1 gap-2.5">
                  {intro.objectives.map((obj, i) => (
                    <div key={i} className={`p-3.5 rounded-xl border flex items-start gap-3 ${theme.subtleBg} ${theme.subtleBorder}`}>
                      <div className="w-5 h-5 rounded-full bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                        {i + 1}
                      </div>
                      <span className={`text-xs font-medium ${theme.textBody}`}>{obj}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 flex items-center gap-2">
                  <Award className="w-4 h-4" /> Kutilayotgan O'quv Natijalari (Outcomes):
                </h3>
                <div className="grid grid-cols-1 gap-2.5">
                  {intro.learningOutcomes.map((out, i) => (
                    <div key={i} className="p-3.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800/40 flex items-start gap-3">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span className="text-xs font-medium text-emerald-950 dark:text-emerald-200">{out}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() => setActiveSection(2)}
                className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center justify-center gap-2 transition shadow-sm"
              >
                Keyingi: Video Darsni Ko'rish <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* TAB 2: VIDEO DARS */}
          {activeSection === 2 && (
            <div className={`p-6 rounded-2xl border space-y-6 shadow-sm transition ${theme.cardBg} ${theme.cardBorder}`}>
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-rose-50 text-rose-700 border border-rose-200 dark:bg-rose-950 dark:text-rose-300">
                2-Bo'lim • Video Darslik & Transkript
              </span>

              <div className="aspect-video w-full rounded-2xl overflow-hidden border border-slate-300 dark:border-slate-800 shadow-md bg-black">
                <iframe
                  src={video.videoUrl}
                  title={video.title}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>

              <div className="space-y-1.5">
                <h3 className={`text-base font-bold ${theme.textMain}`}>{video.title}</h3>
                <p className={`text-xs ${theme.textMuted}`}>{video.durationMinutes} daqiqalik video qo'llanma</p>
              </div>

              <div className={`p-4 rounded-xl border space-y-2.5 ${theme.subtleBg} ${theme.subtleBorder}`}>
                <div className="text-xs font-bold text-amber-700 dark:text-amber-400 flex items-center gap-2">
                  <Lightbulb className="w-4 h-4" /> Video Transkripti & O'zbekcha Izoh:
                </div>
                <p className={`text-xs leading-relaxed font-mono ${theme.textBody}`}>
                  {video.transcript}
                </p>
                <div className="pt-2 border-t border-slate-200 dark:border-slate-800 text-xs text-sky-800 dark:text-sky-300">
                  <strong>Tarjima va mazmun:</strong> {video.keySubtitlesUz}
                </div>
              </div>

              {video.checkQuestions && (
                <div className="space-y-2">
                  <div className={`text-xs font-bold ${theme.textMain}`}>Tekshirish savollari:</div>
                  {video.checkQuestions.map((q: any, i: number) => (
                    <div key={i} className={`text-xs p-2.5 rounded-xl border flex items-center gap-2 ${theme.subtleBg} ${theme.subtleBorder} ${theme.textBody}`}>
                      <HelpCircle className="w-3.5 h-3.5 text-sky-500 shrink-0" />
                      <span>{q}</span>
                    </div>
                  ))}
                </div>
              )}

              <button
                onClick={() => setActiveSection(3)}
                className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center justify-center gap-2 transition shadow-sm"
              >
                Keyingi: Batafsil Nazariya <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* TAB 3: NAZARIYA & QOIDALAR */}
          {activeSection === 3 && (
            <div className={`p-6 rounded-2xl border space-y-6 shadow-sm transition ${theme.cardBg} ${theme.cardBorder}`}>
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-sky-50 text-sky-700 border border-sky-200 dark:bg-sky-950 dark:text-sky-300">
                3-Bo'lim • Chuqurlashtirilgan Nazariya
              </span>

              <div className={`p-4 rounded-xl border text-xs sm:text-sm leading-relaxed whitespace-pre-line ${theme.subtleBg} ${theme.subtleBorder} ${theme.textBody}`}>
                {theory.explanationUz}
              </div>

              {theory.grammarRules.map((rule: any, idx: number) => (
                <div key={idx} className="p-4 rounded-xl border border-indigo-200 dark:border-indigo-900 bg-indigo-50/40 dark:bg-indigo-950/20 space-y-3">
                  <h4 className="text-sm font-extrabold text-indigo-900 dark:text-indigo-200 flex items-center gap-2">
                    <FileEdit className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                    {rule.title}
                  </h4>
                  <div className="p-3 rounded-lg bg-white dark:bg-slate-950 font-mono text-xs text-indigo-950 dark:text-amber-300 border border-indigo-200 dark:border-indigo-800 shadow-xs">
                    <strong>Formula:</strong> {rule.formula}
                  </div>
                  <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">{rule.explanation}</p>
                  
                  {rule.examples.length > 0 && (
                    <div className="space-y-1.5 pt-2 border-t border-indigo-200/60 dark:border-slate-800">
                      <div className="text-[11px] font-bold text-slate-600 dark:text-slate-400">Misollar:</div>
                      {rule.examples.map((ex: any, i: number) => (
                        <div key={i} className="text-xs text-emerald-800 dark:text-emerald-300 flex items-center gap-2 font-medium">
                          <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                          <span>{ex}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {theory.commonMistakes.length > 0 && (
                <div className="p-4 rounded-xl bg-rose-50/80 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900/40 space-y-2">
                  <div className="text-xs font-bold text-rose-800 dark:text-rose-400 flex items-center gap-2">
                    <X className="w-4 h-4" /> Keng tarqalgan xatolar va to'g'ri shakli:
                  </div>
                  {theory.commonMistakes.map((mis: any, i: number) => (
                    <div key={i} className="text-xs text-rose-900 dark:text-slate-300 flex items-start gap-2">
                      <span className="text-rose-600 font-bold">•</span>
                      <span>{mis}</span>
                    </div>
                  ))}
                </div>
              )}

              <button
                onClick={() => setActiveSection(4)}
                className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center justify-center gap-2 transition shadow-sm"
              >
                Keyingi: Jonli Misollar & Ovoz <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* TAB 4: MISOLLAR & AUDIO PLAYBACK */}
          {activeSection === 4 && (
            <div className={`p-6 rounded-2xl border space-y-6 shadow-sm transition ${theme.cardBg} ${theme.cardBorder}`}>
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-950 dark:text-emerald-300">
                4-Bo'lim • 10+ Jonli Misollar va Talaffuz
              </span>

              <div className="space-y-2.5">
                {examples.map((ex, idx) => (
                  <div 
                    key={idx} 
                    className={`p-4 rounded-xl border flex items-center justify-between gap-3 transition ${
                      themeMode === 'night' 
                        ? 'bg-slate-900 border-slate-800 hover:border-slate-700' 
                        : 'bg-white border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/20 shadow-xs'
                    }`}
                  >
                    <div className="space-y-1">
                      <div className={`text-xs sm:text-sm font-bold flex items-center gap-2 ${theme.textMain}`}>
                        <span className="text-indigo-600 text-[11px] font-mono">{idx + 1}.</span>
                        <span>{ex.english}</span>
                      </div>
                      <div className={`text-xs pl-4 ${theme.textMuted}`}>{ex.uzbek}</div>
                    </div>
                    <button
                      onClick={() => englishService.speak(ex.audioText || ex.english)}
                      className={`p-2.5 rounded-xl border transition shrink-0 ${
                        themeMode === 'night'
                          ? 'bg-slate-800 border-slate-700 text-slate-200 hover:bg-indigo-600'
                          : 'bg-indigo-50 border-indigo-200 text-indigo-700 hover:bg-indigo-600 hover:text-white shadow-xs'
                      }`}
                      title="Inglizcha talaffuzni tinglash"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              <button
                onClick={() => setActiveSection(5)}
                className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center justify-center gap-2 transition shadow-sm"
              >
                Keyingi: 20+ Faol Lug'at Kartochkalari <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* TAB 5: LUG'AT (VOCABULARY FLASHCARDS) */}
          {activeSection === 5 && (
            <div className={`p-6 rounded-2xl border space-y-6 shadow-sm transition ${theme.cardBg} ${theme.cardBorder}`}>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-purple-50 text-purple-700 border border-purple-200 dark:bg-purple-950 dark:text-purple-300">
                  5-Bo'lim • Faol Lug'at ({vocabularyList.length} ta so'z)
                </span>
                <span className={`text-xs ${theme.textMuted}`}>Kartochkani bosib tarjimasini ko'ring</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {vocabularyList.map((item: any, idx) => {
                  const isFlipped = flippedCards[idx] ?? false;
                  const word = item.word;
                  const trans = item.transcription || item.phonetic || '';
                  const translation = item.translation || item.meaningUz || '';
                  const example = item.example || item.exampleSentence || '';
                  const partOfSpeech = item.partOfSpeech || '';

                  return (
                    <div
                      key={idx}
                      onClick={() => toggleCardFlip(idx)}
                      className={`min-h-36 p-4 rounded-xl border cursor-pointer transition-all flex flex-col justify-between ${
                        isFlipped
                          ? 'bg-amber-50 dark:bg-amber-950/30 border-amber-300 dark:border-amber-700/50 shadow-sm'
                          : themeMode === 'night'
                          ? 'bg-slate-900 border-slate-800 hover:border-slate-700 text-white'
                          : 'bg-white border-slate-200 hover:border-indigo-300 hover:shadow-md shadow-xs text-slate-900'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <div className={`text-base font-extrabold ${isFlipped ? 'text-amber-950 dark:text-amber-200' : 'text-indigo-900 dark:text-white'}`}>
                            {word}
                          </div>
                          <div className="text-xs font-mono font-bold text-sky-600 dark:text-cyan-400 mt-0.5">{trans}</div>
                          {partOfSpeech && (
                            <span className="inline-block text-[10px] px-2 py-0.5 mt-1 rounded-full font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                              {partOfSpeech}
                            </span>
                          )}
                        </div>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            englishService.speak(word);
                          }}
                          className="p-2 rounded-xl bg-indigo-50 dark:bg-slate-800 text-indigo-700 dark:text-slate-200 hover:bg-indigo-600 hover:text-white transition"
                          title="Tinglash"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="pt-2.5 border-t border-slate-200/80 dark:border-slate-800">
                        {isFlipped ? (
                          <div className="text-xs font-extrabold text-amber-900 dark:text-amber-300 flex items-center gap-1.5">
                            <span className="text-[10px] font-normal uppercase text-amber-700 dark:text-amber-400">Tarjima:</span>
                            {translation}
                          </div>
                        ) : (
                          <div className={`text-xs italic line-clamp-2 ${theme.textMuted}`}>
                            "{example}"
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              <button
                onClick={() => setActiveSection(6)}
                className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center justify-center gap-2 transition shadow-sm"
              >
                Keyingi: Listening (Audio Muloqot) <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* TAB 6: LISTENING (AUDIO MULOQOT & QUIZ) */}
          {activeSection === 6 && (
            <div className={`p-6 rounded-2xl border space-y-6 shadow-sm transition ${theme.cardBg} ${theme.cardBorder}`}>
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-sky-50 text-sky-700 border border-sky-200 dark:bg-sky-950 dark:text-sky-300">
                6-Bo'lim • Listening & Tushunish Sinovi
              </span>

              <div className={`p-5 rounded-xl border space-y-4 ${
                themeMode === 'night' ? 'bg-[#080C14] border-slate-800' : 'bg-sky-50/50 border-sky-200'
              }`}>
                <div className="flex items-center justify-between">
                  <h3 className={`text-sm font-bold flex items-center gap-2 ${theme.textMain}`}>
                    <Headphones className="w-4 h-4 text-sky-600" />
                    {listeningData.title}
                  </h3>
                  <button
                    onClick={handlePlayDialogue}
                    className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition shadow-xs ${
                      isPlayingListening
                        ? 'bg-rose-600 text-white animate-pulse'
                        : 'bg-sky-600 hover:bg-sky-500 text-white'
                    }`}
                  >
                    {isPlayingListening ? <Square className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                    {isPlayingListening ? 'To\'xtatish' : 'Audioni Tinglash'}
                  </button>
                </div>

                {/* Chat Bubbles Layout */}
                <div className="space-y-3 pt-3 border-t border-sky-200/60 dark:border-slate-800">
                  {listeningData.dialogue.map((line: any, i: number) => {
                    const isEven = i % 2 === 0;
                    return (
                      <div key={i} className={`flex items-start gap-2.5 ${isEven ? 'justify-start' : 'justify-end'}`}>
                        <div className={`max-w-[85%] p-3 rounded-2xl border text-xs ${
                          isEven 
                            ? themeMode === 'night' 
                              ? 'bg-slate-800 border-slate-700 text-white' 
                              : 'bg-white border-slate-200 text-slate-800 shadow-xs'
                            : themeMode === 'night'
                              ? 'bg-indigo-950 border-indigo-800 text-indigo-100'
                              : 'bg-indigo-50 border-indigo-200 text-indigo-950 shadow-xs'
                        }`}>
                          <strong className="block text-[10px] font-bold text-sky-600 dark:text-cyan-400 mb-0.5">
                            {line.speaker}
                          </strong>
                          <span>{line.text}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Comprehension Questions */}
              <div className="space-y-4">
                <h4 className={`text-xs font-bold uppercase tracking-wider ${theme.textMuted}`}>
                  Audio bo'yicha savollarga javob bering:
                </h4>
                {listeningData.comprehensionQuestions.map((q: any, qIdx: number) => (
                  <div key={qIdx} className={`p-4 rounded-xl border space-y-2.5 ${theme.subtleBg} ${theme.subtleBorder}`}>
                    <div className={`text-xs font-bold ${theme.textMain}`}>{qIdx + 1}. {q.question}</div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {q.options.map((opt: string, optIdx: number) => {
                        const isSelected = listeningAnswers[qIdx] === optIdx;
                        const isCorrect = optIdx === q.correctAnswer;

                        return (
                          <button
                            key={optIdx}
                            onClick={() => setListeningAnswers(prev => ({ ...prev, [qIdx]: optIdx }))}
                            className={`p-2.5 rounded-xl text-left text-xs transition border ${
                              isSelected
                                ? isCorrect
                                  ? 'bg-emerald-100 text-emerald-900 border-emerald-400 font-bold'
                                  : 'bg-rose-100 text-rose-900 border-rose-400 font-bold'
                                : themeMode === 'night'
                                ? 'bg-slate-800/60 text-slate-300 border-slate-700 hover:bg-slate-800'
                                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={() => setActiveSection(7)}
                className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center justify-center gap-2 transition shadow-sm"
              >
                Keyingi: Reading (Matn & Savollar) <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* TAB 7: READING (MATN, LUG'AT IZOHLARI VA TARJIMA) */}
          {activeSection === 7 && (
            <div className={`p-6 rounded-2xl border space-y-6 shadow-sm transition ${theme.cardBg} ${theme.cardBorder}`}>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200 dark:bg-blue-950 dark:text-blue-300">
                  7-Bo'lim • Reading Comprehension
                </span>
                <button
                  onClick={() => setShowReadingTranslation(!showReadingTranslation)}
                  className="text-xs text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1.5 font-bold"
                >
                  {showReadingTranslation ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  {showReadingTranslation ? 'Tarjimani yashirish' : 'O\'zbekcha tarjimani ko\'rish'}
                </button>
              </div>

              <div className={`p-5 rounded-xl border space-y-3 ${theme.subtleBg} ${theme.subtleBorder}`}>
                <h3 className={`text-base font-extrabold ${theme.textMain}`}>{readingData.title}</h3>
                <p className={`text-xs sm:text-sm leading-relaxed whitespace-pre-line font-sans ${theme.textBody}`}>
                  {readingData.passage}
                </p>

                {showReadingTranslation && (
                  <div className="p-4 rounded-xl bg-amber-50 dark:bg-indigo-950/40 border border-amber-200 dark:border-indigo-800 text-xs text-amber-950 dark:text-indigo-200 leading-relaxed pt-3">
                    <strong>O'zbekcha Tarjima:</strong> {readingData.translationUz}
                  </div>
                )}
              </div>

              {readingData.footnotes && readingData.footnotes.length > 0 && (
                <div className={`p-4 rounded-xl border space-y-2 ${theme.subtleBg} ${theme.subtleBorder}`}>
                  <div className={`text-xs font-bold ${theme.textMain}`}>Lug'at izohlari:</div>
                  {readingData.footnotes.map((fn: any, i: number) => (
                    <div key={i} className={`text-xs ${theme.textBody}`}>
                      <strong className="text-indigo-600 dark:text-cyan-400">{fn.term}:</strong> {fn.definition}
                    </div>
                  ))}
                </div>
              )}

              {/* Reading Questions */}
              <div className="space-y-3">
                <h4 className={`text-xs font-bold uppercase tracking-wider ${theme.textMuted}`}>
                  Matn tushunish savollari:
                </h4>
                {readingData.questions.map((q: any, qIdx: number) => (
                  <div key={qIdx} className={`p-4 rounded-xl border space-y-2.5 ${theme.subtleBg} ${theme.subtleBorder}`}>
                    <div className={`text-xs font-bold ${theme.textMain}`}>{qIdx + 1}. {q.question}</div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {q.options.map((opt: string, optIdx: number) => {
                        const isSelected = readingAnswers[qIdx] === optIdx;
                        const isCorrect = optIdx === q.correctAnswer;
                        return (
                          <button
                            key={optIdx}
                            onClick={() => setReadingAnswers(prev => ({ ...prev, [qIdx]: optIdx }))}
                            className={`p-2.5 rounded-xl text-left text-xs transition border ${
                              isSelected
                                ? isCorrect
                                  ? 'bg-emerald-100 text-emerald-900 border-emerald-400 font-bold'
                                  : 'bg-rose-100 text-rose-900 border-rose-400 font-bold'
                                : themeMode === 'night'
                                ? 'bg-slate-800/60 text-slate-300 border-slate-700 hover:bg-slate-800'
                                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={() => setActiveSection(8)}
                className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center justify-center gap-2 transition shadow-sm"
              >
                Keyingi: Speaking Studiyasi <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* TAB 8: SPEAKING STUDIYASI & OVOZ YOZIB OLISH */}
          {activeSection === 8 && (
            <div className={`p-6 rounded-2xl border space-y-6 shadow-sm transition ${theme.cardBg} ${theme.cardBorder}`}>
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200 dark:bg-amber-950 dark:text-amber-300">
                8-Bo'lim • Speaking Studio (Ovozli Mashq)
              </span>

              <div className={`p-5 rounded-xl border space-y-2 ${theme.subtleBg} ${theme.subtleBorder}`}>
                <h3 className="text-sm font-extrabold text-amber-700 dark:text-amber-300">Vazifa talabi:</h3>
                <p className={`text-xs leading-relaxed ${theme.textBody}`}>{speakingData.prompt}</p>
              </div>

              <div className="space-y-2.5">
                <h4 className={`text-xs font-bold ${theme.textMain}`}>Namunaviy nutq (Model Answer):</h4>
                {speakingData.modelDialogue.map((line: any, i: number) => (
                  <div key={i} className={`p-3.5 rounded-xl border flex items-center justify-between text-xs ${
                    themeMode === 'night' ? 'bg-slate-800/60 border-slate-700 text-white' : 'bg-white border-slate-200 text-slate-800 shadow-xs'
                  }`}>
                    <span>"{line}"</span>
                    <button
                      onClick={() => englishService.speak(line)}
                      className="p-1.5 rounded-lg bg-indigo-50 text-indigo-700 hover:bg-indigo-600 hover:text-white transition"
                      title="Namunani tinglash"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="space-y-2">
                <h4 className={`text-xs font-bold ${theme.textMain}`}>Talaffuz mashqlari (Pronunciation Drills):</h4>
                {speakingData.pronunciationDrills.map((drill: any, i: number) => (
                  <div key={i} className={`text-xs flex items-center justify-between p-2.5 rounded-xl border ${theme.subtleBg} ${theme.subtleBorder} ${theme.textBody}`}>
                    <span>• {drill}</span>
                    <button
                      onClick={() => englishService.speak(drill)}
                      className="p-1 rounded bg-indigo-50 hover:bg-indigo-600 text-indigo-700 hover:text-white transition"
                    >
                      <Volume2 className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Voice Recording Simulator */}
              <div className={`p-5 rounded-2xl border text-center space-y-4 ${
                themeMode === 'night' ? 'bg-[#080C14] border-slate-800' : 'bg-indigo-50/40 border-indigo-100'
              }`}>
                <div className={`text-xs font-bold ${theme.textMuted}`}>Nutqingizni yozib oling:</div>
                <div className="flex items-center justify-center gap-4">
                  <button
                    onClick={handleToggleRecording}
                    className={`w-14 h-14 rounded-full flex items-center justify-center transition shadow-lg ${
                      isRecording
                        ? 'bg-rose-600 text-white animate-pulse'
                        : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/30'
                    }`}
                  >
                    <Mic className="w-6 h-6" />
                  </button>
                </div>
                <div className="text-xs font-mono font-bold text-indigo-600 dark:text-cyan-400">
                  {isRecording ? `Yozilmoqda: ${recordingSeconds} soniya...` : audioRecorded ? 'Ovoz muvaffaqiyatli yozildi!' : 'Mikrofonni bosib gapirishni boshlang'}
                </div>
              </div>

              <button
                onClick={() => setActiveSection(9)}
                className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center justify-center gap-2 transition shadow-sm"
              >
                Keyingi: Writing (Yozma Insho) <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* TAB 9: WRITING STUDIYASI */}
          {activeSection === 9 && (
            <div className={`p-6 rounded-2xl border space-y-6 shadow-sm transition ${theme.cardBg} ${theme.cardBorder}`}>
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-violet-50 text-violet-700 border border-violet-200 dark:bg-violet-950 dark:text-violet-300">
                9-Bo'lim • Writing Studio
              </span>

              <div className={`p-5 rounded-xl border space-y-2 ${theme.subtleBg} ${theme.subtleBorder}`}>
                <h3 className={`text-sm font-bold ${theme.textMain}`}>Insho Mavzusi:</h3>
                <p className={`text-xs leading-relaxed ${theme.textBody}`}>{writingData.taskDescription}</p>
              </div>

              <div className={`p-4 rounded-xl border space-y-2 ${theme.subtleBg} ${theme.subtleBorder}`}>
                <div className="text-xs font-bold text-indigo-600 dark:text-cyan-400">Foydali gap boshlovchilar (Sentence Starters):</div>
                <div className="flex flex-wrap gap-2">
                  {writingData.sentenceStarters.map((start: any, i: number) => (
                    <button
                      key={i}
                      onClick={() => setWritingContent(prev => prev + (prev ? ' ' : '') + start)}
                      className={`px-2.5 py-1 rounded-lg text-xs transition border ${
                        themeMode === 'night' 
                          ? 'bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-700' 
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-indigo-50 hover:text-indigo-900 shadow-xs'
                      }`}
                    >
                      + {start}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <div className={`flex items-center justify-between text-xs ${theme.textMuted}`}>
                  <span>Inshoni yozing (kamida 40-50 so'z):</span>
                  <span className="font-mono">{writingContent.trim() ? writingContent.trim().split(/\s+/).length : 0} ta so'z</span>
                </div>
                <textarea
                  value={writingContent}
                  onChange={(e) => setWritingContent(e.target.value)}
                  rows={6}
                  placeholder="Ingliz tilida inshoni shu yerga yozing..."
                  className={`w-full p-4 rounded-xl border text-xs sm:text-sm focus:outline-none focus:border-indigo-500 transition ${
                    themeMode === 'night' 
                      ? 'bg-slate-950 border-slate-800 text-white' 
                      : 'bg-white border-slate-300 text-slate-900 shadow-xs'
                  }`}
                />
              </div>

              <div className="flex items-center justify-between">
                <button
                  onClick={() => setShowModelWriting(!showModelWriting)}
                  className="text-xs text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1.5 font-bold"
                >
                  {showModelWriting ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  {showModelWriting ? 'Namunani yashirish' : 'Namunaviy javobni ko\'rish'}
                </button>
                <button
                  onClick={() => setWritingSubmitted(true)}
                  disabled={!writingContent.trim()}
                  className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition disabled:opacity-40 shadow-sm"
                >
                  {writingSubmitted ? 'Saqlandi!' : 'Inshoni Saqlash'}
                </button>
              </div>

              {showModelWriting && (
                <div className="p-4 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 text-xs text-indigo-950 dark:text-indigo-200 leading-relaxed">
                  <strong>Namunaviy insho:</strong> {writingData.modelResponse}
                </div>
              )}

              <button
                onClick={() => setActiveSection(10)}
                className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center justify-center gap-2 transition shadow-sm"
              >
                Keyingi: 15 ta Interaktiv Mashq <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* TAB 10: 15 INTERAKTIV MASHQLAR */}
          {activeSection === 10 && (
            <div className={`p-6 rounded-2xl border space-y-6 shadow-sm transition ${theme.cardBg} ${theme.cardBorder}`}>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-950 dark:text-emerald-300">
                  10-Bo'lim • 15 ta Amaliy Mashq
                </span>
                <span className={`text-xs ${theme.textMuted}`}>10 xil mashq turi</span>
              </div>

              <div className="space-y-4">
                {practiceExercises.map((ex: any, idx: number) => {
                  const isChecked = exerciseChecked[ex.id] ?? false;
                  const userAns = exerciseAnswers[ex.id];

                  return (
                    <div key={ex.id || idx} className={`p-4 rounded-xl border space-y-3 transition ${theme.subtleBg} ${theme.subtleBorder}`}>
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 border border-slate-200 dark:border-slate-700 uppercase">
                          Mashq {idx + 1} • {ex.type}
                        </span>
                        {isChecked && (
                          <span className="text-xs text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Tekshirildi
                          </span>
                        )}
                      </div>

                      <div className={`text-xs font-semibold ${theme.textMain}`}>{ex.instruction}</div>

                      {/* Multiple Choice */}
                      {(ex.type === 'multiple-choice' || ex.type === 'multiple_choice') && (
                        <div className="space-y-2">
                          <div className={`text-xs font-bold ${theme.textMain}`}>{ex.question || ex.prompt}</div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {ex.options?.map((opt: string, optIdx: number) => {
                              const isSelected = userAns === optIdx;
                              const isCorrect = optIdx === ex.correctAnswer;
                              return (
                                <button
                                  key={optIdx}
                                  onClick={() => setExerciseAnswers(prev => ({ ...prev, [ex.id]: optIdx }))}
                                  className={`p-2.5 rounded-xl text-left text-xs transition border ${
                                    isSelected
                                      ? isChecked
                                        ? isCorrect
                                          ? 'bg-emerald-100 text-emerald-900 border-emerald-400 font-bold'
                                          : 'bg-rose-100 text-rose-900 border-rose-400 font-bold'
                                        : 'bg-indigo-600 text-white font-bold'
                                      : themeMode === 'night'
                                      ? 'bg-slate-800/60 text-slate-300 border-slate-700 hover:bg-slate-800'
                                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                                  }`}
                                >
                                  {opt}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* Fill in Blank */}
                      {(ex.type === 'fill-blank' || ex.type === 'fill_blank') && (
                        <div className="space-y-2">
                          <div className={`text-xs font-mono ${theme.textMain}`}>{ex.sentence || ex.prompt}</div>
                          <input
                            type="text"
                            value={userAns || ''}
                            onChange={(e) => setExerciseAnswers(prev => ({ ...prev, [ex.id]: e.target.value }))}
                            placeholder="To'g'ri so'zni yozing..."
                            className={`w-full p-2.5 rounded-xl border text-xs focus:outline-none focus:border-indigo-500 ${
                              themeMode === 'night' 
                                ? 'bg-slate-950 border-slate-800 text-white' 
                                : 'bg-white border-slate-300 text-slate-900'
                            }`}
                          />
                        </div>
                      )}

                      {/* True / False */}
                      {(ex.type === 'true-false' || ex.type === 'true_false') && (
                        <div className="space-y-2">
                          <div className={`text-xs font-bold ${theme.textMain}`}>{ex.statement || ex.prompt}</div>
                          <div className="flex gap-3">
                            <button
                              onClick={() => setExerciseAnswers(prev => ({ ...prev, [ex.id]: true }))}
                              className={`flex-1 p-2 rounded-xl text-xs font-bold transition border ${
                                userAns === true ? 'bg-emerald-600 text-white' : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                              }`}
                            >
                              True (To'g'ri)
                            </button>
                            <button
                              onClick={() => setExerciseAnswers(prev => ({ ...prev, [ex.id]: false }))}
                              className={`flex-1 p-2 rounded-xl text-xs font-bold transition border ${
                                userAns === false ? 'bg-rose-600 text-white' : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                              }`}
                            >
                              False (Noto'g'ri)
                            </button>
                          </div>
                        </div>
                      )}

                      {/* Sentence Building */}
                      {(ex.type === 'sentence-building' || ex.type === 'sentence_building') && (
                        <div className="space-y-2">
                          <div className={`text-xs ${theme.textMuted}`}>So'zlarni bosib gap tuzing:</div>
                          <div className="flex flex-wrap gap-1.5">
                            {ex.words?.map((w: string, wIdx: number) => (
                              <button
                                key={wIdx}
                                onClick={() => setExerciseAnswers(prev => ({
                                  ...prev,
                                  [ex.id]: (prev[ex.id] ? prev[ex.id] + ' ' : '') + w
                                }))}
                                className={`px-2.5 py-1 rounded-lg text-xs font-medium transition border ${
                                  themeMode === 'night' 
                                    ? 'bg-slate-800 border-slate-700 text-white' 
                                    : 'bg-white border-slate-200 text-slate-800 hover:bg-indigo-50 hover:text-indigo-900 shadow-xs'
                                }`}
                              >
                                {w}
                              </button>
                            ))}
                          </div>
                          <div className={`p-2.5 rounded-xl border text-xs font-mono font-bold ${
                            themeMode === 'night' ? 'bg-slate-950 border-slate-800 text-cyan-300' : 'bg-indigo-50 border-indigo-200 text-indigo-950'
                          }`}>
                            {userAns || '(Hali so\'z tanlanmadi)'}
                          </div>
                        </div>
                      )}

                      {/* Check Button & Explanation */}
                      <div className="pt-2 border-t border-slate-200/60 dark:border-slate-800 flex items-center justify-between">
                        <button
                          onClick={() => handleCheckExercise(ex.id)}
                          className="px-3 py-1.5 rounded-lg bg-indigo-50 dark:bg-slate-800 hover:bg-indigo-600 hover:text-white text-xs text-indigo-700 dark:text-indigo-300 font-bold transition border border-indigo-200 dark:border-slate-700"
                        >
                          Tekshirish
                        </button>
                        {isChecked && (
                          <span className="text-xs font-bold text-amber-700 dark:text-amber-300">
                            To'g'ri javob: {String(ex.correctAnswer || ex.correctSentence || ex.correctedSentence || 'Tasdiqlandi')}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              <button
                onClick={() => setActiveSection(11)}
                className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center justify-center gap-2 transition shadow-sm"
              >
                Keyingi: Gamifikatsiya & Mukofotlar <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* TAB 11: GAMIFICATION & BADGES */}
          {activeSection === 11 && (
            <div className={`p-6 rounded-2xl border space-y-6 shadow-sm text-center transition ${theme.cardBg} ${theme.cardBorder}`}>
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200 dark:bg-amber-950 dark:text-amber-300">
                11-Bo'lim • Yutuqlar & O'yinlashtirish
              </span>

              <div className="p-6 rounded-2xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800/40 space-y-4">
                <div className="w-20 h-20 mx-auto rounded-full bg-amber-100 dark:bg-amber-900/40 border-2 border-amber-400 flex items-center justify-center shadow-md">
                  <Award className="w-10 h-10 text-amber-600 dark:text-amber-400" />
                </div>
                <h3 className={`text-lg font-black ${theme.textMain}`}>
                  {activeLesson.gamification?.badgeUnlocked || 'Lesson Master'}
                </h3>
                <p className={`text-xs ${theme.textBody}`}>
                  Ushbu darsni yakunlash orqali siz yangi nishon va XP mukofotiga ega bo'lasiz!
                </p>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className={`p-3 rounded-xl border ${themeMode === 'night' ? 'bg-slate-900 border-slate-800' : 'bg-white border-amber-200 shadow-xs'}`}>
                    <div className="text-lg font-black text-amber-600 dark:text-amber-400">
                      +{activeLesson.gamification?.xpReward || 150} XP
                    </div>
                    <div className={`text-[10px] ${theme.textMuted}`}>Tajriba Balli</div>
                  </div>
                  <div className={`p-3 rounded-xl border ${themeMode === 'night' ? 'bg-slate-900 border-slate-800' : 'bg-white border-amber-200 shadow-xs'}`}>
                    <div className="text-lg font-black text-emerald-600 dark:text-emerald-400">
                      +{activeLesson.gamification?.streakBonus || 10}%
                    </div>
                    <div className={`text-[10px] ${theme.textMuted}`}>Streak Bonusi</div>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setActiveSection(12)}
                className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center justify-center gap-2 transition shadow-sm"
              >
                Keyingi: Yakuniy Test (10 Savol) <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* TAB 12: YAKUNIY TEST (10 SAVOL) */}
          {activeSection === 12 && (
            <div className={`p-6 rounded-2xl border space-y-6 shadow-sm transition ${theme.cardBg} ${theme.cardBorder}`}>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 dark:bg-indigo-950 dark:text-indigo-300">
                  12-Bo'lim • Yakuniy Test ({quizData.questions.length} Savol)
                </span>
                <span className={`text-xs ${theme.textMuted}`}>O'tish bali: 70%</span>
              </div>

              <div className="space-y-4">
                {quizData.questions.map((q: any, idx: number) => (
                  <div key={idx} className={`p-4 rounded-xl border space-y-3 ${theme.subtleBg} ${theme.subtleBorder}`}>
                    <div className={`text-xs sm:text-sm font-bold ${theme.textMain}`}>
                      {idx + 1}. {q.question}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {q.options?.map((opt: string, optIdx: number) => {
                        const isSelected = quizAnswers[idx] === optIdx;
                        const isCorrect = optIdx === q.correctAnswer;
                        return (
                          <button
                            key={optIdx}
                            onClick={() => setQuizAnswers(prev => ({ ...prev, [idx]: optIdx }))}
                            className={`p-3 rounded-xl text-left text-xs transition border ${
                              isSelected
                                ? quizSubmitted
                                  ? isCorrect
                                    ? 'bg-emerald-100 text-emerald-900 border-emerald-400 font-bold'
                                    : 'bg-rose-100 text-rose-900 border-rose-400 font-bold'
                                  : 'bg-indigo-600 text-white font-bold'
                                : themeMode === 'night'
                                ? 'bg-slate-800/60 text-slate-300 border-slate-700 hover:bg-slate-800'
                                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>

                    {quizSubmitted && (
                      <div className="pt-2 border-t border-slate-200 dark:border-slate-800 text-[11px] text-slate-600 dark:text-slate-400">
                        <strong className="text-indigo-600 dark:text-cyan-400">Izoh:</strong> {q.explanation}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {!quizSubmitted ? (
                <button
                  onClick={handleSubmitQuiz}
                  className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition shadow-md shadow-emerald-600/20"
                >
                  Test Natijalarini Tekshirish
                </button>
              ) : (
                <div className={`p-4 rounded-xl border text-center space-y-3 ${theme.subtleBg} ${theme.subtleBorder}`}>
                  <div className={`text-sm font-bold ${theme.textMain}`}>
                    Sizning natijangiz: <span className="text-emerald-600 dark:text-emerald-400 text-lg font-black">{quizScore}%</span>
                  </div>
                  <p className={`text-xs ${theme.textMuted}`}>
                    {quizScore >= 70 ? 'Tabriklaymiz! Testdan muvaffaqiyatli o\'tdingiz.' : 'Qayta urinib ko\'ring, natijani yaxshilang.'}
                  </p>
                  <button
                    onClick={() => setActiveSection(13)}
                    className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition shadow-sm"
                  >
                    Keyingi: Uy Vazifasiga O'tish →
                  </button>
                </div>
              )}
            </div>
          )}

          {/* TAB 13: UY VAZIFASI */}
          {activeSection === 13 && (
            <div className={`p-6 rounded-2xl border space-y-6 shadow-sm transition ${theme.cardBg} ${theme.cardBorder}`}>
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200 dark:bg-blue-950 dark:text-blue-300">
                13-Bo'lim • Uy Vazifasi
              </span>

              <div className={`p-5 rounded-xl border space-y-3 ${theme.subtleBg} ${theme.subtleBorder}`}>
                <h3 className={`text-sm font-bold ${theme.textMain}`}>Vazifa Ko'rsatmasi:</h3>
                <p className={`text-xs leading-relaxed ${theme.textBody}`}>{homeworkData.instructionsUz}</p>
                
                {homeworkData.gradingCriteria && (
                  <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-1">
                    <div className={`text-[11px] font-bold ${theme.textMuted}`}>Baholash mezonlari:</div>
                    {homeworkData.gradingCriteria.map((c: any, i: number) => (
                      <div key={i} className="text-xs text-indigo-700 dark:text-cyan-300">• {c}</div>
                    ))}
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <label className={`text-xs font-bold ${theme.textMain}`}>Uy vazifangiz matnini kiriting:</label>
                <textarea
                  value={homeworkText}
                  onChange={(e) => setHomeworkText(e.target.value)}
                  rows={5}
                  placeholder="Vazifa matnini ingliz tilida yozing..."
                  className={`w-full p-4 rounded-xl border text-xs sm:text-sm focus:outline-none focus:border-indigo-500 ${
                    themeMode === 'night' ? 'bg-slate-950 border-slate-800 text-white' : 'bg-white border-slate-300 text-slate-900 shadow-xs'
                  }`}
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={handleConsultAiReview}
                  disabled={isConsultingAi || !homeworkText.trim()}
                  className="flex-1 py-2.5 rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-700 border border-purple-300 text-xs font-bold flex items-center justify-center gap-2 transition disabled:opacity-40"
                >
                  <Sparkles className="w-4 h-4 text-purple-600" />
                  {isConsultingAi ? 'AI Tekshirmoqda...' : 'AI Taqriz Olish'}
                </button>
                <button
                  onClick={handleSubmitHomework}
                  disabled={!homeworkText.trim()}
                  className="flex-1 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold flex items-center justify-center gap-2 transition disabled:opacity-40 shadow-sm"
                >
                  <Send className="w-4 h-4" />
                  {homeworkSubmitted ? 'Yuborildi!' : 'O\'qituvchiga Yuborish'}
                </button>
              </div>

              {aiFeedback && (
                <div className="p-4 rounded-xl bg-purple-50/80 dark:bg-purple-950/20 border border-purple-200 dark:border-purple-800 space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-purple-900 dark:text-purple-300 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-purple-600" /> AI Taqrizi & Tavsiya Bali:
                    </span>
                    <span className="font-extrabold text-emerald-700 dark:text-emerald-400 text-sm">{aiFeedback.suggestedScore}/100</span>
                  </div>
                  <p className="text-xs text-purple-950 dark:text-slate-300">{aiFeedback.suggestedFeedback}</p>
                </div>
              )}

              <button
                onClick={() => setActiveSection(14)}
                className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center justify-center gap-2 transition shadow-sm"
              >
                Keyingi: O'qituvchi Taqrizi <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* TAB 14: O'QITUVCHI TAQRIZI */}
          {activeSection === 14 && (
            <div className={`p-6 rounded-2xl border space-y-6 shadow-sm transition ${theme.cardBg} ${theme.cardBorder}`}>
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-cyan-50 text-cyan-700 border border-cyan-200 dark:bg-cyan-950 dark:text-cyan-300">
                14-Bo'lim • O'qituvchi Taqrizi Tizimi
              </span>

              <div className={`p-5 rounded-xl border space-y-3 ${theme.subtleBg} ${theme.subtleBorder}`}>
                <div className="flex items-center justify-between">
                  <div className={`text-sm font-bold ${theme.textMain}`}>O'qituvchi: {course.teacherName}</div>
                  <span className="text-xs px-2.5 py-0.5 rounded-full font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
                    Aktiv Nazorat
                  </span>
                </div>
                <p className={`text-xs leading-relaxed ${theme.textBody}`}>
                  Har bir yuborilgan topshiriq o'qituvchi tomonidan satrma-satr tekshiriladi, xatolar tuzatiladi va batafsil tushuntirish beriladi.
                </p>
              </div>

              <button
                onClick={() => setActiveSection(15)}
                className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center justify-center gap-2 transition shadow-sm"
              >
                Keyingi: Darsni Yakunlash <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* TAB 15: DARSNI YAKUNLASH & KEYINGI DARSNI OCHISH */}
          {activeSection === 15 && (
            <div className={`p-6 rounded-2xl border space-y-6 shadow-sm text-center transition ${theme.cardBg} ${theme.cardBorder}`}>
              <div className="w-16 h-16 mx-auto rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400 flex items-center justify-center border-2 border-emerald-500 shadow-md">
                <ShieldCheck className="w-8 h-8" />
              </div>

              <div className="space-y-1">
                <h3 className={`text-lg font-black ${theme.textMain}`}>
                  {isCompleted ? 'Dars Muvaffaqiyatli Yakunlangan!' : 'Darsni Yakunlashga Tayyormisiz?'}
                </h3>
                <p className={`text-xs ${theme.textBody}`}>
                  {isCompleted ? 'Siz barcha 15 bo\'limni ko\'rib chiqdingiz va sertifikat ballini qo\'lga kiritdingiz.' : 'Yakunlash tugmasini bosing va keyingi darsni oching.'}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                {!isCompleted && (
                  <button
                    onClick={async () => {
                      const updated = await englishService.markLessonCompleted(
                        studentId,
                        activeLesson.id,
                        100,
                        activeLesson.gamification?.xpReward || 150,
                        activeLesson.gamification?.badgeUnlocked,
                        course.id
                      );
                      setProgress(updated);
                    }}
                    className="flex-1 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition shadow-sm shadow-emerald-600/20"
                  >
                    Darsni Yakunlash & XP Olish
                  </button>
                )}

                <button
                  onClick={handleNextLesson}
                  disabled={activeLesson.order >= 48}
                  className="flex-1 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition flex items-center justify-center gap-2 disabled:opacity-40 shadow-sm"
                >
                  Keyingi Darsga O'tish ({activeLesson.order + 1}) <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

        </div>

        {/* RIGHT COLUMN: Learning Analytics & Skill Radar */}
        <div className={`lg:col-span-3 rounded-2xl border p-5 space-y-5 transition ${theme.cardBg} ${theme.cardBorder}`}>
          
          {/* Overall Course Progress */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className={`font-bold ${theme.textMain}`}>Umumiy A1 Kurs Natijasi</span>
              <span className="font-extrabold text-indigo-600 dark:text-cyan-400 font-mono">{overallPercentage}%</span>
            </div>
            <div className="w-full h-2.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-indigo-500 to-sky-400 transition-all duration-500 rounded-full"
                style={{ width: `${overallPercentage}%` }}
              />
            </div>
            <div className={`text-[10px] flex items-center justify-between ${theme.textMuted}`}>
              <span>{overallCompletedCount} / 48 dars tamom</span>
              <span>48 ta jami</span>
            </div>
          </div>

          {/* XP & Streak Cards */}
          <div className="grid grid-cols-2 gap-2.5">
            <div className={`p-3 rounded-xl border ${themeMode === 'night' ? 'bg-[#080C14] border-slate-800' : 'bg-amber-50/70 border-amber-200'}`}>
              <div className="flex items-center gap-1.5 text-amber-700 dark:text-amber-400 text-xs font-bold mb-1">
                <Flame className="w-4 h-4 fill-amber-500 text-amber-500" />
                <span>Streak</span>
              </div>
              <div className={`text-base font-black ${theme.textMain}`}>{progress.streakDays} kun</div>
            </div>

            <div className={`p-3 rounded-xl border ${themeMode === 'night' ? 'bg-[#080C14] border-slate-800' : 'bg-sky-50/70 border-sky-200'}`}>
              <div className="flex items-center gap-1.5 text-sky-700 dark:text-sky-400 text-xs font-bold mb-1">
                <Zap className="w-4 h-4 fill-sky-500 text-sky-500" />
                <span>Jami XP</span>
              </div>
              <div className={`text-base font-black ${theme.textMain}`}>{progress.totalXp}</div>
            </div>
          </div>

          {/* 6-Skill Progress Bars */}
          <div className="space-y-3 pt-3 border-t border-slate-200/80 dark:border-slate-800">
            <h4 className={`text-xs font-bold uppercase tracking-wider ${theme.textMuted}`}>
              6 Ta Malaka Monitoringi:
            </h4>
            
            <div className="space-y-2.5 text-xs">
              <div>
                <div className={`flex justify-between text-[11px] mb-1 ${theme.textBody}`}>
                  <span>Grammar (Grammatika)</span>
                  <span className="text-sky-600 dark:text-cyan-400 font-bold font-mono">84%</span>
                </div>
                <div className="h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                  <div className="h-full bg-sky-500 rounded-full" style={{ width: '84%' }} />
                </div>
              </div>

              <div>
                <div className={`flex justify-between text-[11px] mb-1 ${theme.textBody}`}>
                  <span>Vocabulary (So'z boyligi)</span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-bold font-mono">88%</span>
                </div>
                <div className="h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                  <div className="h-full bg-emerald-500 rounded-full" style={{ width: '88%' }} />
                </div>
              </div>

              <div>
                <div className={`flex justify-between text-[11px] mb-1 ${theme.textBody}`}>
                  <span>Listening (Tinglab tushunish)</span>
                  <span className="text-purple-600 dark:text-purple-400 font-bold font-mono">78%</span>
                </div>
                <div className="h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                  <div className="h-full bg-purple-500 rounded-full" style={{ width: '78%' }} />
                </div>
              </div>

              <div>
                <div className={`flex justify-between text-[11px] mb-1 ${theme.textBody}`}>
                  <span>Reading (O'qish)</span>
                  <span className="text-blue-600 dark:text-blue-400 font-bold font-mono">86%</span>
                </div>
                <div className="h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                  <div className="h-full bg-blue-500 rounded-full" style={{ width: '86%' }} />
                </div>
              </div>

              <div>
                <div className={`flex justify-between text-[11px] mb-1 ${theme.textBody}`}>
                  <span>Speaking (Nutq)</span>
                  <span className="text-amber-600 dark:text-amber-400 font-bold font-mono">75%</span>
                </div>
                <div className="h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                  <div className="h-full bg-amber-500 rounded-full" style={{ width: '75%' }} />
                </div>
              </div>

              <div>
                <div className={`flex justify-between text-[11px] mb-1 ${theme.textBody}`}>
                  <span>Writing (Yozma mahorat)</span>
                  <span className="text-rose-600 dark:text-rose-400 font-bold font-mono">80%</span>
                </div>
                <div className="h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                  <div className="h-full bg-rose-500 rounded-full" style={{ width: '80%' }} />
                </div>
              </div>
            </div>
          </div>

          {/* Quick Action: Next Lesson */}
          <div className="pt-3 border-t border-slate-200/80 dark:border-slate-800">
            <button
              onClick={handleNextLesson}
              disabled={activeLesson.order >= 48}
              className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold flex items-center justify-center gap-2 transition disabled:opacity-40 shadow-sm"
            >
              <span>Keyingi Darsga O'tish</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>

    </div>
  );
};
