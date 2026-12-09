import React from 'react';
import {
  GraduationCap,
  LogIn,
  UserPlus,
  BookOpen,
  Languages,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Key,
  Zap,
  Users,
  Video,
  Headphones,
  Mic,
  PenLine,
  BookMarked
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import academyHeroImg from '../../assets/images/english_academy_hero_1794991545304.jpg';

interface GuestLandingProps {
  onOpenAuth: (mode?: 'login' | 'register', defaultRole?: 'student' | 'teacher') => void;
  onNavigate: (tab: string) => void;
  onSelectCourse: (courseId: string) => void;
}

export const GuestLanding: React.FC<GuestLandingProps> = ({
  onOpenAuth,
  onNavigate
}) => {
  const { loginAsDemo } = useAuth();
  const { t } = useLanguage();

  const skillPillars = [
    {
      icon: Headphones,
      name: 'Listening',
      sub: t('Native dialoglar & audio mashqlar', 'Native dialogues & audio drills')
    },
    {
      icon: Mic,
      name: 'Speaking',
      sub: t('Sinxron nutq studiyasi & talaffuz', 'Live speaking studio & pronunciation')
    },
    {
      icon: BookMarked,
      name: 'Reading',
      sub: t('Akademik matnlar & tushunish', 'Academic passages & comprehension')
    },
    {
      icon: PenLine,
      name: 'Writing',
      sub: t('Insholar & ustoz tahlili', 'Essays & guided rubric feedback')
    },
    {
      icon: BookOpen,
      name: 'Grammar',
      sub: t('Tizimli qoidalar & amaliyot', 'Structured rules & sentence drills')
    },
    {
      icon: Languages,
      name: 'Vocabulary',
      sub: t("Fonetik transkripsiya & lug'at", 'Phonetics, collocations & usage')
    }
  ];

  const cefrTracks = [
    { lvl: 'A1', name: 'Beginner', desc: t('12 Modul · 48 Dars', '12 Modules · 48 Lessons'), accent: 'text-sky-300 border-sky-500/30' },
    { lvl: 'A2', name: 'Elementary', desc: t("Kundalik muloqot", 'Everyday communication'), accent: 'text-cyan-300 border-cyan-500/30' },
    { lvl: 'B1', name: 'Pre-Intermediate', desc: t('Grammatika & nutq', 'Grammar & fluency'), accent: 'text-emerald-300 border-emerald-500/30' },
    { lvl: 'B1+', name: 'Intermediate', desc: t('Erkin suhbat', 'Confident speaking'), accent: 'text-teal-300 border-teal-500/30' },
    { lvl: 'B2', name: 'Upper-Intermediate', desc: t('Akademik ingliz tili', 'Academic English'), accent: 'text-amber-300 border-amber-500/30' },
    { lvl: 'C1', name: 'Advanced', desc: t('Professional nutq', 'Mastery & IELTS/CEFR'), accent: 'text-rose-300 border-rose-500/30' }
  ];

  return (
    <div className="space-y-10 animate-in fade-in max-w-6xl mx-auto pb-12">
      {/* 1. EDITORIAL ENGLISH ACADEMY HERO WITH ARCHITECTURAL PHOTOGRAPHY */}
      <section className="relative overflow-hidden rounded-3xl border border-slate-800 bg-[#0B1221] min-h-[380px] flex items-end">
        <img
          src={academyHeroImg}
          alt="Oxford-inspired English Language Academy Library"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        {/* Measured scrim ensuring crisp 4.5:1+ WCAG AA text legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#070B16]/95 via-[#070B16]/85 to-[#070B16]/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070B16]/90 via-transparent to-[#070B16]/40" />

        <div className="relative z-10 p-6 sm:p-10 lg:p-12 max-w-3xl space-y-5">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-amber-300">
            <span>English Academy</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono text-slate-300">/ˈɪŋɡlɪʃ əˈkædəmi/</span>
            <span aria-hidden="true">·</span>
            <span className="text-sky-300">CEFR A1 — C1</span>
          </div>

          <h1 className="font-editorial text-3xl sm:text-5xl font-bold text-white tracking-tight leading-[1.12] text-balance">
            {t(
              "Ingliz tilini tizimli, jonli va zamonaviy muhitda o'rganing",
              'Master English in a structured, live academy studio'
            )}
          </h1>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
            {t(
              "CEFR A1 dan C1 darajagacha bosqichma-bosqich kurslar, sinxron jonli darslar, interaktiv doska va shaxsiy ustoz nazorati — barchasi bitta ingliz tili akademiyasida.",
              'Progressive CEFR A1–C1 curriculum, synchronous live classrooms, collaborative whiteboard, and personal instructor feedback in one studio.'
            )}
          </p>

          <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <button
              onClick={() => onOpenAuth('login')}
              className="py-3 px-7 rounded-xl text-sm font-bold text-white bg-sky-600 hover:bg-sky-500 transition-colors flex items-center justify-center gap-2"
            >
              <LogIn className="w-4 h-4" />
              <span>{t('Tizimga Kirish (Login)', 'Sign In')}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => onOpenAuth('register', 'student')}
              className="py-3 px-6 rounded-xl text-sm font-semibold text-slate-100 bg-slate-900/90 hover:bg-slate-800 border border-slate-700 transition-colors flex items-center justify-center gap-2"
            >
              <UserPlus className="w-4 h-4 text-amber-400" />
              <span>{t("Ro'yxatdan O'tish", 'Create Account')}</span>
            </button>

            <button
              onClick={() => onNavigate('live-sessions')}
              className="py-3 px-5 rounded-xl text-sm font-semibold text-emerald-300 bg-emerald-950/60 hover:bg-emerald-900/60 border border-emerald-500/30 transition-colors flex items-center justify-center gap-2"
            >
              <Video className="w-4 h-4" />
              <span>{t('Jonli darslar', 'Live Studio')}</span>
            </button>
          </div>
        </div>
      </section>

      {/* 2. TEACHER CREDENTIALS BANNER */}
      <section className="p-5 sm:p-6 rounded-2xl bg-[#0F172A] border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/30 flex items-center justify-center flex-shrink-0">
            <Key className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-sm sm:text-base font-bold text-white">
              {t(
                "O'qituvchingiz sizga Login va Parol berdimi?",
                'Received a personal login & password from your instructor?'
              )}
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-2xl leading-relaxed">
              {t(
                'Ustoz tomonidan berilgan shaxsiy login (masalan: ',
                'Enter your instructor-issued username (e.g. '
              )}
              <code className="font-mono text-sky-300 font-semibold">akbar_2025</code>
              {t(
                ") va parol orqali kirib, biriktirilgan ingliz tili kursingizni darhol boshlang.",
                ') and password to enter your assigned English course immediately.'
              )}
            </p>
          </div>
        </div>

        <button
          onClick={() => onOpenAuth('login')}
          className="whitespace-nowrap px-5 py-2.5 rounded-xl text-xs font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 transition-colors flex items-center gap-2 self-start md:self-auto"
        >
          <LogIn className="w-4 h-4" />
          <span>{t('Login bilan kirish', 'Sign In with Credentials')}</span>
        </button>
      </section>

      {/* 3. SIX ENGLISH LANGUAGE SKILL PILLARS */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="font-editorial text-xl sm:text-2xl font-bold text-white">
              {t("Ingliz tili bo'yicha 6 ta asosiy ko'nikma", 'Six Core English Fluency Pillars')}
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              {t(
                "Har bir dars til o'rganishning barcha yo'nalishlarini muvozanatli qamrab oladi.",
                'Every module balances comprehension, production, grammar, and active vocabulary.'
              )}
            </p>
          </div>
          <button
            onClick={() => onNavigate('english-center')}
            className="text-xs font-semibold text-sky-400 hover:text-sky-300 flex items-center gap-1 self-start sm:self-auto"
          >
            <span>{t("Barcha darslarni ko'rish", 'Explore curriculum')}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {skillPillars.map((skill) => {
            const Icon = skill.icon;
            return (
              <div
                key={skill.name}
                className="p-4 rounded-2xl bg-[#0F172A] border border-slate-800 space-y-2.5"
              >
                <Icon className="w-4 h-4 text-amber-400" />
                <div>
                  <h3 className="text-sm font-bold text-white">{skill.name}</h3>
                  <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">{skill.sub}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. STUDENT & TEACHER ROLE ONBOARDING */}
      <section className="space-y-4">
        <div>
          <h2 className="font-editorial text-xl sm:text-2xl font-bold text-white flex items-center gap-2.5">
            <Users className="w-5 h-5 text-sky-400" />
            <span>{t('Platformadagi Rollarni Tanlang', 'Choose Your Academy Role')}</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            {t(
              "Ro'yxatdan o'tishda o'quvchi yoki o'qituvchi sifatida kirib, o'zingizga mos muhitdan foydalaning.",
              'Register as a Learner or an Instructor to unlock your dedicated workspace.'
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Student Card */}
          <div className="p-6 rounded-2xl bg-[#0F172A] border border-slate-800 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <div className="w-11 h-11 rounded-xl bg-sky-500/10 text-sky-400 border border-sky-500/30 flex items-center justify-center">
                <GraduationCap className="w-5 h-5" />
              </div>
              <h3 className="font-editorial text-lg font-bold text-white">
                {t("O'quvchi (Learner)", 'Learner (Student)')}
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                {t(
                  "CEFR A1–C1 kurslari, jonli darslarda qatnashish, audio talaffuz, 14 ta til o'yini va sertifikatlar.",
                  'Access CEFR A1–C1 modules, join synchronous live classrooms, practice speaking, and track scores.'
                )}
              </p>
              <ul className="text-xs text-slate-300 space-y-2 pt-1">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-sky-400 flex-shrink-0" />
                  <span>{t('English Center (A1–C1) interaktiv darslari', 'English Center (A1–C1) interactive lessons')}</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-sky-400 flex-shrink-0" />
                  <span>{t('Sinxron darslar, doska va jonli chat', 'Live classrooms, whiteboard & chat')}</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-sky-400 flex-shrink-0" />
                  <span>{t("Testlar, vazifalar va o'zlashtirish tahlili", 'Quizzes, writing tasks & progress analytics')}</span>
                </li>
              </ul>
            </div>

            <div className="space-y-2 pt-1">
              <button
                onClick={() => onOpenAuth('register', 'student')}
                className="w-full py-2.5 px-4 rounded-xl text-xs font-bold text-white bg-sky-600 hover:bg-sky-500 transition-colors flex items-center justify-center gap-2"
              >
                <UserPlus className="w-3.5 h-3.5" />
                <span>{t("O'quvchi sifatida ro'yxatdan o'tish", 'Register as Student')}</span>
              </button>
              <button
                onClick={() => loginAsDemo('student')}
                className="w-full py-2 px-4 rounded-xl text-xs font-semibold text-sky-300 bg-slate-900 hover:bg-slate-800 border border-slate-700 transition-colors flex items-center justify-center gap-2"
              >
                <Zap className="w-3.5 h-3.5 text-sky-400" />
                <span>{t("O'quvchi kabinetini sinab ko'rish", 'Try Student Demo')}</span>
              </button>
            </div>
          </div>

          {/* Teacher Card */}
          <div className="p-6 rounded-2xl bg-[#0F172A] border border-slate-800 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <div className="w-11 h-11 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/30 flex items-center justify-center">
                <BookOpen className="w-5 h-5" />
              </div>
              <h3 className="font-editorial text-lg font-bold text-white">
                {t("O'qituvchi (Instructor)", 'Instructor (Teacher)')}
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                {t(
                  "Ingliz tili kurslarini yaratish, jonli darslar o'tish, o'quvchilarga login-parol berish va insholarni tekshirish.",
                  'Create courses, host synchronous live classes with whiteboard & polls, issue student credentials, and grade work.'
                )}
              </p>
              <ul className="text-xs text-slate-300 space-y-2 pt-1">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                  <span>{t('Jonli dars studiyasi va sinxron doska', 'Live classroom studio & collaborative board')}</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                  <span>{t("O'quvchilarga login va parol yaratish", 'Direct student credential provisioning')}</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                  <span>{t('AI yordamida testlar va yozma ishlarni tekshirish', 'AI quiz builder & writing review')}</span>
                </li>
              </ul>
            </div>

            <div className="space-y-2 pt-1">
              <button
                onClick={() => onOpenAuth('register', 'teacher')}
                className="w-full py-2.5 px-4 rounded-xl text-xs font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 transition-colors flex items-center justify-center gap-2"
              >
                <UserPlus className="w-3.5 h-3.5" />
                <span>{t("O'qituvchi sifatida ro'yxatdan o'tish", 'Register as Teacher')}</span>
              </button>
              <button
                onClick={() => loginAsDemo('teacher')}
                className="w-full py-2 px-4 rounded-xl text-xs font-semibold text-amber-300 bg-slate-900 hover:bg-slate-800 border border-slate-700 transition-colors flex items-center justify-center gap-2"
              >
                <Zap className="w-3.5 h-3.5 text-amber-400" />
                <span>{t("O'qituvchi kabinetini sinab ko'rish", 'Try Teacher Demo')}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Creator-Only Admin Security Notice */}
        <div className="p-4 rounded-2xl bg-[#0F172A] border border-rose-500/25 flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 flex items-center justify-center flex-shrink-0">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-rose-200">
                {t(
                  "Bosh Administrator (Platforma Yaratuvchisi) Bo'limi Himoyalangan",
                  'Super Administrator Console is Creator-Protected'
                )}
              </p>
              <p className="text-[11px] text-slate-400 mt-0.5">
                {t(
                  "Administrator huquqi faqat platforma yaratuvchisiga tegishli bo'lib, sinov rejimida ochilmaydi.",
                  'Administrator privileges belong exclusively to the platform creator and are disabled in demo mode.'
                )}
              </p>
            </div>
          </div>
          <button
            onClick={() => onOpenAuth('login')}
            className="px-3.5 py-1.5 rounded-xl text-xs font-semibold text-rose-300 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 transition-colors"
          >
            {t('Yaratuvchi kirishi →', 'Creator Sign In →')}
          </button>
        </div>
      </section>

      {/* 5. CEFR PROGRESSION LADDER */}
      <section className="p-6 sm:p-8 rounded-2xl bg-[#0F172A] border border-slate-800 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="font-editorial text-lg sm:text-xl font-bold text-white">
              CEFR Progression: A1 to C1
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              {t(
                "Ingliz tilini mutlaqo noldan boshlab akademik va professional darajagacha o'rganing.",
                'Follow the Common European Framework of Reference from Beginner to Advanced fluency.'
              )}
            </p>
          </div>

          <button
            onClick={() => onNavigate('english-center')}
            className="px-4 py-2 rounded-xl text-xs font-bold bg-sky-600 hover:bg-sky-500 text-white transition-colors self-start sm:self-auto"
          >
            {t("English Centerni Ko'rish →", 'Open English Center →')}
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {cefrTracks.map((item) => (
            <div
              key={item.lvl}
              className={`p-3.5 rounded-xl bg-slate-900/70 border ${item.accent} space-y-1`}
            >
              <span className="font-mono text-sm font-bold block">{item.lvl}</span>
              <p className="text-xs font-bold text-white">{item.name}</p>
              <p className="text-[11px] text-slate-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
