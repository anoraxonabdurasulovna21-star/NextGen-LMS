import React, { useState } from 'react';
import {
  FileEdit,
  Volume2,
  Headphones,
  BookOpen,
  PenTool,
  Mic,
  Play,
  Search,
  Send,
  Check
} from 'lucide-react';
import { englishService } from '../../services/englishService';
import { useLanguage } from '../../context/LanguageContext';
import { EnglishSkill } from '../../types';
import skillsAtelierImg from '../../assets/images/english_skills_atelier_1794991545400.jpg';

export const EnglishSkillsHub: React.FC<{
  initialSkill?: EnglishSkill;
  onOpenTeacherReview?: () => void;
}> = ({ initialSkill = 'vocabulary', onOpenTeacherReview }) => {
  const { t } = useLanguage();
  const [activeSkill, setActiveSkill] = useState<EnglishSkill>(initialSkill);
  const [searchWord, setSearchWord] = useState('');

  const vocabWords = [
    {
      word: 'Accomplish',
      phonetic: '/əˈkʌmplɪʃ/',
      type: 'verb',
      uz: 'Erishmoq, uddalamoq',
      en: 'To achieve or complete successfully.',
      ex: 'You can accomplish your English fluency goals with consistent practice.'
    },
    {
      word: 'Perspective',
      phonetic: '/pəˈspektɪv/',
      type: 'noun',
      uz: 'Nazar, dunyoqarash',
      en: 'A particular attitude towards or way of regarding something.',
      ex: 'Travelling gives you a broader perspective on life.'
    },
    {
      word: 'Fluency',
      phonetic: '/ˈfluːənsi/',
      type: 'noun',
      uz: "Ravonlik, erkin so'zlash",
      en: 'The ability to speak or write a language easily and accurately.',
      ex: 'She reached native-like fluency in two years.'
    },
    {
      word: 'Diligent',
      phonetic: '/ˈdɪlɪdʒənt/',
      type: 'adj',
      uz: 'Tirishqoq, mehnatsevar',
      en: "Having or showing care and conscientiousness in one's work.",
      ex: 'Diligent students always achieve high exam results.'
    },
    {
      word: 'Colloquial',
      phonetic: '/kəˈləʊkwiəl/',
      type: 'adj',
      uz: "Og'zaki, so'zlashuv uslubiga xos",
      en: 'Used in ordinary or familiar conversation.',
      ex: '"Gonna" and "wanna" are colloquial expressions.'
    },
    {
      word: 'Resilient',
      phonetic: '/rɪˈzɪliənt/',
      type: 'adj',
      uz: 'Chidamli, bardoshli',
      en: 'Able to withstand or recover quickly from difficult conditions.',
      ex: 'He is remarkably resilient in overcoming obstacles.'
    }
  ];

  const [selectedGrammarTopic, setSelectedGrammarTopic] = useState<
    'tenses' | 'conditionals' | 'passive' | 'modals'
  >('tenses');
  const [activeAudioSpeed, setActiveAudioSpeed] = useState<number>(1.0);
  const [practiceEssay, setPracticeEssay] = useState('');
  const [essaySent, setEssaySent] = useState(false);
  const [speakingPromptIndex, setSpeakingPromptIndex] = useState(0);

  const speakingPrompts = [
    {
      topic: 'Describe your hometown',
      cue: 'Where is it located? What are the most interesting places? Why do you like it?',
      model:
        'My hometown is Bukhara, an ancient and beautiful city in Uzbekistan. It is famous for its historical architecture and warm hospitality.'
    },
    {
      topic: 'Talk about a technology you use every day',
      cue: 'What is it? How does it help your studies or work? Could you live without it?',
      model:
        'I use laptops and language learning software daily. They help me organize lessons, review pronunciation, and research global materials.'
    }
  ];

  const skillTabs: {
    id: EnglishSkill;
    label: string;
    icon: any;
    color: string;
    activeClass: string;
  }[] = [
    {
      id: 'vocabulary',
      label: t("Vocabulary (Lug'at)", 'Vocabulary'),
      icon: Volume2,
      color: 'text-emerald-400',
      activeClass: 'bg-emerald-600 text-white border-emerald-500'
    },
    {
      id: 'grammar',
      label: t('Grammar (Qoidalar)', 'Grammar'),
      icon: FileEdit,
      color: 'text-sky-400',
      activeClass: 'bg-sky-600 text-white border-sky-500'
    },
    {
      id: 'listening',
      label: t('Listening (Tinglash)', 'Listening'),
      icon: Headphones,
      color: 'text-cyan-400',
      activeClass: 'bg-cyan-600 text-white border-cyan-500'
    },
    {
      id: 'reading',
      label: t("Reading (O'qish)", 'Reading'),
      icon: BookOpen,
      color: 'text-amber-400',
      activeClass: 'bg-amber-400 text-slate-950 border-amber-300'
    },
    {
      id: 'writing',
      label: t('Writing (Yozish)', 'Writing'),
      icon: PenTool,
      color: 'text-rose-400',
      activeClass: 'bg-rose-600 text-white border-rose-500'
    },
    {
      id: 'speaking',
      label: t('Speaking (Nutq)', 'Speaking'),
      icon: Mic,
      color: 'text-amber-300',
      activeClass: 'bg-emerald-500 text-slate-950 border-emerald-400'
    }
  ];

  const filteredVocab = vocabWords.filter(
    v =>
      v.word.toLowerCase().includes(searchWord.toLowerCase()) ||
      v.uz.toLowerCase().includes(searchWord.toLowerCase()) ||
      v.en.toLowerCase().includes(searchWord.toLowerCase())
  );

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Studio Banner with Bespoke Skills Photography */}
      <div className="relative overflow-hidden rounded-3xl border border-slate-800 bg-[#0B1221] min-h-[190px] flex items-end">
        <img
          src={skillsAtelierImg}
          alt="English Skills Atelier Studio"
          className="absolute inset-0 w-full h-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#070B16]/95 via-[#070B16]/85 to-[#070B16]/60" />

        <div className="relative z-10 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4 w-full">
          <div className="space-y-1.5">
            <p className="text-xs font-mono text-amber-300">
              English Skills Atelier · /ˈɪŋɡlɪʃ skɪlz/ · CEFR A1–C1
            </p>
            <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-white tracking-tight">
              {t("6 Ta Asosiy Ingliz Tili Ko'nikmasi Studiyasi", 'Six Core English Fluency Studio')}
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
              {t(
                "Grammatika, so'z boyligi, tinglab tushunish, o'qish, insho yozish va og'zaki nutq bo'yicha interaktiv mashg'ulotlar.",
                'Focused drills across vocabulary phonetics, grammar formulas, podcast listening, academic reading, writing, and speaking.'
              )}
            </p>
          </div>
        </div>
      </div>

      {/* 6 Skill Selector Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
        {skillTabs.map(tab => {
          const Icon = tab.icon;
          const isActive = activeSkill === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveSkill(tab.id)}
              className={`p-3.5 rounded-2xl border text-center flex flex-col items-center justify-center gap-2 transition-colors ${
                isActive
                  ? tab.activeClass
                  : 'bg-[#0F172A] border-slate-800 text-slate-300 hover:text-white hover:border-slate-700'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-current' : tab.color}`} />
              <span className="text-xs font-bold leading-tight">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Skill Practice Viewport */}
      <div className="bg-[#0F172A] rounded-3xl border border-slate-800 p-6 sm:p-8">
        {/* 1. VOCABULARY */}
        {activeSkill === 'vocabulary' && (
          <div className="space-y-6 animate-in fade-in">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="font-editorial text-xl font-bold text-white flex items-center gap-2">
                  <Volume2 className="w-5 h-5 text-emerald-400" />
                  {t("Active Vocabulary Bank (Audio Lug'at)", 'Active Phonetic Lexicon')}
                </h2>
                <p className="text-xs text-slate-400">
                  {t("Har bir so'zning IPA transkripsiyasi va audio talaffuzini eshiting", 'Click any speaker icon to hear native pronunciation')}
                </p>
              </div>

              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchWord}
                  onChange={(e) => setSearchWord(e.target.value)}
                  placeholder={t("So'z qidirish...", 'Filter vocabulary...')}
                  className="w-full text-xs bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-3 py-2.5 text-white focus:outline-none focus:border-emerald-500/60"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredVocab.map((v, i) => (
                <div
                  key={i}
                  className="p-5 rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-emerald-500/40 transition-colors space-y-2.5"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-base font-bold text-white">{v.word}</div>
                      <div className="text-xs text-amber-300 font-mono">
                        {v.phonetic} · {v.type}
                      </div>
                    </div>
                    <button
                      onClick={() => englishService.speak(v.word)}
                      className="p-2.5 rounded-xl bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-600 hover:text-white transition-colors"
                      title="Listen"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="text-xs font-semibold text-emerald-300">{v.uz}</div>
                  <p className="text-xs text-slate-300 leading-snug">{v.en}</p>
                  <div className="text-xs italic text-slate-400 bg-slate-950/70 p-2.5 rounded-xl border border-slate-800 flex items-center justify-between gap-2">
                    <span>"{v.ex}"</span>
                    <button
                      onClick={() => englishService.speak(v.ex)}
                      className="text-slate-400 hover:text-emerald-300 flex-shrink-0"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 2. GRAMMAR */}
        {activeSkill === 'grammar' && (
          <div className="space-y-6 animate-in fade-in">
            <h2 className="font-editorial text-xl font-bold text-white flex items-center gap-2">
              <FileEdit className="w-5 h-5 text-sky-400" />
              {t('Ingliz Tili Grammatikasi: Qoidalar va Formulalar', 'English Grammar Reference & Formulas')}
            </h2>

            <div className="flex flex-wrap gap-2 border-b border-slate-800 pb-3">
              {[
                { id: 'tenses', label: t('12 Zamon (Tenses)', '12 Verb Tenses') },
                { id: 'conditionals', label: t('Shart mayli (Conditionals)', 'Conditionals') },
                { id: 'passive', label: t('Majhul nisbat (Passive)', 'Passive Voice') },
                { id: 'modals', label: t("Modal fe'llar", 'Modal Verbs') }
              ].map(item => (
                <button
                  key={item.id}
                  onClick={() => setSelectedGrammarTopic(item.id as any)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors ${
                    selectedGrammarTopic === item.id
                      ? 'bg-sky-600 text-white'
                      : 'bg-slate-900 text-slate-300 hover:text-white border border-slate-800'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {selectedGrammarTopic === 'tenses' && (
              <div className="space-y-4">
                <div className="p-5 rounded-2xl bg-slate-900/70 border border-sky-500/25 space-y-2">
                  <div className="text-xs font-bold text-sky-300 uppercase tracking-wide">
                    Present Simple
                  </div>
                  <div className="font-mono text-xs text-amber-300 bg-slate-950 p-3 rounded-xl border border-slate-800">
                    S + V1(s/es) | S + don&apos;t/doesn&apos;t + V1 | Do/Does + S + V1?
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {t(
                      'Muntazam takrorlanadigan ish-harakatlar, odatlar va ilmiy haqiqatlar uchun ishlatiladi.',
                      'Used for habitual actions, routines, general truths, and scheduled events.'
                    )}
                  </p>
                </div>
                <div className="p-5 rounded-2xl bg-slate-900/70 border border-emerald-500/25 space-y-2">
                  <div className="text-xs font-bold text-emerald-300 uppercase tracking-wide">
                    Present Perfect
                  </div>
                  <div className="font-mono text-xs text-emerald-300 bg-slate-950 p-3 rounded-xl border border-slate-800">
                    S + have/has + V3 | haven&apos;t/hasn&apos;t + V3 | Have/Has + S + V3?
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {t(
                      "O'tmishda sodir bo'lgan, ammo natijasi hozirgi kunda ahamiyatli bo'lgan harakatlar.",
                      'Connects past actions or life experiences to their present result.'
                    )}
                  </p>
                </div>
              </div>
            )}

            {selectedGrammarTopic === 'conditionals' && (
              <div className="p-5 rounded-2xl bg-slate-900/70 border border-amber-500/25 space-y-2.5">
                <div className="text-xs font-bold text-amber-300 uppercase tracking-wide">First Conditional</div>
                <div className="font-mono text-xs text-white bg-slate-950 p-3 rounded-xl border border-slate-800">
                  If + Present Simple, Will + V1
                </div>
                <p className="text-xs text-slate-300">
                  Example: &quot;If you practice every day, you will master English effortlessly.&quot;
                </p>
              </div>
            )}

            {selectedGrammarTopic === 'passive' && (
              <div className="p-5 rounded-2xl bg-slate-900/70 border border-cyan-500/25 space-y-2.5">
                <div className="text-xs font-bold text-cyan-300 uppercase tracking-wide">Passive Construction</div>
                <div className="font-mono text-xs text-white bg-slate-950 p-3 rounded-xl border border-slate-800">
                  Subject + to be (conjugated) + Past Participle (V3)
                </div>
                <p className="text-xs text-slate-300">
                  Example: &quot;Academic essays are reviewed within twenty-four hours.&quot;
                </p>
              </div>
            )}

            {selectedGrammarTopic === 'modals' && (
              <div className="p-5 rounded-2xl bg-slate-900/70 border border-rose-500/25 space-y-2.5">
                <div className="text-xs font-bold text-rose-300 uppercase tracking-wide">Modals of Deduction</div>
                <div className="font-mono text-xs text-white bg-slate-950 p-3 rounded-xl border border-slate-800">
                  must / might / could / can&apos;t + Base Verb (V1)
                </div>
                <p className="text-xs text-slate-300">
                  Example: &quot;She has read every Cambridge volume—she must be preparing for C1.&quot;
                </p>
              </div>
            )}
          </div>
        )}

        {/* 3. LISTENING */}
        {activeSkill === 'listening' && (
          <div className="space-y-6 animate-in fade-in">
            <h2 className="font-editorial text-xl font-bold text-white flex items-center gap-2">
              <Headphones className="w-5 h-5 text-cyan-400" />
              {t('Interaktiv Audio Tinglash & Transkript', 'Interactive Listening Audio & Script')}
            </h2>

            <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => {
                    const text =
                      'Good morning! Can you recommend an effective study technique for IELTS preparation? Yes, absolutely. Consistent daily reading and vocabulary flashcards yield exceptional long-term results.';
                    englishService.speak(text, 'en-US', activeAudioSpeed);
                  }}
                  className="w-12 h-12 rounded-2xl bg-cyan-600 hover:bg-cyan-500 text-white flex items-center justify-center transition-colors flex-shrink-0"
                >
                  <Play className="w-5 h-5 fill-current ml-0.5" />
                </button>
                <div>
                  <div className="text-base font-bold text-white">Daily English Podcast Episode</div>
                  <div className="text-xs text-slate-400">
                    {t('Tezlikni tanlang va dialog talaffuzini diqqat bilan eshiting', 'Select playback speed and listen closely to stress & intonation')}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1.5 bg-[#0F172A] p-1.5 rounded-xl border border-slate-800">
                {[0.8, 1.0, 1.2].map(speed => (
                  <button
                    key={speed}
                    onClick={() => setActiveAudioSpeed(speed)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-colors tabular-nums ${
                      activeAudioSpeed === speed ? 'bg-cyan-600 text-white' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {speed}x
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 4. READING */}
        {activeSkill === 'reading' && (
          <div className="space-y-6 animate-in fade-in">
            <h2 className="font-editorial text-xl font-bold text-white flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-amber-400" />
              {t("CEFR Akademik O'qish Matnlari", 'CEFR Graded Reading Passages')}
            </h2>

            <div className="p-6 rounded-3xl bg-slate-900/70 border border-amber-500/25 text-slate-200 text-sm leading-relaxed space-y-3">
              <h3 className="font-editorial text-lg font-bold text-amber-200">
                The Power of Habit in Language Acquisition
              </h3>
              <p>
                Acquiring a foreign language is rarely a sprint; rather, it is a steady marathon governed by consistent
                habits. Neuroscience reveals that brief, daily exposures to a target language strengthen neural synapses
                far more effectively than irregular marathon cramming sessions. When a student dedicates even twenty
                minutes each morning to listening or vocabulary drills, the brain seamlessly integrates the linguistic
                patterns into long-term memory.
              </p>
            </div>
          </div>
        )}

        {/* 5. WRITING */}
        {activeSkill === 'writing' && (
          <div className="space-y-5 animate-in fade-in">
            <h2 className="font-editorial text-xl font-bold text-white flex items-center gap-2">
              <PenTool className="w-5 h-5 text-rose-400" />
              {t('Insho Amaliyoti & Ustoz Tekshiruvi', 'Writing Practice & Essay Submission')}
            </h2>
            <p className="text-xs text-slate-400">
              {t(
                "Inshoyingizni yozing va o'qituvchi tekshiruviga yuboring. Ustozingiz batafsil tahlil va tuzatishlarni qaytaradi.",
                'Draft your essay response below and submit it directly to your instructor for inline rubric evaluation.'
              )}
            </p>

            <textarea
              rows={6}
              value={practiceEssay}
              onChange={(e) => setPracticeEssay(e.target.value)}
              placeholder="Write your essay or response here in English..."
              className="w-full text-xs sm:text-sm bg-slate-900 border border-slate-800 rounded-2xl p-4 text-white placeholder:text-slate-500 focus:outline-none focus:border-rose-500/60"
            />

            <div className="flex justify-end">
              <button
                onClick={() => {
                  setEssaySent(true);
                  if (onOpenTeacherReview) setTimeout(onOpenTeacherReview, 900);
                }}
                disabled={!practiceEssay.trim()}
                className="px-6 py-2.5 bg-rose-600 hover:bg-rose-500 disabled:opacity-50 text-white rounded-xl text-xs font-bold transition-colors flex items-center gap-2"
              >
                <Send className="w-4 h-4" />
                {t("O'qituvchiga Tekshirish Uchun Yuborish", 'Submit for Instructor Review')}
              </button>
            </div>

            {essaySent && (
              <div className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-bold flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400" />
                {t("Topshirildi! O'qituvchi tez orada ko'rib chiqadi.", 'Submitted! Opening instructor feedback desk.')}
              </div>
            )}
          </div>
        )}

        {/* 6. SPEAKING */}
        {activeSkill === 'speaking' && (
          <div className="space-y-6 animate-in fade-in">
            <h2 className="font-editorial text-xl font-bold text-white flex items-center gap-2">
              <Mic className="w-5 h-5 text-emerald-400" />
              {t('Speaking Studio: Nutq va Mavzular', 'Speaking Studio: IELTS Cue Prompts')}
            </h2>

            <div className="p-6 rounded-3xl bg-slate-900/70 border border-emerald-500/25 space-y-4">
              <div className="text-xs font-mono font-bold text-emerald-300 uppercase tracking-wide">
                {t('Mavzu', 'Cue Topic')}: {speakingPrompts[speakingPromptIndex].topic}
              </div>
              <p className="text-sm font-medium text-white">{speakingPrompts[speakingPromptIndex].cue}</p>

              <div className="pt-3 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800">
                <button
                  onClick={() => englishService.speak(speakingPrompts[speakingPromptIndex].model)}
                  className="text-xs text-sky-300 hover:text-sky-200 flex items-center gap-1.5 font-bold"
                >
                  <Volume2 className="w-4 h-4" /> {t('Namuna javobni eshiting', 'Listen to Model Answer')}
                </button>

                <button
                  onClick={() => setSpeakingPromptIndex((speakingPromptIndex + 1) % speakingPrompts.length)}
                  className="px-4 py-2 bg-[#0F172A] border border-slate-700 text-xs text-slate-200 rounded-xl hover:border-emerald-500/50 font-bold"
                >
                  {t('Keyingi mavzu →', 'Next Prompt →')}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
