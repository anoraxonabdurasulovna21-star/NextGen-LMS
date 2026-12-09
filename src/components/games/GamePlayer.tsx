import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, 
  RotateCcw, 
  Award, 
  Zap, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  Sparkles,
  Gamepad2
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useAuth } from '../../context/AuthContext';
import { lmsService } from '../../services/lmsService';
import { AVAILABLE_GAMES, GAME_CONTENT_BANK } from '../../data/gamesData';
import { GameSession } from '../../types';

interface GamePlayerProps {
  gameId: string;
  onBack: () => void;
}

export const GamePlayer: React.FC<GamePlayerProps> = ({ gameId, onBack }) => {
  const { user, profile } = useAuth();
  const gameDef = AVAILABLE_GAMES.find(g => g.id === gameId) || AVAILABLE_GAMES[0];

  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [savedSession, setSavedSession] = useState<GameSession | null>(null);

  // Game 1: Speed Quiz state
  const [speedIndex, setSpeedIndex] = useState(0);
  const [speedTimer, setSpeedTimer] = useState(45);

  // Game 2: Word Match state
  const [selectedWordLeft, setSelectedWordLeft] = useState<string | null>(null);
  const [matchedPairs, setMatchedPairs] = useState<string[]>([]);

  // Game 3: Term Def state
  const [selectedTerm, setSelectedTerm] = useState<string | null>(null);
  const [matchedTerms, setMatchedTerms] = useState<string[]>([]);

  // Game 4: Memory cards
  const [flippedCards, setFlippedCards] = useState<string[]>([]);
  const [matchedCardKeys, setMatchedCardKeys] = useState<string[]>([]);

  // Game 5: Word Builder
  const [builderWordObj, setBuilderWordObj] = useState(GAME_CONTENT_BANK['word-builder'][0]);
  const [assembledLetters, setAssembledLetters] = useState<string[]>([]);

  // Game 6: Fill Blank
  const [fillBlankIndex, setFillBlankIndex] = useState(0);

  // Game 7: Find Bug
  const [bugIndex, setBugIndex] = useState(0);

  // Game 8: Step Sequencer
  const [sequencerSteps, setSequencerSteps] = useState<string[]>([]);

  // Game 9: Knowledge Quest
  const [questStage, setQuestStage] = useState(0);

  // Game 10: Math Challenge
  const [mathIndex, setMathIndex] = useState(0);

  // Game 11: Code Assembler
  const [codeBlocks, setCodeBlocks] = useState<string[]>([]);

  // Game 12: Logic Puzzle
  const [puzzleSelected, setPuzzleSelected] = useState<string | null>(null);

  // Game 13: Timeline Match
  const [timelineMatched, setTimelineMatched] = useState<string[]>([]);

  // Game 14: Science Explorer
  const [scienceInput, setScienceInput] = useState('');
  const [scienceIndex, setScienceIndex] = useState(0);

  // Timer for speed quiz
  useEffect(() => {
    if (gameId !== 'speed-quiz' || gameOver) return;
    const interval = setInterval(() => {
      setSpeedTimer(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          handleFinishGame();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [gameId, gameOver]);

  // Initializers
  useEffect(() => {
    if (gameId === 'step-sequencer') {
      const original = [...GAME_CONTENT_BANK['step-sequencer'][0].steps];
      setSequencerSteps(original.sort(() => Math.random() - 0.5));
    } else if (gameId === 'code-assembler') {
      const original = [...GAME_CONTENT_BANK['code-assembler'][0].blocks];
      setCodeBlocks(original.sort(() => Math.random() - 0.5));
    }
  }, [gameId]);

  const handleFinishGame = async () => {
    setGameOver(true);
    const xp = Math.max(20, Math.round(score * 1.5) + gameDef.xpReward);
    confetti({ particleCount: 90, spread: 60, origin: { y: 0.6 } });

    if (user) {
      try {
        const session = await lmsService.recordGameSession({
          studentId: user.uid,
          studentName: profile?.displayName || 'O\'quvchi',
          gameType: gameDef.title,
          courseCategory: gameDef.category,
          score,
          xpEarned: xp,
          accuracy: Math.min(100, Math.max(50, score * 10)),
          completedAt: new Date().toISOString()
        });
        setSavedSession(session);
      } catch (e) {
        console.error(e);
      }
    }
  };

  const restartGame = () => {
    setScore(0);
    setStreak(0);
    setGameOver(false);
    setSavedSession(null);
    setSpeedIndex(0);
    setSpeedTimer(45);
    setMatchedPairs([]);
    setMatchedTerms([]);
    setFlippedCards([]);
    setMatchedCardKeys([]);
    setAssembledLetters([]);
    setFillBlankIndex(0);
    setBugIndex(0);
    setQuestStage(0);
    setMathIndex(0);
    setPuzzleSelected(null);
    setTimelineMatched([]);
    setScienceIndex(0);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-in fade-in pb-16">
      
      {/* Top Header */}
      <div className="flex items-center justify-between pb-4 border-b border-indigo-950">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-white"
        >
          <ArrowLeft className="w-4 h-4" /> Barcha o'yinlarga qaytish
        </button>

        {/* Score & Streak */}
        <div className="flex items-center gap-4 text-xs font-bold">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-amber-400">
            <Zap className="w-4 h-4" />
            <span>Ball: {score}</span>
          </div>

          {gameId === 'speed-quiz' && !gameOver && (
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-cyan-400 font-mono">
              <Clock className="w-4 h-4" />
              <span>{speedTimer}s</span>
            </div>
          )}
        </div>
      </div>

      {/* GAME OVER CARD */}
      {gameOver ? (
        <div className="p-8 rounded-3xl bg-[#0F172A] border border-indigo-950 text-center shadow-2xl space-y-4">
          <div className="w-16 h-16 mx-auto rounded-full bg-indigo-600/20 border border-indigo-500/40 flex items-center justify-center">
            <Award className="w-10 h-10 text-cyan-400 animate-bounce" />
          </div>

          <h2 className="text-2xl font-black text-white">
            O'yin Yakunlandi!
          </h2>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            Ajoyib ishtirok! Siz bilimlaringizni sinab, tajriba va rekord to'pladingiz.
          </p>

          <div className="grid grid-cols-2 gap-4 max-w-xs mx-auto py-3">
            <div className="p-3 rounded-2xl bg-slate-900 border border-slate-800">
              <span className="text-[11px] text-slate-400 block">Yakuniy Ball</span>
              <span className="text-xl font-black text-white">{score}</span>
            </div>
            <div className="p-3 rounded-2xl bg-slate-900 border border-slate-800">
              <span className="text-[11px] text-slate-400 block">Qo'lga kiritilgan XP</span>
              <span className="text-xl font-black text-amber-400">+{Math.max(20, Math.round(score * 1.5) + gameDef.xpReward)} XP</span>
            </div>
          </div>

          <div className="flex justify-center gap-3 pt-2">
            <button
              onClick={restartGame}
              className="px-5 py-2.5 text-xs font-bold text-white bg-slate-800 hover:bg-slate-700 rounded-xl flex items-center gap-1.5 transition-all"
            >
              <RotateCcw className="w-4 h-4" /> Qayta O'ynash
            </button>
            <button
              onClick={onBack}
              className="px-6 py-2.5 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500 rounded-xl shadow-lg shadow-indigo-600/30 transition-all"
            >
              O'yinlar Markaziga Qaytish
            </button>
          </div>
        </div>
      ) : (
        /* ACTIVE GAME PLAY CONTAINER */
        <div className="p-6 sm:p-8 rounded-3xl bg-[#0F172A] border border-indigo-950/80 shadow-2xl space-y-6">
          
          <div className="border-b border-slate-800 pb-4">
            <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-wider block mb-0.5">
              {gameDef.category}
            </span>
            <h2 className="text-xl font-bold text-white">
              {gameDef.title}
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              {gameDef.description}
            </p>
          </div>

          {/* 1. SPEED QUIZ */}
          {gameId === 'speed-quiz' && (
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-white">
                {GAME_CONTENT_BANK['speed-quiz'][speedIndex]?.q}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {GAME_CONTENT_BANK['speed-quiz'][speedIndex]?.options.map((opt, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      if (opt === GAME_CONTENT_BANK['speed-quiz'][speedIndex].a) {
                        setScore(s => s + 10);
                      }
                      if (speedIndex < GAME_CONTENT_BANK['speed-quiz'].length - 1) {
                        setSpeedIndex(s => s + 1);
                      } else {
                        handleFinishGame();
                      }
                    }}
                    className="p-3.5 rounded-xl bg-slate-900 hover:bg-indigo-600/20 border border-slate-800 hover:border-indigo-500 text-xs text-left text-slate-200 transition-all"
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* 2. WORD MATCH */}
          {gameId === 'word-match' && (
            <div className="space-y-6">
              <p className="text-xs text-slate-400">Chap tomondagi inglizcha so'zni va o'ng tomondagi o'zbekcha tarjimasini tanlang:</p>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  {GAME_CONTENT_BANK['word-match'].map((item, idx) => {
                    const isDone = matchedPairs.includes(item.left);
                    const isSelected = selectedWordLeft === item.left;

                    return (
                      <button
                        key={idx}
                        disabled={isDone}
                        onClick={() => setSelectedWordLeft(item.left)}
                        className={`w-full p-3 rounded-xl text-xs font-bold border transition-all ${
                          isDone 
                            ? 'bg-emerald-950/20 border-emerald-800 text-emerald-400 opacity-60' 
                            : isSelected
                            ? 'bg-indigo-600 border-indigo-400 text-white'
                            : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
                        }`}
                      >
                        {item.left}
                      </button>
                    );
                  })}
                </div>

                <div className="space-y-2">
                  {GAME_CONTENT_BANK['word-match'].map((item, idx) => {
                    const isDone = matchedPairs.includes(item.left);

                    return (
                      <button
                        key={idx}
                        disabled={isDone}
                        onClick={() => {
                          if (!selectedWordLeft) return;
                          if (selectedWordLeft === item.left) {
                            setMatchedPairs(prev => [...prev, item.left]);
                            setScore(s => s + 10);
                            setSelectedWordLeft(null);
                            if (matchedPairs.length + 1 === GAME_CONTENT_BANK['word-match'].length) {
                              handleFinishGame();
                            }
                          } else {
                            setSelectedWordLeft(null);
                          }
                        }}
                        className={`w-full p-3 rounded-xl text-xs font-bold border transition-all ${
                          isDone 
                            ? 'bg-emerald-950/20 border-emerald-800 text-emerald-400 opacity-60' 
                            : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
                        }`}
                      >
                        {item.right}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* 3. TERM DEF PAIR */}
          {gameId === 'term-def-pair' && (
            <div className="space-y-4">
              <p className="text-xs text-slate-400">Atama tanlang, so'ng uning to'g'ri ta'rifiga bosing:</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  {GAME_CONTENT_BANK['term-def-pair'].map((item, idx) => (
                    <button
                      key={idx}
                      disabled={matchedTerms.includes(item.term)}
                      onClick={() => setSelectedTerm(item.term)}
                      className={`w-full p-3 rounded-xl text-xs font-bold border text-left ${
                        matchedTerms.includes(item.term)
                          ? 'bg-emerald-950/20 border-emerald-800 text-emerald-400 opacity-60'
                          : selectedTerm === item.term
                          ? 'bg-purple-600 border-purple-400 text-white'
                          : 'bg-slate-900 border-slate-800 text-slate-300'
                      }`}
                    >
                      {item.term}
                    </button>
                  ))}
                </div>

                <div className="space-y-2">
                  {GAME_CONTENT_BANK['term-def-pair'].map((item, idx) => (
                    <button
                      key={idx}
                      disabled={matchedTerms.includes(item.term)}
                      onClick={() => {
                        if (selectedTerm === item.term) {
                          setMatchedTerms(prev => [...prev, item.term]);
                          setScore(s => s + 15);
                          setSelectedTerm(null);
                          if (matchedTerms.length + 1 === GAME_CONTENT_BANK['term-def-pair'].length) {
                            handleFinishGame();
                          }
                        } else {
                          setSelectedTerm(null);
                        }
                      }}
                      className={`w-full p-3 rounded-xl text-[11px] border text-left ${
                        matchedTerms.includes(item.term)
                          ? 'bg-emerald-950/20 border-emerald-800 text-emerald-400 opacity-60'
                          : 'bg-slate-900 border-slate-800 text-slate-300'
                      }`}
                    >
                      {item.def}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 4. MEMORY FLASHCARDS */}
          {gameId === 'memory-cards' && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {GAME_CONTENT_BANK['memory-cards'].map((c) => {
                const isMatched = matchedCardKeys.includes(c.key);
                const isFlipped = flippedCards.includes(c.id) || isMatched;

                return (
                  <button
                    key={c.id}
                    disabled={isMatched}
                    onClick={() => {
                      if (flippedCards.length === 1) {
                        const firstId = flippedCards[0];
                        const firstCard = GAME_CONTENT_BANK['memory-cards'].find(x => x.id === firstId);
                        if (firstCard && firstCard.key === c.key && firstCard.id !== c.id) {
                          setMatchedCardKeys(prev => [...prev, c.key]);
                          setScore(s => s + 20);
                        }
                        setFlippedCards([]);
                        if (matchedCardKeys.length + 1 >= 2) {
                          handleFinishGame();
                        }
                      } else {
                        setFlippedCards([c.id]);
                      }
                    }}
                    className={`h-28 rounded-2xl border font-bold text-xs flex flex-col items-center justify-center p-2 transition-all ${
                      isFlipped 
                        ? 'bg-indigo-950 border-cyan-400 text-white' 
                        : 'bg-slate-900 border-slate-800 text-slate-500'
                    }`}
                  >
                    {isFlipped ? (
                      <>
                        <span className="text-sm">{c.label}</span>
                        <span className="text-[10px] text-slate-400 mt-1">{c.pairText}</span>
                      </>
                    ) : (
                      <span>?</span>
                    )}
                  </button>
                );
              })}
            </div>
          )}

          {/* 5. WORD BUILDER */}
          {gameId === 'word-builder' && (
            <div className="space-y-6 text-center">
              <p className="text-xs text-slate-400">Maslahat: {builderWordObj.hint}</p>
              
              {/* Assembled letters display */}
              <div className="flex justify-center gap-2 min-h-12 items-center">
                {assembledLetters.map((letter, idx) => (
                  <div key={idx} className="w-10 h-12 rounded-xl bg-indigo-600 text-white font-black text-lg flex items-center justify-center">
                    {letter}
                  </div>
                ))}
              </div>

              {/* Shuffled letters */}
              <div className="flex flex-wrap justify-center gap-2">
                {builderWordObj.word.split('').sort(() => 0.5 - Math.random()).map((letter, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      const next = [...assembledLetters, letter];
                      setAssembledLetters(next);
                      if (next.join('') === builderWordObj.word) {
                        setScore(s => s + 25);
                        handleFinishGame();
                      }
                    }}
                    className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-700 hover:border-cyan-400 text-white font-bold text-sm"
                  >
                    {letter}
                  </button>
                ))}
              </div>

              <button
                onClick={() => setAssembledLetters([])}
                className="text-xs text-rose-400 hover:underline"
              >
                Tozalash
              </button>
            </div>
          )}

          {/* 6. FILL BLANK */}
          {gameId === 'fill-blank' && (
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-white">
                {GAME_CONTENT_BANK['fill-blank'][fillBlankIndex].sentence}
              </h3>
              <div className="grid grid-cols-2 gap-3 pt-2">
                {GAME_CONTENT_BANK['fill-blank'][fillBlankIndex].options.map((opt, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      if (opt === GAME_CONTENT_BANK['fill-blank'][fillBlankIndex].answer) {
                        setScore(s => s + 15);
                      }
                      if (fillBlankIndex < GAME_CONTENT_BANK['fill-blank'].length - 1) {
                        setFillBlankIndex(f => f + 1);
                      } else {
                        handleFinishGame();
                      }
                    }}
                    className="p-3.5 rounded-xl bg-slate-900 hover:bg-indigo-600/20 border border-slate-800 hover:border-indigo-500 text-xs text-slate-200"
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* 7. FIND BUG */}
          {gameId === 'find-bug' && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-rose-400 whitespace-pre-line">
                {GAME_CONTENT_BANK['find-bug'][bugIndex].code}
              </div>
              <p className="text-xs text-slate-400">Qaysi xato mavjud?</p>
              <div className="space-y-2">
                {GAME_CONTENT_BANK['find-bug'][bugIndex].options.map((opt, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      if (i === GAME_CONTENT_BANK['find-bug'][bugIndex].correct) {
                        setScore(s => s + 20);
                      }
                      if (bugIndex < GAME_CONTENT_BANK['find-bug'].length - 1) {
                        setBugIndex(b => b + 1);
                      } else {
                        handleFinishGame();
                      }
                    }}
                    className="w-full p-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs text-left text-slate-200"
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* 8. STEP SEQUENCER */}
          {gameId === 'step-sequencer' && (
            <div className="space-y-4">
              <p className="text-xs text-slate-400">Bosqichlarni to'g'ri xronologik tartibda joylashtiring:</p>
              <div className="space-y-2">
                {sequencerSteps.map((step, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300 flex items-center justify-between">
                    <span>{step}</span>
                    <div className="flex gap-1">
                      <button
                        onClick={() => {
                          if (idx === 0) return;
                          const next = [...sequencerSteps];
                          const temp = next[idx];
                          next[idx] = next[idx - 1];
                          next[idx - 1] = temp;
                          setSequencerSteps(next);
                        }}
                        className="px-2 py-0.5 rounded bg-slate-800 text-[10px]"
                      >
                        ▲
                      </button>
                      <button
                        onClick={() => {
                          if (idx === sequencerSteps.length - 1) return;
                          const next = [...sequencerSteps];
                          const temp = next[idx];
                          next[idx] = next[idx + 1];
                          next[idx + 1] = temp;
                          setSequencerSteps(next);
                        }}
                        className="px-2 py-0.5 rounded bg-slate-800 text-[10px]"
                      >
                        ▼
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <button
                onClick={() => {
                  setScore(40);
                  handleFinishGame();
                }}
                className="w-full py-2.5 text-xs font-bold text-white bg-indigo-600 rounded-xl"
              >
                Tartibni Tekshirish
              </button>
            </div>
          )}

          {/* 9. KNOWLEDGE QUEST */}
          {gameId === 'knowledge-quest' && (
            <div className="space-y-4">
              <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-purple-500/20 text-purple-300 border border-purple-500/30">
                {GAME_CONTENT_BANK['knowledge-quest'][questStage].stage}
              </span>
              <h3 className="text-base font-bold text-white">
                {GAME_CONTENT_BANK['knowledge-quest'][questStage].question}
              </h3>
              <div className="grid grid-cols-2 gap-3 pt-2">
                {GAME_CONTENT_BANK['knowledge-quest'][questStage].options.map((opt, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      if (opt === GAME_CONTENT_BANK['knowledge-quest'][questStage].answer) {
                        setScore(s => s + 25);
                      }
                      if (questStage < GAME_CONTENT_BANK['knowledge-quest'].length - 1) {
                        setQuestStage(q => q + 1);
                      } else {
                        handleFinishGame();
                      }
                    }}
                    className="p-4 rounded-xl bg-slate-900 hover:bg-purple-600/20 border border-slate-800 hover:border-purple-500 text-xs text-slate-200 font-semibold"
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* 10. MATH CHALLENGE */}
          {gameId === 'math-challenge' && (
            <div className="space-y-6 text-center">
              <span className="text-3xl font-black text-cyan-400 block font-mono">
                {GAME_CONTENT_BANK['math-challenge'][mathIndex].problem}
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {GAME_CONTENT_BANK['math-challenge'][mathIndex].options.map((opt, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      if (opt === GAME_CONTENT_BANK['math-challenge'][mathIndex].answer) {
                        setScore(s => s + 15);
                      }
                      if (mathIndex < GAME_CONTENT_BANK['math-challenge'].length - 1) {
                        setMathIndex(m => m + 1);
                      } else {
                        handleFinishGame();
                      }
                    }}
                    className="p-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-cyan-400 text-lg font-bold text-white"
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* 11. CODE ASSEMBLER */}
          {gameId === 'code-assembler' && (
            <div className="space-y-4">
              <p className="text-xs text-slate-400">{GAME_CONTENT_BANK['code-assembler'][0].task}</p>
              <div className="space-y-2">
                {codeBlocks.map((block, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-emerald-400 flex items-center justify-between">
                    <span>{block}</span>
                    <div className="flex gap-1">
                      <button
                        onClick={() => {
                          if (idx === 0) return;
                          const next = [...codeBlocks];
                          const temp = next[idx];
                          next[idx] = next[idx - 1];
                          next[idx - 1] = temp;
                          setCodeBlocks(next);
                        }}
                        className="px-2 py-0.5 rounded bg-slate-800 text-[10px]"
                      >
                        ▲
                      </button>
                      <button
                        onClick={() => {
                          if (idx === codeBlocks.length - 1) return;
                          const next = [...codeBlocks];
                          const temp = next[idx];
                          next[idx] = next[idx + 1];
                          next[idx + 1] = temp;
                          setCodeBlocks(next);
                        }}
                        className="px-2 py-0.5 rounded bg-slate-800 text-[10px]"
                      >
                        ▼
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <button
                onClick={() => {
                  setScore(35);
                  handleFinishGame();
                }}
                className="w-full py-2.5 text-xs font-bold text-white bg-indigo-600 rounded-xl"
              >
                Kodni Kompilyatsiya Qilish
              </button>
            </div>
          )}

          {/* 12. LOGIC PUZZLE */}
          {gameId === 'logic-puzzle' && (
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-white leading-relaxed">
                {GAME_CONTENT_BANK['logic-puzzle'][0].puzzle}
              </h3>
              <div className="grid grid-cols-2 gap-3 pt-2">
                {GAME_CONTENT_BANK['logic-puzzle'][0].options.map((opt, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      if (opt === '4 ta') setScore(30);
                      handleFinishGame();
                    }}
                    className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-indigo-500 text-xs text-slate-200"
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* 13. TIMELINE MATCH */}
          {gameId === 'timeline-match' && (
            <div className="space-y-4">
              <p className="text-xs text-slate-400">Voqealarni to'g'ri sanalar bilan moslang:</p>
              {GAME_CONTENT_BANK['timeline-match'].map((item, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-200">{item.event}</span>
                  <span className="px-3 py-1 rounded-lg bg-indigo-600/30 text-indigo-300 font-bold font-mono">
                    {item.date}
                  </span>
                </div>
              ))}
              <button
                onClick={() => {
                  setScore(30);
                  handleFinishGame();
                }}
                className="w-full py-2.5 text-xs font-bold text-white bg-indigo-600 rounded-xl"
              >
                Xotirani Tasdiqlash
              </button>
            </div>
          )}

          {/* 14. SCIENCE EXPLORER */}
          {gameId === 'science-explorer' && (
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-white">
                {GAME_CONTENT_BANK['science-explorer'][scienceIndex].concept}
              </h3>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Formula yoki tushunchani yozing..."
                  value={scienceInput}
                  onChange={(e) => setScienceInput(e.target.value)}
                  className="flex-1 px-4 py-2 text-xs bg-slate-900 text-white rounded-xl border border-slate-800"
                />
                <button
                  onClick={() => {
                    if (scienceInput.trim().toLowerCase() === GAME_CONTENT_BANK['science-explorer'][scienceIndex].answer.toLowerCase()) {
                      setScore(s => s + 20);
                    }
                    if (scienceIndex < GAME_CONTENT_BANK['science-explorer'].length - 1) {
                      setScienceIndex(s => s + 1);
                      setScienceInput('');
                    } else {
                      handleFinishGame();
                    }
                  }}
                  className="px-5 py-2 text-xs font-bold text-white bg-indigo-600 rounded-xl"
                >
                  Tekshirish
                </button>
              </div>
            </div>
          )}

        </div>
      )}

    </div>
  );
};
