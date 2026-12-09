import { EnglishModule } from '../../types';

export const MODULE_11: EnglishModule = {
  id: 'mod-a1-11',
  order: 11,
  title: 'MODUL 11. PAST AND FUTURE (O\'tmish va Kelajak)',
  description: 'O\'tgan zamon To Be fe\'li (Was / Were), Oddiy o\'tgan zamon to\'g\'ri fe\'llar (Regular verbs: -ed), noto\'g\'ri fe\'llar (Irregular verbs) va kelajak rejalari (Be going to).',
  finalExam: {
    id: 'exam-mod-11',
    title: 'Modul 11 Yakuniy Nazorat Testi: Past and Future Mastery',
    passingScore: 80,
    questions: [
      { id: 'm11-q1', type: 'single', prompt: 'Which form of "to be" in past tense is used with "I, He, She, It"?', options: ['were', 'was', 'did be', 'been'], correctAnswer: 1, points: 10, explanation: 'I, He, She, It bilan "was" ishlatiladi.' },
      { id: 'm11-q2', type: 'single', prompt: 'What is the past simple of the regular verb "play"?', options: ['plaied', 'played', 'playing', 'playd'], correctAnswer: 1, points: 10, explanation: 'play -> played.' },
      { id: 'm11-q3', type: 'single', prompt: 'What is the past simple of the irregular verb "go"?', options: ['goed', 'went', 'gone', 'was go'], correctAnswer: 1, points: 10, explanation: 'go -> went (V2).' },
      { id: 'm11-q4', type: 'single', prompt: 'What structure is used to express future plans and intentions?', options: ['was going to', 'be going to + base verb', 'went to', 'going for'], correctAnswer: 1, points: 10, explanation: 'am/is/are + going to + V1.' },
      { id: 'm11-q5', type: 'fill_blank', prompt: 'Where ___ you yesterday at 5 PM? (was / were)', correctAnswer: 'were', points: 10, explanation: '"you" bilan "were" ishlatiladi.' },
      { id: 'm11-q6', type: 'single', prompt: 'How do you make negative in Past Simple with regular and irregular verbs?', options: ['didn\'t + base verb (V1)', 'didn\'t + V2', 'wasn\'t + V1', 'don\'t + V2'], correctAnswer: 0, points: 10, explanation: 'didn\'t + V1 (asosiy fe\'l shakli: didn\'t go, NOT didn\'t went).' },
      { id: 'm11-q7', type: 'single', prompt: 'What is the past simple form of "buy"?', options: ['buyed', 'bought', 'brought', 'boated'], correctAnswer: 1, points: 10, explanation: 'buy -> bought.' },
      { id: 'm11-q8', type: 'single', prompt: 'Choose the correct sentence for future plan:', options: ['I am going to visit Bukhara next week.', 'I am going to visiting Bukhara.', 'I will to visit Bukhara.', 'I going to visit.'], correctAnswer: 0, points: 10, explanation: 'I am going to visit.' },
      { id: 'm11-q9', type: 'fill_blank', prompt: 'He ___ (see) an interesting movie yesterday. (Past Simple)', correctAnswer: 'saw', points: 10, explanation: 'see -> saw.' },
      { id: 'm11-q10', type: 'single', prompt: 'What auxiliary is used in Past Simple questions?', options: ['Do', 'Does', 'Did', 'Have'], correctAnswer: 2, points: 10, explanation: 'Past Simple so\'roq yordamchisi: "Did".' }
    ]
  },
  lessons: [
    // LESSON 41: Was and Were
    {
      id: 'les-a1-41',
      order: 41,
      moduleId: 'mod-a1-11',
      moduleTitle: 'MODUL 11. PAST AND FUTURE',
      level: 'A1',
      title: '41. Was and Were (To Be fe\'lining o\'tgan zamoni)',
      description: 'O\'tgan zamonda bo\'lmoq (edi / edilar): Was (I, he, she, it) va Were (you, we, they), inkor (wasn\'t, weren\'t), so\'roq va vaqt signallari (yesterday, last week, ago).',
      objectives: [
        'To be fe\'lining o\'tgan zamon shakllari: Was va Were ni shaxslarga ko\'ra xatosiz qo\'llash',
        'Inkor shakllari: Wasn\'t va Weren\'t qisqartmalarini o\'zlashtirish',
        'O\'tgan zamon vaqt ko\'rsatkichlari (yesterday, last night, two days ago, in 2020) bilan to\'g\'ri gap tuzish'
      ],
      learningOutcomes: [
        'Kecha, o\'tgan hafta yoki bolalikda qayerda va qanday holatda bo\'lganingizni bemalol aytasiz',
        'Tarixiy shaxslar va o\'tgan voqealar haqida ingliz tilida xatosiz hikoya qilasiz'
      ],
      estimatedMinutes: 45,
      videoLesson: {
        title: 'Was and Were in English - Past Simple of TO BE Explained Clearly',
        videoUrl: 'https://www.youtube.com/embed/5aLhU_m_q80',
        durationMinutes: 8,
        explanationUz: 'Ushbu videoda "am/is" ning "was"ga, "are" ning "were"ga o\'zgarishi va o\'tgan zamon vaqt signallari tushuntiriladi.',
        transcriptEn: 'Today we learn the past tense of the verb TO BE: WAS and WERE. In the present: I am, he is, they are. In the past: I was, he was, she was, it was. And for you, we, they: use WERE! Negative: wasn\'t and weren\'t. Questions: Was he at school yesterday? Were you happy?',
        subtitlesEn: 'I was, he was, she was, it was. You were, we were, they were. Yesterday, last week, ago.',
        questions: [
          { id: 'vq41-1', question: 'Which form of To Be is used with "They" in the past?', options: ['was', 'were', 'been', 'is'], correctIndex: 1, explanation: '"They" bilan "were" ishlatiladi.' },
          { id: 'vq41-2', question: 'What is the negative short form of "was not"?', options: ['wasn\'t', 'weren\'t', 'don\'t was', 'didn\'t'], correctIndex: 0, explanation: 'was not -> wasn\'t.' }
        ]
      },
      detailedTheory: {
        summaryUz: '"Was / Were" — "To Be" fe\'lining o\'tgan zamon shakli bo\'lib, o\'zbek tiliga "...edi / edilar" deb tarjima qilinadi.',
        rules: [
          {
            title: '1. Darak shakli',
            rule: '- I / He / She / It + WAS (birlikda)\n- You / We / They + WERE (ko\'plikda va "You" bilan)',
            formula: 'Subject + was/were + Complement',
            explanationUz: 'I was at home yesterday. (Kecha uyda edim.)\nThey were very tired last night. (Ular kecha kechqurun juda charchagan edilar.)',
            commonMistakes: [
              'Xato: "You was there." -> To\'g\'ri: "You were there." (You bilan doimo were ishlatiladi!).',
              'Xato: "We was happy." -> To\'g\'ri: "We were happy."'
            ]
          },
          {
            title: '2. Inkor shakli',
            rule: 'was not = wasn\'t (/ˈwɒznt/)\nwere not = weren\'t (/wɜːnt/)',
            formula: 'Subject + wasn\'t / weren\'t + Complement',
            explanationUz: 'He wasn\'t at the meeting. / We weren\'t late.'
          },
          {
            title: '3. So\'roq shakli',
            rule: 'Was / Were egadan oldinga o\'tadi.',
            formula: 'Was/Were + Subject + Complement? -> Yes, I was. / No, they weren\'t.',
            explanationUz: '"Were you at university yesterday?" — "Yes, I was." / "No, I wasn\'t."'
          },
          {
            title: '4. O\'tgan zamon vaqt ko\'rsatkichlari (Past Time Markers)',
            rule: '- yesterday (kecha), yesterday morning/afternoon\n- last night / last week / last month / last year (o\'tgan...)\n- ... ago (avval): two days ago (2 kun oldin), ten years ago (10 yil avval)\n- in 2015, in the 20th century',
            explanationUz: 'Bu so\'zlar gap oxirida yoki boshida keladi.'
          }
        ]
      },
      explanation: `Was va Were qoidalari:
1. **Darak:**
- I was born in 2002.
- She was very polite.
- We were at the concert last night.
- The weather was warm and sunny yesterday.

2. **Inkor:**
- I wasn't at school yesterday.
- He wasn't hungry.
- They weren't in Tashkent last week.

3. **So'roq:**
- Were you at home yesterday evening? -> Yes, I was. / No, I wasn't.
- Was the movie interesting? -> Yes, it was. / No, it wasn't.`,
      grammarRules: [
        {
          rule: '"There was / There were" (Mavjudlikning o\'tgan zamoni)',
          formula: 'There was a + singular noun (There was a cinema here in 1990)\nThere were + plural nouns (There were many trees)',
          explanationUz: 'O\'tgan zamonda biror joyda biror narsa bor bo\'lganini aytishda ishlatiladi.',
          examples: [
            { english: 'There was a huge crowd at the stadium.', uzbek: 'Stadionda ulkan olomon bor edi.' }
          ]
        }
      ],
      examples: [
        { id: 'ex41-1', english: 'I was born in Samarkand twenty-two years ago.', uzbek: 'Men yigirma ikki yil avval Samarqandda tug\'ilgan edim.', audioText: 'I was born in Samarkand twenty-two years ago.' },
        { id: 'ex41-2', english: 'Where were you yesterday at three o\'clock in the afternoon?', uzbek: 'Kecha tushdan keyin soat uchda qayerda edingiz?', audioText: 'Where were you yesterday at three o\'clock in the afternoon?' },
        { id: 'ex41-3', english: 'I was at the central library studying for my final exams.', uzbek: 'Men markaziy kutubxonada yakuniy imtihonlarimga tayyorlanayotgan edim.', audioText: 'I was at the central library studying for my final exams.' },
        { id: 'ex41-4', english: 'The weather was surprisingly warm and sunny last weekend.', uzbek: 'O\'tgan dam olish kunlari ob-havo kutilmaganda iliq va quyoshli bo\'ldi.', audioText: 'The weather was surprisingly warm and sunny last weekend.' },
        { id: 'ex41-5', english: 'My grandparents were school teachers for over forty years.', uzbek: 'Bobo-buvim qirq yildan ortiq maktab o\'qituvchilari bo\'lgan edilar.', audioText: 'My grandparents were school teachers for over forty years.' },
        { id: 'ex41-6', english: 'He wasn\'t at the meeting because his flight was delayed.', uzbek: 'U yig\'ilishda emas edi, chunki uning reysi kechiktirilgan edi.', audioText: 'He wasn\'t at the meeting because his flight was delayed.' },
        { id: 'ex41-7', english: 'Were they happy with their test results? — Yes, they were thrilled!', uzbek: 'Ular test natijalaridan xursand bo\'lishdimi? — Ha, juda mamnun edilar!', audioText: 'Were they happy with their test results? Yes, they were thrilled!' },
        { id: 'ex41-8', english: 'We weren\'t late for the train; we arrived twenty minutes early.', uzbek: 'Biz poyezdga kechikmadik; yigirma daqiqa erta yetib bordik.', audioText: 'We weren\'t late for the train; we arrived twenty minutes early.' },
        { id: 'ex41-9', english: 'There was an ancient fortress in this valley hundreds of years ago.', uzbek: 'Yuzlab yillar avval bu vodiyda qadimiy qal\'a bor edi.', audioText: 'There was an ancient fortress in this valley hundreds of years ago.' },
        { id: 'ex41-10', english: 'Why were you so quiet during the discussion?', uzbek: 'Nima uchun muhokama paytida bunchalik jim edingiz?', audioText: 'Why were you so quiet during the discussion?' }
      ],
      vocabulary: [
        { id: 'v41-1', word: 'was', transcription: '/wɒz/', partOfSpeech: 'verb', translation: 'edi (birlikda)', example: 'I was happy.', audioText: 'was' },
        { id: 'v41-2', word: 'were', transcription: '/wɜː/', partOfSpeech: 'verb', translation: 'edilar, edingiz (ko\'plikda)', example: 'We were students.', audioText: 'were' },
        { id: 'v41-3', word: 'wasn\'t', transcription: '/ˈwɒznt/', partOfSpeech: 'contraction', translation: 'emas edi (was not)', example: 'He wasn\'t late.', audioText: 'wasn\'t' },
        { id: 'v41-4', word: 'weren\'t', transcription: '/wɜːnt/', partOfSpeech: 'contraction', translation: 'emas edilar (were not)', example: 'They weren\'t there.', audioText: 'weren\'t' },
        { id: 'v41-5', word: 'yesterday', transcription: '/ˈjestədeɪ/', partOfSpeech: 'adverb', translation: 'kecha', example: 'Yesterday morning.', audioText: 'yesterday' },
        { id: 'v41-6', word: 'last night', transcription: '/lɑːst naɪt/', partOfSpeech: 'phrase', translation: 'kecha kechqurun', example: 'At home last night.', audioText: 'last night' },
        { id: 'v41-7', word: 'last week', transcription: '/lɑːst wiːk/', partOfSpeech: 'phrase', translation: 'o\'tgan hafta', example: 'In London last week.', audioText: 'last week' },
        { id: 'v41-8', word: 'last year', transcription: '/lɑːst jɪə/', partOfSpeech: 'phrase', translation: 'o\'tgan yil', example: 'We visited Paris last year.', audioText: 'last year' },
        { id: 'v41-9', word: 'ago', transcription: '/əˈɡəʊ/', partOfSpeech: 'adverb', translation: 'avval, oldin', example: 'Three days ago.', audioText: 'ago' },
        { id: 'v41-10', word: 'born', transcription: '/bɔːn/', partOfSpeech: 'adjective', translation: 'tug\'ilgan', example: 'I was born in May.', audioText: 'born' },
        { id: 'v41-11', word: 'there was', transcription: '/ðeə wɒz/', partOfSpeech: 'phrase', translation: 'bor edi (birlikda)', example: 'There was a tree.', audioText: 'there was' },
        { id: 'v41-12', word: 'there were', transcription: '/ðeə wɜː/', partOfSpeech: 'phrase', translation: 'bor edi (ko\'plikda)', example: 'There were books.', audioText: 'there were' },
        { id: 'v41-13', word: 'past', transcription: '/pɑːst/', partOfSpeech: 'noun', translation: 'o\'tmish', example: 'In the past.', audioText: 'past' },
        { id: 'v41-14', word: 'history', transcription: '/ˈhɪstri/', partOfSpeech: 'noun', translation: 'tarix', example: 'Ancient history.', audioText: 'history' },
        { id: 'v41-15', word: 'childhood', transcription: '/ˈtʃaɪldhʊd/', partOfSpeech: 'noun', translation: 'bolalik', example: 'In my childhood.', audioText: 'childhood' },
        { id: 'v41-16', word: 'young', transcription: '/jʌŋ/', partOfSpeech: 'adjective', translation: 'yosh', example: 'When I was young.', audioText: 'young' },
        { id: 'v41-17', word: 'tired', transcription: '/ˈtaɪəd/', partOfSpeech: 'adjective', translation: 'charchagan', example: 'I was very tired.', audioText: 'tired' },
        { id: 'v41-18', word: 'busy', transcription: '/ˈbɪzi/', partOfSpeech: 'adjective', translation: 'band', example: 'She was busy.', audioText: 'busy' },
        { id: 'v41-19', word: 'late', transcription: '/leɪt/', partOfSpeech: 'adjective', translation: 'kechikkan', example: 'He wasn\'t late.', audioText: 'late' },
        { id: 'v41-20', word: 'famous', transcription: '/ˈfeɪməs/', partOfSpeech: 'adjective', translation: 'mashhur', example: 'He was a famous scientist.', audioText: 'famous' }
      ],
      listening: {
        title: 'Where Were You Last Weekend?',
        audioUrl: '',
        speakers: ['Rustam', 'Dilshod'],
        transcript: `Rustam: Hi Dilshod! I called you on Saturday afternoon, but your phone was switched off. Where were you?
Dilshod: Hi Rustam! I was in the Chimgan mountains with my cousins.
Rustam: Wow! How was the weather up there?
Dilshod: It was wonderful! It was sunny, crisp, and fresh. There were a lot of tourists from different countries.
Rustam: Was your brother with you?
Dilshod: No, he wasn\'t. He was at home because he had to prepare for his university entrance examination.`,
        translationUz: `Rustam: Salom Dilshod! Shanba kuni tushdan keyin senga qo'ng'iroq qiluvdim, ammo telefoning o'chiq edi. Qayerda eding?
Dilshod: Salom Rustam! Amakivachchalarim bilan Chimyon tog'larida edim.
Rustam: Voy zo'r-ku! U yerda ob-havo qanday bo'ldi?
Dilshod: Ajoyib edi! Quyoshli, tiniq va toza havo edi. Turli mamlakatlardan ko'plab sayyohlar bor edi.
Rustam: Akang ham sen bilan edimi?
Dilshod: Yo'q, u bormadi. U universitetga kirish imtihonlariga tayyorlanishi kerak bo'lgani uchun uyda edi.`,
        questions: [
          { id: 'lq41-1', question: 'Where was Dilshod on Saturday?', options: ['At home', 'In the Chimgan mountains with cousins', 'At university', 'At the cinema'], correctIndex: 1, explanation: 'Chimyon tog\'larida edi.' },
          { id: 'lq41-2', question: 'Why wasn\'t his brother with him?', options: ['He was ill', 'He was preparing for university exams at home', 'He was asleep', 'He lost his ticket'], correctIndex: 1, explanation: 'Imtihonga tayyorlanayotgan edi.' }
        ]
      },
      reading: {
        title: 'Mirzo Ulugh Beg: The Royal Astronomer of Samarkand',
        content: `Mirzo Ulugh Beg was one of the most brilliant Renaissance intellects in medieval Islamic civilization. Born in 1394, he was the grandson of the renowned conqueror Amir Timur.

Unlike his warlike ancestors, Ulugh Beg was primarily a dedicated scholar, mathematician, and astronomer. In 1420, he built a magnificent madrasah on Registan Square where mathematics and astronomy were taught by premier academics. Soon after, he constructed a monumental cylindrical observatory on the hills of Samarkand.

Equipped with a giant meridian sextant, Ulugh Beg mapped the precise coordinates of 1,018 stars with remarkable mathematical accuracy, hundreds of years before European telescopes were invented. His famous star catalog, "Zij-i Sultani", was celebrated throughout European universities and astronomical societies for centuries.`,
        translationUz: `Mirzo Ulug'bek o'rta asrlar islom sivilizatsiyasining eng yorqin Uyg'onish davri mutafakkirlaridan biri edi. 1394-yilda tug'ilgan u mashhur sohibqiron Amir Temurning sevimli nabirasi edi.

O'zining jangovar ajdodlaridan farqli o'laroq, Ulug'bek eng avvalo fidoyi olim, matematik va astronom edi. 1420-yilda u Registon maydonida yetakchi olimlar tomonidan matematika va astronomiya o'qitiladigan muhtasham madrasa qurdirdi. Ko'p o'tmay, u Samarqand tepaliklarida ulkan silindrsimon rasadxona barpo etdi.

Katta sekstant asbobi bilan jihozlangan Ulug'bek Yevropa teleskoplari ixtiro qilinishidan yuzlab yillar oldin 1018 ta yulduzning aniq koordinatalarini matematik aniqlik bilan xaritalashtirdi. Uning mashhur "Ziji Jadidi Ko'ragoniy" yulduzlar jadvali asrlar davomida Yevropa universitetlari va astronomiya jamiyatlarida e'tirof etildi.`,
        vocabularyFootnotes: [
          { word: 'astronomer', meaning: 'falakiyotshunos, astronom' },
          { word: 'observatory', meaning: 'rasadxona' },
          { word: 'accuracy', meaning: 'aniqlik' }
        ],
        comprehensionQuestions: [
          { id: 'rq41-1', question: 'When was Mirzo Ulugh Beg born?', options: ['In 1394', 'In 1420', 'In 1500', 'In 1200'], correctIndex: 0, explanation: '1394-yilda tug\'ilgan.' },
          { id: 'rq41-2', question: 'How many stars did Ulugh Beg map in his star catalog?', options: ['500 stars', '1,018 stars', '10,000 stars', '100 stars'], correctIndex: 1, explanation: '1018 ta yulduz koordinatasi.' }
        ]
      },
      speaking: {
        dialogues: [
          { speaker: 'A', text: 'Were you at home yesterday evening?' },
          { speaker: 'B', text: 'No, I wasn\'t. I was at the cinema with my friends.' },
          { speaker: 'A', text: 'Was the movie good?' },
          { speaker: 'B', text: 'Yes, it was incredible! The special effects were stunning.' }
        ],
        questionsAndAnswers: [
          { question: 'Where were you born?', answer: 'I was born in Tashkent in 2003.' },
          { question: 'What was your favourite subject at school?', answer: 'My favourite subject was history because I loved ancient stories.' }
        ],
        pronunciationDrills: [
          'Was /wɒz/ (kuchsiz: /wəz/)',
          'Were /wɜː/ (kuchsiz: /wə/)',
          'Wasn\'t /ˈwɒznt/, Weren\'t /wɜːnt/'
        ],
        task: 'O\'tgan dam olish kunida qayerda bo\'lganingiz va ob-havo qanday bo\'lgani haqida was/were yordamida 4 ta gap ayting.'
      },
      writing: {
        prompt: 'O\'tgan yakshanba kuningiz haqida 5-7 ta gap yozing ("I was at...", "The weather was...", "My friends were...", "It wasn\'t...").',
        sentenceStarters: [
          'Last Sunday was a wonderful day.',
          'In the morning, I was at ...',
          'The weather was ...',
          'My parents were ...',
          'In the evening, we were ...'
        ],
        modelResponse: 'Last Sunday was a very peaceful day for me. In the morning, I was at home resting and reading a book. The weather was sunny and warm outside. At two o\'clock, my cousins were at our house for lunch. The food was delicious. In the evening, I wasn\'t tired, so I prepared my study plan for the week.'
      },
      interactivePractice: [
        { id: 'p41-1', type: 'multiple_choice', prompt: 'I ___ (was / were) at home yesterday.', options: ['was', 'were', 'been', 'is'], correctAnswer: 'was', points: 10 },
        { id: 'p41-2', type: 'multiple_choice', prompt: 'They ___ (was / were) very happy.', options: ['were', 'was', 'are', 'be'], correctAnswer: 'were', points: 10 },
        { id: 'p41-3', type: 'fill_blank', prompt: 'Where ___ you yesterday? (was / were)', correctAnswer: 'were', points: 10 },
        { id: 'p41-4', type: 'matching', prompt: 'Match subjects with was/were:', pairs: [
          { left: 'I / He / She / It', right: 'was' },
          { left: 'You / We / They', right: 'were' },
          { left: 'The students', right: 'were' },
          { left: 'The weather', right: 'was' }
        ], points: 15 },
        { id: 'p41-5', type: 'sentence_reorder', prompt: 'Put words in order:', words: ['yesterday', 'was', 'at', 'home', 'She'], correctSentence: 'She was at home yesterday', points: 10 },
        { id: 'p41-6', type: 'true_false', prompt: 'Sentence "You was at school" is correct English.', correctAnswer: 'false', points: 10, explanation: '"You were at school" to\'g\'ri, you bilan was xato!' },
        { id: 'p41-7', type: 'translation', prompt: 'Tarjima: "Kecha biz kinoteatrda edik."', correctAnswer: 'We were at the cinema yesterday', options: ['We were at the cinema yesterday', 'We was at cinema yesterday', 'We are cinema yesterday', 'We did cinema yesterday'], points: 10 },
        { id: 'p41-8', type: 'error_correction', prompt: 'Fix: "He wasn\'t at home, he were at work."', sentenceWithMistake: 'He wasn\'t at home, he were at work.', correctedSentence: 'He wasn\'t at home, he was at work.', points: 10 },
        { id: 'p41-9', type: 'multiple_choice', prompt: 'Short form of "were not":', options: ['weren\'t', 'wasn\'t', 'didn\'t', 'aren\'t'], correctAnswer: 'weren\'t', points: 10 },
        { id: 'p41-10', type: 'dialogue_complete', prompt: 'A: "Was the exam difficult?" B: "No, it ___ easy."', options: ['was', 'were', 'is', 'did'], correctAnswer: 'was', points: 10 },
        { id: 'p41-11', type: 'fill_blank', prompt: 'I was ___ in 2004. (tug\'ilgan)', correctAnswer: 'born', points: 10 },
        { id: 'p41-12', type: 'word_order', prompt: 'Order words:', words: ['tired', 'very', 'were', 'They'], correctSentence: 'They were very tired', points: 10 },
        { id: 'p41-13', type: 'multiple_choice', prompt: 'Which sentence has a past time marker?', options: ['I was in Bukhara two weeks ago.', 'I am in Bukhara now.', 'I go to Bukhara.', 'I like Bukhara.'], correctAnswer: 'I was in Bukhara two weeks ago.', points: 10 },
        { id: 'p41-14', type: 'fill_blank', prompt: 'There ___ (was / were) twenty people at the party.', correctAnswer: 'were', points: 10 },
        { id: 'p41-15', type: 'multiple_choice', prompt: 'Pronunciation of "weren\'t":', options: ['/wɜːnt/ (one syllable)', '/wer-ent/ (two syllables)', '/wa-rent/', '/wɪənt/'], correctAnswer: '/wɜːnt/ (one syllable)', points: 10 }
      ],
      gamification: {
        xpReward: 100,
        badgeUnlocked: 'Time Traveller',
        badgeIcon: 'History',
        streakBonus: true
      },
      finalQuiz: [
        { id: 'fq41-1', question: 'Which form is used with "She" in Past Simple of to be?', options: ['was', 'were', 'is', 'did'], correctIndex: 0, explanation: 'She was.' },
        { id: 'fq41-2', question: 'Which form is used with "You"?', options: ['were', 'was', 'is', 'be'], correctIndex: 0, explanation: 'You were.' },
        { id: 'fq41-3', question: '"Was he at the library?" — "No, he ___."', options: ['wasn\'t', 'weren\'t', 'didn\'t', 'isn\'t'], correctIndex: 0, explanation: 'No, he wasn\'t.' },
        { id: 'fq41-4', question: 'What is the past time marker meaning 24 hours earlier?', options: ['Yesterday', 'Tomorrow', 'Today', 'Now'], correctIndex: 0, explanation: 'Yesterday.' },
        { id: 'fq41-5', question: 'Complete: "There ___ a big festival in the city last month."', options: ['was', 'were', 'is', 'are'], correctIndex: 0, explanation: 'There was a big festival.' },
        { id: 'fq41-6', question: 'How is "weren\'t" pronounced?', options: ['/wɜːnt/', '/we-rent/', '/wer-not/', '/wɪənt/'], correctIndex: 0, explanation: '/wɜːnt/.' },
        { id: 'fq41-7', question: 'Complete: "We ___ in London three years ago."', options: ['were', 'was', 'are', 'been'], correctIndex: 0, explanation: 'We were.' },
        { id: 'fq41-8', question: 'Question form: "They were in Paris" ->', options: ['Were they in Paris?', 'Did they were in Paris?', 'Was they in Paris?', 'Are they were in Paris?'], correctIndex: 0, explanation: 'Were they in Paris?' },
        { id: 'fq41-9', question: 'What does "two years ago" mean?', options: ['Ikki yil avval', 'Ikki yildan keyin', 'Ikki yil davomida', 'Har ikki yilda'], correctIndex: 0, explanation: '2 yil oldin.' },
        { id: 'fq41-10', question: 'Choose the correct sentence:', options: ['The weather was sunny yesterday.', 'The weather were sunny yesterday.', 'The weather did sunny yesterday.', 'The weather is sunny yesterday.'], correctIndex: 0, explanation: 'The weather was sunny yesterday.' }
      ],
      homework: {
        taskTitle: 'O\'tgan bolaligim xotirasi',
        instructions: 'Bolaligingizda (When I was a child...) qanday o\'quvchi bo\'lganingiz, sevimli o\'yinchog\'ingiz yoki maktabingiz haqida was/were yordamida 6-8 ta gap yozing.',
        minWords: 60,
        submissionType: 'text'
      },
      teacherReview: {
        criteria: ['Was va were to\'g\'ri moslashtirilishi', 'O\'tgan zamon signallari (ago, yesterday, last)', 'Inkor shakllar aniqligi'],
        aiReviewPrompt: 'Verify subject agreement with was/were and accurate past time expressions.'
      },
      completion: {
        minPassingScore: 75,
        unlockNextLesson: true
      }
    },

    // LESSON 42: Past Simple: Regular Verbs
    {
      id: 'les-a1-42',
      order: 42,
      moduleId: 'mod-a1-11',
      moduleTitle: 'MODUL 11. PAST AND FUTURE',
      level: 'A1',
      title: '42. Past Simple: Regular Verbs (To\'g\'ri fe\'llar)',
      description: 'Oddiy o\'tgan zamon to\'g\'ri fe\'llari: -ed qo\'shish qoidalari, talaffuz sirlari (/t/, /d/, /ɪd/), inkor (didn\'t + V1) va so\'roq (Did + Subject + V1).',
      objectives: [
        'To\'g\'ri fe\'llarga -ed qo\'shish imlo qoidalarini (played, watched, studied, stopped) o\'rganish',
        '-ed qo\'shimchasining 3 xil talaffuzini (/t/, /d/, /ɪd/) mukammal farqlash',
        'Past Simple inkor (didn\'t) va so\'roq (Did) shakllarida asosiy fe\'lning -ed siz qolishini o\'zlashtirish'
      ],
      learningOutcomes: [
        'Kecha va o\'tmishda bajargan ishlaringiz haqida to\'g\'ri fe\'llar bilan xatosiz hikoya qilasiz',
        '-ed qo\'shimchasini chet elliklar kabi to\'g\'ri talaffuz qilib nutqingizni boyitasiz'
      ],
      estimatedMinutes: 45,
      videoLesson: {
        title: 'Past Simple Regular Verbs: -ED Ending Pronunciation and Spelling Rules',
        videoUrl: 'https://www.youtube.com/embed/j32SurxnE4s',
        durationMinutes: 9,
        explanationUz: 'Ushbu videoda -ed qo\'shilishi va uning 3 xil talaffuz siri (/t/, /d/, /ɪd/) batafsil yoritilgan.',
        transcriptEn: 'Regular verbs form the past tense by adding -ED: play becomes played, watch becomes watched. But listen to the sounds! After T and D, pronounce /ɪd/: wanted, needed. After voiceless sounds like P, K, SH, CH, pronounce /t/: watched, washed. After vowels and voiced sounds, pronounce /d/: played, lived. Negative: didn\'t watch! Question: Did you watch?',
        subtitlesEn: 'Play -> played, watch -> watched, want -> wanted. /t/, /d/, /ɪd/.',
        questions: [
          { id: 'vq42-1', question: 'When is the -ed ending pronounced as an extra syllable /ɪd/?', options: ['After T and D sounds (e.g. wanted, visited)', 'After all vowels', 'Never', 'Only after S'], correctIndex: 0, explanation: 'Faqat T va D tovushlaridan keyin /ɪd/ deb o\'qiladi (wanted, decided).' },
          { id: 'vq42-2', question: 'What happens to the verb after "didn\'t" in negative sentences?', options: ['It returns to base form (V1 without -ed)', 'It keeps the -ed', 'It changes to -ing', 'It doubles'], correctIndex: 0, explanation: 'didn\'t dan keyin fe\'l sof asosiy shaklda (V1) turadi: didn\'t watch.' }
        ]
      },
      detailedTheory: {
        summaryUz: 'Past Simple zamonida to\'g\'ri fe\'llar (Regular Verbs) o\'z negiziga -ed qo\'shimchasini olish orqali yasaladi.',
        rules: [
          {
            title: '1. -ed qo\'shish imlo qoidalari',
            rule: '1) Oddiy holatda: + ed (work -> worked, clean -> cleaned)\n2) -e bilan tugasa: faqat + d (live -> lived, dance -> danced)\n3) Undosh + y bilan tugasa: y -> ied (study -> studied, carry -> carried)\n4) Unli + y bo\'lsa: faqat + ed (play -> played, stay -> stayed)\n5) Bir bo\'g\'inli qisqa unli + undosh bilan tugasa: oxirgi harf ikkilanadi (stop -> stopped, plan -> planned)',
            explanationUz: 'Barcha shaxslar (I, you, he, she, it, we, they) uchun bir xil -ed qo\'shiladi.'
          },
          {
            title: '2. -ed ning 3 xil talaffuzi (/t/, /d/, /ɪd/)',
            rule: '- /ɪd/ (alohida bo\'g\'in): T yoki D tovushidan keyin (wanted, started, needed, visited, decided)\n- /t/ (qattiq): Jarangsiz tovushlardan keyin: /p/, /k/, /s/, /ʃ/, /tʃ/, /f/ (watched, washed, stopped, looked, danced, laughed)\n- /d/ (yumshoq): Jarangli va unlilardan keyin (played, lived, opened, cleaned, rained)',
            commonMistakes: [
              'O\'quvchilar hamma -ed larni "ed" deb o\'qishadi (masalan: "vached", "pleyed"). Bu katta xato! Faqat wanted va needed da /ɪd/ eshitiladi, watched da esa /wɒtʃt/ aytiladi.'
            ]
          },
          {
            title: '3. Inkor va so\'roq shakllari (DID yordamchisi)',
            rule: 'Inkor: Subject + DIDN\'T + V1 (asosiy fe\'l)\nSo\'roq: DID + Subject + V1?',
            formula: 'I didn\'t play (played EMAS!) / Did you play? (Did you played EMAS!)',
            explanationUz: 'Did o\'tmish yukini o\'ziga olgani uchun asosiy fe\'ldan -ed tushib qoladi.'
          }
        ]
      },
      explanation: `Past Simple to'g'ri fe'llar:
- I **worked** yesterday. (Kecha ishladim)
- She **watched** a documentary. (U hujjatli film ko'rdi)
- They **visited** Samarkand last month. (Ular o'tgan oy Samarqandga bordilar)

Inkor:
- I **didn't work** yesterday.
- She **didn't watch** TV.
- They **didn't visit** the museum.

So'roq:
- **Did you study** English last night? -> Yes, I did. / No, I didn't.
- **Did they arrive** on time? -> Yes, they did. / No, they didn't.`,
      grammarRules: [
        {
          rule: 'Did kelganda asosiy fe\'l toza (infinitive) bo\'ladi',
          formula: 'Did + subject + base verb / didn\'t + base verb',
          explanationUz: 'O\'tgan zamon inkor va so\'roq gaplarida asosiy fe\'lga hech qachon -ed qo\'shilmaydi.',
          examples: [
            { english: 'Did you lock the door? — Yes, I locked it.', uzbek: 'Eshikni qulfladingizmi? — Ha, qulfladim.' }
          ]
        }
      ],
      examples: [
        { id: 'ex42-1', english: 'Yesterday I worked on my research paper for five hours.', uzbek: 'Kecha men ilmiy ishim ustida besh soat ishladim.', audioText: 'Yesterday I worked on my research paper for five hours.' },
        { id: 'ex42-2', english: 'She watched an inspiring English film on Friday evening.', uzbek: 'U juma oqshomida ilhomlantiruvchi inglizcha film tomosha qildi.', audioText: 'She watched an inspiring English film on Friday evening.' },
        { id: 'ex42-3', english: 'We visited the ancient Ark of Bukhara last summer.', uzbek: 'Biz o\'tgan yozda Buxoroning qadimiy Ark qal\'asini ziyorat qildik.', audioText: 'We visited the ancient Ark of Bukhara last summer.' },
        { id: 'ex42-4', english: 'He studied medicine at university and graduated with honors.', uzbek: 'U universitetda tibbiyotni o\'rgandi va a\'lo baholar bilan bitirdi.', audioText: 'He studied medicine at university and graduated with honors.' },
        { id: 'ex42-5', english: 'It rained heavily in the valley all afternoon.', uzbek: 'Tushdan keyin butun vodiyda kuchli yomg\'ir yog\'di.', audioText: 'It rained heavily in the valley all afternoon.' },
        { id: 'ex42-6', english: 'I didn\'t play video games yesterday; I helped my parents.', uzbek: 'Kecha video o\'yinlar o\'ynamadim; ota-onamga yordam berdim.', audioText: 'I didn\'t play video games yesterday; I helped my parents.' },
        { id: 'ex42-7', english: 'Did you clean your room before going out with friends?', uzbek: 'Do\'stlaringiz bilan ko\'chaga chiqishdan oldin xonangizni tozaladingizmi?', audioText: 'Did you clean your room before going out with friends?' },
        { id: 'ex42-8', english: 'The bus stopped right in front of the shopping mall.', uzbek: 'Avtobus savdo markazining roppa-rosa oldida to\'xtadi.', audioText: 'The bus stopped right in front of the shopping mall.' },
        { id: 'ex42-9', english: 'They lived in London for five years before returning to Tashkent.', uzbek: 'Ular Toshkentga qaytishdan oldin Londonda besh yil yashashdi.', audioText: 'They lived in London for five years before returning to Tashkent.' },
        { id: 'ex42-10', english: 'She invited all her university classmates to her birthday party.', uzbek: 'U barcha universitetdoshlarini o\'zining tug\'ilgan kun kechasiga taklif qildi.', audioText: 'She invited all her university classmates to her birthday party.' }
      ],
      vocabulary: [
        { id: 'v42-1', word: 'worked', transcription: '/wɜːkt/', partOfSpeech: 'verb (past)', translation: 'ishladi (/t/ talaffuz)', example: 'I worked hard.', audioText: 'worked' },
        { id: 'v42-2', word: 'played', transcription: '/pleɪd/', partOfSpeech: 'verb (past)', translation: 'o\'ynadi (/d/ talaffuz)', example: 'Played football.', audioText: 'played' },
        { id: 'v42-3', word: 'watched', transcription: '/wɒtʃt/', partOfSpeech: 'verb (past)', translation: 'tomosha qildi (/t/)', example: 'Watched TV.', audioText: 'watched' },
        { id: 'v42-4', word: 'cleaned', transcription: '/kliːnd/', partOfSpeech: 'verb (past)', translation: 'tozaladi (/d/)', example: 'Cleaned the room.', audioText: 'cleaned' },
        { id: 'v42-5', word: 'visited', transcription: '/ˈvɪzɪtɪd/', partOfSpeech: 'verb (past)', translation: 'ziyorat qildi (/ɪd/)', example: 'Visited grandparents.', audioText: 'visited' },
        { id: 'v42-6', word: 'wanted', transcription: '/ˈwɒntɪd/', partOfSpeech: 'verb (past)', translation: 'xohladi (/ɪd/)', example: 'Wanted some water.', audioText: 'wanted' },
        { id: 'v42-7', word: 'needed', transcription: '/ˈniːdɪd/', partOfSpeech: 'verb (past)', translation: 'kerak edi (/ɪd/)', example: 'Needed help.', audioText: 'needed' },
        { id: 'v42-8', word: 'decided', transcription: '/dɪˈsaɪdɪd/', partOfSpeech: 'verb (past)', translation: 'qaror qildi (/ɪd/)', example: 'Decided to stay.', audioText: 'decided' },
        { id: 'v42-9', word: 'studied', transcription: '/ˈstʌdid/', partOfSpeech: 'verb (past)', translation: 'o\'rgandi, tahsil oldi', example: 'Studied English.', audioText: 'studied' },
        { id: 'v42-10', word: 'stopped', transcription: '/stɒpt/', partOfSpeech: 'verb (past)', translation: 'to\'xtadi (/t/)', example: 'The car stopped.', audioText: 'stopped' },
        { id: 'v42-11', word: 'lived', transcription: '/lɪvd/', partOfSpeech: 'verb (past)', translation: 'yashadi (/d/)', example: 'Lived in Bukhara.', audioText: 'lived' },
        { id: 'v42-12', word: 'cooked', transcription: '/kʊkt/', partOfSpeech: 'verb (past)', translation: 'pishirdi (/t/)', example: 'Cooked delicious soup.', audioText: 'cooked' },
        { id: 'v42-13', word: 'opened', transcription: '/ˈəʊpənd/', partOfSpeech: 'verb (past)', translation: 'ochdi (/d/)', example: 'Opened the parcel.', audioText: 'opened' },
        { id: 'v42-14', word: 'closed', transcription: '/kləʊzd/', partOfSpeech: 'verb (past)', translation: 'yopdi (/d/)', example: 'Closed the window.', audioText: 'closed' },
        { id: 'v42-15', word: 'called', transcription: '/kɔːld/', partOfSpeech: 'verb (past)', translation: 'qo\'ng\'iroq qildi (/d/)', example: 'Called my mother.', audioText: 'called' },
        { id: 'v42-16', word: 'helped', transcription: '/helpt/', partOfSpeech: 'verb (past)', translation: 'yordam berdi (/t/)', example: 'Helped the elder.', audioText: 'helped' },
        { id: 'v42-17', word: 'invited', transcription: '/ɪnˈvaɪtɪd/', partOfSpeech: 'verb (past)', translation: 'taklif qildi (/ɪd/)', example: 'Invited friends.', audioText: 'invited' },
        { id: 'v42-18', word: 'started', transcription: '/ˈstɑːtɪd/', partOfSpeech: 'verb (past)', translation: 'boshladi (/ɪd/)', example: 'Started the engine.', audioText: 'started' },
        { id: 'v42-19', word: 'finished', transcription: '/ˈfɪnɪʃt/', partOfSpeech: 'verb (past)', translation: 'tugatdi (/t/)', example: 'Finished the test.', audioText: 'finished' },
        { id: 'v42-20', word: 'didn\'t', transcription: '/ˈdɪdnt/', partOfSpeech: 'contraction', translation: 'qilmadi (did not)', example: 'I didn\'t know.', audioText: 'didn\'t' }
      ],
      listening: {
        title: 'Recapping Yesterday\'s Activities',
        audioUrl: '',
        speakers: ['Anora', 'Bobur'],
        transcript: `Anora: Bobur, did you watch the football match on television last night?
Bobur: No, I didn\'t watch the match. I worked late at the office until eight o\'clock.
Anora: That is dedicated! Did you cook dinner when you returned home?
Bobur: No, I didn\'t cook. My mother cooked delicious plov, so I just heated a plate and enjoyed it. After that, I called my brother in London and we talked for an hour.
Anora: Sounds like a productive evening!`,
        translationUz: `Anora: Bobur, kecha kechqurun televizorda futbol uchrashuvini ko'rdingizmi?
Bobur: Yo'q, uchrashuvni ko'rmadim. Ofisda soat sakkizgacha kech ishladim.
Anora: Qoyil! Uyga qaytgach kechki ovqat pishirdingizmi?
Bobur: Yo'q, pishirmadim. Onam mazali osh pishirgan ekanlar, shunchaki isitib rohatlanib yedim. Shundan so'ng Londondagi ukamga qo'ng'iroq qildim va bir soat gaplashdik.
Anora: Sermahsul oqshom bo'libdi!`,
        questions: [
          { id: 'lq42-1', question: 'Did Bobur watch the football match?', options: ['Yes, he did', 'No, he didn\'t watch it', 'Only highlights', 'He went to stadium'], correctIndex: 1, explanation: 'No, I didn\'t watch the match.' },
          { id: 'lq42-2', question: 'Who did Bobur call after dinner?', options: ['His teacher', 'His brother in London', 'His friend in Samarkand', 'No one'], correctIndex: 1, explanation: 'Londondagi ukasiga qo\'ng\'iroq qildi.' }
        ]
      },
      reading: {
        title: 'How Alexander Fleming Discovered Penicillin',
        content: `In September 1928, Scottish bacteriologist Alexander Fleming returned to his dusty London laboratory after a two-week holiday in the countryside.

Before leaving, he stacked several petri dishes containing Staphylococcus bacteria on a bench. Upon his return, Fleming inspected the dishes carefully. In one culture plate, he noticed that a curious green mold had contaminated the sample. Surprisingly, the colonies of dangerous bacteria surrounding the mold were completely destroyed!

Fleming investigated the phenomenon meticulously. He identified the mold as Penicillium notatum and realized that it produced a powerful antibacterial substance. Fleming named the substance penicillin. This serendipitous discovery revolutionized modern medicine and saved millions of human lives across the globe.`,
        translationUz: `1928-yil sentyabr oyida shotlandiyalik bakteriolog Aleksandr Fleming qishloqdagi ikki haftalik ta'tildan so'ng Londondagi laboratoriyasiga qaytdi (returned).

Ketishdan oldin u stolda stafilokokk bakteriyalari solingan bir nechta Petri idishlarini taxlab qo'ygan edi. Qaytganida Fleming idishlarni diqqat bilan ko'zdan kechirdi (inspected). Bir idishda u g'alati yashil mog'or namunani zararlaganini payqadi (noticed). Ajablanarlisi shundaki, mog'or atrofidagi xavfli bakteriyalar butunlay yo'q qilingan edi!

Fleming bu hodisani qunt bilan tekshirdi (investigated). U mog'orni Penicillium deb aniqladi (identified) va uning kuchli antibakterial modda ishlab chiqarayotganini tushundi. Fleming bu moddaga "penitsillin" deb nom berdi (named). Ushbu tasodifiy kashfiyot zamonaviy tibbiyotda inqilob qildi va butun dunyo bo'ylab millionlab insonlar hayotini saqlab qoldi.`,
        vocabularyFootnotes: [
          { word: 'mold', meaning: 'mog\'or' },
          { word: 'meticulously', meaning: 'sinchkovlik bilan' },
          { word: 'serendipitous', meaning: 'kutilmagan, tasodifiy omadli' }
        ],
        comprehensionQuestions: [
          { id: 'rq42-1', question: 'Where did Alexander Fleming return after his holiday?', options: ['To a hospital ward', 'To his London laboratory', 'To a pharmacy', 'To a factory'], correctIndex: 1, explanation: 'Londondagi laboratoriyasiga.' },
          { id: 'rq42-2', question: 'What had the green mold done to the dangerous bacteria?', options: ['Helped them grow', 'Destroyed them completely', 'Turned them blue', 'Nothing'], correctIndex: 1, explanation: 'Bakteriyalarni butkul yo\'q qildi.' }
        ]
      },
      speaking: {
        dialogues: [
          { speaker: 'A', text: 'Did you finish your English homework yesterday?' },
          { speaker: 'B', text: 'Yes, I finished all fifteen exercises and practiced vocabulary.' },
          { speaker: 'A', text: 'Did you call your friend last night?' },
          { speaker: 'B', text: 'No, I didn\'t call him; I sent him a text message.' }
        ],
        questionsAndAnswers: [
          { question: 'What did you do yesterday evening?', answer: 'I cooked dinner, cleaned my room, and watched a documentary.' },
          { question: 'Did it rain in your city yesterday?', answer: 'No, it didn\'t rain; it was completely clear and sunny.' }
        ],
        pronunciationDrills: [
          '/t/ tovushi: Watched /wɒtʃt/, washed /wɒʃt/, cooked /kʊkt/',
          '/d/ tovushi: Played /pleɪd/, cleaned /kliːnd/, lived /lɪvd/',
          '/ɪd/ tovushi: Wanted /ˈwɒntɪd/, visited /ˈvɪzɪtɪd/, decided /dɪˈsaɪdɪd/'
        ],
        task: 'Kecha qilgan 3 ta ishingizni to\'g\'ri fe\'llar (-ed) yordamida to\'g\'ri talaffuz qilib ayting.'
      },
      writing: {
        prompt: 'Kecha ertalabdan kechgacha qilgan ishlaringiz haqida to\'g\'ri fe\'llar (worked, cleaned, watched, cooked, walked, listened) yordamida 6-8 ta gap yozing.',
        sentenceStarters: [
          'Yesterday, I had a very productive day.',
          'In the morning, I cleaned my ...',
          'At noon, I cooked ...',
          'In the afternoon, I studied ...',
          'In the evening, I watched ... with my family.'
        ],
        modelResponse: 'Yesterday, I had a very busy and productive day. In the morning, I cleaned my study room and washed the breakfast dishes. At noon, I cooked pasta for my younger brother. In the afternoon, I studied English grammar for two hours and listened to audio dialogues. In the evening, I walked in the park with my father and discussed our weekend plans.'
      },
      interactivePractice: [
        { id: 'p42-1', type: 'multiple_choice', prompt: 'Past simple of "play":', options: ['played', 'plaied', 'playing', 'playd'], correctAnswer: 'played', points: 10 },
        { id: 'p42-2', type: 'multiple_choice', prompt: 'Past simple of "study":', options: ['studied', 'studyed', 'studid', 'studying'], correctAnswer: 'studied', points: 10, explanation: 'Undosh + y -> ied.' },
        { id: 'p42-3', type: 'fill_blank', prompt: 'I ___ (watch) an interesting movie yesterday.', correctAnswer: 'watched', points: 10 },
        { id: 'p42-4', type: 'matching', prompt: 'Match past verbs with pronunciation of -ed:', pairs: [
          { left: 'Wanted', right: '/ɪd/' },
          { left: 'Watched', right: '/t/' },
          { left: 'Played', right: '/d/' },
          { left: 'Decided', right: '/ɪd/' }
        ], points: 15 },
        { id: 'p42-5', type: 'sentence_reorder', prompt: 'Put words in order:', words: ['room', 'my', 'cleaned', 'I', 'yesterday'], correctSentence: 'I cleaned my room yesterday', points: 10 },
        { id: 'p42-6', type: 'true_false', prompt: 'In the sentence "I didn\'t watched TV", the grammar is correct.', correctAnswer: 'false', points: 10, explanation: 'didn\'t dan keyin fe\'l -ed siz bo\'ladi: "I didn\'t watch TV".' },
        { id: 'p42-7', type: 'translation', prompt: 'Tarjima: "Siz kecha ishlamadingizmi?"', correctAnswer: 'Did you not work yesterday?', options: ['Did you not work yesterday?', 'Did you worked yesterday?', 'You worked not yesterday?', 'Were you work yesterday?'], points: 10 },
        { id: 'p42-8', type: 'error_correction', prompt: 'Fix: "Did you finished your homework?"', sentenceWithMistake: 'Did you finished your homework?', correctedSentence: 'Did you finish your homework?', points: 10 },
        { id: 'p42-9', type: 'multiple_choice', prompt: 'Past simple spelling of "stop":', options: ['stopped', 'stoped', 'stopt', 'stopping'], correctAnswer: 'stopped', points: 10, explanation: 'p ikkilanadi: stopped.' },
        { id: 'p42-10', type: 'dialogue_complete', prompt: 'A: "Did they arrive on time?" B: "Yes, they ___."', options: ['did', 'do', 'arrived', 'were'], correctAnswer: 'did', points: 10 },
        { id: 'p42-11', type: 'fill_blank', prompt: 'She ___ (not / call) me last night.', correctAnswer: "didn't call", points: 10 },
        { id: 'p42-12', type: 'word_order', prompt: 'Order:', words: ['they', 'Did', 'visit', 'museum', 'the', '?'], correctSentence: 'Did they visit the museum ?', points: 10 },
        { id: 'p42-13', type: 'multiple_choice', prompt: 'Which -ed ending is pronounced /t/?', options: ['Cooked', 'Wanted', 'Played', 'Needed'], correctAnswer: 'Cooked', points: 10, explanation: 'k tovushidan keyin /t/: cooked.' },
        { id: 'p42-14', type: 'fill_blank', prompt: 'We ___ (live) in Samarkand five years ago.', correctAnswer: 'lived', points: 10 },
        { id: 'p42-15', type: 'multiple_choice', prompt: 'Choose correct negative sentence:', options: ['He didn\'t invite them.', 'He didn\'t invited them.', 'He not invited them.', 'He wasn\'t invite them.'], correctAnswer: 'He didn\'t invite them.', points: 10 }
      ],
      gamification: {
        xpReward: 100,
        badgeUnlocked: 'Regular Verb Champion',
        badgeIcon: 'CheckCircle',
        streakBonus: true
      },
      finalQuiz: [
        { id: 'fq42-1', question: 'How do regular verbs form their Past Simple?', options: ['By adding -ed to the base form', 'By adding -ing', 'By changing vowels arbitrarily', 'By adding -s'], correctIndex: 0, explanation: 'fe\'lga -ed qo\'shish orqali.' },
        { id: 'fq42-2', question: 'What is the past simple of "study"?', options: ['Studied', 'Studyed', 'Studid', 'Studing'], correctIndex: 0, explanation: 'studied.' },
        { id: 'fq42-3', question: 'When is -ed pronounced /ɪd/?', options: ['After /t/ and /d/ sounds', 'After vowels', 'After /p/ and /k/', 'Always'], correctIndex: 0, explanation: 'T va D tovushlaridan keyin.' },
        { id: 'fq42-4', question: 'How is "watched" pronounced?', options: ['/wɒtʃt/ (ends in /t/)', '/wɒtʃɪd/', '/wɒtʃed/', '/wɒtʃd/'], correctIndex: 0, explanation: '/wɒtʃt/.' },
        { id: 'fq42-5', question: 'What is the negative auxiliary in Past Simple?', options: ['didn\'t', 'don\'t', 'doesn\'t', 'wasn\'t'], correctIndex: 0, explanation: 'didn\'t.' },
        { id: 'fq42-6', question: 'Choose the correct negative sentence:', options: ['I didn\'t watch the movie.', 'I didn\'t watched the movie.', 'I not watched the movie.', 'I don\'t watched the movie.'], correctIndex: 0, explanation: 'I didn\'t watch the movie.' },
        { id: 'fq42-7', question: 'Past simple spelling of "plan":', options: ['Planned', 'Planed', 'Plannid', 'Plant'], correctIndex: 0, explanation: 'planned.' },
        { id: 'fq42-8', question: 'Question auxiliary for Past Simple:', options: ['Did', 'Do', 'Does', 'Have'], correctIndex: 0, explanation: 'Did.' },
        { id: 'fq42-9', question: 'Complete: "Did you ___ your grandmother yesterday?"', options: ['visit', 'visited', 'visiting', 'visits'], correctIndex: 0, explanation: 'Did you visit...' },
        { id: 'fq42-10', question: 'Short answer: "Did he call you?" — "Yes, he ___."', options: ['did', 'do', 'was', 'called'], correctIndex: 0, explanation: 'Yes, he did.' }
      ],
      homework: {
        taskTitle: 'Kecha qilgan ishlarim hisoboti',
        instructions: 'Kecha nimalar qilganingiz va nimalar qilmaganingizni to\'g\'ri fe\'llar (at least 5 affirmative and 2 negative) yordamida 60-80 so\'zda yozing.',
        minWords: 60,
        submissionType: 'text'
      },
      teacherReview: {
        criteria: ['-ed qo\'shish imlo qoidalariga rioya qilingani', 'Didn\'t bilan fe\'l to\'g\'ri qo\'llanishi', 'Talaffuz va gap tuzilishi'],
        aiReviewPrompt: 'Verify correct regular verb past forms, absence of -ed after didn\'t, and -ed spelling rules.'
      },
      completion: {
        minPassingScore: 75,
        unlockNextLesson: true
      }
    },

    // LESSON 43: Past Simple: Irregular Verbs
    {
      id: 'les-a1-43',
      order: 43,
      moduleId: 'mod-a1-11',
      moduleTitle: 'MODUL 11. PAST AND FUTURE',
      level: 'A1',
      title: '43. Past Simple: Irregular Verbs (Noto\'g\'ri fe\'llar)',
      description: 'Eng muhim 30 ta noto\'g\'ri fe\'l: go->went, have->had, see->saw, buy->bought, come->came, eat->ate va ularni guruhlab yodlash usullari.',
      objectives: [
        'Eng ko\'p ishlatiladigan 30 ta A1 darajadagi noto\'g\'ri fe\'llarning V2 shaklini o\'rganish',
        'Fe\'llarni o\'xshash tovush guruhlari (bought/brought/thought; sang/ran/swam) bo\'yicha oson yodlash',
        'Inkor va so\'roq gaplarda "didn\'t go" (didn\'t went EMAS!) qoidasini mustahkamlash'
      ],
      learningOutcomes: [
        'Ingliz tilidagi eng zarur noto\'g\'ri fe\'llarni adashtirmasdan o\'z nutqingizda ravon qo\'llaysiz',
        'O\'tgan zamondagi hikoyalarni tabiiy va boy tilda bayon qilasiz'
      ],
      estimatedMinutes: 45,
      videoLesson: {
        title: 'Top 30 Most Common Irregular Verbs in English - Past Simple Mastery',
        videoUrl: 'https://www.youtube.com/embed/MA3NFtLc22k',
        durationMinutes: 9,
        explanationUz: 'Ushbu videoda ingliz tilidagi eng mashhur noto\'g\'ri fe\'llar qofiyadosh guruhlarda o\'rgatiladi.',
        transcriptEn: 'Irregular verbs do NOT take -ED in the past! They change their form: go becomes went, have becomes had, see becomes saw, buy becomes bought, eat becomes ate, and take becomes took. Group them to learn fast: drink-drank, swim-swam, sing-sang! Remember: In questions and negatives with did, the verb returns to V1: Did you go? I didn\'t see!',
        subtitlesEn: 'Go-went, see-saw, have-had, do-did, make-made, buy-bought, eat-ate.',
        questions: [
          { id: 'vq43-1', question: 'What is the past simple form of "go"?', options: ['goed', 'went', 'gone', 'going'], correctIndex: 1, explanation: 'go -> went.' },
          { id: 'vq43-2', question: 'How do you say "Men uni ko\'rmadim" in Past Simple?', options: ['I didn\'t saw him.', 'I didn\'t see him.', 'I not saw him.', 'I saw not him.'], correctIndex: 1, explanation: '"didn\'t" dan keyin fe\'l V1 bo\'ladi: I didn\'t see him.' }
        ]
      },
      detailedTheory: {
        summaryUz: 'Noto\'g\'ri fe\'llar (Irregular Verbs) o\'tgan zamonda -ed olmaydi, balki o\'z o\'zagini o\'zgartiradi (V2 shakli). Ularni yodlashning eng oson yo\'li o\'xshash guruhlarga ajratishdir.',
        rules: [
          {
            title: '1. O\'xshash tovush guruhlari bo\'yicha yodlash',
            rule: '- A -> O guruh: come -> came, become -> became\n- I -> A guruh: drink -> drank, swim -> swam, sing -> sang, sit -> sat, begin -> began, give -> gave\n- OUGHT / AUGHT guruh: buy -> bought, bring -> brought, think -> thought, catch -> caught, teach -> taught\n- O\'zgarmaydigan guruh: cut -> cut, put -> put, cost -> cost, read -> read (yozilishi bir xil, o\'qilishi /red/)\n- Boshqa asosiy fe\'llar: go -> went, have -> had, do -> did, make -> made, see -> saw, take -> took, write -> wrote, eat -> ate, sleep -> slept, leave -> left, meet -> met, speak -> spoke, tell -> told, find -> found, get -> got',
            explanationUz: 'Bu 30 ta fe\'l kundalik ingliz tili muloqotining 80 foizini tashkil qiladi!'
          },
          {
            title: '2. Inkor va so\'roq qoidasi (Did / Didn\'t)',
            rule: 'Inkor va so\'roq gaplarda asosiy fe\'l doimo birinchi (V1) asosiy shakliga qaytadi!',
            formula: 'Darak: I WENT to the bazaar.\nInkor: I DIDN\'T GO to the bazaar. (didn\'t went EMAS!)\nSo\'roq: DID you GO to the bazaar? (did you went EMAS!)',
            commonMistakes: [
              'O\'quvchilarning eng katta xatosi: "I didn\'t bought it" yoki "Did you saw him?". Did kelgach fe\'l toza bo\'ladi: "I didn\'t buy it", "Did you see him?".'
            ]
          }
        ]
      },
      explanation: `Top Irregular Verbs jadvali:
1. **go -> went** (bordi)
2. **see -> saw** (ko'rdi)
3. **have -> had** (ega bo'ldi, bor edi)
4. **do -> did** (qildi)
5. **make -> made** (yasadi)
6. **buy -> bought** (sotib oldi)
7. **eat -> ate** (yedi)
8. **drink -> drank** (ichdi)
9. **take -> took** (oldi)
10. **give -> gave** (berdi)
11. **come -> came** (keldi)
12. **write -> wrote** (yozdi)
13. **read -> read** (/red/ - o'qidi)
14. **speak -> spoke** (gapirdi)
15. **meet -> met** (uchrashdi)
16. **leave -> left** (tark etdi, ketdi)
17. **sleep -> slept** (uxladi)
18. **get -> got** (oldi, erishdi)
19. **find -> found** (topdi)
20. **think -> thought** (o'yladi)`,
      grammarRules: [
        {
          rule: '"Read" fe\'lining o\'qilish siri',
          formula: 'Present: read /riːd/ -> Past: read /red/ (qizil "red" so\'zi kabi talaffuz qilinadi)',
          explanationUz: 'Yozilishi bir xil, lekin o\'tgan zamonda /red/ deb aytiladi.',
          examples: [
            { english: 'I read /red/ this novel yesterday.', uzbek: 'Kecha bu romanni o\'qib chiqdim.' }
          ]
        }
      ],
      examples: [
        { id: 'ex43-1', english: 'Yesterday I went to Chorsu bazaar and bought fresh fruit.', uzbek: 'Kecha Chorsu bozoriga bordim va yangi mevalar sotib oldim.', audioText: 'Yesterday I went to Chorsu bazaar and bought fresh fruit.' },
        { id: 'ex43-2', english: 'We saw our English teacher at the subway station this morning.', uzbek: 'Bugun ertalab metro bekatida ingliz tili o\'qituvchimizni ko\'rib qoldik.', audioText: 'We saw our English teacher at the subway station this morning.' },
        { id: 'ex43-3', english: 'She ate an apple and drank a glass of orange juice for breakfast.', uzbek: 'U nonushtaga olma yedi va bir stakan apelsin sharbati ichdi.', audioText: 'She ate an apple and drank a glass of orange juice for breakfast.' },
        { id: 'ex43-4', english: 'He wrote an excellent essay and got the highest score.', uzbek: 'U ajoyib insho yozdi va eng yuqori ballni qo\'lga kiritdi.', audioText: 'He wrote an excellent essay and got the highest score.' },
        { id: 'ex43-5', english: 'I didn\'t buy the expensive jacket; I bought a warm sweater instead.', uzbek: 'Men qimmat kurtkani sotib olmadim; buning o\'rniga issiq sviter oldim.', audioText: 'I didn\'t buy the expensive jacket; I bought a warm sweater instead.' },
        { id: 'ex43-6', english: 'Did you meet your friends at the cafe on Saturday?', uzbek: 'Shanba kuni do\'stlaringiz bilan kafeda uchrashdingizmi?', audioText: 'Did you meet your friends at the cafe on Saturday?' },
        { id: 'ex43-7', english: 'My father gave me a wonderful book for my birthday.', uzbek: 'Otam tug\'ilgan kunimga ajoyib kitob sovg\'a qildilar.', audioText: 'My father gave me a wonderful book for my birthday.' },
        { id: 'ex43-8', english: 'We left home early to avoid the heavy morning traffic.', uzbek: 'Ertalabki tiqilinch harakatga qolmaslik uchun uydan erta chiqdik.', audioText: 'We left home early to avoid the heavy morning traffic.' },
        { id: 'ex43-9', english: 'She slept for nine hours and woke up feeling refreshed.', uzbek: 'U to\'qqiz soat uxladi va tetik bo\'lib uyg\'ondi.', audioText: 'She slept for nine hours and woke up feeling refreshed.' },
        { id: 'ex43-10', english: 'I found my lost keys under the sofa in the living room.', uzbek: 'Yo\'qolgan kalitlarimni mehmonxonadagi divan ostidan topib oldim.', audioText: 'I found my lost keys under the sofa in the living room.' }
      ],
      vocabulary: [
        { id: 'v43-1', word: 'went', transcription: '/went/', partOfSpeech: 'verb (past of go)', translation: 'bordi', example: 'Went to school.', audioText: 'went' },
        { id: 'v43-2', word: 'saw', transcription: '/sɔː/', partOfSpeech: 'verb (past of see)', translation: 'ko\'rdi', example: 'Saw a friend.', audioText: 'saw' },
        { id: 'v43-3', word: 'had', transcription: '/hæd/', partOfSpeech: 'verb (past of have)', translation: 'bor edi, ega bo\'ldi', example: 'Had lunch.', audioText: 'had' },
        { id: 'v43-4', word: 'bought', transcription: '/bɔːt/', partOfSpeech: 'verb (past of buy)', translation: 'sotib oldi', example: 'Bought a ticket.', audioText: 'bought' },
        { id: 'v43-5', word: 'ate', transcription: '/et/ or /eɪt/', partOfSpeech: 'verb (past of eat)', translation: 'yedi', example: 'Ate plov.', audioText: 'ate' },
        { id: 'v43-6', word: 'drank', transcription: '/dræŋk/', partOfSpeech: 'verb (past of drink)', translation: 'ichdi', example: 'Drank tea.', audioText: 'drank' },
        { id: 'v43-7', word: 'wrote', transcription: '/rəʊt/', partOfSpeech: 'verb (past of write)', translation: 'yozdi', example: 'Wrote an email.', audioText: 'wrote' },
        { id: 'v43-8', word: 'came', transcription: '/keɪm/', partOfSpeech: 'verb (past of come)', translation: 'keldi', example: 'Came home.', audioText: 'came' },
        { id: 'v43-9', word: 'made', transcription: '/meɪd/', partOfSpeech: 'verb (past of make)', translation: 'yasadi, tayyorladi', example: 'Made coffee.', audioText: 'made' },
        { id: 'v43-10', word: 'took', transcription: '/tʊk/', partOfSpeech: 'verb (past of take)', translation: 'oldi', example: 'Took a photo.', audioText: 'took' },
        { id: 'v43-11', word: 'gave', transcription: '/ɡeɪv/', partOfSpeech: 'verb (past of give)', translation: 'berdi', example: 'Gave a present.', audioText: 'gave' },
        { id: 'v43-12', word: 'spoke', transcription: '/spəʊk/', partOfSpeech: 'verb (past of speak)', translation: 'gapirdi', example: 'Spoke English.', audioText: 'spoke' },
        { id: 'v43-13', word: 'met', transcription: '/met/', partOfSpeech: 'verb (past of meet)', translation: 'uchrashdi', example: 'Met at the station.', audioText: 'met' },
        { id: 'v43-14', word: 'slept', transcription: '/slept/', partOfSpeech: 'verb (past of sleep)', translation: 'uxladi', example: 'Slept well.', audioText: 'slept' },
        { id: 'v43-15', word: 'left', transcription: '/left/', partOfSpeech: 'verb (past of leave)', translation: 'chiqib ketdi, qoldirdi', example: 'Left early.', audioText: 'left' },
        { id: 'v43-16', word: 'found', transcription: '/faʊnd/', partOfSpeech: 'verb (past of find)', translation: 'topdi', example: 'Found my keys.', audioText: 'found' },
        { id: 'v43-17', word: 'thought', transcription: '/θɔːt/', partOfSpeech: 'verb (past of think)', translation: 'o\'yladi', example: 'I thought so.', audioText: 'thought' },
        { id: 'v43-18', word: 'told', transcription: '/təʊld/', partOfSpeech: 'verb (past of tell)', translation: 'aytib berdi', example: 'Told a story.', audioText: 'told' },
        { id: 'v43-19', word: 'got', transcription: '/ɡɒt/', partOfSpeech: 'verb (past of get)', translation: 'oldi, yetib bordi', example: 'Got a good grade.', audioText: 'got' },
        { id: 'v43-20', word: 'read', transcription: '/red/', partOfSpeech: 'verb (past of read)', translation: 'o\'qidi (/red/)', example: 'Read three books.', audioText: 'read' }
      ],
      listening: {
        title: 'A Memorable Trip to Samarkand',
        audioUrl: '',
        speakers: ['Sardor', 'Nigora'],
        transcript: `Sardor: Nigora, how was your trip to Samarkand last weekend?
Nigora: It was fantastic, Sardor! We took the morning Afrosiyob express train and arrived in just two hours.
Sardor: That is fast! What did you do on Saturday?
Nigora: First, we went to Registan Square. We saw the breathtaking turquoise mosaics. Then we ate traditional Samarkand plov at a local teahouse.
Sardor: Did you buy any souvenirs?
Nigora: Yes, I bought a handmade ceramic plate and two bags of dried almonds at the bazaar. We came back on Sunday evening feeling so inspired!`,
        translationUz: `Sardor: Nigora, o'tgan dam olish kunidagi Samarqand sayohating qanday o'tdi?
Nigora: Ajoyib o'tdi, Sardor! Biz ertalabki tezyurar "Afrosiyob" poyezdiga o'tirdik va atigi ikki soatda yetib bordik.
Sardor: Juda tez! Shanba kuni nimalar qildingiz?
Nigora: Avvalo Registon maydoniga bordik. Biz ajoyib feruza rangli koshinlarni ko'rdik. Keyin mahalliy choyxonada an'anaviy Samarqand oshini yedik.
Sardor: Suvenir sotib oldingizmi?
Nigora: Ha, bozordan qo'lda yasalgan sopol likopcha va ikkita xalta quritilgan bodom sotib oldim. Yakshanba oqshomida katta ilhom bilan qaytib keldik!`,
        questions: [
          { id: 'lq43-1', question: 'How did Nigora travel to Samarkand?', options: ['By car', 'By the Afrosiyob high-speed train', 'By bus', 'By plane'], correctIndex: 1, explanation: '"Afrosiyob" tezyurar poyezdida.' },
          { id: 'lq43-2', question: 'What did Nigora buy at the bazaar?', options: ['A handmade ceramic plate and dried almonds', 'Clothes', 'A carpet', 'Books'], correctIndex: 0, explanation: 'Sopol likopcha va quruq bodom.' }
        ]
      },
      reading: {
        title: 'How Ancient Merchants Crossed the Desert on the Silk Road',
        content: `Centuries ago, international trade required immense fortitude and rigorous preparation. Merchants traveled in massive caravans comprising hundreds of loaded camels and experienced navigators.

They woke up long before dawn, packed their tents, and began the day\'s trek across the scorching sands while the air remained cool. Caravans carried raw silk from China, lapis lazuli from Badakhshan, and colorful glass from Venice.

When night fell, travelers took shelter in fortified caravanserais. They ate flatbread with mutton stew, drank hot green tea, and sang folk ballads under a canopy of desert stars. Merchants exchanged valuable geopolitical information, met scholars from diverse cultures, and wrote detailed travel chronicles that preserved the memory of transcontinental commerce for future generations.`,
        translationUz: `Asrlar muqaddam xalqaro savdo ulkan matonat va puxta tayyorgarlikni talab qilgan. Savdogarlar yuzlab yuk ortilgan tuyalar va tajribali yo'lboshchilardan iborat ulkan karvonlarda sayohat qilganlar.

Ular tong otishidan ancha oldin uyg'ondilar (woke up), chodirlarini yig'dilar (packed) va havo salqinligida jazirama qumlar osha kunlik yo'lni boshladilar (began). Karvonlar Xitoydan xom ipak, Badaxshondan lojuvard va Venetsiyadan rang-barang shisha olib o'tdilar (carried).

Tun tushgach, sayohatchilar mustahkam karvonsaroylardan boshpana oldilar (took shelter). Ular qo'y go'shti sho'rvasi bilan non yedilar (ate), qaynoq ko'k choy ichdilar (drank) va cho'l yulduzlari ostida xalq qo'shiqlarini kuyladilar (sang). Savdogarlar qimmatli ma'lumotlar almashdilar, turli madaniyat olimlari bilan uchrashdilar (met) va kelajak avlodlar uchun xotiralarni yozib qoldirdilar (wrote).`,
        vocabularyFootnotes: [
          { word: 'fortitude', meaning: 'matonat, sabot' },
          { word: 'canopy of stars', meaning: 'yulduzlar gumbazi' },
          { word: 'transcontinental', meaning: 'qit\'alararo' }
        ],
        comprehensionQuestions: [
          { id: 'rq43-1', question: 'When did ancient merchants wake up?', options: ['At noon', 'Long before dawn', 'In the afternoon', 'Never'], correctIndex: 1, explanation: 'Tong otishidan ancha oldin.' },
          { id: 'rq43-2', question: 'Where did travelers take shelter when night fell?', options: ['In modern hotels', 'In fortified caravanserais', 'In airports', 'On boats'], correctIndex: 1, explanation: 'Karvonsaroylarda.' }
        ]
      },
      speaking: {
        dialogues: [
          { speaker: 'A', text: 'Where did you go on your summer holiday?' },
          { speaker: 'B', text: 'I went to Bukhara with my family. We stayed there for three days.' },
          { speaker: 'A', text: 'What did you eat there?' },
          { speaker: 'B', text: 'We ate traditional Bukharian plov and drank fresh herbal tea.' }
        ],
        questionsAndAnswers: [
          { question: 'What time did you wake up this morning?', answer: 'I woke up at half past six, took a shower, and had breakfast.' },
          { question: 'Did you see your friends yesterday?', answer: 'Yes, I met them in the central park and we spoke about our exams.' }
        ],
        pronunciationDrills: [
          'Went /went/, saw /sɔː/, bought /bɔːt/',
          'Ate /et/ or /eɪt/, drank /dræŋk/',
          'Read /red/ (o\'tgan zamonda qizil rang kabi o\'qiladi!)'
        ],
        task: 'O\'tgan dam olish kunida nimalar qilganingiz (went, bought, saw, ate) haqida 4 ta gap ayting.'
      },
      writing: {
        prompt: 'O\'tgan unutilmas bir kuningiz haqida noto\'g\'ri fe\'llar (went, saw, ate, drank, met, bought, had) ishtirokida 6-8 ta gap yozing.',
        sentenceStarters: [
          'Last weekend, I had a memorable day.',
          'In the morning, I woke up and went to ...',
          'I met my friend ... and we ...',
          'For lunch, we ate ... and drank ...',
          'In the afternoon, I bought ...',
          'I came home at ... and felt ...'
        ],
        modelResponse: 'Last Saturday, I had a very memorable day with my friends. In the morning, I woke up at seven and went to the central botanical garden. I met my classmates and we took dozens of wonderful photographs. For lunch, we went to a cozy cafe where we ate delicious pizza and drank fresh lemonade. In the afternoon, I bought an interesting English book. I came home at seven in the evening and felt completely happy.'
      },
      interactivePractice: [
        { id: 'p43-1', type: 'multiple_choice', prompt: 'Past simple of "go":', options: ['went', 'goed', 'gone', 'going'], correctAnswer: 'went', points: 10 },
        { id: 'p43-2', type: 'multiple_choice', prompt: 'Past simple of "buy":', options: ['bought', 'buyed', 'brought', 'boated'], correctAnswer: 'bought', points: 10 },
        { id: 'p43-3', type: 'fill_blank', prompt: 'She ___ (see) an eagle in the mountains yesterday.', correctAnswer: 'saw', points: 10 },
        { id: 'p43-4', type: 'matching', prompt: 'Match base verbs with past simple V2:', pairs: [
          { left: 'Eat', right: 'Ate' },
          { left: 'Drink', right: 'Drank' },
          { left: 'Write', right: 'Wrote' },
          { left: 'Take', right: 'Took' }
        ], points: 15 },
        { id: 'p43-5', type: 'sentence_reorder', prompt: 'Put words in order:', words: ['went', 'to', 'We', 'yesterday', 'bazaar', 'the'], correctSentence: 'We went to the bazaar yesterday', points: 10 },
        { id: 'p43-6', type: 'true_false', prompt: 'Sentence "I didn\'t went to school" is correct.', correctAnswer: 'false', points: 10, explanation: 'didn\'t dan keyin "go" bo\'ladi, went emas!' },
        { id: 'p43-7', type: 'translation', prompt: 'Tarjima: "Men kecha unga xat yozdim."', correctAnswer: 'I wrote a letter to him yesterday', options: ['I wrote a letter to him yesterday', 'I writed letter to him', 'I write a letter yesterday to him', 'I am wrote letter him'], points: 10 },
        { id: 'p43-8', type: 'error_correction', prompt: 'Fix: "Did you bought the book?"', sentenceWithMistake: 'Did you bought the book?', correctedSentence: 'Did you buy the book?', points: 10 },
        { id: 'p43-9', type: 'multiple_choice', prompt: 'How is the past simple of "read" pronounced?', options: ['/red/ like the colour red', '/riːd/ like the present', '/reɪd/', '/rɒd/'], correctAnswer: '/red/ like the colour red', points: 10 },
        { id: 'p43-10', type: 'dialogue_complete', prompt: 'A: "Where did you go yesterday?" B: "I ___ to the library."', options: ['went', 'go', 'goes', 'gone'], correctAnswer: 'went', points: 10 },
        { id: 'p43-11', type: 'fill_blank', prompt: 'He ___ (have) a delicious lunch at 1 PM.', correctAnswer: 'had', points: 10 },
        { id: 'p43-12', type: 'word_order', prompt: 'Order:', words: ['found', 'my', 'keys', 'I'], correctSentence: 'I found my keys', points: 10 },
        { id: 'p43-13', type: 'multiple_choice', prompt: 'Past simple of "make":', options: ['made', 'maked', 'make', 'making'], correctAnswer: 'made', points: 10 },
        { id: 'p43-14', type: 'fill_blank', prompt: 'Did you ___ (see) the news on TV?', correctAnswer: 'see', points: 10 },
        { id: 'p43-15', type: 'multiple_choice', prompt: 'Which sentence is grammatically correct?', options: ['She didn\'t eat fast food.', 'She didn\'t ate fast food.', 'She not ate fast food.', 'She wasn\'t eat fast food.'], correctAnswer: 'She didn\'t eat fast food.', points: 10 }
      ],
      gamification: {
        xpReward: 100,
        badgeUnlocked: 'Irregular Verb Legend',
        badgeIcon: 'Zap',
        streakBonus: true
      },
      finalQuiz: [
        { id: 'fq43-1', question: 'What is the past simple of "go"?', options: ['went', 'goed', 'gone', 'wenting'], correctIndex: 0, explanation: 'went.' },
        { id: 'fq43-2', question: 'What is the past simple of "buy"?', options: ['bought', 'buyed', 'brought', 'boated'], correctIndex: 0, explanation: 'bought.' },
        { id: 'fq43-3', question: 'What is the past simple of "see"?', options: ['saw', 'seed', 'seen', 'sawed'], correctIndex: 0, explanation: 'saw.' },
        { id: 'fq43-4', question: 'What is the past simple of "take"?', options: ['took', 'taked', 'taken', 'token'], correctIndex: 0, explanation: 'took.' },
        { id: 'fq43-5', question: 'How is the past tense of "read" pronounced?', options: ['/red/', '/riːd/', '/reɪd/', '/rʊd/'], correctIndex: 0, explanation: '/red/.' },
        { id: 'fq43-6', question: 'Choose the correct negative sentence:', options: ['I didn\'t see him yesterday.', 'I didn\'t saw him yesterday.', 'I not saw him yesterday.', 'I wasn\'t see him.'], correctIndex: 0, explanation: 'I didn\'t see him.' },
        { id: 'fq43-7', question: 'Choose the correct question:', options: ['Did you go to the cinema?', 'Did you went to the cinema?', 'Were you go to the cinema?', 'Do you went to the cinema?'], correctIndex: 0, explanation: 'Did you go...?' },
        { id: 'fq43-8', question: 'Past simple of "give":', options: ['gave', 'gived', 'given', 'gove'], correctIndex: 0, explanation: 'gave.' },
        { id: 'fq43-9', question: 'Past simple of "come":', options: ['came', 'comed', 'come', 'coming'], correctIndex: 0, explanation: 'came.' },
        { id: 'fq43-10', question: 'Past simple of "sleep":', options: ['slept', 'sleeped', 'sleep', 'sleeping'], correctIndex: 0, explanation: 'slept.' }
      ],
      homework: {
        taskTitle: 'O\'tgan haftadagi xarid va sayohatim',
        instructions: 'O\'tgan haftada qayerga borganingiz (went), nimalar sotib olganingiz (bought), kimlarni ko\'rganingiz (saw) va nimalar yeganingiz (ate) haqida 6-8 ta gap yozing.',
        minWords: 60,
        submissionType: 'text'
      },
      teacherReview: {
        criteria: ['Noto\'g\'ri fe\'llarning V2 shakllari to\'g\'ri yozilishi', 'Didn\'t va Did bilan V1 shakliga qaytishi', 'Hikoyaning mantiqiy ketma-ketligi'],
        aiReviewPrompt: 'Verify irregular past verb forms in affirmative and base forms in negative/questions.'
      },
      completion: {
        minPassingScore: 75,
        unlockNextLesson: true
      }
    },

    // LESSON 44: Be Going To
    {
      id: 'les-a1-44',
      order: 44,
      moduleId: 'mod-a1-11',
      moduleTitle: 'MODUL 11. PAST AND FUTURE',
      level: 'A1',
      title: '44. Be Going To (Kelajak rejalari va Niyatlar)',
      description: 'Kelajakdagi qat\'iy rejalar, niyatlar va ko\'z oldimizdagi dalillarga asoslangan bashoratlar: "am/is/are + going to + V1", inkor, so\'roq va vaqt signallari (tomorrow, next week, soon).',
      objectives: [
        '"Be going to" formulasini (Subject + am/is/are + going to + Base Verb) to\'liq o\'rganish',
        'Kelajak niyatlari ("I am going to study abroad") va dalilli bashoratlarni ("Look at the clouds, it\'s going to rain!") ifodalash',
        'Kelajak zamon signallari (tomorrow, next year, soon, in two days) bilan xatosiz gap tuzish'
      ],
      learningOutcomes: [
        'Ertangi, keyingi haftadagi va uzoq muddatli rejalaringizni ingliz tilida ishonch bilan aytasiz',
        'Chet ellik do\'stlaringiz bilan kelgusi sayohatlar va loyihalarni muhokama qila olasiz'
      ],
      estimatedMinutes: 45,
      videoLesson: {
        title: 'Be Going To - Future Plans, Intentions and Predictions in English Grammar',
        videoUrl: 'https://www.youtube.com/embed/Z52j9cI1sHk',
        durationMinutes: 9,
        explanationUz: 'Ushbu videoda "be going to" orqali kelajak rejalari va ob-havo bashoratlari qadamma-qadam tushuntiriladi.',
        transcriptEn: 'When you have a plan or intention for the future, use BE GOING TO! Formula: Subject + am/is/are + going to + verb. "I am going to visit my grandparents tomorrow." Also use it when you see clear evidence right now: "Look at the dark clouds! It is going to rain!" Negative: I am not going to buy it. Question: Are you going to travel?',
        subtitlesEn: 'Am/is/are going to + verb. Tomorrow, next week, next month, soon.',
        questions: [
          { id: 'vq44-1', question: 'What verb follows "going to" in this future structure?', options: ['Base verb (infinitive)', 'Past tense', '-ing form', '-ed form'], correctIndex: 0, explanation: '"going to" dan keyin asosiy fe\'l (V1) keladi: going to visit.' },
          { id: 'vq44-2', question: 'When do we use "be going to" for predictions?', options: ['When we have clear present evidence (e.g. dark clouds)', 'Only in science fiction', 'Never', 'Only for birthdays'], correctIndex: 0, explanation: 'Ko\'z oldimizda dalil bo\'lganda (dark clouds -> it is going to rain).' }
        ]
      },
      detailedTheory: {
        summaryUz: '"Be going to" konstruksiyasi o\'zbek tiliga "...moqchiman / ...moqchi" yoki "...adigan bo\'lyapman" deb tarjima qilinadi.',
        rules: [
          {
            title: '1. Darak shakli formulasi',
            rule: '- I + AM + going to + V1\n- He / She / It + IS + going to + V1\n- You / We / They + ARE + going to + V1',
            formula: 'Subject + am/is/are + going to + Base Verb',
            explanationUz: 'I am going to buy a new laptop tomorrow. (Ertaga yangi noutbuk sotib olmoqchiman.)\nShe is going to study in London next year. (U kelasi yil Londonda o\'qimoqchi.)',
            commonMistakes: [
              'Xato: "I going to study." -> To\'g\'ri: "I AM going to study." (To be fe\'lini unutib qoldirmang!).',
              'Xato: "He is going to studies." -> To\'g\'ri: "He is going to study."'
            ]
          },
          {
            title: '2. Inkor shakli',
            rule: 'To be dan keyin "not" qo\'shiladi.',
            formula: 'am not / isn\'t / aren\'t + going to + V1',
            explanationUz: 'We aren\'t going to stay in a hotel; we have an apartment.'
          },
          {
            title: '3. So\'roq shakli',
            rule: 'Am / Is / Are egadan oldinga o\'tadi.',
            formula: 'Am/Is/Are + Subject + going to + V1? -> Yes, I am. / No, he isn\'t.',
            explanationUz: '"What are you going to do this weekend?" — "I am going to rest."'
          },
          {
            title: '4. Kelajak zamon vaqt ko\'rsatkichlari (Future Time Markers)',
            rule: '- tomorrow (ertaga), tomorrow morning/evening\n- next week / next month / next year (kelgusi...)\n- soon (tez orada)\n- in three days (3 kundan so\'ng), in two weeks',
            explanationUz: 'Bu signallar kelajak niyatini qat\'iylashtiradi.'
          }
        ]
      },
      explanation: `Be Going To formulasi:
1. **Darak:**
- I **am going to learn** 500 new English words this month.
- He **is going to buy** a new car next week.
- We **are going to travel** to Bukhara in spring.

2. **Inkor:**
- I **am not going to watch** television tonight.
- She **isn't going to sell** her apartment.
- They **aren't going to participate** in the competition.

3. **So'roq:**
- **Are you going to study** tonight? -> Yes, I am. / No, I'm not.
- **What are you going to cook** for dinner? -> I'm going to make plov.`,
      grammarRules: [
        {
          rule: 'Og\'zaki nutqda "gonna" qisqartmasi',
          formula: 'going to -> gonna (faqat norasmiy og\'zaki nutqda!)',
          explanationUz: 'Tezkor so\'zlashuvda "I\'m gonna do it" deyiladi, ammo rasmiy yozuvda "going to" yoziladi.',
          examples: [
            { english: 'I\'m gonna call you later (informal spoken).', uzbek: 'Keyinroq qo\'ng\'iroq qilaman.' }
          ]
        }
      ],
      examples: [
        { id: 'ex44-1', english: 'I am going to enroll in an advanced English course next month.', uzbek: 'Kelasi oyda yuqori darajadagi ingliz tili kursiga yozilmoqchiman.', audioText: 'I am going to enroll in an advanced English course next month.' },
        { id: 'ex44-2', english: 'Look at those heavy black clouds; it is going to rain very soon!', uzbek: 'Anavi qora quyuq bulutlarga qarang; tez orada yomg\'ir yog\'adi!', audioText: 'Look at those heavy black clouds; it is going to rain very soon!' },
        { id: 'ex44-3', english: 'What are you going to do after graduating from university?', uzbek: 'Universitetni bitirgandan so\'ng nima qilmoqchisiz?', audioText: 'What are you going to do after graduating from university?' },
        { id: 'ex44-4', english: 'My brother is going to apply for a software engineering job in Germany.', uzbek: 'Akam Germaniyada dasturiy ta\'minot muhandisligi ishiga ariza topshirmoqchi.', audioText: 'My brother is going to apply for a software engineering job in Germany.' },
        { id: 'ex44-5', english: 'We aren\'t going to eat out tonight; we are going to cook dinner at home.', uzbek: 'Biz bugun kechqurun restoranda ovqatlanmoqchi emasmiz; uyda kechki ovqat pishiramiz.', audioText: 'We aren\'t going to eat out tonight; we are going to cook dinner at home.' },
        { id: 'ex44-6', english: 'Are they going to spend their summer holidays in Samarkand?', uzbek: 'Ular yozgi ta\'tillarini Samarqandda o\'tkazmoqchilarmi?', audioText: 'Are they going to spend their summer holidays in Samarkand?' },
        { id: 'ex44-7', english: 'She is going to buy a new smartphone with a high-resolution camera.', uzbek: 'U yuqori aniqlikdagi kamerasi bor yangi smartfon sotib olmoqchi.', audioText: 'She is going to buy a new smartphone with a high-resolution camera.' },
        { id: 'ex44-8', english: 'Be careful! That fragile glass vase is going to fall off the edge!', uzbek: 'Ehtiyot bo\'ling! Anavi nozik shisha vaza chetdan tushib ketay deyapti!', audioText: 'Be careful! That fragile glass vase is going to fall off the edge!' },
        { id: 'ex44-9', english: 'I am not going to wake up early tomorrow because it is Sunday.', uzbek: 'Ertaga erta uyg\'onmoqchi emasman, chunki yakshanba.', audioText: 'I am not going to wake up early tomorrow because it is Sunday.' },
        { id: 'ex44-10', english: 'When are you going to begin preparing for your international exams?', uzbek: 'Xalqaro imtihonlaringizga tayyorgarlikni qachon boshlamoqchisiz?', audioText: 'When are you going to begin preparing for your international exams?' }
      ],
      vocabulary: [
        { id: 'v44-1', word: 'going to', transcription: '/ˈɡəʊɪŋ tuː/', partOfSpeech: 'phrase', translation: '...moqchi bo\'lmoq (niyat)', example: 'I am going to study.', audioText: 'going to' },
        { id: 'v44-2', word: 'plan', transcription: '/plæn/', partOfSpeech: 'noun', translation: 'reja', example: 'What is your plan?', audioText: 'plan' },
        { id: 'v44-3', word: 'intention', transcription: '/ɪnˈtenʃn/', partOfSpeech: 'noun', translation: 'niyat, maqsad', example: 'Good intentions.', audioText: 'intention' },
        { id: 'v44-4', word: 'tomorrow', transcription: '/təˈmɒrəʊ/', partOfSpeech: 'adverb', translation: 'ertaga', example: 'See you tomorrow.', audioText: 'tomorrow' },
        { id: 'v44-5', word: 'next week', transcription: '/nekst wiːk/', partOfSpeech: 'phrase', translation: 'keyingi hafta', example: 'Next week is busy.', audioText: 'next week' },
        { id: 'v44-6', word: 'next month', transcription: '/nekst mʌnθ/', partOfSpeech: 'phrase', translation: 'kelasi oy', example: 'Travel next month.', audioText: 'next month' },
        { id: 'v44-7', word: 'next year', transcription: '/nekst jɪə/', partOfSpeech: 'phrase', translation: 'kelasi yil', example: 'Graduate next year.', audioText: 'next year' },
        { id: 'v44-8', word: 'soon', transcription: '/suːn/', partOfSpeech: 'adverb', translation: 'tez orada', example: 'Arrive soon.', audioText: 'soon' },
        { id: 'v44-9', word: 'future', transcription: '/ˈfjuːtʃə/', partOfSpeech: 'noun', translation: 'kelajak', example: 'In the near future.', audioText: 'future' },
        { id: 'v44-10', word: 'prediction', transcription: '/prɪˈdɪkʃn/', partOfSpeech: 'noun', translation: 'bashorat, oldindan aytish', example: 'Weather prediction.', audioText: 'prediction' },
        { id: 'v44-11', word: 'evidence', transcription: '/ˈevɪdəns/', partOfSpeech: 'noun', translation: 'dalil, ashyo', example: 'Clear evidence.', audioText: 'evidence' },
        { id: 'v44-12', word: 'apply', transcription: '/əˈplaɪ/', partOfSpeech: 'verb', translation: 'ariza topshirmoq', example: 'Apply for university.', audioText: 'apply' },
        { id: 'v44-13', word: 'enroll', transcription: '/ɪnˈrəʊl/', partOfSpeech: 'verb', translation: 'ro\'yxatdan o\'tmoq (kursga)', example: 'Enroll in the course.', audioText: 'enroll' },
        { id: 'v44-14', word: 'travel', transcription: '/ˈtrævl/', partOfSpeech: 'verb', translation: 'sayohat qilmoq', example: 'Going to travel.', audioText: 'travel' },
        { id: 'v44-15', word: 'graduate', transcription: '/ˈɡrædʒueɪt/', partOfSpeech: 'verb', translation: 'o\'qishni bitirmoq', example: 'Graduate in summer.', audioText: 'graduate' },
        { id: 'v44-16', word: 'move', transcription: '/muːv/', partOfSpeech: 'verb', translation: 'ko\'chib o\'tmoq', example: 'Going to move house.', audioText: 'move' },
        { id: 'v44-17', word: 'celebrate', transcription: '/ˈselɪbreɪt/', partOfSpeech: 'verb', translation: 'nishonlamoq', example: 'Celebrate my birthday.', audioText: 'celebrate' },
        { id: 'v44-18', word: 'repair', transcription: '/rɪˈpeə/', partOfSpeech: 'verb', translation: 'ta\'mirlamoq', example: 'Going to repair the roof.', audioText: 'repair' },
        { id: 'v44-19', word: 'save', transcription: '/seɪv/', partOfSpeech: 'verb', translation: 'tejamoq, to\'plamoq (pul)', example: 'Save money for travel.', audioText: 'save' },
        { id: 'v44-20', word: 'tonight', transcription: '/təˈnaɪt/', partOfSpeech: 'adverb', translation: 'bugun kechqurun', example: 'Relax tonight.', audioText: 'tonight' }
      ],
      listening: {
        title: 'Planning a Summer Vacation',
        audioUrl: '',
        speakers: ['Madina', 'Jamshid'],
        transcript: `Madina: Jamshid, the academic semester ends in three weeks! What are your plans for the summer?
Jamshid: I have big plans! First, I am going to visit my grandparents in Fergana for two weeks.
Madina: How lovely! And what are you going to do after that?
Jamshid: In July, my brother and I are going to take an intensive web development bootcamp. We are going to build full-stack projects.
Madina: Are you going to travel abroad this year?
Jamshid: No, we aren\'t going to travel abroad; we are going to explore the historic cities of Uzbekistan instead. What about you?
Madina: I am going to volunteer at an animal shelter and read twenty books!`,
        translationUz: `Madina: Jamshid, o'quv semestri uch haftadan keyin tugaydi! Yozga qanday rejalaringiz bor?
Jamshid: Katta rejalarim bor! Avvalo, Farg'onadagi bobo-buvimni ziyorat qilish uchun ikki haftaga boraman.
Madina: Qanday ajoyib! Undan keyin nima qilmoqchisiz?
Jamshid: Iyulda akam bilan veb-dasturlash bo'yicha intensiv butkempda o'qimoqchimiz. Biz to'liq stakli loyihalar yaratamiz.
Madina: Bu yil chet elga sayohatga bormoqchimisiz?
Jamshid: Yo'q, chet elga bormaymiz; buning o'rniga O'zbekistonning tarixiy shaharlarini kashf etmoqchimiz. Sizning rejangiz-chi?
Madina: Men hayvonlar boshpanasida ko'ngilli bo'lib ishlamoqchiman va yigirmata kitob o'qimoqchiman!`,
        questions: [
          { id: 'lq44-1', question: 'Where is Jamshid going to visit first in summer?', options: ['His grandparents in Fergana', 'London', 'Tashkent city mall', 'The beach'], correctIndex: 0, explanation: 'Farg\'onadagi bobo-buvisinikiga.' },
          { id: 'lq44-2', question: 'What is Madina going to do during the vacation?', options: ['Volunteer at an animal shelter and read 20 books', 'Sleep all summer', 'Work in a bank', 'Go to Paris'], correctIndex: 0, explanation: 'Boshpanada ko\'ngilli bo\'lish va 20 ta kitob o\'qish.' }
        ]
      },
      reading: {
        title: 'Project 2030: How Cities Are Planning for a Greener Future',
        content: `Urban planners and architects around the world are fundamentally redesigning metropolitan infrastructure to confront climate change.

Over the coming decade, major global capitals are going to transform busy automobile thoroughfares into lush pedestrian greenways. Municipal authorities are going to plant millions of drought-resistant trees to naturally cool urban heat islands. Public transit networks are going to operate exclusively on zero-emission electric buses and solar-powered light rail.

In Tashkent, ambitious ecological projects are already underway. City developers are going to construct extensive bicycle paths and modernize renewable energy installations in residential districts. These visionary investments demonstrate that modern societies are going to create harmonious, livable, and sustainable environments for upcoming generations.`,
        translationUz: `Dunyo bo'ylab shaharsozlar va me'morlar iqlim o'zgarishiga qarshi kurashish uchun shahar infratuzilmasini tubdan qayta loyihalashtirmoqdalar.

Kelgusi o'n yillikda yirik jahon poytaxtlari gavjum avtomobil yo'llarini yam-yashil piyodalar xiyobonlariga aylantirmoqchilar (are going to transform). Munitsipal hokimiyatlar shahar haroratini tabiiy ravishda pasaytirish uchun millionlab qurg'oqchilikka chidamli daraxtlar ekmoqchilar (are going to plant). Jamoat transporti tarmoqlari to'liq nol chiqindili elektr avtobuslar va quyosh energiyasida ishlaydigan tramvaylarda harakatlanadigan bo'ladi.

Toshkentda ham ulkan ekologik loyihalar allaqachon boshlangan. Shahar quruvchilari keng velosiped yo'laklarini barpo etish va turar-joy tumanlarida qayta tiklanuvchi energiya qurilmalarini modernizatsiya qilmoqchilar. Ushbu uzoqni ko'zlagan sarmoyalar kelajak avlodlar uchun qulay, yashash uchun arzigulik va barqaror muhit yaratilishini ko'rsatmoqda.`,
        vocabularyFootnotes: [
          { word: 'thoroughfares', meaning: 'katta qatnov yo\'llari' },
          { word: 'drought-resistant', meaning: 'qurg\'oqchilikka chidamli' },
          { word: 'sustainable', meaning: 'barqaror, ekologik' }
        ],
        comprehensionQuestions: [
          { id: 'rq44-1', question: 'What are global capitals going to transform busy roads into?', options: ['Lush pedestrian greenways', 'More parking lots', 'Factories', 'Airports'], correctIndex: 0, explanation: 'Piyodalar yashil yo\'laklariga.' },
          { id: 'rq44-2', question: 'What are city developers in Tashkent going to construct?', options: ['Extensive bicycle paths and renewable energy installations', 'Coal power plants', 'High walls', 'Nothing'], correctIndex: 0, explanation: 'Keng velosiped yo\'laklari va qayta tiklanuvchi energiya.' }
        ]
      },
      speaking: {
        dialogues: [
          { speaker: 'A', text: 'What are you going to do this weekend?' },
          { speaker: 'B', text: 'I am going to visit my relatives and study for the English module test.' },
          { speaker: 'A', text: 'Are you going to play football with us on Sunday?' },
          { speaker: 'B', text: 'Yes, I would love to! Count me in.' }
        ],
        questionsAndAnswers: [
          { question: 'What are you going to do tomorrow?', answer: 'Tomorrow I am going to attend my lectures and finish my programming assignment.' },
          { question: 'Are you going to travel anywhere next summer?', answer: 'Yes, we are going to travel to the mountains in July.' }
        ],
        pronunciationDrills: [
          'I am going to /aɪ əm ˈɡəʊɪŋ tuː/ (norasmiy tez nutqda: /aɪm ˈɡənə/)',
          'It is going to rain /ɪt ɪz ˈɡəʊɪŋ tuː reɪn/',
          'Are you going to...? /ˈɑː juː ˈɡəʊɪŋ tuː/'
        ],
        task: 'Kelgusi hafta qilmoqchi bo\'lgan 3 ta rejangizni "I am going to..." yordamida ayting.'
      },
      writing: {
        prompt: 'Kelasi haftalik rejalaringiz haqida "be going to" (am/is/are going to) yordamida 6-8 ta gap yozing ("Next week, I am going to...", "My friend is going to...", "We aren\'t going to...").',
        sentenceStarters: [
          'Next week is going to be very exciting.',
          'On Monday, I am going to ...',
          'On Wednesday, my friend and I are going to ...',
          'We aren\'t going to ...',
          'At the weekend, I am going to ...'
        ],
        modelResponse: 'Next week is going to be very busy and productive for me. On Monday morning, I am going to start my new online course in data analysis. On Wednesday afternoon, my friend and I are going to study English in the central library. We aren\'t going to waste time on social media. On Friday evening, my family is going to celebrate my sister\'s birthday. At the weekend, I am going to cycle in the park.'
      },
      interactivePractice: [
        { id: 'p44-1', type: 'multiple_choice', prompt: 'I ___ going to buy a new laptop.', options: ['am', 'is', 'are', 'be'], correctAnswer: 'am', points: 10 },
        { id: 'p44-2', type: 'multiple_choice', prompt: 'She is going to ___ (visit) London.', options: ['visit', 'visits', 'visiting', 'visited'], correctAnswer: 'visit', points: 10, explanation: 'going to dan keyin V1 keladi.' },
        { id: 'p44-3', type: 'fill_blank', prompt: 'Look at the dark clouds! It is going to ___ (rain).', correctAnswer: 'rain', points: 10 },
        { id: 'p44-4', type: 'matching', prompt: 'Match subject with be going to:', pairs: [
          { left: 'I', right: 'am going to' },
          { left: 'He / She', right: 'is going to' },
          { left: 'You / We / They', right: 'are going to' },
          { left: 'The team', right: 'is going to' }
        ], points: 15 },
        { id: 'p44-5', type: 'sentence_reorder', prompt: 'Put words in order:', words: ['going', 'am', 'I', 'study', 'to', 'tonight'], correctSentence: 'I am going to study tonight', points: 10 },
        { id: 'p44-6', type: 'true_false', prompt: 'Sentence "I going to travel tomorrow" is correct.', correctAnswer: 'false', points: 10, explanation: '"am" tushib qolgan: "I am going to travel".' },
        { id: 'p44-7', type: 'translation', prompt: 'Tarjima: "U (qiz bola) ertaga nima qilmoqchi?"', correctAnswer: 'What is she going to do tomorrow?', options: ['What is she going to do tomorrow?', 'What she is going to do tomorrow?', 'What does she going to do?', 'What she going tomorrow?'], points: 10 },
        { id: 'p44-8', type: 'error_correction', prompt: 'Fix: "He is going to buys a car."', sentenceWithMistake: 'He is going to buys a car.', correctedSentence: 'He is going to buy a car.', points: 10 },
        { id: 'p44-9', type: 'multiple_choice', prompt: 'Which time word expresses future?', options: ['Tomorrow', 'Yesterday', 'Last year', 'Two days ago'], correctAnswer: 'Tomorrow', points: 10 },
        { id: 'p44-10', type: 'dialogue_complete', prompt: 'A: "Are you going to come?" B: "Yes, I ___."', options: ['am', 'do', 'will', 'going'], correctAnswer: 'am', points: 10 },
        { id: 'p44-11', type: 'fill_blank', prompt: 'We ___ (not / go) to sell our house.', correctAnswer: "aren't going", points: 10 },
        { id: 'p44-12', type: 'word_order', prompt: 'Order:', words: ['they', 'Are', 'travel', 'going', 'to', '?'], correctSentence: 'Are they going to travel ?', points: 10 },
        { id: 'p44-13', type: 'multiple_choice', prompt: 'Informal spoken reduction of "going to":', options: ['gonna', 'gotta', 'wanna', 'kinda'], correctAnswer: 'gonna', points: 10 },
        { id: 'p44-14', type: 'fill_blank', prompt: 'My parents are going to ___ (arrive) next week.', correctAnswer: 'arrive', points: 10 },
        { id: 'p44-15', type: 'multiple_choice', prompt: 'Choose correct prediction with present evidence:', options: ['The vase is wobbling; it is going to fall!', 'The vase falls yesterday.', 'The vase was fall.', 'The vase will to fall.'], correctAnswer: 'The vase is wobbling; it is going to fall!', points: 10 }
      ],
      gamification: {
        xpReward: 100,
        badgeUnlocked: 'Future Visionary',
        badgeIcon: 'Compass',
        streakBonus: true
      },
      finalQuiz: [
        { id: 'fq44-1', question: 'What is the formula for "be going to" affirmative?', options: ['Subject + am/is/are + going to + Base Verb', 'Subject + will + -ing', 'Subject + did + going to', 'Subject + have + going'], correctIndex: 0, explanation: 'am/is/are + going to + Base Verb.' },
        { id: 'fq44-2', question: 'When is "be going to" used?', options: ['For planned intentions and predictions based on present evidence', 'Only for past events', 'Only for habits', 'Never in English'], correctIndex: 0, explanation: 'Rejalashtirilgan niyatlar va dalilli bashoratlar uchun.' },
        { id: 'fq44-3', question: 'Which sentence has correct grammar?', options: ['She is going to start a new job.', 'She going to start a new job.', 'She is going to starts a job.', 'She is to going start.'], correctIndex: 0, explanation: 'She is going to start.' },
        { id: 'fq44-4', question: 'Negative form: "I am going to buy it" ->', options: ['I am not going to buy it.', 'I don\'t going to buy it.', 'I not going to buy it.', 'I isn\'t going to buy it.'], correctIndex: 0, explanation: 'I am not going to buy it.' },
        { id: 'fq44-5', question: 'Question form: "You are going to study" ->', options: ['Are you going to study?', 'Do you going to study?', 'Will you going to study?', 'Is you going to study?'], correctIndex: 0, explanation: 'Are you going to study?' },
        { id: 'fq44-6', question: 'What is the informal spoken form of "going to"?', options: ['Gonna', 'Wanna', 'Gotta', 'Dunno'], correctIndex: 0, explanation: 'Gonna.' },
        { id: 'fq44-7', question: 'Complete: "Look at the dark clouds! It ___ rain."', options: ['is going to', 'was', 'did', 'goes to'], correctIndex: 0, explanation: 'is going to rain.' },
        { id: 'fq44-8', question: 'Which time expression points to the future?', options: ['Next month', 'Last month', 'Two months ago', 'Yesterday'], correctIndex: 0, explanation: 'Next month.' },
        { id: 'fq44-9', question: 'Short answer: "Are they going to win?" — "Yes, they ___."', options: ['are', 'do', 'will', 'going'], correctIndex: 0, explanation: 'Yes, they are.' },
        { id: 'fq44-10', question: 'What does "soon" mean?', options: ['Tez orada', 'Kecha', 'Hech qachon', 'Oldin'], correctIndex: 0, explanation: 'Tez orada.' }
      ],
      homework: {
        taskTitle: 'Kelgusi 3 oylik rejam',
        instructions: 'Kelgusi uch oy davomida (next month, in two months, this summer) nimalar qilmoqchi ekanligingizni (o\'qish, sayohat, sport, sotib olish) "be going to" yordamida 60-80 so\'zda yozing.',
        minWords: 60,
        submissionType: 'text'
      },
      teacherReview: {
        criteria: ['To be (am/is/are) va going to to\'g\'ri moslashtirilishi', 'Kelajak signallari (tomorrow, next week) kiritilgani', 'Fe\'l shaklining tozaligi (V1)'],
        aiReviewPrompt: 'Verify subject-verb agreement in "be going to + bare infinitive" for future plans.'
      },
      completion: {
        minPassingScore: 75,
        unlockNextLesson: true
      }
    }
  ]
};
