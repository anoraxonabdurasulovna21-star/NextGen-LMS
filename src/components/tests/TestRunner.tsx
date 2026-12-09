import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  Award, 
  RotateCcw, 
  HelpCircle,
  AlertCircle
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useAuth } from '../../context/AuthContext';
import { lmsService } from '../../services/lmsService';
import { Test, TestAttempt, Question } from '../../types';

interface TestRunnerProps {
  testId: string;
  onBack: () => void;
}

export const TestRunner: React.FC<TestRunnerProps> = ({ testId, onBack }) => {
  const { user, profile } = useAuth();
  const [test, setTest] = useState<Test | null>(null);
  const [loading, setLoading] = useState(true);

  // Active quiz state
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, any>>({});
  const [timeLeftSeconds, setTimeLeftSeconds] = useState<number>(0);
  const [submitted, setSubmitted] = useState(false);
  const [attemptResult, setAttemptResult] = useState<TestAttempt | null>(null);

  useEffect(() => {
    loadTest();
  }, [testId]);

  const loadTest = async () => {
    setLoading(true);
    try {
      const t = await lmsService.getTestById(testId);
      if (t) {
        setTest(t);
        if (t.timeLimitMinutes > 0) {
          setTimeLeftSeconds(t.timeLimitMinutes * 60);
        }
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  // Timer countdown
  useEffect(() => {
    if (!test || test.timeLimitMinutes === 0 || submitted || timeLeftSeconds <= 0) return;
    const interval = setInterval(() => {
      setTimeLeftSeconds(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          handleSubmitTest();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [test, submitted, timeLeftSeconds]);

  const handleSelectOption = (questionId: string, optionIndex: number) => {
    if (submitted) return;
    setSelectedAnswers(prev => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleSubmitTest = async () => {
    if (!test || !user) return;

    let score = 0;
    let maxScore = 0;

    test.questions.forEach(q => {
      maxScore += (q.points || 5);
      const chosen = selectedAnswers[q.id];
      if (chosen !== undefined && chosen === q.correctAnswer) {
        score += (q.points || 5);
      }
    });

    const percentage = Math.round((score / Math.max(1, maxScore)) * 100);
    const passed = percentage >= test.passingScore;
    const timeSpent = (test.timeLimitMinutes > 0) ? (test.timeLimitMinutes * 60 - timeLeftSeconds) : 45;

    const attempt: Omit<TestAttempt, 'id'> = {
      testId: test.id,
      testTitle: test.title,
      courseId: test.courseId,
      studentId: user.uid,
      studentName: profile?.displayName || 'O\'quvchi',
      score,
      maxScore,
      percentage,
      passed,
      timeSpentSeconds: timeSpent,
      answers: selectedAnswers,
      completedAt: new Date().toISOString()
    };

    try {
      const saved = await lmsService.submitTestAttempt(attempt);
      setAttemptResult(saved);
      setSubmitted(true);

      if (passed) {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleRetry = () => {
    setSelectedAnswers({});
    setSubmitted(false);
    setAttemptResult(null);
    setCurrentQuestionIndex(0);
    if (test && test.timeLimitMinutes > 0) {
      setTimeLeftSeconds(test.timeLimitMinutes * 60);
    }
  };

  if (loading) {
    return (
      <div className="py-20 text-center text-xs text-slate-400">
        Test savollari tayyorlanmoqda...
      </div>
    );
  }

  if (!test) {
    return (
      <div className="p-8 text-center text-slate-400">
        Test topilmadi.
        <button onClick={onBack} className="block mx-auto mt-4 text-cyan-400 text-xs">
          ← Testlar markaziga qaytish
        </button>
      </div>
    );
  }

  const currentQ = test.questions[currentQuestionIndex];
  const minutes = Math.floor(timeLeftSeconds / 60);
  const seconds = timeLeftSeconds % 60;

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-in fade-in pb-16">
      
      {/* Top Header */}
      <div className="flex items-center justify-between pb-4 border-b border-indigo-950">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-white"
        >
          <ArrowLeft className="w-4 h-4" /> Testlar markaziga qaytish
        </button>

        {test.timeLimitMinutes > 0 && !submitted && (
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-mono font-bold text-amber-400">
            <Clock className="w-4 h-4" />
            <span>{minutes}:{seconds < 10 ? `0${seconds}` : seconds}</span>
          </div>
        )}
      </div>

      {/* RESULT VIEW (AFTER SUBMISSION) */}
      {submitted && attemptResult ? (
        <div className="space-y-6">
          <div className="p-6 sm:p-8 rounded-3xl bg-[#0F172A] border border-indigo-950/80 text-center shadow-2xl">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center bg-slate-900 border border-slate-800">
              {attemptResult.passed ? (
                <CheckCircle2 className="w-10 h-10 text-emerald-400 animate-bounce" />
              ) : (
                <XCircle className="w-10 h-10 text-rose-400" />
              )}
            </div>

            <h2 className="text-2xl font-black text-white">
              {attemptResult.passed ? "Tabriklaymiz, Testdan O'tdingiz!" : "Qayta O'rganish Tavsiya Etiladi"}
            </h2>

            <p className="text-xs text-slate-400 mt-1 max-w-md mx-auto">
              {attemptResult.passed 
                ? "Siz mavzuni a'lo darajada o'zlashtirdingiz. Keyingi darslarga bemalol o'tishingiz mumkin."
                : `Minimal o'tish bali: ${test.passingScore}%. Kamchiliklarni ko'rib chiqib, testni qayta topshiring.`
              }
            </p>

            {/* Score Grid */}
            <div className="grid grid-cols-3 gap-3 max-w-md mx-auto mt-6">
              <div className="p-3 rounded-2xl bg-slate-900/90 border border-slate-800">
                <span className="text-[11px] text-slate-400 block">Olingan Ball</span>
                <span className="text-lg font-black text-white">{attemptResult.score} / {attemptResult.maxScore}</span>
              </div>
              <div className="p-3 rounded-2xl bg-slate-900/90 border border-slate-800">
                <span className="text-[11px] text-slate-400 block">Foiz Natija</span>
                <span className={`text-lg font-black ${attemptResult.passed ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {attemptResult.percentage}%
                </span>
              </div>
              <div className="p-3 rounded-2xl bg-slate-900/90 border border-slate-800">
                <span className="text-[11px] text-slate-400 block">Sarflangan Vaqt</span>
                <span className="text-lg font-black text-cyan-400">{attemptResult.timeSpentSeconds}s</span>
              </div>
            </div>

            <div className="flex justify-center gap-3 mt-6">
              <button
                onClick={handleRetry}
                className="px-5 py-2.5 text-xs font-bold text-white bg-slate-800 hover:bg-slate-700 rounded-xl flex items-center gap-1.5 transition-all"
              >
                <RotateCcw className="w-4 h-4" /> Qayta Topshirish
              </button>
              <button
                onClick={onBack}
                className="px-6 py-2.5 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500 rounded-xl shadow-lg shadow-indigo-600/30 transition-all"
              >
                Testlar Ro'yxatiga Qaytish
              </button>
            </div>
          </div>

          {/* Detailed Question Explanations */}
          <div className="bg-[#0F172A] rounded-3xl border border-indigo-950/80 p-6 space-y-4 shadow-xl">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-indigo-400" />
              Savollar Tahlili va To'g'ri Javoblar
            </h3>

            {test.questions.map((q, idx) => {
              const chosen = selectedAnswers[q.id];
              const isCorrect = chosen === q.correctAnswer;

              return (
                <div 
                  key={q.id}
                  className={`p-4 rounded-2xl border text-xs space-y-2 ${
                    isCorrect 
                      ? 'bg-emerald-950/20 border-emerald-800/40' 
                      : 'bg-rose-950/20 border-rose-800/40'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-bold text-white text-xs sm:text-sm">
                      {idx + 1}. {q.prompt}
                    </p>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      isCorrect ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'
                    }`}>
                      {isCorrect ? 'To\'g\'ri' : 'Xato'}
                    </span>
                  </div>

                  <p className="text-slate-300">
                    Sizning javobingiz: <strong className="text-white">{q.options ? q.options[chosen] || "Javob berilmadi" : chosen}</strong>
                  </p>
                  {!isCorrect && (
                    <p className="text-emerald-400">
                      To'g'ri javob: <strong className="underline">{q.options ? q.options[q.correctAnswer] : q.correctAnswer}</strong>
                    </p>
                  )}

                  {q.explanation && (
                    <p className="text-slate-400 bg-slate-950/40 p-2.5 rounded-xl border border-slate-800/60 leading-relaxed">
                      💡 <strong>Tushuntirish:</strong> {q.explanation}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* ACTIVE TEST QUESTIONS FLOW */
        <div className="p-6 sm:p-8 rounded-3xl bg-[#0F172A] border border-indigo-950/80 shadow-2xl space-y-6">
          
          {/* Progress bar */}
          <div>
            <div className="flex justify-between text-xs font-semibold text-slate-400 mb-2">
              <span>Savol: {currentQuestionIndex + 1} / {test.questions.length}</span>
              <span>Ball: {currentQ?.points || 5} ball</span>
            </div>
            <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-indigo-500 to-cyan-400 rounded-full transition-all duration-300"
                style={{ width: `${((currentQuestionIndex + 1) / test.questions.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Question Text */}
          <div className="py-2">
            <h2 className="text-base sm:text-lg font-bold text-white leading-relaxed">
              {currentQ.prompt}
            </h2>
          </div>

          {/* Options */}
          <div className="space-y-3">
            {currentQ.options?.map((opt, optIdx) => {
              const isSelected = selectedAnswers[currentQ.id] === optIdx;

              return (
                <button
                  key={optIdx}
                  type="button"
                  onClick={() => handleSelectOption(currentQ.id, optIdx)}
                  className={`w-full p-4 rounded-2xl text-left text-xs sm:text-sm font-medium border transition-all flex items-center justify-between ${
                    isSelected
                      ? 'bg-indigo-600/20 border-indigo-500 text-white shadow-lg shadow-indigo-600/20'
                      : 'bg-slate-900/80 border-slate-800 text-slate-300 hover:bg-slate-850 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className={`w-6 h-6 rounded-lg text-xs font-bold flex items-center justify-center ${
                      isSelected ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-400'
                    }`}>
                      {String.fromCharCode(65 + optIdx)}
                    </span>
                    <span>{opt}</span>
                  </div>

                  <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                    isSelected ? 'border-cyan-400 bg-cyan-400' : 'border-slate-700'
                  }`}>
                    {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-slate-950" />}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Navigation & Submit button */}
          <div className="flex items-center justify-between pt-6 border-t border-slate-800">
            <button
              type="button"
              disabled={currentQuestionIndex === 0}
              onClick={() => setCurrentQuestionIndex(prev => prev - 1)}
              className="px-4 py-2 text-xs font-semibold text-slate-400 hover:text-white disabled:opacity-30"
            >
              ← Oldingi savol
            </button>

            {currentQuestionIndex < test.questions.length - 1 ? (
              <button
                type="button"
                onClick={() => setCurrentQuestionIndex(prev => prev + 1)}
                className="px-6 py-2.5 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500 rounded-xl shadow-lg shadow-indigo-600/30 transition-all"
              >
                Keyingi savol →
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmitTest}
                className="px-8 py-2.5 text-xs font-bold text-white bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 rounded-xl shadow-lg shadow-emerald-600/30 transition-all"
              >
                Testni Yakunlash
              </button>
            )}
          </div>

        </div>
      )}

    </div>
  );
};
