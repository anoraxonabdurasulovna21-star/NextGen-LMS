import { EnglishModule } from '../../types';

export const MODULE_5: EnglishModule = {
  id: 'mod-a1-5',
  order: 5,
  title: 'MODUL 5. EVERYDAY LIFE (Kundalik hayot)',
  description: 'Hafta kunlari, oylar, sanalar, soatni aytish va so\'rash, kun tartibi (Daily routines) va Present Simple (Darak shakli).',
  finalExam: {
    id: 'exam-mod-5',
    title: 'Modul 5 Yakuniy Nazorat Testi: Everyday Life Mastery',
    passingScore: 80,
    questions: [
      { id: 'm5-q1', type: 'single', prompt: 'Which preposition is used with days of the week? (e.g. Monday)', options: ['in', 'at', 'on', 'for'], correctAnswer: 2, points: 10, explanation: 'Hafta kunlari bilan "on" predlogi ishlatiladi (on Monday).' },
      { id: 'm5-q2', type: 'single', prompt: 'How do you say 07:30 in English?', options: ['Half past seven', 'Seven to eight', 'Half to seven', 'Thirty past eight'], correctAnswer: 0, points: 10, explanation: '7:30 -> Half past seven (yoki seven thirty).' },
      { id: 'm5-q3', type: 'single', prompt: 'Choose the correct Present Simple form: "She ___ up at 6:30 AM."', options: ['wake', 'wakes', 'waking', 'waked'], correctAnswer: 1, points: 10, explanation: 'He, She, It uchun fe\'lga -s/-es qo\'shiladi: "wakes".' },
      { id: 'm5-q4', type: 'single', prompt: 'Which month comes immediately after July?', options: ['June', 'August', 'September', 'October'], correctAnswer: 1, points: 10, explanation: 'Iyuldan so\'ng avgust (August) keladi.' },
      { id: 'm5-q5', type: 'fill_blank', prompt: 'We celebrate New Year ___ January. (in / on / at)', correctAnswer: 'in', points: 10, explanation: 'Oylar bilan "in" ishlatiladi (in January).' },
      { id: 'm5-q6', type: 'single', prompt: 'What time is "a quarter to five"?', options: ['4:15', '4:45', '5:15', '5:45'], correctAnswer: 1, points: 10, explanation: 'A quarter to five = 5 ga 15 daqiqa qolganda, ya\'ni 4:45.' },
      { id: 'm5-q7', type: 'single', prompt: 'Which sentence has correct spelling for the 3rd person singular?', options: ['He studys hard.', 'He studies hard.', 'He studyes hard.', 'He study hard.'], correctAnswer: 1, points: 10, explanation: 'Undosh + y bilan tugagan fe\'llarda y -> ies bo\'ladi: studies.' },
      { id: 'm5-q8', type: 'single', prompt: 'What time expression is used with exact clock times? (e.g. 8:00 AM)', options: ['on', 'in', 'at', 'to'], correctAnswer: 2, points: 10, explanation: 'Aniq soat vaqtlari bilan "at" ishlatiladi (at 8:00 AM).' },
      { id: 'm5-q9', type: 'fill_blank', prompt: 'My brother ___ (watch) television in the evening.', correctAnswer: 'watches', points: 10, explanation: '-ch bilan tugagan fe\'llarga -es qo\'shiladi: watches.' },
      { id: 'm5-q10', type: 'single', prompt: 'Which day is between Tuesday and Thursday?', options: ['Friday', 'Monday', 'Wednesday', 'Sunday'], correctAnswer: 2, points: 10, explanation: 'Seshanba va payshanba o\'rtasida — chorshanba (Wednesday).' }
    ]
  },
  lessons: [
    // LESSON 17: Days, Months and Dates
    {
      id: 'les-a1-17',
      order: 17,
      moduleId: 'mod-a1-5',
      moduleTitle: 'MODUL 5. EVERYDAY LIFE',
      level: 'A1',
      title: '17. Days, Months and Dates (Kunlar, Oylar va Sanalar)',
      description: 'Hafta kunlari (Monday - Sunday), 12 oy, tartib sonlar (1st, 2nd, 3rd) va sanalarni to\'g\'ri aytish hamda yozish.',
      objectives: [
        'Hafta kunlari va 12 oy nomlarini yoddan bilish va to\'g\'ri yozish',
        'Tartib sonlarni (Ordinal numbers: first, second, third...) o\'rganish',
        'Tug\'ilgan kun va sanalarni ifodalashda "in" va "on" predloglarini xatosiz qo\'llash'
      ],
      learningOutcomes: [
        'Tug\'ilgan kuningiz va muhim sanalarni ingliz tilida erkin aytasiz',
        'Uchrashuv va darslar jadvalini kun va oylar bilan rejalashtira olasiz'
      ],
      estimatedMinutes: 45,
      videoLesson: {
        title: 'Days of the Week, Months of the Year and Ordinal Dates in English',
        videoUrl: 'https://www.youtube.com/embed/5enDRrVy8Dc',
        durationMinutes: 8,
        explanationUz: 'Ushbu videoda hafta kunlari, oylar va sanalarning to\'g\'ri talaffuzi va predloglar qoidasi tushuntiriladi.',
        transcriptEn: 'Learn the days of the week: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday. Remember: always capitalize the first letter! Months of the year: January to December. For days, use "on". For months, use "in".',
        subtitlesEn: 'Monday, Tuesday, Wednesday... January, February, March...',
        questions: [
          { id: 'vq17-1', question: 'Do English days of the week start with a capital letter?', options: ['Yes, always', 'No, only in sentences', 'Only Sunday', 'Never'], correctIndex: 0, explanation: 'Ingliz tilida hafta kunlari va oylar DOIMO katta harf bilan yoziladi!' },
          { id: 'vq17-2', question: 'Which preposition is used with a full date (e.g., 25th of May)?', options: ['in', 'at', 'on', 'by'], correctIndex: 2, explanation: 'Aniq sana bilan "on" predlogi ishlatiladi (on May 25th).' }
        ]
      },
      detailedTheory: {
        summaryUz: 'Hafta kunlari, oylar va sanalar doimo bosh harf bilan yoziladi. Sanalarda esa sanoq sonlar emas, TARTIB sonlar (1st, 2nd, 3rd, 4th...) ishlatiladi.',
        rules: [
          {
            title: '1. Hafta kunlari (Days of the week)',
            rule: 'Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday.',
            formula: 'ON + day (on Monday, on Friday)',
            explanationUz: 'Dushanbadan jumagacha "weekdays" (ish kunlari), shanba va yakshanba esa "weekend" (dam olish kunlari) deyiladi.',
            commonMistakes: [
              'Xato: in Monday -> To\'g\'ri: on Monday',
              'Wednesday talaffuzi: /d/ harfi aytilmaydi! /ˈwenzdeɪ/'
            ]
          },
          {
            title: '2. Oylar va Fasllar (Months and Seasons)',
            rule: 'January, February, March, April, May, June, July, August, September, October, November, December.',
            formula: 'IN + month / IN + season (in July, in winter)',
            explanationUz: 'Fasllar: Spring (bahor), Summer (yoz), Autumn / Fall (kuz), Winter (qish).'
          },
          {
            title: '3. Sanalarni aytish (Dates & Ordinal numbers)',
            rule: '1st = first, 2nd = second, 3rd = third, 4th = fourth, 21st = twenty-first.',
            formula: 'ON + the + ordinal number + of + month (on the 1st of September)',
            explanationUz: 'Yozilishda: "September 1" yoki "1st September". O\'qilishda esa: "the first of September" yoki "September the first".'
          }
        ]
      },
      explanation: `Hafta kunlari va oylar:
- Monday (Dushanba)
- Tuesday (Seshanba)
- Wednesday (Chorshanba - "d" o'qilmaydi: /wenzdeɪ/)
- Thursday (Payshanba)
- Friday (Juma)
- Saturday (Shanba)
- Sunday (Yakshanba)

12 oy:
January, February, March, April, May, June, July, August, September, October, November, December.

Predloglar qoidasi:
- **ON** + Kunlar va sanalar: on Monday, on the 1st of September
- **IN** + Oylar, fasllar va yillar: in May, in summer, in 2026
- **AT** + Aniq vaqtlar va bayramlar: at 5 PM, at the weekend, at New Year`,
      grammarRules: [
        {
          rule: 'Yillarni o\'qish qoidasi',
          formula: '2026 = twenty twenty-six, 1995 = nineteen ninety-five',
          explanationUz: 'Yillar ikkiga bo\'lib o\'qiladi: 1995 -> 19 (nineteen) va 95 (ninety-five).',
          examples: [
            { english: 'I was born in 2004 (two thousand and four / twenty o-four).', uzbek: 'Men 2004-yilda tug\'ilganman.' }
          ]
        }
      ],
      examples: [
        { id: 'ex17-1', english: 'We have English classes on Mondays and Wednesdays.', uzbek: 'Bizda dushanba va chorshanba kunlari ingliz tili darslari bor.', audioText: 'We have English classes on Mondays and Wednesdays.' },
        { id: 'ex17-2', english: 'My birthday is on the twelfth of October.', uzbek: 'Mening tug\'ilgan kunim o\'n ikkinchi oktyabrda.', audioText: 'My birthday is on the twelfth of October.' },
        { id: 'ex17-3', english: 'Schools in Uzbekistan start on the first of September.', uzbek: 'O\'zbekistonda maktablar birinchi sentyabrda boshlanadi.', audioText: 'Schools in Uzbekistan start on the first of September.' },
        { id: 'ex17-4', english: 'Summer is very warm and sunny in Tashkent.', uzbek: 'Toshkentda yoz juda issiq va quyoshli bo\'ladi.', audioText: 'Summer is very warm and sunny in Tashkent.' },
        { id: 'ex17-5', english: 'What day is it today? — Today is Thursday.', uzbek: 'Bugun haftaning qaysi kuni? — Bugun payshanba.', audioText: 'What day is it today? Today is Thursday.' },
        { id: 'ex17-6', english: 'We usually rest and spend time with family at the weekend.', uzbek: 'Biz odatda dam olish kunlari dam olamiz va oilamiz bilan vaqt o\'tkazamiz.', audioText: 'We usually rest and spend time with family at the weekend.' },
        { id: 'ex17-7', english: 'Navruz is celebrated on the twenty-first of March.', uzbek: 'Navro\'z yigirma birinchi martda nishonlanadi.', audioText: 'Navruz is celebrated on the twenty-first of March.' },
        { id: 'ex17-8', english: 'See you next Friday afternoon!', uzbek: 'Keyingi juma tushdan keyin ko\'rishguncha!', audioText: 'See you next Friday afternoon!' },
        { id: 'ex17-9', english: 'February usually has twenty-eight days.', uzbek: 'Fevralda odatda yigirma sakkiz kun bo\'ladi.', audioText: 'February usually has twenty-eight days.' },
        { id: 'ex17-10', english: 'My parents got married in July 2000.', uzbek: 'Ota-onam 2000-yil iyul oyida turmush qurishgan.', audioText: 'My parents got married in July 2000.' }
      ],
      vocabulary: [
        { id: 'v17-1', word: 'Monday', transcription: '/ˈmʌndeɪ/', partOfSpeech: 'noun', translation: 'dushanba', example: 'Monday is the first workday.', audioText: 'Monday' },
        { id: 'v17-2', word: 'Tuesday', transcription: '/ˈtjuːzdeɪ/', partOfSpeech: 'noun', translation: 'seshanba', example: 'See you on Tuesday.', audioText: 'Tuesday' },
        { id: 'v17-3', word: 'Wednesday', transcription: '/ˈwenzdeɪ/', partOfSpeech: 'noun', translation: 'chorshanba', example: 'Wednesday is midweek.', audioText: 'Wednesday' },
        { id: 'v17-4', word: 'Thursday', transcription: '/ˈθɜːzdeɪ/', partOfSpeech: 'noun', translation: 'payshanba', example: 'We have a meeting on Thursday.', audioText: 'Thursday' },
        { id: 'v17-5', word: 'Friday', transcription: '/ˈfraɪdeɪ/', partOfSpeech: 'noun', translation: 'juma', example: 'Friday is my favourite day.', audioText: 'Friday' },
        { id: 'v17-6', word: 'Saturday', transcription: '/ˈsætədeɪ/', partOfSpeech: 'noun', translation: 'shanba', example: 'We sleep late on Saturday.', audioText: 'Saturday' },
        { id: 'v17-7', word: 'Sunday', transcription: '/ˈsʌndeɪ/', partOfSpeech: 'noun', translation: 'yakshanba', example: 'Sunday is a family day.', audioText: 'Sunday' },
        { id: 'v17-8', word: 'weekend', transcription: '/ˌwiːkˈend/', partOfSpeech: 'noun', translation: 'hafta oxiri, dam olish kunlari', example: 'Have a great weekend!', audioText: 'weekend' },
        { id: 'v17-9', word: 'January', transcription: '/ˈdʒænjuəri/', partOfSpeech: 'noun', translation: 'yanvar', example: 'January is cold.', audioText: 'January' },
        { id: 'v17-10', word: 'February', transcription: '/ˈfebruəri/', partOfSpeech: 'noun', translation: 'fevral', example: 'February has 28 days.', audioText: 'February' },
        { id: 'v17-11', word: 'March', transcription: '/mɑːtʃ/', partOfSpeech: 'noun', translation: 'mart', example: 'Spring begins in March.', audioText: 'March' },
        { id: 'v17-12', word: 'April', transcription: '/ˈeɪprəl/', partOfSpeech: 'noun', translation: 'aprel', example: 'April brings green leaves.', audioText: 'April' },
        { id: 'v17-13', word: 'May', transcription: '/meɪ/', partOfSpeech: 'noun', translation: 'may', example: 'May is warm.', audioText: 'May' },
        { id: 'v17-14', word: 'June', transcription: '/dʒuːn/', partOfSpeech: 'noun', translation: 'iyun', example: 'Holidays start in June.', audioText: 'June' },
        { id: 'v17-15', word: 'July', transcription: '/dʒuˈlaɪ/', partOfSpeech: 'noun', translation: 'iyul', example: 'July is the hottest month.', audioText: 'July' },
        { id: 'v17-16', word: 'August', transcription: '/ˈɔːɡəst/', partOfSpeech: 'noun', translation: 'avgust', example: 'Fruits are ripe in August.', audioText: 'August' },
        { id: 'v17-17', word: 'September', transcription: '/sepˈtembə/', partOfSpeech: 'noun', translation: 'sentyabr', example: 'School begins in September.', audioText: 'September' },
        { id: 'v17-18', word: 'October', transcription: '/ɒkˈtəʊbə/', partOfSpeech: 'noun', translation: 'oktyabr', example: 'October leaves turn golden.', audioText: 'October' },
        { id: 'v17-19', word: 'November', transcription: '/nəʊˈvembə/', partOfSpeech: 'noun', translation: 'noyabr', example: 'November is cloudy and chilly.', audioText: 'November' },
        { id: 'v17-20', word: 'December', transcription: '/dɪˈsembə/', partOfSpeech: 'noun', translation: 'dekabr', example: 'December brings snow and New Year.', audioText: 'December' }
      ],
      listening: {
        title: 'Planning the Birthday Party',
        audioUrl: '',
        speakers: ['Madina', 'Shahzod'],
        transcript: `Madina: Shahzod, when is your birthday?
Shahzod: My birthday is on the fifteenth of June. What about yours?
Madina: Mine is in autumn, on the third of November.
Shahzod: Are you planning a party this year?
Madina: Yes, on Saturday, November fifth! Can you come?
Shahzod: Of course, I would love to!`,
        translationUz: `Madina: Shahzod, tug'ilgan kuning qachon?
Shahzod: Mening tug'ilgan kunim o'n beshinchi iyunda. Senikichi?
Madina: Meniki kuzda, uchinchi noyabrda.
Shahzod: Bu yil bayram qilishni rejalashtiryapsanmi?
Madina: Ha, shanba kuni, 5-noyabrda! Kela olasanmi?
Shahzod: Albatta, mamnuniyat bilan!`,
        questions: [
          { id: 'lq17-1', question: 'When is Shahzod\'s birthday?', options: ['15th of June', '3rd of November', '5th of July', '1st of September'], correctIndex: 0, explanation: 'Shahzodning tug\'ilgan kuni 15-iyunda.' },
          { id: 'lq17-2', question: 'On what day of the week is Madina\'s party?', options: ['Friday', 'Saturday', 'Sunday', 'Monday'], correctIndex: 1, explanation: 'Bayram shanba kuni (Saturday).' }
        ]
      },
      reading: {
        title: 'Public Holidays in Uzbekistan',
        content: `Uzbekistan has several important national holidays throughout the year. On the first of January, people celebrate New Year with family feasts, fireworks, and decorated pine trees.

On the twenty-first of March, the grand festival of Navruz welcomes the arrival of spring and renewal of nature. People prepare sumalak, traditional pastry, and dance in public squares. Another significant date is Independence Day, celebrated proudly on the first of September with patriotic concerts and spectacular firework shows across Tashkent. Teachers\' and Mentors\' Day is observed on the first of October to honour educators.`,
        translationUz: `O'zbekistonda yil davomida bir qancha muhim milliy bayramlar bor. Birinchi yanvarda odamlar Yangi yilni oilaviy dasturxonlar, mushakbozlik va bezatilgan archalar bilan nishonlaydilar.

Yigirma birinchi martda ulug'vor Navro'z bayrami bahorning kelishi va tabiatning uyg'onishini kutib oladi. Odamlar sumalak, an'anaviy pishiriqlar tayyorlashadi va maydonlarda raqsga tushishadi. Yana bir muhim sana — Mustaqillik kuni bo'lib, u birinchi sentyabrda Toshkent bo'ylab vatanparvarlik konsertlari va ajoyib mushakbozliklar bilan faxr bilan nishonlanadi. Birinchi oktyabrda esa ustoz va murabbiylarni sharaflash uchun O'qituvchilar kuni o'tkaziladi.`,
        vocabularyFootnotes: [
          { word: 'renewal', meaning: 'yangilanish' },
          { word: 'significant', meaning: 'ahamiyatli, muhim' },
          { word: 'educator', meaning: 'muallim, ustoz' }
        ],
        comprehensionQuestions: [
          { id: 'rq17-1', question: 'When is Independence Day celebrated in Uzbekistan?', options: ['1st of September', '21st of March', '1st of October', '8th of March'], correctIndex: 0, explanation: 'Mustaqillik kuni 1-sentyabrda nishonlanadi.' },
          { id: 'rq17-2', question: 'What special food is prepared for Navruz?', options: ['Plov', 'Sumalak', 'Samsa', 'Shashlik'], correctIndex: 1, explanation: 'Sumalak tayyorlanadi.' }
        ]
      },
      speaking: {
        dialogues: [
          { speaker: 'A', text: 'What is the date today?' },
          { speaker: 'B', text: 'Today is the fourth of November.' },
          { speaker: 'A', text: 'When is your final exam?' },
          { speaker: 'B', text: 'It is on Friday, the twenty-fifth of December.' }
        ],
        questionsAndAnswers: [
          { question: 'When were you born?', answer: 'I was born on the tenth of May, 2002.' },
          { question: 'Which is your favourite day of the week?', answer: 'My favourite day is Saturday because I can rest and read.' }
        ],
        pronunciationDrills: [
          'Wednesday /ˈwenzdeɪ/ (esda tuting: "d" o\'qilmaydi)',
          'Thursday /ˈθɜːzdeɪ/ ("th" jarangsiz)',
          'First /fɜːst/, Third /θɜːd/, Fifth /fɪfθ/'
        ],
        task: 'O\'zingizning tug\'ilgan kuningiz va eng sevimli bayramingiz sanasini ovoz chiqarib ayting.'
      },
      writing: {
        prompt: 'Bir haftalik rejangiz haqida 5-7 ta gap yozing. Kunlarni ko\'rsatib, "on Monday...", "on Tuesday..." shakllaridan foydalaning.',
        sentenceStarters: [
          'On Monday, I ...',
          'On Wednesday afternoon, I ...',
          'On Friday, I ...',
          'At the weekend, my family ...'
        ],
        modelResponse: 'On Monday, I go to university and attend my lectures. On Tuesday and Thursday, I have English classes online. On Wednesday afternoon, I play football with my friends. On Friday evening, I help my mother at home. At the weekend, we visit our grandparents.'
      },
      interactivePractice: [
        { id: 'p17-1', type: 'multiple_choice', prompt: 'I was born ___ May.', options: ['in', 'on', 'at', 'to'], correctAnswer: 'in', points: 10, explanation: 'Oylar bilan "in" ishlatiladi.' },
        { id: 'p17-2', type: 'multiple_choice', prompt: 'We meet ___ Sunday morning.', options: ['on', 'in', 'at', 'of'], correctAnswer: 'on', points: 10, explanation: 'Kunlar bilan "on" ishlatiladi.' },
        { id: 'p17-3', type: 'fill_blank', prompt: 'The day after Tuesday is ___.', correctAnswer: 'Wednesday', points: 10 },
        { id: 'p17-4', type: 'matching', prompt: 'Match ordinal numbers with words:', pairs: [
          { left: '1st', right: 'First' },
          { left: '2nd', right: 'Second' },
          { left: '3rd', right: 'Third' },
          { left: '4th', right: 'Fourth' }
        ], points: 15 },
        { id: 'p17-5', type: 'sentence_reorder', prompt: 'Put words in order:', words: ['on', 'go', 'We', 'gym', 'to', 'the', 'Friday'], correctSentence: 'We go to the gym on Friday', points: 10 },
        { id: 'p17-6', type: 'true_false', prompt: 'In English, days of the week always start with capital letters.', correctAnswer: 'true', points: 10 },
        { id: 'p17-7', type: 'multiple_choice', prompt: 'Which month has 28 or 29 days?', options: ['January', 'February', 'March', 'April'], correctAnswer: 'February', points: 10 },
        { id: 'p17-8', type: 'fill_blank', prompt: 'Saturday and Sunday are called the ___.', correctAnswer: 'weekend', points: 10 },
        { id: 'p17-9', type: 'translation', prompt: 'Tarjima: "Uchrashuv dushanba kuni."', correctAnswer: 'The meeting is on Monday', options: ['The meeting is on Monday', 'The meeting is in Monday', 'Meeting is Monday at', 'On Monday the meeting has'], points: 10 },
        { id: 'p17-10', type: 'dialogue_complete', prompt: 'A: "What day is today?" B: "Today is ___."', options: ['Friday', 'clock', 'morning', 'summer'], correctAnswer: 'Friday', points: 10 },
        { id: 'p17-11', type: 'multiple_choice', prompt: 'Correct spelling of 3rd day of the week:', options: ['Wednesday', 'Wensday', 'Wedensday', 'Wednsday'], correctAnswer: 'Wednesday', points: 10 },
        { id: 'p17-12', type: 'fill_blank', prompt: 'Christmas is celebrated ___ the 25th of December.', correctAnswer: 'on', points: 10 },
        { id: 'p17-13', type: 'word_order', prompt: 'Order:', words: ['see', 'you', 'on', 'I', 'will', 'Tuesday'], correctSentence: 'I will see you on Tuesday', points: 10 },
        { id: 'p17-14', type: 'multiple_choice', prompt: 'Which season comes after winter?', options: ['Spring', 'Summer', 'Autumn', 'Rainy'], correctAnswer: 'Spring', points: 10 },
        { id: 'p17-15', type: 'error_correction', prompt: 'Fix: "I have a class in Monday."', sentenceWithMistake: 'I have a class in Monday.', correctedSentence: 'I have a class on Monday.', points: 10 }
      ],
      gamification: {
        xpReward: 100,
        badgeUnlocked: 'Calendar Pro',
        badgeIcon: 'Calendar',
        streakBonus: true
      },
      finalQuiz: [
        { id: 'fq17-1', question: 'Which preposition is used for years? (e.g. 2026)', options: ['in', 'on', 'at', 'with'], correctIndex: 0, explanation: 'Yillar bilan "in" ishlatiladi (in 2026).' },
        { id: 'fq17-2', question: 'What is the seventh month of the year?', options: ['June', 'July', 'August', 'September'], correctIndex: 1, explanation: 'Yilning 7-oyi — July (iyul).' },
        { id: 'fq17-3', question: 'How is "31st" pronounced?', options: ['Thirty-one', 'Thirty-first', 'Thirty-oneth', 'Third-one'], correctIndex: 1, explanation: 'Thirty-first.' },
        { id: 'fq17-4', question: 'Choose the correct sentence:', options: ['We rest at the weekend.', 'We rest in Monday.', 'We rest on 2026.', 'We rest at July.'], correctIndex: 0, explanation: 'at the weekend (British English) yoki on the weekend.' },
        { id: 'fq17-5', question: 'Which day comes before Friday?', options: ['Tuesday', 'Wednesday', 'Thursday', 'Saturday'], correctIndex: 2, explanation: 'Payshanba (Thursday).' },
        { id: 'fq17-6', question: 'How do you read the year 1998?', options: ['One nine nine eight', 'Nineteen ninety-eight', 'One thousand nine hundred ninety-eight', 'Ninety-eight nineteen'], correctIndex: 1, explanation: 'Nineteen ninety-eight.' },
        { id: 'fq17-7', question: 'Complete: "Our flight is ___ 10:00 AM ___ Tuesday."', options: ['at / on', 'on / at', 'in / on', 'at / in'], correctIndex: 0, explanation: 'at 10:00 AM on Tuesday.' },
        { id: 'fq17-8', question: 'Which of the following is an autumn month?', options: ['March', 'July', 'October', 'December'], correctIndex: 2, explanation: 'October (oktyabr).' },
        { id: 'fq17-9', question: 'What is "fortnight"?', options: ['Bir hafta', 'Ikki hafta (14 kun)', 'Bir oy', 'Uch kun'], correctIndex: 1, explanation: 'Fortnight = 14 kun / 2 hafta.' },
        { id: 'fq17-10', question: 'Choose correct spelling for 8th month:', options: ['August', 'Augest', 'Ogust', 'Aogust'], correctIndex: 0, explanation: 'August.' }
      ],
      homework: {
        taskTitle: 'Shaxsiy taqvim tuzish',
        instructions: 'Yil davomidagi eng muhim 5 ta oilaviy yoki milliy sanani (kun, oy, yil) yozing va har bir sana uchun 1 tadan gap tuzing.',
        minWords: 50,
        submissionType: 'text'
      },
      teacherReview: {
        criteria: ['Kun va oylar bosh harf bilan yozilgani', 'In/On predloglari to\'g\'ri qo\'llangani', 'Sanalarning to\'g\'ri tartibi'],
        aiReviewPrompt: 'Check capital letters for months/days and preposition accuracy with dates.'
      },
      completion: {
        minPassingScore: 75,
        unlockNextLesson: true
      }
    },

    // LESSON 18: Telling the Time
    {
      id: 'les-a1-18',
      order: 18,
      moduleId: 'mod-a1-5',
      moduleTitle: 'MODUL 5. EVERYDAY LIFE',
      level: 'A1',
      title: '18. Telling the Time (Soatni aytish va so\'rash)',
      description: 'Ingliz tilida soatni aniq aytish, "past", "to", "o\'clock", "half past", "quarter past/to" qoidalari va AM/PM tizimi.',
      objectives: [
        'Soatni so\'rashning xushmuomala usullarini ("What time is it, please?") bilish',
        '"Past" (o\'tdi) va "To" (qoldi) yordamida daqiqalarni aniq aytish',
        'Raqamli (Digital: 7:15 = seven fifteen) va an\'anaviy (quarter past seven) usullarni taqqoslash'
      ],
      learningOutcomes: [
        'Istalgan vaqtni so\'rab, javobni eshitib darhol tushuna olasiz',
        'Poyezd, samolyot va dars vaqtlarini chalkashtirmasdan aniq aytasiz'
      ],
      estimatedMinutes: 45,
      videoLesson: {
        title: 'Telling the Time in English - Easy Rules for Beginners',
        videoUrl: 'https://www.youtube.com/embed/ub62GCUMZZo',
        durationMinutes: 8,
        explanationUz: 'Ushbu videoda soat yuzi (clock face) 2 qismga (past va to) ajratilib qadam-baqadam o\'rgatiladi.',
        transcriptEn: 'Telling time is simple! When the minute hand is on the right side, from 1 to 30 minutes, we say "past". For 15 minutes, say "quarter past". For 30 minutes, say "half past". When it is on the left side, from 31 to 59, say "to". For 45 minutes, say "quarter to".',
        subtitlesEn: 'It is five o\'clock. It is half past five. It is quarter to six.',
        questions: [
          { id: 'vq18-1', question: 'What does "quarter" mean in clock time?', options: ['10 minutes', '15 minutes', '30 minutes', '45 minutes'], correctIndex: 1, explanation: 'Chorak (quarter) = 15 daqiqa.' },
          { id: 'vq18-2', question: 'How do you say 03:00 exactly?', options: ['Three hours', 'Three o\'clock', 'Three time', 'Three minutes'], correctIndex: 1, explanation: 'Aniq soatlarda "o\'clock" ishlatiladi.' }
        ]
      },
      detailedTheory: {
        summaryUz: 'Ingliz tilida vaqtni aytishning ikki xil usuli bor: 1) An\'anaviy usul (daqiqa + past/to + soat) va 2) Raqamli usul (soat + daqiqa).',
        rules: [
          {
            title: '1. An\'anaviy usul (Past va To)',
            rule: '1 dan 30 daqiqagacha: PAST (o\'tdi)\n31 dan 59 daqiqagacha: TO (qoldi)',
            formula: 'It is + minutes + past/to + hour',
            explanationUz: '8:10 -> It is ten past eight.\n8:50 -> It is ten to nine (9 ga 10 daqiqa qoldi).\n8:15 -> It is a quarter past eight.\n8:45 -> It is a quarter to nine.\n8:30 -> It is half past eight.',
            commonMistakes: [
              'Xato: 8:40 ni aytganda "forty to nine" deyish (Qolgan daqiqani aytish kerak: 60 - 40 = 20 -> "twenty to nine")!',
              'Xato: It is half to eight (Half bilan faqat PAST ishlatiladi: half past eight).'
            ]
          },
          {
            title: '2. Raqamli usul (Digital method)',
            rule: 'Soat va daqiqa ketma-ket aytiladi.',
            formula: 'It is + hour + minutes',
            explanationUz: '7:15 -> It is seven fifteen.\n7:30 -> It is seven thirty.\n7:45 -> It is seven forty-five.\n7:05 -> It is seven oh five (/əʊ/).'
          },
          {
            title: '3. AM va PM tizimi',
            rule: 'AM = Tungi 00:00 dan kunduzgi 12:00 gacha (ertalab).\nPM = Kunduzgi 12:00 dan tungi 00:00 gacha (tushdan keyin va kechqurun).',
            explanationUz: '8:00 AM = ertalabki 8, 8:00 PM = kechki 8.'
          }
        ]
      },
      explanation: `Soatni so'rash usullari:
- "What time is it?" (Soat necha bo'ldi?)
- "What's the time, please?"
- "Could you tell me the time, please?" (Kechirasiz, soat necha bo'lganini aytib yubora olasizmi?)

Javob berish:
- 01:00 -> It's one o'clock.
- 01:05 -> It's five past one.
- 01:15 -> It's a quarter past one.
- 01:30 -> It's half past one.
- 01:40 -> It's twenty to two.
- 01:45 -> It's a quarter to two.
- 01:55 -> It's five to two.`,
      grammarRules: [
        {
          rule: 'Vaqt bilan "at" predlogi',
          formula: 'AT + time (at 7:00, at noon, at midnight)',
          explanationUz: 'Biror ish-harakat aynan qaysi vaqtda bo\'lishini bildirish uchun "at" ishlatiladi.',
          examples: [
            { english: 'The train departs at 09:15 AM.', uzbek: 'Poyezd soat 09:15 da jo\'naydi.' },
            { english: 'I wake up at half past six.', uzbek: 'Men soat 6 yarimda uyg\'onaman.' }
          ]
        }
      ],
      examples: [
        { id: 'ex18-1', english: 'What time is it now? — It is exactly eight o\'clock.', uzbek: 'Hozir soat necha? — Aynan soat sakkiz.', audioText: 'What time is it now? It is exactly eight o\'clock.' },
        { id: 'ex18-2', english: 'The English lesson begins at quarter past ten.', uzbek: 'Ingliz tili darsi o\'ndan o\'n besh daqiqa o\'tganda boshlanadi.', audioText: 'The English lesson begins at quarter past ten.' },
        { id: 'ex18-3', english: 'We eat lunch at half past twelve.', uzbek: 'Biz o\'n ikki yarimda tushlik qilamiz.', audioText: 'We eat lunch at half past twelve.' },
        { id: 'ex18-4', english: 'Hurry up! It is twenty to nine.', uzbek: 'Shoshiling! To\'qqizga yigirma daqiqa qoldi.', audioText: 'Hurry up! It is twenty to nine.' },
        { id: 'ex18-5', english: 'My father comes home at quarter to seven in the evening.', uzbek: 'Dadam kechqurun yettiga o\'n besh daqiqa qolganda uyga keladi.', audioText: 'My father comes home at quarter to seven in the evening.' },
        { id: 'ex18-6', english: 'The library closes at midnight.', uzbek: 'Kutubxona yarim tunda yopiladi.', audioText: 'The library closes at midnight.' },
        { id: 'ex18-7', english: 'It is five past two. We have ten minutes left.', uzbek: 'Ikkiyu besh daqiqa. Bizda o\'n daqiqa vaqt qoldi.', audioText: 'It is five past two. We have ten minutes left.' },
        { id: 'ex18-8', english: 'Do you have the time? — Yes, it is 4:40 PM.', uzbek: 'Soatingiz bormi? — Ha, 16:40.', audioText: 'Do you have the time? Yes, it is 4:40 PM.' },
        { id: 'ex18-9', english: 'The morning meeting starts at 9:00 AM sharp.', uzbek: 'Ertalabki yig\'ilish roppa-rosa soat 9:00 da boshlanadi.', audioText: 'The morning meeting starts at 9:00 AM sharp.' },
        { id: 'ex18-10', english: 'I go to bed at half past eleven.', uzbek: 'Men o\'n bir yarimda uyquga ketaman.', audioText: 'I go to bed at half past eleven.' }
      ],
      vocabulary: [
        { id: 'v18-1', word: 'time', transcription: '/taɪm/', partOfSpeech: 'noun', translation: 'vaqt, soat', example: 'What time is it?', audioText: 'time' },
        { id: 'v18-2', word: 'o\'clock', transcription: '/əˈklɒk/', partOfSpeech: 'adverb', translation: 'roppa-rosa (soat)', example: 'It is 3 o\'clock.', audioText: 'o\'clock' },
        { id: 'v18-3', word: 'quarter', transcription: '/ˈkwɔːtə/', partOfSpeech: 'noun', translation: 'chorak (15 daqiqa)', example: 'A quarter past six.', audioText: 'quarter' },
        { id: 'v18-4', word: 'half', transcription: '/hɑːf/', partOfSpeech: 'noun', translation: 'yarim (30 daqiqa)', example: 'Half past seven.', audioText: 'half' },
        { id: 'v18-5', word: 'past', transcription: '/pɑːst/', partOfSpeech: 'preposition', translation: 'o\'tdi (daqiqada)', example: 'Ten past nine.', audioText: 'past' },
        { id: 'v18-6', word: 'to', transcription: '/tuː/', partOfSpeech: 'preposition', translation: 'qoldi (daqiqada)', example: 'Ten to ten.', audioText: 'to' },
        { id: 'v18-7', word: 'noon', transcription: '/nuːn/', partOfSpeech: 'noun', translation: 'peshin, kunduzgi 12:00', example: 'Lunch is at noon.', audioText: 'noon' },
        { id: 'v18-8', word: 'midnight', transcription: '/ˈmɪdnaɪt/', partOfSpeech: 'noun', translation: 'yarim tun, 00:00', example: 'Sleep before midnight.', audioText: 'midnight' },
        { id: 'v18-9', word: 'morning', transcription: '/ˈmɔːnɪŋ/', partOfSpeech: 'noun', translation: 'ertalab', example: 'Good morning!', audioText: 'morning' },
        { id: 'v18-10', word: 'afternoon', transcription: '/ˌɑːftəˈnuːn/', partOfSpeech: 'noun', translation: 'tushdan keyin', example: 'In the afternoon.', audioText: 'afternoon' },
        { id: 'v18-11', word: 'evening', transcription: '/ˈiːvnɪŋ/', partOfSpeech: 'noun', translation: 'kechqurun', example: 'Relax in the evening.', audioText: 'evening' },
        { id: 'v18-12', word: 'night', transcription: '/naɪt/', partOfSpeech: 'noun', translation: 'tun', example: 'At night stars shine.', audioText: 'night' },
        { id: 'v18-13', word: 'minute', transcription: '/ˈmɪnɪt/', partOfSpeech: 'noun', translation: 'daqiqa', example: 'Wait five minutes.', audioText: 'minute' },
        { id: 'v18-14', word: 'second', transcription: '/ˈsekənd/', partOfSpeech: 'noun', translation: 'soniya', example: 'Sixty seconds in a minute.', audioText: 'second' },
        { id: 'v18-15', word: 'hour', transcription: '/ˈaʊə/', partOfSpeech: 'noun', translation: 'soat (davomiylik)', example: 'An hour has 60 minutes.', audioText: 'hour' },
        { id: 'v18-16', word: 'watch', transcription: '/wɒtʃ/', partOfSpeech: 'noun', translation: 'qo\'l soati', example: 'My watch is fast.', audioText: 'watch' },
        { id: 'v18-17', word: 'alarm clock', transcription: '/əˈlɑːm klɒk/', partOfSpeech: 'noun', translation: 'budilnik', example: 'The alarm clock rings.', audioText: 'alarm clock' },
        { id: 'v18-18', word: 'early', transcription: '/ˈɜːli/', partOfSpeech: 'adverb', translation: 'vaqtli, erta', example: 'I wake up early.', audioText: 'early' },
        { id: 'v18-19', word: 'late', transcription: '/leɪt/', partOfSpeech: 'adverb', translation: 'kech, kechikkan', example: 'Don\'t be late!', audioText: 'late' },
        { id: 'v18-20', word: 'sharp', transcription: '/ʃɑːp/', partOfSpeech: 'adverb', translation: 'roppa-rosa (aniq vaqtda)', example: 'Be here at 9 sharp.', audioText: 'sharp' }
      ],
      listening: {
        title: 'Catching the Morning Train',
        audioUrl: '',
        speakers: ['Passenger', 'Ticket Clerk'],
        transcript: `Passenger: Excuse me, what time is the next train to Samarkand?
Ticket Clerk: The next express train is at half past ten.
Passenger: And what time does it arrive in Samarkand?
Ticket Clerk: It arrives at quarter past one in the afternoon.
Passenger: Great. And what time is it right now?
Ticket Clerk: It is exactly ten o\'clock. You have thirty minutes.
Passenger: Thank you very much!`,
        translationUz: `Yo'lovchi: Kechirasiz, Samarqandga keyingi poyezd soat nechada?
Chiptachi: Keyingi tezyurar poyezd o'n yarimda.
Yo'lovchi: U Samarqandga soat nechada yetib boradi?
Chiptachi: U tushdan keyin bir-u o'n besh daqiqada yetib boradi.
Yo'lovchi: Ajoyib. Hozir soat necha bo'ldi?
Chiptachi: Roppa-rosa soat o'n. Sizda o'ttiz daqiqa vaqt bor.
Yo'lovchi: Katta rahmat!`,
        questions: [
          { id: 'lq18-1', question: 'What time does the train depart?', options: ['10:00', '10:30', '10:15', '11:00'], correctIndex: 1, explanation: 'Half past ten = 10:30.' },
          { id: 'lq18-2', question: 'How much time does the passenger have?', options: ['15 minutes', '30 minutes', '45 minutes', '1 hour'], correctIndex: 1, explanation: '30 daqiqa vaqti bor.' }
        ]
      },
      reading: {
        title: 'A Punctual Day in London',
        content: `In London, public transport runs according to precise timetables. People rely heavily on their watches and smartphone apps. Oliver works in an international banking office near Liverpool Street.

His alarm rings at a quarter to seven every morning. He gets up, takes a quick shower, and eats breakfast. At half past seven, he walks to the tube station. His train departs at twenty-two minutes to eight. He reaches his desk at a quarter past eight, forty-five minutes before his first business meeting begins at nine o\'clock sharp. In Britain, being punctual is considered a vital sign of professionalism and respect.`,
        translationUz: `Londonda jamoat transporti aniq jadvallarga ko'ra ishlaydi. Odamlar o'z qo'l soatlari va smartfon ilovalariga qat'iy tayanadilar. Oliver Liverpul ko'chasi yaqinidagi xalqaro bank ofisida ishlaydi.

Uning budilnigi har kuni ertalab yettiga o'n besh daqiqa qolganda (6:45) jiringlaydi. U o'rnidan turadi, tezda dush qabul qiladi va nonushta qiladi. Soat yetti yarimda (7:30) u metro bekatiga qarab piyoda yuradi. Uning poyezdi sakkizga yigirma ikki daqiqa qolganda jo'naydi. U sakkizdan o'n besh daqiqa o'tganda o'z stoliga yetib boradi, ya'ni soat roppa-rosa to'qqizda boshlanadigan birinchi uchrashuvidan qirq besh daqiqa oldin. Britaniyada o'z vaqtida bo'lish (punktuallik) professionallik va hurmatning muhim belgisi hisoblanadi.`,
        vocabularyFootnotes: [
          { word: 'punctual', meaning: 'o\'z vaqtida yuradigan, aniq' },
          { word: 'tube station', meaning: 'metro bekati (London metropoliteni)' },
          { word: 'vital sign', meaning: 'muhim belgi' }
        ],
        comprehensionQuestions: [
          { id: 'rq18-1', question: 'What time does Oliver\'s alarm ring?', options: ['6:30', '6:45 (quarter to seven)', '7:00', '7:15'], correctIndex: 1, explanation: 'A quarter to seven = 6:45.' },
          { id: 'rq18-2', question: 'When does his first business meeting begin?', options: ['8:30', '9:00 sharp', '9:30', '10:00'], correctIndex: 1, explanation: 'At nine o\'clock sharp.' }
        ]
      },
      speaking: {
        dialogues: [
          { speaker: 'A', text: 'Excuse me, could you tell me the time?' },
          { speaker: 'B', text: 'Sure! It is twenty past three.' },
          { speaker: 'A', text: 'Thank you! Does the bus arrive at quarter to four?' },
          { speaker: 'B', text: 'Yes, exactly in twenty-five minutes.' }
        ],
        questionsAndAnswers: [
          { question: 'What time do you usually wake up?', answer: 'I usually wake up at half past six in the morning.' },
          { question: 'What time does your English lesson start?', answer: 'It starts at quarter past four in the afternoon.' }
        ],
        pronunciationDrills: [
          'Half past seven /hɑːf pɑːst ˈsev.ən/ (esda tuting: "l" harfi "half"da o\'qilmaydi!)',
          'Quarter /ˈkwɔː.tər/',
          'O\'clock /əˈklɒk/'
        ],
        task: 'Do\'stingizdan soat nechaligini so\'rang va 3 xil vaqtni inglizcha ovoz chiqarib ayting.'
      },
      writing: {
        prompt: 'Bir kunlik vaqt jadvalingizni (jadval ko\'rinishida) ingliz tilida yozing (kamida 5 ta aniq soat ko\'rsatilsin).',
        sentenceStarters: [
          'I wake up at ...',
          'I eat breakfast at ...',
          'My school/work begins at ...',
          'I have lunch at ...',
          'I go to bed at ...'
        ],
        modelResponse: 'Here is my typical weekday schedule: At 06:45 AM, my alarm rings and I wake up. At 07:15 AM, I eat breakfast with my family. At quarter to eight, I leave home for my studies. At 12:30 PM, I have lunch in the cafe. At 18:00 PM, I do my homework. At eleven o\'clock, I go to sleep.'
      },
      interactivePractice: [
        { id: 'p18-1', type: 'multiple_choice', prompt: '07:15 is:', options: ['Quarter past seven', 'Quarter to seven', 'Seven to fifteen', 'Half past seven'], correctAnswer: 'Quarter past seven', points: 10 },
        { id: 'p18-2', type: 'multiple_choice', prompt: '08:45 is:', options: ['Quarter to nine', 'Quarter past eight', 'Quarter to eight', 'Nine past quarter'], correctAnswer: 'Quarter to nine', points: 10 },
        { id: 'p18-3', type: 'fill_blank', prompt: '06:30 is "___ past six".', correctAnswer: 'Half', points: 10 },
        { id: 'p18-4', type: 'matching', prompt: 'Match times with words:', pairs: [
          { left: '04:00', right: 'Four o\'clock' },
          { left: '04:15', right: 'Quarter past four' },
          { left: '04:30', right: 'Half past four' },
          { left: '04:45', right: 'Quarter to five' }
        ], points: 15 },
        { id: 'p18-5', type: 'sentence_reorder', prompt: 'Put words in order:', words: ['time', 'is', 'What', 'it', 'now', '?'], correctSentence: 'What time is it now ?', points: 10 },
        { id: 'p18-6', type: 'true_false', prompt: 'In the word "half", the letter "L" is silent.', correctAnswer: 'true', points: 10, explanation: '"Half" so\'zida L harfi o\'qilmaydi (/hɑːf/).' },
        { id: 'p18-7', type: 'multiple_choice', prompt: '10:50 in traditional time:', options: ['Ten to eleven', 'Fifty past ten', 'Ten past ten', 'Eleven to ten'], correctAnswer: 'Ten to eleven', points: 10 },
        { id: 'p18-8', type: 'fill_blank', prompt: 'I have lunch ___ 1:00 PM. (in / on / at)', correctAnswer: 'at', points: 10 },
        { id: 'p18-9', type: 'translation', prompt: 'Tarjima: "Soat sakkiz yarim."', correctAnswer: 'It is half past eight', options: ['It is half past eight', 'It is half to eight', 'It is eight thirty clock', 'Time is eight half'], points: 10 },
        { id: 'p18-10', type: 'dialogue_complete', prompt: 'A: "What time does the store open?" B: "It opens ___ nine o\'clock."', options: ['at', 'on', 'in', 'to'], correctAnswer: 'at', points: 10 },
        { id: 'p18-11', type: 'multiple_choice', prompt: '12:00 at night is called:', options: ['Midnight', 'Noon', 'Midday', 'Dawn'], correctAnswer: 'Midnight', points: 10 },
        { id: 'p18-12', type: 'fill_blank', prompt: 'How many minutes are in one hour? ___', correctAnswer: '60', points: 10 },
        { id: 'p18-13', type: 'word_order', prompt: 'Arrange:', words: ['is', 'It', 'past', 'ten', 'two'], correctSentence: 'It is ten past two', points: 10 },
        { id: 'p18-14', type: 'error_correction', prompt: 'Fix: "It is half to five."', sentenceWithMistake: 'It is half to five.', correctedSentence: 'It is half past four.', points: 10 },
        { id: 'p18-15', type: 'multiple_choice', prompt: 'What does "sharp" mean in "at 9:00 sharp"?', options: ['Aynan, roppa-rosa', 'O\'tkir pichoq', 'Taxminan', 'Kechikib'], correctAnswer: 'Aynan, roppa-rosa', points: 10 }
      ],
      gamification: {
        xpReward: 100,
        badgeUnlocked: 'Master of Time',
        badgeIcon: 'Clock',
        streakBonus: true
      },
      finalQuiz: [
        { id: 'fq18-1', question: 'What is 02:15 in words?', options: ['Quarter past two', 'Quarter to two', 'Two fifteen past', 'Half past two'], correctIndex: 0, explanation: 'Quarter past two.' },
        { id: 'fq18-2', question: 'What is 05:45 in words?', options: ['Quarter to six', 'Quarter past five', 'Five forty-five past', 'Quarter to five'], correctIndex: 0, explanation: '6 ga 15 daqiqa qoldi: Quarter to six.' },
        { id: 'fq18-3', question: 'Which question is correct?', options: ['What time is it?', 'What hour is it?', 'How time it is?', 'Which clock is it?'], correctIndex: 0, explanation: 'What time is it?' },
        { id: 'fq18-4', question: 'What does 12:00 in the daytime mean?', options: ['Noon / Midday', 'Midnight', 'Sunrise', 'Sunset'], correctIndex: 0, explanation: 'Noon.' },
        { id: 'fq18-5', question: 'How is 09:05 read in digital style?', options: ['Nine oh five', 'Nine five zero', 'Five past oh', 'Zero nine five'], correctIndex: 0, explanation: 'Nine oh five.' },
        { id: 'fq18-6', question: 'Complete: "The class starts ___ quarter past nine."', options: ['at', 'on', 'in', 'to'], correctIndex: 0, explanation: 'at quarter past nine.' },
        { id: 'fq18-7', question: 'What is 20:00 in 12-hour clock format?', options: ['8:00 AM', '8:00 PM', '10:00 PM', '6:00 PM'], correctIndex: 1, explanation: '8:00 PM.' },
        { id: 'fq18-8', question: 'What is "quarter"?', options: ['15 daqiqa', '30 daqiqa', '45 daqiqa', '10 daqiqa'], correctIndex: 0, explanation: '15 daqiqa.' },
        { id: 'fq18-9', question: 'How do you say 06:30?', options: ['Half past six', 'Half to six', 'Six half', 'Six and half past'], correctIndex: 0, explanation: 'Half past six.' },
        { id: 'fq18-10', question: 'What does "PM" stand for?', options: ['Post Meridiem (tushdan keyin)', 'Past Morning', 'Post Minute', 'Pre Morning'], correctIndex: 0, explanation: 'Post Meridiem.' }
      ],
      homework: {
        taskTitle: 'Kundalik soatlar hisobi',
        instructions: 'O\'zingizning odatiy kuningizdagi 6 ta harakatni (uyg\'onish, nonushta, dars, tushlik, dam olish, uyqu) va ularning soatini yozma ravishda "It is ... at ..." ko\'rinishida yozing.',
        minWords: 50,
        submissionType: 'text'
      },
      teacherReview: {
        criteria: ['Past va To to\'g\'ri ishlatilishi', 'At predlogi', 'Quarter va half to\'g\'ri yozilishi'],
        aiReviewPrompt: 'Check accuracy of telling the time expressions (quarter past/to, half past, at + time).'
      },
      completion: {
        minPassingScore: 75,
        unlockNextLesson: true
      }
    },

    // LESSON 19: Daily Routines
    {
      id: 'les-a1-19',
      order: 19,
      moduleId: 'mod-a1-5',
      moduleTitle: 'MODUL 5. EVERYDAY LIFE',
      level: 'A1',
      title: '19. Daily Routines (Kun tartibi)',
      description: 'Ertalabdan kechgacha qilinadigan harakatlar: get up, have breakfast, go to work/school, relax, go to bed.',
      objectives: [
        'Kun tartibiga oid 20 dan ortiq eng zarur fe\'llar va iboralarni o\'rganish',
        'Vaqt ketma-ketligi so\'zlarini (first, then, after that, finally) to\'g\'ri qo\'llash',
        'O\'zining va do\'stlarining bir kunlik rejasini izchil bayon qilish'
      ],
      learningOutcomes: [
        'Ertalabdan kechgacha nimalar qilishingizni ingliz tilida bemalol aytib bera olasiz',
        'Boshqalarning kun tartibi haqida savol berib suhbat qura olasiz'
      ],
      estimatedMinutes: 45,
      videoLesson: {
        title: 'Daily Routines in English - Morning to Night Vocabulary with Real Action',
        videoUrl: 'https://www.youtube.com/embed/M4FMEml4Mr8',
        durationMinutes: 9,
        explanationUz: 'Ushbu videoda odam uyg\'onganidan boshlab uyquga ketguncha bo\'lgan barcha harakatlar inglizcha jumlalarda ko\'rsatilgan.',
        transcriptEn: 'What do you do every day? I wake up, get up, brush my teeth, take a shower, get dressed, eat breakfast, and go to work. In the evening, I cook dinner and read a book.',
        subtitlesEn: 'Wake up, brush teeth, have breakfast, go to school...',
        questions: [
          { id: 'vq19-1', question: 'What is the difference between "wake up" and "get up"?', options: ['Wake up is opening eyes; get up is leaving the bed', 'They are completely identical', 'Get up is sleeping', 'None'], correctIndex: 0, explanation: '"Wake up" ko\'zni ochib uyg\'onish, "get up" esa o\'rindan turishdir.' },
          { id: 'vq19-2', question: 'Which phrase means to put on clothes?', options: ['Get dressed', 'Get up', 'Take off', 'Wash hands'], correctIndex: 0, explanation: 'Kiyinmoq — get dressed.' }
        ]
      },
      detailedTheory: {
        summaryUz: 'Kun tartibi haqida gapirganda fe\'llarning noaniq (oddiy) shakli va bog\'lovchi so\'zlar (sequencers) ishlatiladi.',
        rules: [
          {
            title: '1. Kundalik iboralar (Collocations with "Have")',
            rule: 'Ingliz tilida ovqatlanish va dush qabul qilishda "have" fe\'li juda faol qo\'llaniladi.',
            formula: 'have breakfast (nonushta qilmoq), have lunch (tushlik qilmoq), have dinner (kechki ovqat), have a shower (dush qabul qilmoq), have a cup of tea (choy ichmoq)',
            explanationUz: '"Eat breakfast" deyish ham mumkin, ammo "have breakfast" tabiiyroq eshitiladi.'
          },
          {
            title: '2. Ketma-ketlik bog\'lovchilari (Sequencers)',
            rule: 'Hikoyani tartibli qilish uchun maxsus so\'zlardan foydalaniladi.',
            formula: 'First (Avval) -> Then (Keyin) -> Next (So\'ng) -> After that (Shundan so\'ng) -> Finally (Nihoyat)',
            explanationUz: 'Misol: First, I wash my face. Then, I have breakfast. After that, I leave home.',
            commonMistakes: [
              'Xato: Then after I go... (Ikkalasini ketma-ket qo\'shib yubormang; yo "Then", yo "After that" deng).'
            ]
          }
        ]
      },
      explanation: `Ertalabki harakatlar (Morning Routine):
- wake up = uyg'onmoq
- get up = o'rindan turmoq
- wash my face = yuzimni yuvmoq
- brush my teeth = tishlarimni tozalamoq
- take a shower = dush qabul qilmoq
- get dressed = kiyinmoq
- have breakfast = nonushta qilmoq
- leave home = uydan chiqmoq
- catch the bus = avtobusga o'tirmoq

Kunduzgi va kechki harakatlar (Day & Evening):
- start work / school = ishni/maktabni boshlamoq
- have lunch = tushlik qilmoq
- finish work = ishni tugatmoq
- arrive home / get home = uyga yetib kelmoq
- have dinner = kechki ovqat yemoq
- do homework = uy vazifasini bajarmoq
- watch TV / read a book = televizor ko'rmoq / kitob o'qimoq
- go to bed = uyquga yotmoq`,
      grammarRules: [
        {
          rule: '"Go home" va "Arrive home" oldidan "to" predlogi ishlatilmaydi',
          formula: 'go home (NOT go to home)',
          explanationUz: '"Home" so\'zi oldidan "to" predlogi kelmasligi ingliz tilining eng muhim qoidalaridan biridir.',
          examples: [
            { english: 'I go home at 5 PM.', uzbek: 'Men soat 17:00 da uyga boraman.' }
          ]
        }
      ],
      examples: [
        { id: 'ex19-1', english: 'I wake up at six o\'clock every weekday.', uzbek: 'Men har ish kuni soat oltida uyg\'onaman.', audioText: 'I wake up at six o\'clock every weekday.' },
        { id: 'ex19-2', english: 'I brush my teeth and wash my face with cold water.', uzbek: 'Men tishlarimni yuvaman va yuzimni sovuq suvda yuvaman.', audioText: 'I brush my teeth and wash my face with cold water.' },
        { id: 'ex19-3', english: 'My mother prepares a healthy breakfast for all of us.', uzbek: 'Onam barchamiz uchun foydali nonushta tayyorlaydi.', audioText: 'My mother prepares a healthy breakfast for all of us.' },
        { id: 'ex19-4', english: 'I leave the house at half past seven to catch the bus.', uzbek: 'Avtobusga ulgurish uchun uydan yetti yarimda chiqaman.', audioText: 'I leave the house at half past seven to catch the bus.' },
        { id: 'ex19-5', english: 'My classes begin at 8:30 AM and finish at 2:00 PM.', uzbek: 'Darslarim 8:30 da boshlanadi va 14:00 da tugaydi.', audioText: 'My classes begin at 8:30 AM and finish at 2:00 PM.' },
        { id: 'ex19-6', english: 'We have a quick lunch break in the university canteen.', uzbek: 'Biz universitet oshxonasida tezkor tushlik qilamiz.', audioText: 'We have a quick lunch break in the university canteen.' },
        { id: 'ex19-7', english: 'In the afternoon, I do my homework and study new words.', uzbek: 'Tushdan keyin uy vazifamni bajaraman va yangi so\'zlarni o\'rganaman.', audioText: 'In the afternoon, I do my homework and study new words.' },
        { id: 'ex19-8', english: 'We have family dinner at seven in the evening.', uzbek: 'Kechki soat yettida oilaviy kechki ovqat yeymiz.', audioText: 'We have family dinner at seven in the evening.' },
        { id: 'ex19-9', english: 'Before sleeping, I like reading a chapter of an English book.', uzbek: 'Uxlashdan oldin inglizcha kitobning bir bobini o\'qishni yoqtiraman.', audioText: 'Before sleeping, I like reading a chapter of an English book.' },
        { id: 'ex19-10', english: 'I usually go to bed around eleven o\'clock.', uzbek: 'Men odatda soat o\'n birlar atrofida uyquga ketaman.', audioText: 'I usually go to bed around eleven o\'clock.' }
      ],
      vocabulary: [
        { id: 'v19-1', word: 'wake up', transcription: '/weɪk ʌp/', partOfSpeech: 'phrasal verb', translation: 'uyg\'onmoq', example: 'I wake up early.', audioText: 'wake up' },
        { id: 'v19-2', word: 'get up', transcription: '/ɡet ʌp/', partOfSpeech: 'phrasal verb', translation: 'o\'rindan turmoq', example: 'Get up from bed.', audioText: 'get up' },
        { id: 'v19-3', word: 'brush teeth', transcription: '/brʌʃ tiːθ/', partOfSpeech: 'phrase', translation: 'tishlarni tozalamoq', example: 'Brush teeth twice a day.', audioText: 'brush teeth' },
        { id: 'v19-4', word: 'take a shower', transcription: '/teɪk ə ˈʃaʊə/', partOfSpeech: 'phrase', translation: 'dush qabul qilmoq', example: 'Take a warm shower.', audioText: 'take a shower' },
        { id: 'v19-5', word: 'get dressed', transcription: '/ɡet drest/', partOfSpeech: 'phrase', translation: 'kiyinmoq', example: 'Get dressed for school.', audioText: 'get dressed' },
        { id: 'v19-6', word: 'have breakfast', transcription: '/hæv ˈbrekfəst/', partOfSpeech: 'phrase', translation: 'nonushta qilmoq', example: 'Have breakfast at 7:30.', audioText: 'have breakfast' },
        { id: 'v19-7', word: 'leave home', transcription: '/liːv həʊm/', partOfSpeech: 'phrase', translation: 'uydan chiqmoq', example: 'Leave home on time.', audioText: 'leave home' },
        { id: 'v19-8', word: 'go to school', transcription: '/ɡəʊ tuː skuːl/', partOfSpeech: 'phrase', translation: 'maktabga bormoq', example: 'Kids go to school.', audioText: 'go to school' },
        { id: 'v19-9', word: 'have lunch', transcription: '/hæv lʌntʃ/', partOfSpeech: 'phrase', translation: 'tushlik qilmoq', example: 'Have lunch at noon.', audioText: 'have lunch' },
        { id: 'v19-10', word: 'finish', transcription: '/ˈfɪnɪʃ/', partOfSpeech: 'verb', translation: 'tugatmoq', example: 'Finish your task.', audioText: 'finish' },
        { id: 'v19-11', word: 'arrive home', transcription: '/əˈraɪv həʊm/', partOfSpeech: 'phrase', translation: 'uyga yetib kelmoq', example: 'I arrive home at 6.', audioText: 'arrive home' },
        { id: 'v19-12', word: 'cook dinner', transcription: '/kʊk ˈdɪnə/', partOfSpeech: 'phrase', translation: 'kechki ovqat pishirmoq', example: 'Cook dinner for guests.', audioText: 'cook dinner' },
        { id: 'v19-13', word: 'do homework', transcription: '/duː ˈhəʊmwɜːk/', partOfSpeech: 'phrase', translation: 'uy vazifasini bajarmoq', example: 'Do your homework now.', audioText: 'do homework' },
        { id: 'v19-14', word: 'relax', transcription: '/rɪˈlæks/', partOfSpeech: 'verb', translation: 'dam olmoq, hordiq chiqarmoq', example: 'Sit back and relax.', audioText: 'relax' },
        { id: 'v19-15', word: 'go to bed', transcription: '/ɡəʊ tuː bed/', partOfSpeech: 'phrase', translation: 'uyquga yotmoq', example: 'Go to bed at ten.', audioText: 'go to bed' },
        { id: 'v19-16', word: 'routine', transcription: '/ruːˈtiːn/', partOfSpeech: 'noun', translation: 'kun tartibi, odatiy hol', example: 'My daily routine.', audioText: 'routine' },
        { id: 'v19-17', word: 'first', transcription: '/fɜːst/', partOfSpeech: 'adverb', translation: 'avval, birinchi', example: 'First, wash your hands.', audioText: 'first' },
        { id: 'v19-18', word: 'then', transcription: '/ðen/', partOfSpeech: 'adverb', translation: 'keyin, so\'ng', example: 'Then we can eat.', audioText: 'then' },
        { id: 'v19-19', word: 'after that', transcription: '/ˈɑːftə ðæt/', partOfSpeech: 'phrase', translation: 'shundan so\'ng', example: 'After that, we walk.', audioText: 'after that' },
        { id: 'v19-20', word: 'finally', transcription: '/ˈfaɪnəli/', partOfSpeech: 'adverb', translation: 'nihoyat, oxirida', example: 'Finally, sleep well.', audioText: 'finally' }
      ],
      listening: {
        title: 'Interview: A Doctor\'s Daily Routine',
        audioUrl: '',
        speakers: ['Journalist', 'Dr. Aliyev'],
        transcript: `Journalist: Dr. Aliyev, you have a very busy life. What is your daily schedule like?
Dr. Aliyev: I wake up very early, at five o\'clock every morning. First, I go jogging for twenty minutes in the park.
Journalist: That is healthy! What time do you arrive at the hospital?
Dr. Aliyev: I have breakfast at six, and I arrive at the hospital at quarter past seven. I examine patients until one o\'clock.
Journalist: And what time do you finish work?
Dr. Aliyev: Usually at six in the evening. Then I go home, play with my kids, and go to bed at ten.`,
        translationUz: `Jurnalist: Doktor Aliyev, sizning hayotingiz juda band. Kundalik jadvalingiz qanday?
Doktor Aliyev: Men har kuni ertalab soat beshda juda barvaqt uyg'onaman. Avvaliga bog'da 20 daqiqa yuguraman.
Jurnalist: Bu juda foydali! Shifoxonaga soat nechada yetib borasiz?
Doktor Aliyev: Soat oltida nonushta qilaman va shifoxonaga yettidan o'n besh daqiqa o'tganda yetib boraman. Bemorlarni soat birgacha ko'rikdan o'tkazaman.
Jurnalist: Ishni soat nechada tugatasiz?
Doktor Aliyev: Odatda kechki oltida. Keyin uyga boraman, bolalarim bilan o'ynayman va o'nda uxlayman.`,
        questions: [
          { id: 'lq19-1', question: 'What does Dr. Aliyev do first after waking up?', options: ['Eats breakfast', 'Goes jogging in the park', 'Goes to hospital', 'Drinks coffee'], correctIndex: 1, explanation: 'Avval bog\'da yuguradi.' },
          { id: 'lq19-2', question: 'What time does he go to bed?', options: ['At 9 PM', 'At 10 PM', 'At 11 PM', 'At midnight'], correctIndex: 1, explanation: 'Soat 10 da uxlaydi.' }
        ]
      },
      reading: {
        title: 'A Day in the Life of a Software Engineer',
        content: `Mansur is a junior frontend developer working for a tech start-up. He works from home three days a week. His routine is structured and productive.

Mansur wakes up at seven in the morning. He drinks a glass of warm water and does ten minutes of morning stretching. At half past seven, he prepares scrambled eggs and freshly brewed coffee. At eight o\'clock, he sits at his dual-monitor workstation and reviews his coding tasks for the day.

At ten, he participates in the daily stand-up meeting with his team. He works diligently until one o\'clock, when he takes a break for lunch and a short walk outside. In the evening at six, he powers down his laptop, goes to the gym, and returns home to spend quality time with his family.`,
        translationUz: `Mansur — startap kompaniyasida ishlaydigan kichik frontend dasturchi. U haftada uch kun uydan turib ishlaydi. Uning kun tartibi izchil va sermahsul.

Mansur ertalab soat yettida uyg'onadi. U bir stakan iliq suv ichadi va o'n daqiqa ertalabki badantarbiya qiladi. Soat yetti yarimda tuxum pishiradi va yangi damlangan kofe tayyorlaydi. Soat sakkizda u ikki monitorli ish stoli qarshisiga o'tiradi va kunlik dasturlash topshiriqlarini ko'zdan kechiradi.

Soat o'nda u jamoasi bilan kunlik stand-up yig'ilishida qatnashadi. U birgacha diqqat bilan ishlaydi, so'ng tushlik va tashqarida qisqa sayr qilish uchun tanaffus oladi. Kechqurun soat oltida noutbukini o'chiradi, sport zaliga boradi va uyga qaytib oilasi bilan maroqli vaqt o'tkazadi.`,
        vocabularyFootnotes: [
          { word: 'productive', meaning: 'sermahsul, unumli' },
          { word: 'stand-up meeting', meaning: 'qisqa kunlik jamoaviy yig\'ilish' },
          { word: 'diligently', meaning: 'qunt bilan, tirishqoqlik bilan' }
        ],
        comprehensionQuestions: [
          { id: 'rq19-1', question: 'How many days a week does Mansur work from home?', options: ['Two', 'Three', 'Five', 'Every day'], correctIndex: 1, explanation: 'Haftada uch kun uydan ishlaydi.' },
          { id: 'rq19-2', question: 'What does Mansur do at 6 PM?', options: ['Starts work', 'Powers down laptop and goes to the gym', 'Eats lunch', 'Goes to bed'], correctIndex: 1, explanation: 'Noutbukni o\'chiradi va zalga boradi.' }
        ]
      },
      speaking: {
        dialogues: [
          { speaker: 'A', text: 'What do you do after school?' },
          { speaker: 'B', text: 'I go home, have lunch, and rest for an hour. Then I do my homework.' },
          { speaker: 'A', text: 'Do you watch television in the evening?' },
          { speaker: 'B', text: 'No, I usually listen to music or browse educational websites.' }
        ],
        questionsAndAnswers: [
          { question: 'What is the first thing you do in the morning?', answer: 'The first thing I do is drink a glass of water and wash my face.' },
          { question: 'What time do you usually eat dinner?', answer: 'I usually eat dinner around 7:30 PM with my family.' }
        ],
        pronunciationDrills: [
          'Brush my teeth /brʌʃ maɪ tiːθ/',
          'Have breakfast /hæv ˈbrek.fəst/',
          'Daily routine /ˈdeɪ.li ruːˈtiːn/'
        ],
        task: 'O\'zingizning odatiy kuningiz haqida 5 ta ketma-ket gap ayting.'
      },
      writing: {
        prompt: 'Bir kunlik odatiy tartibingiz haqida 6-8 ta gap yozing. "First", "Then", "After that", "Finally" so\'zlaridan foydalaning.',
        sentenceStarters: [
          'Every morning, I wake up at ...',
          'First, I ...',
          'Then, I have breakfast and ...',
          'In the afternoon, I ...',
          'Finally, I go to bed at ...'
        ],
        modelResponse: 'Every day, I wake up at 7:00 AM. First, I wash my face and brush my teeth. Then, I have breakfast with tea and bread. After that, I leave home and take the bus to university. In the afternoon, I study in the library and meet my friends. Finally, I arrive home at 6:30 PM, eat dinner, and go to bed at 11:00 PM.'
      },
      interactivePractice: [
        { id: 'p19-1', type: 'multiple_choice', prompt: 'Which verb collocates with "breakfast"?', options: ['have', 'do', 'make of', 'sleep'], correctAnswer: 'have', points: 10 },
        { id: 'p19-2', type: 'fill_blank', prompt: 'I brush my ___ every morning and night.', correctAnswer: 'teeth', points: 10 },
        { id: 'p19-3', type: 'sentence_reorder', prompt: 'Order sequence words:', words: ['Finally', 'Then', 'First', 'After that'], correctSentence: 'First Then After that Finally', points: 10 },
        { id: 'p19-4', type: 'matching', prompt: 'Match actions:', pairs: [
          { left: 'Wake', right: 'up' },
          { left: 'Get', right: 'dressed' },
          { left: 'Take a', right: 'shower' },
          { left: 'Go to', right: 'bed' }
        ], points: 15 },
        { id: 'p19-5', type: 'true_false', prompt: 'We say "I go to home at 5 PM."', correctAnswer: 'false', points: 10, explanation: '"Home" oldidan "to" kelmaydi: "I go home".' },
        { id: 'p19-6', type: 'translation', prompt: 'Tarjima: "Men soat yettida o\'rindan turaman."', correctAnswer: 'I get up at seven o\'clock', options: ['I get up at seven o\'clock', 'I wake seven clock', 'I am up at seven', 'Me get seven clock'], points: 10 },
        { id: 'p19-7', type: 'multiple_choice', prompt: 'What do you do with homework?', options: ['Do homework', 'Make homework', 'Eat homework', 'Play homework'], correctAnswer: 'Do homework', points: 10 },
        { id: 'p19-8', type: 'fill_blank', prompt: 'At night, I go to ___ to sleep.', correctAnswer: 'bed', points: 10 },
        { id: 'p19-9', type: 'dialogue_complete', prompt: 'A: "What do you do in the evening?" B: "I usually ___ dinner with my parents."', options: ['have', 'wake', 'sleep', 'brush'], correctAnswer: 'have', points: 10 },
        { id: 'p19-10', type: 'error_correction', prompt: 'Fix: "I eat a shower every day."', sentenceWithMistake: 'I eat a shower every day.', correctedSentence: 'I take a shower every day.', points: 10 },
        { id: 'p19-11', type: 'multiple_choice', prompt: 'Which word means putting on shoes and trousers?', options: ['Get dressed', 'Wash up', 'Get up', 'Relax'], correctAnswer: 'Get dressed', points: 10 },
        { id: 'p19-12', type: 'word_order', prompt: 'Order:', words: ['teeth', 'brush', 'my', 'I'], correctSentence: 'I brush my teeth', points: 10 },
        { id: 'p19-13', type: 'fill_blank', prompt: 'After school, I ___ home by bus.', correctAnswer: 'go', points: 10 },
        { id: 'p19-14', type: 'multiple_choice', prompt: 'Opposite of "wake up":', options: ['Fall asleep', 'Get up', 'Stand up', 'Work'], correctAnswer: 'Fall asleep', points: 10 },
        { id: 'p19-15', type: 'sentence_reorder', prompt: 'Put words in order:', words: ['dinner', 'cook', 'We', 'together'], correctSentence: 'We cook dinner together', points: 10 }
      ],
      gamification: {
        xpReward: 100,
        badgeUnlocked: 'Routine Architect',
        badgeIcon: 'Sunrise',
        streakBonus: true
      },
      finalQuiz: [
        { id: 'fq19-1', question: 'Which phrase is most natural in English?', options: ['Have breakfast', 'Eat a breakfast', 'Do breakfast', 'Take breakfast'], correctIndex: 0, explanation: 'Have breakfast.' },
        { id: 'fq19-2', question: 'What is the correct order of sequence words?', options: ['First -> Then -> After that -> Finally', 'Finally -> First -> Then', 'After that -> First -> Finally', 'Then -> First -> Then'], correctIndex: 0, explanation: 'First, Then, After that, Finally.' },
        { id: 'fq19-3', question: 'Which sentence is grammatically correct?', options: ['I go home at 6 PM.', 'I go to home at 6 PM.', 'I go at home at 6 PM.', 'I go to the home at 6 PM.'], correctIndex: 0, explanation: 'I go home.' },
        { id: 'fq19-4', question: 'What do you use to clean your teeth?', options: ['Toothbrush and toothpaste', 'Spoon and fork', 'Shampoo and comb', 'Towel and plate'], correctIndex: 0, explanation: 'Tish cho\'tkasi va tish pastasi.' },
        { id: 'fq19-5', question: 'Complete: "She ___ dressed in five minutes."', options: ['gets', 'has', 'makes', 'does'], correctIndex: 0, explanation: 'Gets dressed.' },
        { id: 'fq19-6', question: 'What does "fall asleep" mean?', options: ['Uxlab qolmoq', 'Uyg\'onmoq', 'Yiqilmoq', 'Tushlik qilmoq'], correctIndex: 0, explanation: 'Uxlab qolmoq.' },
        { id: 'fq19-7', question: 'When do people usually have lunch?', options: ['Around 12:00 - 13:30', 'At 07:00 AM', 'At 23:00 PM', 'At midnight'], correctIndex: 0, explanation: 'Peshinda (12:00 - 13:30).' },
        { id: 'fq19-8', question: 'Choose correct collocation:', options: ['Do homework', 'Make homework', 'Create homework', 'Play homework'], correctIndex: 0, explanation: 'Do homework.' },
        { id: 'fq19-9', question: 'Complete: "I ___ a bus to work every day."', options: ['catch', 'take', 'either catch or take', 'run'], correctIndex: 2, explanation: 'Catch a bus yoki take a bus — ikkalasi ham to\'g\'ri.' },
        { id: 'fq19-10', question: 'What is "routine"?', options: ['Kun tartibi', 'Dam olish kuni', 'Bayram', 'Xarid qilish'], correctIndex: 0, explanation: 'Kun tartibi.' }
      ],
      homework: {
        taskTitle: 'Dam olish kunidagi kun tartibingiz',
        instructions: 'Ish kunidan farqli ravishda yakshanba kungi erkin kun tartibingizni 6-8 ta gapda batafsil yozib bering.',
        minWords: 60,
        submissionType: 'text'
      },
      teacherReview: {
        criteria: ['Kun tartibi iboralarining boyligi', 'Ketma-ketlik bog\'lovchilaridan foydalanish', 'Vaqtlarni to\'g\'ri biriktirish'],
        aiReviewPrompt: 'Evaluate sequence of daily routine actions and vocabulary precision.'
      },
      completion: {
        minPassingScore: 75,
        unlockNextLesson: true
      }
    },

    // LESSON 20: Present Simple: Affirmative
    {
      id: 'les-a1-20',
      order: 20,
      moduleId: 'mod-a1-5',
      moduleTitle: 'MODUL 5. EVERYDAY LIFE',
      level: 'A1',
      title: '20. Present Simple: Affirmative (Oddiy hozirgi zamon: Darak)',
      description: 'Muntazam takrorlanadigan ish-harakatlar, odatlar, faktlar va 3-shaxsda fe\'lga -s/-es/-ies qo\'shilish qoidalari.',
      objectives: [
        'Present Simple zamonining qo\'llanilish vazifalarini chuqur tushunish',
        'I, you, we, they uchun fe\'l asosiy shaklda, he, she, it uchun -s/-es qo\'shilishini o\'rganish',
        '-s, -es, -ies qo\'shilish imlo qoidalari va talaffuzini (/s/, /z/, /ɪz/) farqlash'
      ],
      learningOutcomes: [
        'O\'zingiz va uchinchi shaxslar haqida hozirgi zamonda xatosiz darak gaplar tuza olasiz',
        'Umumiy tabiat qonunlari va doimiy faktlarni to\'g\'ri ifodalaysiz'
      ],
      estimatedMinutes: 45,
      videoLesson: {
        title: 'Present Simple Tense Affirmative - Rules, Examples and -s/-es Endings',
        videoUrl: 'https://www.youtube.com/embed/L9AWrJnhsRI',
        durationMinutes: 9,
        explanationUz: 'Ushbu videoda Present Simple darak shakli va fe\'llarga -s qo\'shish sirlari tushuntiriladi.',
        transcriptEn: 'We use Present Simple for habits, routines, and universal truths. With I, you, we, they, use the base verb: "I work". With he, she, it, add -s: "He works". Watch out for verbs ending in -sh, -ch, -x, -ss: add -es, like "watches" and "washes".',
        subtitlesEn: 'I live, you live, he lives, she lives, it lives, we live, they live.',
        questions: [
          { id: 'vq20-1', question: 'When do we add -s or -es to the verb?', options: ['With I and You', 'Only with He, She, It in affirmative sentences', 'In all past sentences', 'With We and They'], correctIndex: 1, explanation: 'Faqat uchinchi shaxs birlikda (He, She, It) darak gapda qo\'shiladi.' },
          { id: 'vq20-2', question: 'What is the correct third person form of "watch"?', options: ['watchs', 'watches', 'watching', 'watchies'], correctIndex: 1, explanation: '-ch bilan tugagan fe\'lga -es qo\'shiladi: watches.' }
        ]
      },
      detailedTheory: {
        summaryUz: 'Present Simple (Oddiy hozirgi zamon) — doimiy takrorlanib turadigan odatlar, qoidalar, jadvallar va ilmiy haqiqatlarni ifodalaydi.',
        rules: [
          {
            title: '1. Asosiy formula',
            rule: 'I / You / We / They + V1 (fe\'lning o\'zi)\nHe / She / It + V1 + -s / -es / -ies',
            formula: 'Subject + Verb(+s) + Object',
            explanationUz: 'I live in Tashkent. / He lives in Samarkand.\nWe speak English. / She speaks French.',
            commonMistakes: [
              'Katta xato: "He live in London." -> To\'g\'ri: "He lives in London."',
              'Xato: "I lives in Bukhara." (I bilan -s QO\'SHILMAYDI!)'
            ]
          },
          {
            title: '2. -s, -es va -ies qo\'shilish imlo qoidalari',
            rule: 'Fe\'l oxiriga qarab qo\'shimcha shakli belgilanadi.',
            formula: '1) Oddiy holatda: -s (work -> works, read -> reads)\n2) -ss, -sh, -ch, -x, -o bilan tugasa: -es (pass -> passes, wash -> washes, watch -> watches, go -> goes, do -> does)\n3) Undosh + y bilan tugasa: y -> ies (study -> studies, fly -> flies)\n4) Unli + y bo\'lsa: faqat -s (play -> plays, buy -> buys)',
            explanationUz: 'Have fe\'lining 3-shaxs shakli esa noaniq: have -> HAS bo\'ladi.'
          },
          {
            title: '3. Talaffuz qoidasi (/s/, /z/, /ɪz/)',
            rule: '- Jarangsiz tovushlardan keyin: /s/ (laughs, speaks)\n- Jarangli va unlilardan keyin: /z/ (plays, reads, lives)\n- Shovqinli hushtaksimon tovushlardan keyin: /ɪz/ (watches, washes, fixes, dances)',
            explanationUz: 'Masalan: "watches" /ˈwɒtʃɪz/ deb o\'qiladi.'
          }
        ]
      },
      explanation: `Present Simple darak shakli:
1. **I / You / We / They:**
- I play football every Saturday.
- They live in an apartment.
- We study at university.

2. **He / She / It (fe'lga -s/-es qo'shiladi):**
- He works in a hospital.
- She watches movies at night.
- My brother studies hard.
- The sun rises in the east (tabiat haqiqati).`,
      grammarRules: [
        {
          rule: 'Universal haqiqatlar va ilmiy faktlar',
          formula: 'Fact + Present Simple',
          explanationUz: 'Dunyodagi o\'zgarmas qonuniyatlar doimo Present Simpleda aytiladi.',
          examples: [
            { english: 'Water boils at 100 degrees Celsius.', uzbek: 'Suv 100 darajada qaynaydi.' },
            { english: 'The Earth goes round the Sun.', uzbek: 'Yer Quyosh atrofida aylanadi.' }
          ]
        }
      ],
      examples: [
        { id: 'ex20-1', english: 'I drink a cup of black coffee every morning.', uzbek: 'Men har kuni ertalab bir piyola qora kofe ichaman.', audioText: 'I drink a cup of black coffee every morning.' },
        { id: 'ex20-2', english: 'She works as an English teacher at a language center.', uzbek: 'U til markazida ingliz tili o\'qituvchisi bo\'lib ishlaydi.', audioText: 'She works as an English teacher at a language center.' },
        { id: 'ex20-3', english: 'My brother plays tennis twice a week.', uzbek: 'Akam haftasiga ikki marta tennis o\'ynaydi.', audioText: 'My brother plays tennis twice a week.' },
        { id: 'ex20-4', english: 'They live in a beautiful house in Bukhara.', uzbek: 'Ular Buxoroda chiroyli hovlida yashaydilar.', audioText: 'They live in a beautiful house in Bukhara.' },
        { id: 'ex20-5', english: 'He goes to school by bicycle.', uzbek: 'U maktabga velosipedda boradi.', audioText: 'He goes to school by bicycle.' },
        { id: 'ex20-6', english: 'We love spending time in nature on sunny days.', uzbek: 'Biz quyoshli kunlarda tabiat qo\'ynida vaqt o\'tkazishni yaxshi ko\'ramiz.', audioText: 'We love spending time in nature on sunny days.' },
        { id: 'ex20-7', english: 'My father drives carefully in the city.', uzbek: 'Otam shaharda ehtiyotkorlik bilan mashina haydaydi.', audioText: 'My father drives carefully in the city.' },
        { id: 'ex20-8', english: 'A doctor helps sick people.', uzbek: 'Shifokor bemor odamlarga yordam beradi.', audioText: 'A doctor helps sick people.' },
        { id: 'ex20-9', english: 'She watches documentary films every Sunday evening.', uzbek: 'U har yakshanba oqshomida hujjatli filmlarni tomosha qiladi.', audioText: 'She watches documentary films every Sunday evening.' },
        { id: 'ex20-10', english: 'Uzbek people welcome guests with warm bread and tea.', uzbek: 'O\'zbek xalqi mehmonlarni issiq non va choy bilan kutib oladi.', audioText: 'Uzbek people welcome guests with warm bread and tea.' }
      ],
      vocabulary: [
        { id: 'v20-1', word: 'live', transcription: '/lɪv/', partOfSpeech: 'verb', translation: 'yashamoq', example: 'I live in Uzbekistan.', audioText: 'live' },
        { id: 'v20-2', word: 'work', transcription: '/wɜːk/', partOfSpeech: 'verb', translation: 'ishlamoq', example: 'She works in a bank.', audioText: 'work' },
        { id: 'v20-3', word: 'study', transcription: '/ˈstʌdi/', partOfSpeech: 'verb', translation: 'o\'qimoq, tahsil olmoq', example: 'He studies medicine.', audioText: 'study' },
        { id: 'v20-4', word: 'speak', transcription: '/spiːk/', partOfSpeech: 'verb', translation: 'gapirmoq', example: 'We speak English.', audioText: 'speak' },
        { id: 'v20-5', word: 'read', transcription: '/riːd/', partOfSpeech: 'verb', translation: 'o\'qimoq (kitob)', example: 'I read books.', audioText: 'read' },
        { id: 'v20-6', word: 'write', transcription: '/raɪt/', partOfSpeech: 'verb', translation: 'yozmoq', example: 'She writes letters.', audioText: 'write' },
        { id: 'v20-7', word: 'listen', transcription: '/ˈlɪsn/', partOfSpeech: 'verb', translation: 'tinglamoq', example: 'Listen to the audio.', audioText: 'listen' },
        { id: 'v20-8', word: 'eat', transcription: '/iːt/', partOfSpeech: 'verb', translation: 'yemoq', example: 'They eat fruits.', audioText: 'eat' },
        { id: 'v20-9', word: 'drink', transcription: '/drɪŋk/', partOfSpeech: 'verb', translation: 'ichmoq', example: 'Drink green tea.', audioText: 'drink' },
        { id: 'v20-10', word: 'play', transcription: '/pleɪ/', partOfSpeech: 'verb', translation: 'o\'ynamoq', example: 'He plays football.', audioText: 'play' },
        { id: 'v20-11', word: 'watch', transcription: '/wɒtʃ/', partOfSpeech: 'verb', translation: 'tomosha qilmoq', example: 'Watch the sunset.', audioText: 'watch' },
        { id: 'v20-12', word: 'wash', transcription: '/wɒʃ/', partOfSpeech: 'verb', translation: 'yuvmoq', example: 'She washes the car.', audioText: 'wash' },
        { id: 'v20-13', word: 'drive', transcription: '/draɪv/', partOfSpeech: 'verb', translation: 'haydamoq (mashina)', example: 'He drives slowly.', audioText: 'drive' },
        { id: 'v20-14', word: 'teach', transcription: '/tiːtʃ/', partOfSpeech: 'verb', translation: 'dars bermoq, o\'rgatmoq', example: 'Mrs. Davis teaches math.', audioText: 'teach' },
        { id: 'v20-15', word: 'learn', transcription: '/lɜːn/', partOfSpeech: 'verb', translation: 'o\'rganmoq', example: 'I learn new words.', audioText: 'learn' },
        { id: 'v20-16', word: 'go', transcription: '/ɡəʊ/', partOfSpeech: 'verb', translation: 'bormoq', example: 'He goes to school.', audioText: 'go' },
        { id: 'v20-17', word: 'do', transcription: '/duː/', partOfSpeech: 'verb', translation: 'qilmoq, bajarmoq', example: 'She does her job.', audioText: 'do' },
        { id: 'v20-18', word: 'have', transcription: '/hæv/', partOfSpeech: 'verb', translation: 'bor bo\'lmoq', example: 'I have a car. He has a bike.', audioText: 'have' },
        { id: 'v20-19', word: 'like', transcription: '/laɪk/', partOfSpeech: 'verb', translation: 'yoqtirmoq', example: 'We like ice cream.', audioText: 'like' },
        { id: 'v20-20', word: 'know', transcription: '/nəʊ/', partOfSpeech: 'verb', translation: 'bilmoq', example: 'He knows the answer.', audioText: 'know' }
      ],
      listening: {
        title: 'Talking about a Best Friend',
        audioUrl: '',
        speakers: ['Aziz', 'Jasur'],
        transcript: `Aziz: Tell me about your brother, Jasur. What does he do?
Jasur: My brother Farhod is an architect. He designs beautiful modern buildings.
Aziz: Wow! Does he work in Tashkent?
Jasur: Yes, he works at a large design studio in the center. He loves his job very much. In his free time, he plays the guitar and paints landscapes.
Aziz: He sounds very creative!`,
        translationUz: `Aziz: Akang haqida aytib ber, Jasur. U nima ish qiladi?
Jasur: Akam Farhod — me'mor (arxitektor). U go'zal zamonaviy binolarni loyihalashtiradi.
Aziz: Voy, zo'r-ku! U Toshkentda ishlaydimi?
Jasur: Ha, markazdagi katta dizayn studiyasida ishlaydi. U o'z ishini juda yaxshi ko'radi. Bo'sh vaqtida esa gitara chaladi va manzaralar chizadi.
Aziz: U juda ijodkor inson ekan!`,
        questions: [
          { id: 'lq20-1', question: 'What is Farhod\'s profession?', options: ['Teacher', 'Architect', 'Doctor', 'Programmer'], correctIndex: 1, explanation: 'Farhod me\'mor (architect).' },
          { id: 'lq20-2', question: 'What does he do in his free time?', options: ['Plays guitar and paints landscapes', 'Plays video games', 'Sleeps all day', 'Drives taxi'], correctIndex: 0, explanation: 'Gitara chaladi va surat chizadi.' }
        ]
      },
      reading: {
        title: 'The Life of a Wildlife Photographer',
        content: `Elena is a passionate wildlife photographer. She lives in a small wooden cabin near a national park in Canada. Every morning, she wakes up before sunrise, grabs her heavy camera gear, and walks silently into the forest.

She observes wild animals patiently for hours. Elena respects nature deeply. When bears or deer appear, she captures magnificent high-resolution photographs without disturbing them. In the afternoon, she returns to her cabin, transfers the photos to her computer, and writes articles for international environmental magazines. Millions of readers admire her work across the globe.`,
        translationUz: `Elena — yovvoyi tabiatni suratga oluvchi ishtiyoqli fotograf. U Kanadadagi milliy bog' yaqinidagi kichik yog'och uyda yashaydi. Har kuni ertalab u quyosh chiqishidan oldin uyg'onadi, og'ir fotoapparat anjomlarini oladi va o'rmon tomon ohista qadam tashlaydi.

U soatlab sabr bilan yovvoyi hayvonlarni kuzatadi. Elena tabiatni chuqur hurmat qiladi. Ayiqlar yoki bug'ular paydo bo'lganda, ularni bezovta qilmasdan ajoyib yuqori sifatli fotosuratlar oladi. Tushdan keyin u uyiga qaytadi, suratlarni kompyuterga o'tkazadi va xalqaro ekologik jurnallar uchun maqolalar yozadi. Dunyo bo'ylab millionlab kitobxonlar uning ishiga qoyil qoladilar.`,
        vocabularyFootnotes: [
          { word: 'cabin', meaning: 'kichik yog\'och uy' },
          { word: 'magnificent', meaning: 'ulug\'vor, ajoyib' },
          { word: 'disturb', meaning: 'bezovta qilmoq' }
        ],
        comprehensionQuestions: [
          { id: 'rq20-1', question: 'Where does Elena live?', options: ['In a city hotel', 'In a wooden cabin near a national park', 'In an office', 'In a tent'], correctIndex: 1, explanation: 'Yog\'och uyda yashaydi.' },
          { id: 'rq20-2', question: 'What does she write in the afternoon?', options: ['Fiction stories', 'Articles for environmental magazines', 'Poetry', 'Code'], correctIndex: 1, explanation: 'Jurnallar uchun maqolalar yozadi.' }
        ]
      },
      speaking: {
        dialogues: [
          { speaker: 'A', text: 'Where do you work?' },
          { speaker: 'B', text: 'I work at a software company. What about you?' },
          { speaker: 'A', text: 'I study at university, and my sister works as a graphic designer.' }
        ],
        questionsAndAnswers: [
          { question: 'What does your father do?', answer: 'My father works as a civil engineer. He builds roads and bridges.' },
          { question: 'Do you speak any foreign languages?', answer: 'Yes, I speak English and Russian.' }
        ],
        pronunciationDrills: [
          'Works /wɜːks/, speaks /spiːks/ (/s/ tovushi)',
          'Plays /pleɪz/, lives /lɪvz/, reads /riːdz/ (/z/ tovushi)',
          'Watches /ˈwɒtʃɪz/, washes /ˈwɒʃɪz/, teaches /ˈtiːtʃɪz/ (/ɪz/ tovushi)'
        ],
        task: 'O\'zingiz yaxshi taniydigan bir inson (do\'stingiz yoki ota-onangiz) haqida 4 ta Present Simple darak gap ayting.'
      },
      writing: {
        prompt: 'Eng yaqin do\'stingizning odatlari va mashg\'ulotlari haqida 6-8 ta gap yozing ("He/She works/studies/likes/plays...").',
        sentenceStarters: [
          'My best friend\'s name is ...',
          'He/She lives in ...',
          'Every day, he/she ...',
          'He/She loves ...',
          'In his/her free time, he/she ...'
        ],
        modelResponse: 'My best friend is called Sardor. He lives in Tashkent with his family. He studies computer science at university. He wakes up early and plays football every weekend. He speaks English fluently and loves programming in Python. In his free time, he listens to podcasts.'
      },
      interactivePractice: [
        { id: 'p20-1', type: 'multiple_choice', prompt: 'He ___ (live) in London.', options: ['lives', 'live', 'living', 'lived'], correctAnswer: 'lives', points: 10 },
        { id: 'p20-2', type: 'multiple_choice', prompt: 'They ___ (speak) English well.', options: ['speak', 'speaks', 'speaking', 'spoken'], correctAnswer: 'speak', points: 10 },
        { id: 'p20-3', type: 'fill_blank', prompt: 'She ___ (watch) TV every evening.', correctAnswer: 'watches', points: 10 },
        { id: 'p20-4', type: 'fill_blank', prompt: 'My brother ___ (study) hard for his exams.', correctAnswer: 'studies', points: 10 },
        { id: 'p20-5', type: 'matching', prompt: 'Match base verb with he/she form:', pairs: [
          { left: 'Go', right: 'Goes' },
          { left: 'Wash', right: 'Washes' },
          { left: 'Play', right: 'Plays' },
          { left: 'Have', right: 'Has' }
        ], points: 15 },
        { id: 'p20-6', type: 'sentence_reorder', prompt: 'Put words in order:', words: ['drinks', 'tea', 'He', 'morning', 'every'], correctSentence: 'He drinks tea every morning', points: 10 },
        { id: 'p20-7', type: 'true_false', prompt: '"I works in a hospital" is correct.', correctAnswer: 'false', points: 10, explanation: 'I bilan -s qo\'shilmaydi! "I work".' },
        { id: 'p20-8', type: 'translation', prompt: 'Tarjima: "U (qiz bola) ingliz tilini o\'rganadi."', correctAnswer: 'She learns English', options: ['She learns English', 'She learn English', 'She is learn English', 'Her learns English'], points: 10 },
        { id: 'p20-9', type: 'error_correction', prompt: 'Fix mistake: "My father drive a taxi."', sentenceWithMistake: 'My father drive a taxi.', correctedSentence: 'My father drives a taxi.', points: 10 },
        { id: 'p20-10', type: 'dialogue_complete', prompt: 'A: "What does your sister do?" B: "She ___ French at school."', options: ['teaches', 'teach', 'teaching', 'teached'], correctAnswer: 'teaches', points: 10 },
        { id: 'p20-11', type: 'multiple_choice', prompt: '3rd person form of "buy":', options: ['buys', 'buyes', 'buies', 'buying'], correctAnswer: 'buys', points: 10 },
        { id: 'p20-12', type: 'fill_blank', prompt: 'The sun ___ (rise) in the east.', correctAnswer: 'rises', points: 10 },
        { id: 'p20-13', type: 'word_order', prompt: 'Order:', words: ['lives', 'Samarkand', 'in', 'She'], correctSentence: 'She lives in Samarkand', points: 10 },
        { id: 'p20-14', type: 'multiple_choice', prompt: 'Which verb ending is pronounced /ɪz/?', options: ['fixes', 'plays', 'drinks', 'speaks'], correctAnswer: 'fixes', points: 10 },
        { id: 'p20-15', type: 'multiple_choice', prompt: '3rd person singular of "do":', options: ['does', 'dos', 'doos', 'doid'], correctAnswer: 'does', points: 10 }
      ],
      gamification: {
        xpReward: 100,
        badgeUnlocked: 'Present Simple Guru',
        badgeIcon: 'Zap',
        streakBonus: true
      },
      finalQuiz: [
        { id: 'fq20-1', question: 'Choose the correct form: "She ___ to the gym on Mondays."', options: ['goes', 'go', 'going', 'is go'], correctIndex: 0, explanation: 'She bilan "goes".' },
        { id: 'fq20-2', question: '"We ___ in an office."', options: ['works', 'work', 'working', 'are work'], correctIndex: 1, explanation: 'We bilan "work".' },
        { id: 'fq20-3', question: 'What is the third person singular of "fly"?', options: ['flys', 'flies', 'flyes', 'fly'], correctIndex: 1, explanation: 'Undosh + y -> flies.' },
        { id: 'fq20-4', question: 'How is the -es ending pronounced in "kisses"?', options: ['/s/', '/z/', '/ɪz/', '/d/'], correctIndex: 2, explanation: '/ɪz/ deb talaffuz qilinadi.' },
        { id: 'fq20-5', question: 'Complete: "A cat ___ milk."', options: ['likes', 'like', 'liking', 'is like'], correctIndex: 0, explanation: 'A cat (it) -> likes.' },
        { id: 'fq20-6', question: 'Which sentence is an unchanging general truth?', options: ['Water freezes at 0 degrees.', 'I am reading a novel.', 'He went home yesterday.', 'She will call tomorrow.'], correctIndex: 0, explanation: 'Muzlash qoidasi ilmiy haqiqat.' },
        { id: 'fq20-7', question: 'Third person of "have":', options: ['haves', 'has', 'havs', 'having'], correctIndex: 1, explanation: 'have -> has.' },
        { id: 'fq20-8', question: 'Choose correct spelling:', options: ['Studies', 'Studys', 'Studyes', 'Studees'], correctIndex: 0, explanation: 'Studies.' },
        { id: 'fq20-9', question: 'Complete: "My parents ___ in the village."', options: ['live', 'lives', 'living', 'lived'], correctIndex: 0, explanation: 'My parents (ko\'plik) -> live.' },
        { id: 'fq20-10', question: 'Which verb takes -es?', options: ['Catch (catches)', 'Play (plays)', 'Open (opens)', 'Help (helps)'], correctIndex: 0, explanation: '-ch bilan tugagan: catches.' }
      ],
      homework: {
        taskTitle: 'Oila a\'zolaringizning doimiy faoliyati',
        instructions: 'Oila a\'zolaringizdan 3 kishini tanlang (ota, ona, uka/singil) va har biri haqida Present Simple zamonida 2 tadan jami 6 ta darak gap yozing.',
        minWords: 60,
        submissionType: 'text'
      },
      teacherReview: {
        criteria: ['3-shaxsda -s/-es to\'g\'ri qo\'llanishi', 'Imlo qoidalariga rioya qilinganligi', 'Lug\'at xilma-xilligi'],
        aiReviewPrompt: 'Check subject-verb agreement in 3rd person singular present simple affirmative sentences.'
      },
      completion: {
        minPassingScore: 75,
        unlockNextLesson: true
      }
    }
  ]
};
