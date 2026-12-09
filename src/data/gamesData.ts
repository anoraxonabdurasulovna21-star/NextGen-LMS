export interface GameDefinition {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: string;
  xpReward: number;
}

export const AVAILABLE_GAMES: GameDefinition[] = [
  {
    id: 'speed-quiz',
    title: '1. Tezkor Viktorina',
    description: 'Vaqtga qarshi intellektual poyga! 60 soniya ichida imkon qadar ko\'proq to\'g\'ri javob toping.',
    icon: 'Zap',
    category: 'Umumiy bilim',
    xpReward: 50
  },
  {
    id: 'word-match',
    title: '2. So\'z va Tarjimani Moslashtirish',
    description: 'Ingliz, rus yoki boshqa tillardagi so\'zlarni o\'zbekcha tarjimasi bilan juftlang.',
    icon: 'Languages',
    category: 'Tillar',
    xpReward: 40
  },
  {
    id: 'term-def-pair',
    title: '3. Atama va Ta\'rifni Juftlash',
    description: 'Ilmiy va professional atamalarni ularning to\'g\'ri ta\'rifiga ulab bilmingizni sinang.',
    icon: 'BookMarked',
    category: 'Fan va Terminologiya',
    xpReward: 45
  },
  {
    id: 'memory-cards',
    title: '4. Xotira Kartalari (Flashcards)',
    description: 'Kartalarni oching, yashirin juftliklarni toping va vizual xotirangizni charxlang.',
    icon: 'Sparkles',
    category: 'Mantiq va Xotira',
    xpReward: 60
  },
  {
    id: 'word-builder',
    title: '5. Harflardan So\'z Tuzish',
    description: 'Aralashtirilgan harflardan fan atamasi yoki xorijiy so\'zni to\'g\'ri yig\'ing.',
    icon: 'Type',
    category: 'So\'z boyligi',
    xpReward: 35
  },
  {
    id: 'fill-blank',
    title: '6. Bo\'sh Joyni To\'ldirish',
    description: 'Jumla yoki kod parchalaridagi tushirib qoldirilgan kalit so\'zni to\'g\'ri joylashtiring.',
    icon: 'Edit3',
    category: 'Grammatika & Kod',
    xpReward: 40
  },
  {
    id: 'find-bug',
    title: '7. Xatoni Aniqlash (Bug Hunter)',
    description: 'Matn yoki kod parchasidagi sintaktik yoki mantiqiy xatoni birinchi bo\'lib toping.',
    icon: 'Bug',
    category: 'Dasturlash & Mantiq',
    xpReward: 55
  },
  {
    id: 'step-sequencer',
    title: '8. Jarayon Bosqichlarini Tartiblash',
    description: 'Algoritm, tarixiy voqea yoki ilmiy tajriba bosqichlarini xronologik tartibga soling.',
    icon: 'ListOrdered',
    category: 'Algoritmlar',
    xpReward: 50
  },
  {
    id: 'knowledge-quest',
    title: '9. Bilimlar Sarguzashti (Quest)',
    description: 'Ko\'p bosqichli sarguzashtli viktorina! Har bir to\'g\'ri javob sizni yangi darajaga olib chiqadi.',
    icon: 'Shield',
    category: 'RPG Ta\'lim',
    xpReward: 80
  },
  {
    id: 'math-challenge',
    title: '10. Matematik Chaqiriq',
    description: 'Tezkor hisob-kitob, tenglamalar va arifmetik jumboqlarni yechish bahsi.',
    icon: 'Calculator',
    category: 'Matematika',
    xpReward: 50
  },
  {
    id: 'code-assembler',
    title: '11. Dasturlash Kodini Yig\'ish',
    description: 'Aralashgan kod bloklarini mantiqiy tartibda yig\'ib, ishlaydigan dastur hosil qiling.',
    icon: 'Code2',
    category: 'Dasturlash',
    xpReward: 70
  },
  {
    id: 'logic-puzzle',
    title: '12. Algoritm va Mantiqiy Masalalar',
    description: 'Deduksiya, naqshlarni aniqlash va qiyin IQ jumboqlarini yeching.',
    icon: 'Brain',
    category: 'Kritik Fikrlash',
    xpReward: 65
  },
  {
    id: 'timeline-match',
    title: '13. Tarixiy Voqealar va Sanalar',
    description: 'Tarixiy burilish yasagan voqealarni ularning yuz bergan sanalari bilan moslashtiring.',
    icon: 'History',
    category: 'Tarix',
    xpReward: 45
  },
  {
    id: 'science-explorer',
    title: '14. Tabiiy Fanlar Bo\'yicha Tushunchalar',
    description: 'Fizika, kimyo va biologiya qonuniyatlari, formulalar va atom tuzilishini kashf eting.',
    icon: 'Atom',
    category: 'Tabiiy Fanlar',
    xpReward: 60
  }
];

export const GAME_CONTENT_BANK = {
  // 1. Speed Quiz
  'speed-quiz': [
    { q: 'Python dasturlash tilining yaratuvchisi kim?', a: 'Gvido van Rossum', options: ['Gvido van Rossum', 'Brendan Eich', 'Bjarne Stroustrup', 'Dennis Ritchie'] },
    { q: 'HTML nimaning qisqartmasi?', a: 'HyperText Markup Language', options: ['HyperText Markup Language', 'High Tech Modern Language', 'Home Tool Multi Language', 'Hyperlink Text Module'] },
    { q: 'O\'zbekiston mustaqilligi qaysi yili e\'lon qilingan?', a: '1991', options: ['1991', '1989', '1993', '1995'] },
    { q: 'Yorug\'lik tezligi taxminan qancha?', a: '300,000 km/s', options: ['300,000 km/s', '150,000 km/s', '1,000,000 km/s', '3,000 km/s'] },
    { q: '2 ning 8-darajasi (2^8) nechaga teng?', a: '256', options: ['256', '128', '512', '1024'] }
  ],
  // 2. Word Match
  'word-match': [
    { left: 'Knowledge', right: 'Bilim' },
    { left: 'Challenge', right: 'Chaqiriq' },
    { left: 'Development', right: 'Rivojlanish' },
    { left: 'Opportunity', right: 'Imkoniyat' },
    { left: 'Success', right: 'Muvaffaqiyat' }
  ],
  // 3. Term & Definition
  'term-def-pair': [
    { term: 'API', def: 'Ilovalar o\'zaro ma\'lumot almashishi uchun dasturiy interfeys' },
    { term: 'Algoritm', def: 'Vazifani bajarish uchun qat\'iy belgilangan amallar ketma-ketligi' },
    { term: 'Komponent', def: 'Mustaqil va qayta ishlatiluvchi foydalanuvchi interfeysi bo\'lagi' },
    { term: 'Prompt', def: 'Sun\'iy intellekt modeliga beriladigan ko\'rsatma yoki savol' }
  ],
  // 4. Memory Cards
  'memory-cards': [
    { id: '1', key: 'react', label: '⚛️ React', matchId: '1-match', pairText: 'UI Kutubxona' },
    { id: '2', key: 'python', label: '🐍 Python', matchId: '2-match', pairText: 'Backend & AI' },
    { id: '3', key: 'database', label: '💾 Database', matchId: '3-match', pairText: 'Firestore & SQL' },
    { id: '4', key: 'gemini', label: '✨ Gemini', matchId: '4-match', pairText: 'Google AI Modeli' }
  ],
  // 5. Word Builder
  'word-builder': [
    { word: 'ALGORITM', hint: 'Masalani bosqichma-bosqich yechish tartibi' },
    { word: 'PYTHON', hint: 'Eng ommabop ilon nomidagi dasturlash tili' },
    { word: 'REACT', hint: 'Meta kompaniyasi yaratgan frontend kutubxonasi' }
  ],
  // 6. Fill blank
  'fill-blank': [
    { sentence: 'Pythonda konsolga yozish uchun ___ funksiyasi ishlatiladi.', answer: 'print', options: ['print', 'input', 'write', 'echo'] },
    { sentence: 'React komponentida holat saqlash uchun ___ hook\'idan foydalanamiz.', answer: 'useState', options: ['useState', 'useEffect', 'useRef', 'useMemo'] },
    { sentence: 'Kvadrat tenglamada ildizlar soni ___ ga bog\'liq.', answer: 'diskriminant', options: ['diskriminant', 'kasr', 'perimetr', 'burchak'] }
  ],
  // 7. Find Bug
  'find-bug': [
    {
      code: `def salom_ber(ism)\n    print("Salom " + ism)`,
      options: ['Funksiya nomidan keyin ikki nuqta (:) tushib qolgan', 'print funksiyasi noto\'g\'ri yozilgan', 'ism o\'zgaruvchisi qavs ichida bo\'lmasligi kerak', 'def so\'zi o\'rniga function yozish kerak'],
      correct: 0,
      fix: `def salom_ber(ism):\n    print("Salom " + ism)`
    },
    {
      code: `const yosh = 18;\nif (yosh = 20) {\n  console.log("Yetuk");\n}`,
      options: ['if ichida taqqoslash (===) o\'rniga qiymat berish (=) ishlatilgan', 'const o\'rniga let bo\'lishi shart', 'console.log ishlamaydi', 'Sintaktik xato yo\'q'],
      correct: 0,
      fix: `if (yosh === 20)`
    }
  ],
  // 8. Step Sequencer
  'step-sequencer': [
    {
      title: 'Veb-sayt yaratish bosqichlari',
      steps: [
        '1. G\'oya va talablarni tahlil qilish',
        '2. UI/UX dizayn va prototip chizish',
        '3. Frontend va backend kodini yozish',
        '4. Testdan o\'tkazish va xatolarni tuzatish',
        '5. Serverga joylash (Deploy)'
      ]
    }
  ],
  // 9. Knowledge Quest
  'knowledge-quest': [
    { stage: '1-Bosqich: Sehrli Darvoza', question: 'Dasturlashda 1 bayt necha bitga teng?', answer: '8 bit', options: ['4 bit', '8 bit', '16 bit', '32 bit'] },
    { stage: '2-Bosqich: Qadimiy Kutubxona', question: 'Al-Xorazmiy qaysi fanning asoschisi hisoblanadi?', answer: 'Algebra va Algoritm', options: ['Algebra va Algoritm', 'Astronomiya', 'Tibbiyot', 'Geografiya'] },
    { stage: '3-Bosqich: AI Cho\'qqisi', question: 'Gemini modelining eng so\'nggi tezkor va qudratli versiyasi qaysi?', answer: 'Gemini 2.5 Flash', options: ['Gemini 2.5 Flash', 'GPT-1', 'BERT', 'AlexNet'] }
  ],
  // 10. Math Challenge
  'math-challenge': [
    { problem: '15 * 6 - 25 = ?', answer: 65, options: [65, 75, 55, 80] },
    { problem: '√144 + 8² = ?', answer: 76, options: [76, 72, 84, 68] },
    { problem: 'x² - 9 = 0 bo\'lsa, musbat x = ?', answer: 3, options: [3, 9, 6, 1] }
  ],
  // 11. Code Assembler
  'code-assembler': [
    {
      task: 'Sonning kvadratini hisoblovchi funksiya',
      blocks: ['def kvadrat(son):', '    natija = son ** 2', '    return natija', 'print(kvadrat(5))']
    }
  ],
  // 12. Logic Puzzle
  'logic-puzzle': [
    {
      puzzle: 'Bir kishining 3 ta o\'g\'li bor. Har bir o\'g\'lining 1 tadan singlisi bor. Oilada jami nechta farzand bor?',
      answer: '4 ta (3 o\'g\'il va bitta umumiy singil)',
      options: ['4 ta', '6 ta', '5 ta', '3 ta']
    }
  ],
  // 13. Timeline Match
  'timeline-match': [
    { event: 'Mirzo Ulug\'bek rasadxonasi qurilgan yil', date: '1424-1428' },
    { event: 'Birinchi kompyuter tarmog\'i (ARPANET) ishga tushishi', date: '1969' },
    { event: 'World Wide Web (Internet tarmog\'i) e\'lon qilinishi', date: '1991' }
  ],
  // 14. Science Explorer
  'science-explorer': [
    { concept: 'Suvning kimyoviy formulasi', answer: 'H2O' },
    { concept: 'Nyutonning 2-qonuni formulasi', answer: 'F = m * a' },
    { concept: 'Hujayraning energiya stansiyasi', answer: 'Mitoxondriya' }
  ]
};
