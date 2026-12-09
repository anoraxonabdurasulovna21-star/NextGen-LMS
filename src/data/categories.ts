export interface CategoryInfo {
  id: string;
  name: string;
  iconName: string;
  color: string;
  description: string;
}

export const CATEGORIES: CategoryInfo[] = [
  {
    id: 'english',
    name: 'Ingliz tili (English Language)',
    iconName: 'Languages',
    color: 'from-blue-600 to-indigo-600',
    description: 'Boshlang\'ichdan IELTS va CEFR darajasigacha grammatika, so\'z boyligi va so\'zlashuv.'
  },
  {
    id: 'world-languages',
    name: 'Xorijiy tillar (Nemis, Rus, Fransuz, Koreys, Yapon, Xitoy)',
    iconName: 'Globe',
    color: 'from-violet-600 to-purple-600',
    description: 'Dunyo tillarini noldan erkin muloqot darajasigacha o\'rganish.'
  },
  {
    id: 'mathematics',
    name: 'Matematika (Arifmetika, Algebra, Geometriya, Analiz)',
    iconName: 'Calculator',
    color: 'from-emerald-600 to-teal-600',
    description: 'Maktab va oliy matematika, trigonometriya, statistika va amaliy tahlil.'
  },
  {
    id: 'computer-literacy',
    name: 'Informatika va kompyuter savodxonligi',
    iconName: 'Monitor',
    color: 'from-cyan-600 to-blue-600',
    description: 'Kompyuter asoslari, Windows/Linux, ofis dasturlari va axborot texnologiyalari.'
  },
  {
    id: 'programming',
    name: 'Dasturlash (Python, JavaScript, Java, C++, C#)',
    iconName: 'Code',
    color: 'from-amber-600 to-orange-600',
    description: 'Zamonaviy dasturlash tillari, algoritmlar va OOP tamoyillari.'
  },
  {
    id: 'web-development',
    name: 'Web dasturlash (React, Node.js, Frontend, Backend)',
    iconName: 'Layout',
    color: 'from-sky-600 to-indigo-600',
    description: 'HTML5, CSS3, Tailwind, React, Express, API va to\'liq Full-Stack loyihalar.'
  },
  {
    id: 'ai-machine-learning',
    name: 'Sun’iy intellekt, Gemini & Mashinaviy o‘rganish',
    iconName: 'Sparkles',
    color: 'from-purple-600 to-pink-600',
    description: 'AI modellar bilan ishlash, Prompt Engineering, Gemini API va ML asoslari.'
  },
  {
    id: 'ui-ux-design',
    name: 'Grafik dizayn, Figma, Canva & UI/UX',
    iconName: 'Palette',
    color: 'from-pink-600 to-rose-600',
    description: 'Foydalanuvchi interfeysi, prototiplash, ranglar nazariyasi va brending.'
  },
  {
    id: 'business',
    name: 'Biznes va tadbirkorlik',
    iconName: 'Briefcase',
    color: 'from-emerald-700 to-green-600',
    description: 'Startap yaratish, biznes rejalashtirish, boshqaruv va sotuv strategiyalari.'
  },
  {
    id: 'marketing',
    name: 'Marketing, SMM va kontent yaratish',
    iconName: 'TrendingUp',
    color: 'from-red-600 to-orange-600',
    description: 'Raqamli marketing, maqsadli auditoriya, Instagram/Telegram SMM va kopirayting.'
  },
  {
    id: 'finance',
    name: 'Moliya savodxonligi va shaxsiy budjet',
    iconName: 'DollarSign',
    color: 'from-green-600 to-emerald-600',
    description: 'Kripto, investitsiyalar, daromad/xarajat boshqaruvi va moliyaviy erkinlik.'
  },
  {
    id: 'natural-sciences',
    name: 'Tabiiy fanlar (Fizika, Kimyo, Biologiya)',
    iconName: 'Atom',
    color: 'from-cyan-600 to-teal-600',
    description: 'Koinot qonuniyatlari, molekulyar kimyo va tirik organizmlar genetikasi.'
  },
  {
    id: 'history-geography',
    name: 'Tarix, geografiya va jamiyatshunoslik',
    iconName: 'Compass',
    color: 'from-amber-700 to-yellow-600',
    description: 'O\'zbekiston va jahon tarixi, siyosiy xaritalar va fuqarolik huquqi.'
  },
  {
    id: 'uzbek-grammar',
    name: 'Ona tili, grammatika va yozma nutq',
    iconName: 'BookOpen',
    color: 'from-blue-700 to-cyan-600',
    description: 'Imlo qoidalari, adabiy til me\'yorlari, sintaksis va uslubshunoslik.'
  },
  {
    id: 'literature-creative',
    name: 'Adabiyot va ijodiy yozuv',
    iconName: 'PenTool',
    color: 'from-violet-700 to-purple-600',
    description: 'Mumtoz va zamonaviy asarlar tahlili, maqola va hikoyalar yozish mahorati.'
  },
  {
    id: 'logic-critical-thinking',
    name: 'Mantiqiy va tanqidiy fikrlash',
    iconName: 'Brain',
    color: 'from-indigo-600 to-purple-700',
    description: 'Argumentatsiyalash, mantiqiy xatolarni fosh qilish va deduksiya.'
  },
  {
    id: 'self-development',
    name: 'Shaxsiy rivojlanish va vaqtni boshqarish (Time Management)',
    iconName: 'Clock',
    color: 'from-teal-600 to-emerald-700',
    description: 'Samaradorlik, odatlar shakllantirish, Pomodoro va maqsadlar sari intilish.'
  },
  {
    id: 'public-speaking',
    name: 'Taqdimot tayyorlash va omma oldida nutq (Public Speaking)',
    iconName: 'Mic',
    color: 'from-orange-600 to-amber-600',
    description: 'Notiqlik san\'ati, sahnada qo\'rquvni yengish va PowerPoint/Keynote mahorati.'
  },
  {
    id: 'robotics',
    name: 'Robototexnika va elektronika',
    iconName: 'Cpu',
    color: 'from-slate-700 to-indigo-800',
    description: 'Arduino, mikrokontrollerlar, sensorlar va aqlli uy tizimlari.'
  },
  {
    id: 'cybersecurity',
    name: 'Kiberxavfsizlik va raqamli xavfsizlik',
    iconName: 'ShieldCheck',
    color: 'from-rose-700 to-red-800',
    description: 'Kriptografiya, tarmoq himoyasi, fishingdan saqlanish va axborot xavfsizligi.'
  }
];
