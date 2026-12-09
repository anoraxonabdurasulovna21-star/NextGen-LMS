import { EnglishModule } from '../../types';

export const MODULE_6: EnglishModule = {
  id: 'mod-a1-6',
  order: 6,
  title: 'MODUL 6. GRAMMAR FOUNDATIONS (Grammatika poydevori)',
  description: 'Present Simple inkor (don\'t / doesn\'t) va so\'roq shakllari (Do / Does), takroriylik ravishlari (always, usually, never) va maxsus Wh-savollar.',
  finalExam: {
    id: 'exam-mod-6',
    title: 'Modul 6 Yakuniy Nazorat Testi: Grammar Foundations Mastery',
    passingScore: 80,
    questions: [
      { id: 'm6-q1', type: 'single', prompt: 'Choose the correct negative sentence: "She ___ drink coffee."', options: ['don\'t', 'doesn\'t', 'isn\'t', 'not'], correctAnswer: 1, points: 10, explanation: 'She bilan yordamchi fe\'l "doesn\'t" bo\'ladi.' },
      { id: 'm6-q2', type: 'single', prompt: 'In a question with "Does", what happens to the main verb?', options: ['It keeps the -s ending', 'It returns to base form (no -s)', 'It changes to past tense', 'It gets -ing'], correctAnswer: 1, points: 10, explanation: 'Does yordamchi fe\'li kelganda asosiy fe\'lning -s qo\'shimchasi tushib qoladi!' },
      { id: 'm6-q3', type: 'single', prompt: 'Where do adverbs of frequency (e.g. usually) go in a sentence?', options: ['After the main verb', 'Before the main verb, but after the verb "to be"', 'Always at the end of the sentence', 'Only at the very start'], correctAnswer: 1, points: 10, explanation: 'Asosiy fe\'ldan oldin, lekin "to be" fe\'lidan keyin qo\'yiladi.' },
      { id: 'm6-q4', type: 'single', prompt: 'Which question word asks about a location or place?', options: ['When', 'Why', 'Where', 'Who'], correctAnswer: 2, points: 10, explanation: 'Where = Qayerda / Qayerga.' },
      { id: 'm6-q5', type: 'fill_blank', prompt: 'Complete: "___ do you live?" — "In Tashkent."', correctAnswer: 'Where', points: 10, explanation: 'Joy so\'ralganda "Where" ishlatiladi.' },
      { id: 'm6-q6', type: 'single', prompt: '"Do they speak English?" — "Yes, they ___."', options: ['speak', 'do', 'are', 'does'], correctAnswer: 1, points: 10, explanation: 'Qisqa tasdiq javob: "Yes, they do."' },
      { id: 'm6-q7', type: 'single', prompt: 'Choose the correct word order:', options: ['He always is late.', 'He is always late.', 'Always he is late.', 'He late always is.'], correctAnswer: 1, points: 10, explanation: '"To be" fe\'lidan keyin: He is always late.' },
      { id: 'm6-q8', type: 'single', prompt: 'Which adverb of frequency means 0% of the time?', options: ['Always', 'Sometimes', 'Never', 'Often'], correctAnswer: 2, points: 10, explanation: 'Never = Hech qachon (0%).' },
      { id: 'm6-q9', type: 'fill_blank', prompt: 'Does he ___ (play) football? (play / plays)', correctAnswer: 'play', points: 10, explanation: 'Does bo\'lgani uchun asosiy fe\'l "play" bo\'ladi.' },
      { id: 'm6-q10', type: 'single', prompt: 'Which question word asks for a reason ("chunki" deb javob beriladi)?', options: ['What', 'Why', 'How', 'Which'], correctAnswer: 1, points: 10, explanation: 'Why = Nega / Nimaga.' }
    ]
  },
  lessons: [
    // LESSON 21: Present Simple: Negative
    {
      id: 'les-a1-21',
      order: 21,
      moduleId: 'mod-a1-6',
      moduleTitle: 'MODUL 6. GRAMMAR FOUNDATIONS',
      level: 'A1',
      title: '21. Present Simple: Negative (Inkor shakli)',
      description: 'Present Simple inkor formulasi: "don\'t" va "doesn\'t", asosiy fe\'lning -s qo\'shimchasini yo\'qotishi va kundalik inkordagi xatolar tahlili.',
      objectives: [
        'Don\'t (do not) va Doesn\'t (does not) yordamchi fe\'llarini to\'g\'ri tanlash',
        'Doesn\'t dan keyin asosiy fe\'lga -s qo\'shilmasligini ("He doesn\'t like", not "doesn\'t likes") qat\'iy o\'zlashtirish',
        'O\'zingiz va boshqalar qilmaydigan ishlar haqida to\'g\'ri gapirish'
      ],
      learningOutcomes: [
        'O\'zingiz yoqtirmaydigan yoki qilmaydigan ishlarni ravon inkor qilasiz',
        'Grammatikada eng ko\'p uchraydigan "doesn\'t + likes" xatosidan butkul xalos bo\'lasiz'
      ],
      estimatedMinutes: 45,
      videoLesson: {
        title: 'Present Simple Negative: Don\'t vs Doesn\'t - Master the Rules Easily',
        videoUrl: 'https://www.youtube.com/embed/g2_bO_6b7U4',
        durationMinutes: 8,
        explanationUz: 'Ushbu videoda "don\'t" va "doesn\'t" yordamchi fe\'llari misollar bilan tushuntiriladi.',
        transcriptEn: 'To make negative sentences in Present Simple, we need help from "do" and "does". Add "not": do not becomes "don\'t", does not becomes "doesn\'t". With he, she, it, the -s moves into does, so the main verb stays in base form: He doesn\'t like coffee!',
        subtitlesEn: 'I don\'t, you don\'t, he doesn\'t, she doesn\'t, it doesn\'t, we don\'t, they don\'t.',
        questions: [
          { id: 'vq21-1', question: 'Which auxiliary is used with "He" in negative?', options: ['don\'t', 'doesn\'t', 'isn\'t', 'haven\'t'], correctIndex: 1, explanation: 'He bilan "doesn\'t" ishlatiladi.' },
          { id: 'vq21-2', question: 'What is the base form of the verb after "doesn\'t"?', options: ['It has -s', 'It does not have -s (bare infinitive)', 'It has -ed', 'It has -ing'], correctIndex: 1, explanation: 'Doesn\'t dan keyin fe\'l sof asosiy shaklda (s qo\'shimchasiz) turadi.' }
        ]
      },
      detailedTheory: {
        summaryUz: 'Present Simple inkor shakli yordamchi fe\'llar (auxiliary verbs) yordamida yasaladi. "Do" va "Does" fe\'llari o\'zbekchaga tarjima qilinmaydi, faqat inkorlikni bildirishga xizmat qiladi.',
        rules: [
          {
            title: '1. Inkor formulasi',
            rule: 'I / You / We / They + DON\'T (do not) + V1\nHe / She / It + DOESN\'T (does not) + V1',
            formula: 'Subject + don\'t / doesn\'t + Verb(base) + Object',
            explanationUz: 'I don\'t eat meat. (Men go\'sht yemayman.)\nShe doesn\'t drink coffee. (U kofe ichmaydi.)',
            commonMistakes: [
              'O\'quvchilarning eng katta xatosi: "He doesn\'t works." -> To\'g\'ri: "He doesn\'t work." (Chunki -s qo\'shimchasini does olib ketgan!)',
              'Xato: "I no like it." -> To\'g\'ri: "I don\'t like it."'
            ]
          },
          {
            title: '2. "Don\'t" va "Doesn\'t" ning to be bilan solishtirilishi',
            rule: 'Agar gapda asosiy harakat fe\'li (work, study, live) bo\'lsa don\'t/doesn\'t ishlatiladi. Agar sifat yoki ot bo\'lsa isn\'t/aren\'t ishlatiladi!',
            explanationUz: 'Misol: He isn\'t a doctor (to be). Lekin: He doesn\'t work in a hospital (action verb).'
          }
        ]
      },
      explanation: `Present Simple inkor qoidalari:
- **I don't** like spicy food.
- **You don't** understand me.
- **We don't** watch horror movies.
- **They don't** live here anymore.

3-shaxs birlikda (he/she/it):
- **He doesn't** speak German. (speaks EMAS!)
- **She doesn't** eat fast food.
- **It doesn't** work properly.`,
      grammarRules: [
        {
          rule: 'Does yordamchi fe\'lida -s yashiringan',
          formula: 'Does = do + es -> Shuning uchun fe\'ldan -s olib tashlanadi',
          explanationUz: 'Inkor va so\'roq gaplarda asosiy fe\'lga hech qachon -s qo\'shilmaydi!',
          examples: [
            { english: 'She works hard -> She doesn\'t work hard.', uzbek: 'U qattiq ishlaydi -> U qattiq ishlamaydi.' }
          ]
        }
      ],
      examples: [
        { id: 'ex21-1', english: 'I don\'t drink sugary sodas because they are unhealthy.', uzbek: 'Men shakarli gazli ichimliklar ichmayman, chunki ular nosog\'lom.', audioText: 'I don\'t drink sugary sodas because they are unhealthy.' },
        { id: 'ex21-2', english: 'He doesn\'t drive to work; he takes the underground.', uzbek: 'U ishga mashinada bormaydi; metroga o\'tiradi.', audioText: 'He doesn\'t drive to work; he takes the underground.' },
        { id: 'ex21-3', english: 'We don\'t have lessons on Sunday.', uzbek: 'Yakshanba kuni bizda darslar bo\'lmaydi.', audioText: 'We don\'t have lessons on Sunday.' },
        { id: 'ex21-4', english: 'She doesn\'t watch television in her bedroom.', uzbek: 'U yotoqxonasida televizor tomosha qilmaydi.', audioText: 'She doesn\'t watch television in her bedroom.' },
        { id: 'ex21-5', english: 'They don\'t know the answer to this question.', uzbek: 'Ular bu savolning javobini bilishmaydi.', audioText: 'They don\'t know the answer to this question.' },
        { id: 'ex21-6', english: 'My brother doesn\'t like waking up early on weekends.', uzbek: 'Akam dam olish kunlari erta uyg\'onishni yoqtirmaydi.', audioText: 'My brother doesn\'t like waking up early on weekends.' },
        { id: 'ex21-7', english: 'This old computer doesn\'t work very fast.', uzbek: 'Bu eski kompyuter unchalik tez ishlamaydi.', audioText: 'This old computer doesn\'t work very fast.' },
        { id: 'ex21-8', english: 'You don\'t need to worry about the exam results.', uzbek: 'Imtihon natijalari haqida xavotir olishingiz shart emas.', audioText: 'You don\'t need to worry about the exam results.' },
        { id: 'ex21-9', english: 'My parents don\'t speak Spanish, but they speak Russian.', uzbek: 'Ota-onam ispancha gapirmaydilar, lekin ruscha gapiradilar.', audioText: 'My parents don\'t speak Spanish, but they speak Russian.' },
        { id: 'ex21-10', english: 'It doesn\'t rain very often in summer in Uzbekistan.', uzbek: 'O\'zbekistonda yozda juda kam yomg\'ir yog\'adi.', audioText: 'It doesn\'t rain very often in summer in Uzbekistan.' }
      ],
      vocabulary: [
        { id: 'v21-1', word: 'don\'t', transcription: '/dəʊnt/', partOfSpeech: 'contraction', translation: 'inkor yordamchisi (do not)', example: 'I don\'t know.', audioText: 'don\'t' },
        { id: 'v21-2', word: 'doesn\'t', transcription: '/ˈdʌznt/', partOfSpeech: 'contraction', translation: 'inkor yordamchisi (does not)', example: 'He doesn\'t care.', audioText: 'doesn\'t' },
        { id: 'v21-3', word: 'understand', transcription: '/ˌʌndəˈstænd/', partOfSpeech: 'verb', translation: 'tushunmoq', example: 'I understand English.', audioText: 'understand' },
        { id: 'v21-4', word: 'remember', transcription: '/rɪˈmembə/', partOfSpeech: 'verb', translation: 'eslamoq, yodda tutmoq', example: 'I don\'t remember his name.', audioText: 'remember' },
        { id: 'v21-5', word: 'forget', transcription: '/fəˈɡet/', partOfSpeech: 'verb', translation: 'unutmoq', example: 'Don\'t forget your keys.', audioText: 'forget' },
        { id: 'v21-6', word: 'believe', transcription: '/bɪˈliːv/', partOfSpeech: 'verb', translation: 'ishonmoq', example: 'I believe you.', audioText: 'believe' },
        { id: 'v21-7', word: 'need', transcription: '/niːd/', partOfSpeech: 'verb', translation: 'muhtoj bo\'lmoq, kerak bo\'lmoq', example: 'We don\'t need help.', audioText: 'need' },
        { id: 'v21-8', word: 'want', transcription: '/wɒnt/', partOfSpeech: 'verb', translation: 'xohlamoq', example: 'She doesn\'t want tea.', audioText: 'want' },
        { id: 'v21-9', word: 'smoke', transcription: '/sməʊk/', partOfSpeech: 'verb', translation: 'chekish qilmoq', example: 'He doesn\'t smoke.', audioText: 'smoke' },
        { id: 'v21-10', word: 'cost', transcription: '/kɒst/', partOfSpeech: 'verb', translation: 'turmoq (narxi)', example: 'It doesn\'t cost much.', audioText: 'cost' },
        { id: 'v21-11', word: 'rain', transcription: '/reɪn/', partOfSpeech: 'verb', translation: 'yomg\'ir yog\'moq', example: 'It doesn\'t rain today.', audioText: 'rain' },
        { id: 'v21-12', word: 'snow', transcription: '/snəʊ/', partOfSpeech: 'verb', translation: 'qor yog\'moq', example: 'It doesn\'t snow here.', audioText: 'snow' },
        { id: 'v21-13', word: 'agree', transcription: '/əˈɡriː/', partOfSpeech: 'verb', translation: 'rozi bo\'lmoq', example: 'I don\'t agree with that.', audioText: 'agree' },
        { id: 'v21-14', word: 'hear', transcription: '/hɪə/', partOfSpeech: 'verb', translation: 'eshitmoq', example: 'I don\'t hear any noise.', audioText: 'hear' },
        { id: 'v21-15', word: 'feel', transcription: '/fiːl/', partOfSpeech: 'verb', translation: 'his qilmoq', example: 'She doesn\'t feel well.', audioText: 'feel' },
        { id: 'v21-16', word: 'mind', transcription: '/maɪnd/', partOfSpeech: 'verb', translation: 'e\'tiroz bildirmoq', example: 'I don\'t mind waiting.', audioText: 'mind' },
        { id: 'v21-17', word: 'worry', transcription: '/ˈwʌri/', partOfSpeech: 'verb', translation: 'xavotirlanmoq', example: 'Don\'t worry, be happy.', audioText: 'worry' },
        { id: 'v21-18', word: 'mean', transcription: '/miːn/', partOfSpeech: 'verb', translation: 'anglatmoq', example: 'It doesn\'t mean that.', audioText: 'mean' },
        { id: 'v21-19', word: 'matter', transcription: '/ˈmætə/', partOfSpeech: 'verb', translation: 'ahamiyatga ega bo\'lmoq', example: 'It doesn\'t matter.', audioText: 'matter' },
        { id: 'v21-20', word: 'hate', transcription: '/heɪt/', partOfSpeech: 'verb', translation: 'yomon ko\'rmoq', example: 'I don\'t hate winter.', audioText: 'hate' }
      ],
      listening: {
        title: 'Dietary Preferences',
        audioUrl: '',
        speakers: ['Server', 'Customer'],
        transcript: `Server: Are you ready to order lunch, sir?
Customer: Yes. Do you have any vegetarian options? I don\'t eat beef or chicken.
Server: Certainly. We have a delicious pasta with mushrooms and tomato sauce. It doesn\'t contain any meat products.
Customer: That sounds great. And my friend doesn\'t drink dairy milk. Have you got oat milk?
Server: Yes, we do!`,
        translationUz: `Ofitsiant: Janob, tushlik buyurtma qilishga tayyormisiz?
Mijoz: Ha. Vegetariancha taomlaringiz bormi? Men mol go'shti yoki tovuq go'shti yemayman.
Ofitsiant: Albatta. Bizda qo'ziqorin va pomidor qaylasi bilan tayyorlangan mazali pasta bor. Unda hech qanday go'sht mahsulotlari mavjud emas.
Mijoz: Juda yaxshi. Do'stim esa sut mahsulotlarini ichmaydi. Sizda suli suti (oat milk) bormi?
Ofitsiant: Ha, bor!`,
        questions: [
          { id: 'lq21-1', question: 'What does the customer NOT eat?', options: ['Pasta', 'Beef or chicken (meat)', 'Vegetables', 'Mushrooms'], correctIndex: 1, explanation: 'Go\'sht yemaydi (doesn\'t eat beef or chicken).' },
          { id: 'lq21-2', question: 'What does his friend not drink?', options: ['Tea', 'Dairy milk', 'Water', 'Coffee'], correctIndex: 1, explanation: 'Oddiy sut ichmaydi (doesn\'t drink dairy milk).' }
        ]
      },
      reading: {
        title: 'Healthy Habits: What Doctors Don\'t Do',
        content: `Many people think staying healthy requires extreme effort, but experienced physicians emphasize simple daily prohibitions.

First, cardiologists don\'t skip breakfast because a nutritious morning meal stabilizes blood sugar levels. Second, dentists don\'t drink fizzy sugary drinks throughout the day; they prefer plain water or unsweetened herbal tea. Third, eye specialists don\'t stare at digital screens continuously without taking breaks. Every twenty minutes, they look into the distance to relax their eye muscles. Finally, long-lived people don\'t carry excessive stress; they walk outdoors regularly and practice mindful breathing.`,
        translationUz: `Ko'pchilik sog'lom bo'lish uchun favqulodda kuch talab qilinadi deb o'ylaydi, ammo tajribali shifokorlar oddiy kundalik taqiqlarga e'tibor qaratadilar.

Birinchidan, kardiologlar nonushtani qoldirmaydilar (don't skip), chunki to'yimli ertalabki taom qondagi shakar me'yorini barqarorlashtiradi. Ikkinchidan, stomatologlar kun davomida shakarli gazlangan ichimliklar ichmaydilar; ular toza suv yoki shakarsiz giyohli choyni afzal biladilar. Uchinchidan, ko'z shifokorlari tanaffuslarsiz raqamli ekranlarga uzluksiz tikilmaydilar. Har 20 daqiqada ular ko'z mushaklarini bo'shashtirish uchun uzoqqa qaraydilar. Nihoyat, uzoq umr ko'ruvchilar ortiqcha stressni o'zlarida saqlamaydilar; ular muntazam ochiq havoda sayr qiladilar.`,
        vocabularyFootnotes: [
          { word: 'physician', meaning: 'shifokor, do\'xtir' },
          { word: 'skip', meaning: 'o\'tkazib yubormoq, qoldirmoq' },
          { word: 'excessive', meaning: 'haddan ortiq' }
        ],
        comprehensionQuestions: [
          { id: 'rq21-1', question: 'Why don\'t cardiologists skip breakfast?', options: ['To save time', 'Because it stabilizes blood sugar levels', 'To lose weight', 'They love pancakes'], correctIndex: 1, explanation: 'Qondagi shakarni barqarorlashtiradi.' },
          { id: 'rq21-2', question: 'What do dentists prefer to drink instead of sugary sodas?', options: ['Plain water or unsweetened herbal tea', 'Energy drinks', 'Fruit juice', 'Hot chocolate'], correctIndex: 0, explanation: 'Oddiy suv yoki giyohli choy.' }
        ]
      },
      speaking: {
        dialogues: [
          { speaker: 'A', text: 'Do you eat seafood?' },
          { speaker: 'B', text: 'No, I don\'t like fish or shrimp.' },
          { speaker: 'A', text: 'Does your sister drive a car?' },
          { speaker: 'B', text: 'No, she doesn\'t drive. She doesn\'t have a driving licence.' }
        ],
        questionsAndAnswers: [
          { question: 'What food do you not like?', answer: 'I don\'t like fast food and oily meals.' },
          { question: 'Does your father work on Saturdays?', answer: 'No, he doesn\'t work on Saturdays; he stays home.' }
        ],
        pronunciationDrills: [
          'Don\'t /dəʊnt/, Doesn\'t /ˈdʌznt/',
          'He doesn\'t like /hiː ˈdʌznt laɪk/',
          'It doesn\'t matter /ɪt ˈdʌznt ˈmætə/'
        ],
        task: 'O\'zingiz qilmaydigan 3 ta va do\'stingiz qilmaydigan 2 ta harakatni (inkor gaplarni) ovoz chiqarib ayting.'
      },
      writing: {
        prompt: 'Siz va oilangiz nimalarni xush ko\'rmasligi yoki qilmasligi haqida 5-7 ta inkor gap yozing ("I don\'t ...", "My father doesn\'t ...").',
        sentenceStarters: [
          'I don\'t like ...',
          'I don\'t eat ...',
          'My brother doesn\'t ...',
          'My parents don\'t ...',
          'We don\'t usually ...'
        ],
        modelResponse: 'I don\'t like waking up late because I love morning quietness. I don\'t drink coffee after 5 PM because I want to sleep well. My brother doesn\'t watch television; he prefers reading novels. My parents don\'t work on Sundays. We don\'t usually eat junk food.'
      },
      interactivePractice: [
        { id: 'p21-1', type: 'multiple_choice', prompt: 'She ___ (not / eat) fast food.', options: ['doesn\'t eat', 'don\'t eat', 'doesn\'t eats', 'not eat'], correctAnswer: 'doesn\'t eat', points: 10 },
        { id: 'p21-2', type: 'fill_blank', prompt: 'I ___ understand this rule. (don\'t / doesn\'t)', correctAnswer: "don't", points: 10 },
        { id: 'p21-3', type: 'multiple_choice', prompt: 'They ___ live in this neighborhood.', options: ['don\'t', 'doesn\'t', 'aren\'t', 'isn\'t'], correctAnswer: 'don\'t', points: 10 },
        { id: 'p21-4', type: 'sentence_reorder', prompt: 'Put words in order:', words: ['doesn\'t', 'smoke', 'My', 'father'], correctSentence: 'My father doesn\'t smoke', points: 10 },
        { id: 'p21-5', type: 'error_correction', prompt: 'Correct the error: "He doesn\'t likes football."', sentenceWithMistake: 'He doesn\'t likes football.', correctedSentence: 'He doesn\'t like football.', points: 10 },
        { id: 'p21-6', type: 'matching', prompt: 'Match subjects with auxiliary:', pairs: [
          { left: 'I / We / They', right: 'don\'t' },
          { left: 'He / She / It', right: 'doesn\'t' },
          { left: 'My sisters', right: 'don\'t' },
          { left: 'The cat', right: 'doesn\'t' }
        ], points: 15 },
        { id: 'p21-7', type: 'true_false', prompt: 'Sentence "She doesn\'t works here" is correct.', correctAnswer: 'false', points: 10, explanation: 'Noto\'g\'ri! Doesn\'t dan keyin "work" bo\'ladi, works emas.' },
        { id: 'p21-8', type: 'translation', prompt: 'Tarjima: "Biz go\'sht yemaymiz."', correctAnswer: 'We don\'t eat meat', options: ['We don\'t eat meat', 'We doesn\'t eat meat', 'We no eat meat', 'We aren\'t eat meat'], points: 10 },
        { id: 'p21-9', type: 'fill_blank', prompt: 'It ___ snow in summer. (don\'t / doesn\'t)', correctAnswer: "doesn't", points: 10 },
        { id: 'p21-10', type: 'dialogue_complete', prompt: 'A: "Do you play chess?" B: "No, I ___."', options: ['don\'t', 'doesn\'t', 'am not', 'no'], correctAnswer: 'don\'t', points: 10 },
        { id: 'p21-11', type: 'multiple_choice', prompt: 'Which sentence is correct?', options: ['David doesn\'t speak Russian.', 'David don\'t speaks Russian.', 'David not speak Russian.', 'David doesn\'t speaks Russian.'], correctAnswer: 'David doesn\'t speak Russian.', points: 10 },
        { id: 'p21-12', type: 'word_order', prompt: 'Build sentence:', words: ['want', 'don\'t', 'I', 'tea'], correctSentence: 'I don\'t want tea', points: 10 },
        { id: 'p21-13', type: 'fill_blank', prompt: 'My friend doesn\'t ___ (drive) a car.', correctAnswer: 'drive', points: 10 },
        { id: 'p21-14', type: 'multiple_choice', prompt: 'Negative of "The train arrives at 6":', options: ['The train doesn\'t arrive at 6.', 'The train don\'t arrive at 6.', 'The train doesn\'t arrives at 6.', 'The train not arrives at 6.'], correctAnswer: 'The train doesn\'t arrive at 6.', points: 10 },
        { id: 'p21-15', type: 'error_correction', prompt: 'Fix: "I no know."', sentenceWithMistake: 'I no know.', correctedSentence: 'I don\'t know.', points: 10 }
      ],
      gamification: {
        xpReward: 100,
        badgeUnlocked: 'Negative Form Ninja',
        badgeIcon: 'ShieldAlert',
        streakBonus: true
      },
      finalQuiz: [
        { id: 'fq21-1', question: 'Choose correct auxiliary: "She ___ have a car."', options: ['doesn\'t', 'don\'t', 'isn\'t', 'aren\'t'], correctIndex: 0, explanation: 'She bilan doesn\'t.' },
        { id: 'fq21-2', question: '"We ___ go to school on Saturdays."', options: ['don\'t', 'doesn\'t', 'aren\'t', 'not'], correctIndex: 0, explanation: 'We bilan don\'t.' },
        { id: 'fq21-3', question: 'What is wrong with: "He doesn\'t plays tennis"?', options: ['"plays" should be "play"', '"doesn\'t" should be "don\'t"', '"tennis" is misspelled', 'Nothing is wrong'], correctIndex: 0, explanation: 'doesn\'t dan keyin fe\'lga -s qo\'shilmaydi.' },
        { id: 'fq21-4', question: 'How do you say "Men xitoycha tushunmayman"?', options: ['I don\'t understand Chinese.', 'I doesn\'t understand Chinese.', 'I not understand Chinese.', 'I am not understand Chinese.'], correctIndex: 0, explanation: 'I don\'t understand Chinese.' },
        { id: 'fq21-5', question: 'Negative of: "My brother studies biology" ->', options: ['My brother doesn\'t study biology.', 'My brother doesn\'t studies biology.', 'My brother don\'t study biology.', 'My brother isn\'t study biology.'], correctIndex: 0, explanation: 'doesn\'t study.' },
        { id: 'fq21-6', question: 'Complete: "They ___ like winter weather."', options: ['don\'t', 'doesn\'t', 'aren\'t', 'no'], correctIndex: 0, explanation: 'They don\'t.' },
        { id: 'fq21-7', question: 'What does "It doesn\'t matter" mean?', options: ['Ahamiyati yo\'q / Hechqisi yo\'q', 'U ishlamayapti', 'U arzon emas', 'Bu qiyin'], correctIndex: 0, explanation: 'Hechqisi yo\'q.' },
        { id: 'fq21-8', question: 'Which subject takes "don\'t"?', options: ['You', 'He', 'She', 'The dog'], correctIndex: 0, explanation: 'You don\'t.' },
        { id: 'fq21-9', question: 'Full form of "doesn\'t":', options: ['does not', 'do not', 'did not', 'done not'], correctIndex: 0, explanation: 'does not.' },
        { id: 'fq21-10', question: 'Which sentence is grammatically correct?', options: ['She doesn\'t drink coffee.', 'She isn\'t drink coffee.', 'She don\'t drinks coffee.', 'She not drinks coffee.'], correctIndex: 0, explanation: 'She doesn\'t drink coffee.' }
      ],
      homework: {
        taskTitle: 'O\'zingiz va oilangiz qilmaydigan ishlar ro\'yxati',
        instructions: 'O\'zingiz qilmaydigan 3 ta ish ("I don\'t ...") va biror yaqiningiz qilmaydigan 3 ta ishni ("He/She doesn\'t ...") yozma ravishda taqdim eting.',
        minWords: 50,
        submissionType: 'text'
      },
      teacherReview: {
        criteria: ['Don\'t va doesn\'t to\'g\'ri ajratilishi', 'Fe\'ldan -s tushib qolishi', 'Mazmuniy to\'g\'rilik'],
        aiReviewPrompt: 'Verify lack of -s on main verbs after doesn\'t.'
      },
      completion: {
        minPassingScore: 75,
        unlockNextLesson: true
      }
    },

    // LESSON 22: Present Simple: Questions
    {
      id: 'les-a1-22',
      order: 22,
      moduleId: 'mod-a1-6',
      moduleTitle: 'MODUL 6. GRAMMAR FOUNDATIONS',
      level: 'A1',
      title: '22. Present Simple: Questions (So\'roq shakli)',
      description: 'Umumiy so\'roqlar (Yes/No questions), "Do" va "Does" yordamchi fe\'llari orqali savol tuzish va qisqa javoblar berish.',
      objectives: [
        'Present Simple so\'roq gaplarida so\'z tartibini (Do/Does + Subject + Verb) mukammal o\'rganish',
        '"Do you...?" va "Does he/she...?" savollarini xatosiz tuzish',
        'Qisqa javoblarni to\'g\'ri berish (Yes, I do. / No, he doesn\'t.)'
      ],
      learningOutcomes: [
        'Suhbatdoshdan uning kasbi, qiziqishlari va odatlari haqida savol so\'ray olasiz',
        'Berilgan savollarga ingliz odobiga xos qisqa javob qaytara olasiz'
      ],
      estimatedMinutes: 45,
      videoLesson: {
        title: 'Present Simple Questions - Do and Does Explained with Real Examples',
        videoUrl: 'https://www.youtube.com/embed/n3o_nQYV_E0',
        durationMinutes: 8,
        explanationUz: 'Ushbu videoda "Do" va "Does" yordamchi fe\'llari bilan savol tuzish qoidalari jonli dialoglarda ko\'rsatilgan.',
        transcriptEn: 'To ask a question in Present Simple, put DO or DOES at the beginning of the sentence. Do you speak English? Does she work here? The main verb always stays in its base form. Never say "Does she works?" - say "Does she work?"',
        subtitlesEn: 'Do I? Do you? Does he? Does she? Does it? Do we? Do they?',
        questions: [
          { id: 'vq22-1', question: 'Where does "Do" or "Does" go in a question?', options: ['At the end', 'Before the subject at the beginning', 'After the main verb', 'Nowhere'], correctIndex: 1, explanation: 'Savol gap boshida, egadan oldin keladi.' },
          { id: 'vq22-2', question: 'Which question is correct?', options: ['Does he live here?', 'Does he lives here?', 'Do he live here?', 'Is he live here?'], correctIndex: 0, explanation: '"Does he live here?" to\'g\'ri, chunki does kelganda live -s siz bo\'ladi.' }
        ]
      },
      detailedTheory: {
        summaryUz: 'Umumiy so\'roq gaplar (Yes/No questions) ha yoki yo\'q deb javob berishni talab qiluvchi savollardir. Ular gap boshida DO yoki DOES bilan boshlanadi.',
        rules: [
          {
            title: '1. So\'roq formulasi',
            rule: 'DO + I / you / we / they + V1 (asosiy fe\'l)?\nDOES + he / she / it + V1 (asosiy fe\'l)?',
            formula: 'Do / Does + Subject + Base Verb + Object?',
            explanationUz: 'Do you live in Tashkent? (Toshkentda yashaysizmi?)\nDoes your brother play football? (Akangiz futbol o\'ynaydimi?)',
            commonMistakes: [
              'Xato: "You speak English?" (Intonatsiya bilan emas, DO bilan savol berilishi shart!)',
              'Xato: "Does she works?" -> To\'g\'ri: "Does she work?"'
            ]
          },
          {
            title: '2. Qisqa javoblar (Short Answers)',
            rule: 'Ingliz tilida faqat "Yes" yoki "No" deb qo\'yish qo\'pol hisoblanadi. Yordamchi fe\'l bilan to\'ldirish odob qoidasidir.',
            formula: 'Yes, I do. / No, I don\'t.\nYes, he does. / No, he doesn\'t.',
            explanationUz: '"Do you like tea?" — "Yes, I do." / "No, I don\'t."'
          }
        ]
      },
      explanation: `So'roq gaplar va qisqa javoblar:
- **Do you live here?**
  -> Yes, I do. / No, I don't.
- **Does he speak English?**
  -> Yes, he does. / No, he doesn't.
- **Do they have children?**
  -> Yes, they do. / No, they don't.
- **Does it work?**
  -> Yes, it does. / No, it doesn't.`,
      grammarRules: [
        {
          rule: 'Ega olmosh bo\'lmaganda Do / Does tanlash',
          formula: 'My friends (ko\'plik) -> Do my friends...?\nMy friend (birlik) -> Does my friend...?',
          explanationUz: 'Ega so\'ziga qarab Do yoki Does tanlanadi.',
          examples: [
            { english: 'Do your parents know about this?', uzbek: 'Ota-onangiz bundan xabardormi?' },
            { english: 'Does your father drive a car?', uzbek: 'Otangiz mashina haydaydimi?' }
          ]
        }
      ],
      examples: [
        { id: 'ex22-1', english: 'Do you play musical instruments?', uzbek: 'Siz musiqa asboblarini chalasizmi?', audioText: 'Do you play musical instruments?' },
        { id: 'ex22-2', english: 'Yes, I do. I play the acoustic guitar.', uzbek: 'Ha. Men akustik gitara chalishni bilaman.', audioText: 'Yes, I do. I play the acoustic guitar.' },
        { id: 'ex22-3', english: 'Does your sister work at a hospital?', uzbek: 'Opangiz shifoxonada ishlaydimi?', audioText: 'Does your sister work at a hospital?' },
        { id: 'ex22-4', english: 'No, she doesn\'t. She works at a bank.', uzbek: 'Yo\'q. U bankda ishlaydi.', audioText: 'No, she doesn\'t. She works at a bank.' },
        { id: 'ex22-5', english: 'Do they live near the city center?', uzbek: 'Ular shahar markazi yaqinida yashashadimi?', audioText: 'Do they live near the city center?' },
        { id: 'ex22-6', english: 'Does it take a long time to get there by bus?', uzbek: 'U yerga avtobusda borish ko\'p vaqt oladimi?', audioText: 'Does it take a long time to get there by bus?' },
        { id: 'ex22-7', english: 'Do you understand what the teacher is saying?', uzbek: 'O\'qituvchi nima deyayotganini tushunyapsizmi?', audioText: 'Do you understand what the teacher is saying?' },
        { id: 'ex22-8', english: 'Does this shop accept credit cards?', uzbek: 'Bu do\'kon bank kartalarini qabul qiladimi?', audioText: 'Does this shop accept credit cards?' },
        { id: 'ex22-9', english: 'Do we need to bring our passports tomorrow?', uzbek: 'Ertaga pasportlarimizni olib kelishimiz kerakmi?', audioText: 'Do we need to bring our passports tomorrow?' },
        { id: 'ex22-10', english: 'Does your brother like spicy food?', uzbek: 'Ukangiz achchiq ovqatlarni yoqtiradimi?', audioText: 'Does your brother like spicy food?' }
      ],
      vocabulary: [
        { id: 'v22-1', word: 'question', transcription: '/ˈkwestʃən/', partOfSpeech: 'noun', translation: 'savol', example: 'Ask a question.', audioText: 'question' },
        { id: 'v22-2', word: 'answer', transcription: '/ˈɑːnsə/', partOfSpeech: 'noun', translation: 'javob', example: 'Give an answer.', audioText: 'answer' },
        { id: 'v22-3', word: 'ask', transcription: '/ɑːsk/', partOfSpeech: 'verb', translation: 'so\'ramoq', example: 'Ask for directions.', audioText: 'ask' },
        { id: 'v22-4', word: 'accept', transcription: '/əkˈsept/', partOfSpeech: 'verb', translation: 'qabul qilmoq', example: 'Do you accept cards?', audioText: 'accept' },
        { id: 'v22-5', word: 'bring', transcription: '/brɪŋ/', partOfSpeech: 'verb', translation: 'olib kelmoq', example: 'Bring your notebook.', audioText: 'bring' },
        { id: 'v22-6', word: 'travel', transcription: '/ˈtrævl/', partOfSpeech: 'verb', translation: 'sayohat qilmoq', example: 'Do you travel abroad?', audioText: 'travel' },
        { id: 'v22-7', word: 'enjoy', transcription: '/ɪnˈdʒɔɪ/', partOfSpeech: 'verb', translation: 'rohatlanmoq, zavqlanmoq', example: 'Do you enjoy music?', audioText: 'enjoy' },
        { id: 'v22-8', word: 'spend', transcription: '/spend/', partOfSpeech: 'verb', translation: 'sarflamoq (pul/vaqt)', example: 'Do you spend much time?', audioText: 'spend' },
        { id: 'v22-9', word: 'happen', transcription: '/ˈhæpən/', partOfSpeech: 'verb', translation: 'sodir bo\'lmoq', example: 'Does it happen often?', audioText: 'happen' },
        { id: 'v22-10', word: 'prefer', transcription: '/prɪˈfɜː/', partOfSpeech: 'verb', translation: 'afzal ko\'rmoq', example: 'Do you prefer coffee or tea?', audioText: 'prefer' },
        { id: 'v22-11', word: 'check', transcription: '/tʃek/', partOfSpeech: 'verb', translation: 'tekshirmoq', example: 'Check the answers.', audioText: 'check' },
        { id: 'v22-12', word: 'open', transcription: '/ˈəʊpən/', partOfSpeech: 'verb', translation: 'ochilmoq', example: 'Does the bank open at 9?', audioText: 'open' },
        { id: 'v22-13', word: 'close', transcription: '/kləʊz/', partOfSpeech: 'verb', translation: 'yopilmoq', example: 'Does it close at 6?', audioText: 'close' },
        { id: 'v22-14', word: 'exercise', transcription: '/ˈeksəsaɪz/', partOfSpeech: 'verb', translation: 'mashq qilmoq, sport bilan shug\'ullanmoq', example: 'Do you exercise daily?', audioText: 'exercise' },
        { id: 'v22-15', word: 'swim', transcription: '/swɪm/', partOfSpeech: 'verb', translation: 'suzmoq', example: 'Do you swim well?', audioText: 'swim' },
        { id: 'v22-16', word: 'cook', transcription: '/kʊk/', partOfSpeech: 'verb', translation: 'ovqat pishirmoq', example: 'Does he cook dinner?', audioText: 'cook' },
        { id: 'v22-17', word: 'read', transcription: '/riːd/', partOfSpeech: 'verb', translation: 'o\'qimoq', example: 'Do you read books?', audioText: 'read' },
        { id: 'v22-18', word: 'listen', transcription: '/ˈlɪsn/', partOfSpeech: 'verb', translation: 'tinglamoq', example: 'Do you listen to podcasts?', audioText: 'listen' },
        { id: 'v22-19', word: 'speak', transcription: '/spiːk/', partOfSpeech: 'verb', translation: 'gapirmoq', example: 'Do you speak German?', audioText: 'speak' },
        { id: 'v22-20', word: 'know', transcription: '/nəʊ/', partOfSpeech: 'verb', translation: 'bilmoq', example: 'Do you know Mr. Brown?', audioText: 'know' }
      ],
      listening: {
        title: 'Job Interview Questions',
        audioUrl: '',
        speakers: ['Interviewer', 'Applicant'],
        transcript: `Interviewer: Welcome to our company. Do you live in Tashkent?
Applicant: Yes, I do. I live near the central park.
Interviewer: Great. Do you speak English and Russian fluently?
Applicant: Yes, I speak both languages, and I also study German online.
Interviewer: Wonderful. Does this position interest you because of international projects?
Applicant: Yes, it does. I want to build global software.`,
        translationUz: `Suhbat oluvchi: Kompaniyamizga xush kelibsiz. Toshkentda yashaysizmi?
Nomzod: Ha. Men markaziy bog' yaqinida yashayman.
Suhbat oluvchi: Ajoyib. Ingliz va rus tillarida ravon so'zlasha olasizmi?
Nomzod: Ha, ikkala tilda ham gapiraman, shuningdek onlayn nemis tilini ham o'rganmoqdaman.
Suhbat oluvchi: Juda yaxshi. Ushbu lavozim sizni xalqaro loyihalar tufayli qiziqtiryaptimi?
Nomzod: Ha, shunday. Men global dasturiy ta'minotlar yaratishni xohlayman.`,
        questions: [
          { id: 'lq22-1', question: 'Does the applicant live in Tashkent?', options: ['Yes, he does', 'No, he doesn\'t', 'He lives in London', 'Unknown'], correctIndex: 0, explanation: 'Yes, I do.' },
          { id: 'lq22-2', question: 'Which language does the applicant study online?', options: ['French', 'German', 'Spanish', 'Chinese'], correctIndex: 1, explanation: 'Nemis tili (German).' }
        ]
      },
      reading: {
        title: 'Getting to Know Your New Neighbor',
        content: `When a new family moves into an apartment building, it is customary to introduce oneself and ask polite questions.

"Do you need any help with your moving boxes?" is a very welcoming inquiry. Neighbours often ask: "Do you have young children?" or "Does your building pass work properly?" These inquiries foster community spirit and mutual support. In Britain, people frequently ask: "Do you have any pets?" because dogs and cats are very popular in households. If someone asks: "Do you know where the nearest supermarket is?", providing clear directions makes the newcomer feel warmly welcomed in their new home.`,
        translationUz: `Yangi oila ko'p qavatli uyga ko'chib kelganda, o'zini tanishtirish va muloyim savollar berish odat tusiga kirgan.

"Ko'chish qutilari bo'yicha yordam kerakmi?" degan savol juda iliq kutib olish belgisidir. Qo'shnilar ko'pincha: "Kichik yoshdagi farzandlaringiz bormi?" yoki "Uyga kirish ruxsatnomangiz (domofon kodi) yaxshi ishlayaptimi?" deb so'rashadi. Bunday savollar hamjihatlik va o'zaro qo'llab-quvvatlash muhitini yaratadi. Britaniyada odamlar tez-tez: "Sizda uy hayvonlari bormi?" deb so'rashadi, chunki xonadonlarda it va mushuklar juda qadrlanadi. Yangi ko'chib kelgan inson o'zini yangi uyida iliq kutib olingandek his qilishi juda muhimdir.`,
        vocabularyFootnotes: [
          { word: 'customary', meaning: 'odat tusiga kirgan, qabul qilingan' },
          { word: 'inquiry', meaning: 'savol, surishtiruv' },
          { word: 'foster', meaning: 'rivojlantirmoq, shakllantirmoq' }
        ],
        comprehensionQuestions: [
          { id: 'rq22-1', question: 'Why do British neighbours frequently ask about pets?', options: ['Pets are noisy', 'Dogs and cats are very popular in households', 'They don\'t like pets', 'To sell pet food'], correctIndex: 1, explanation: 'Uy hayvonlari juda mashhur.' },
          { id: 'rq22-2', question: 'What does polite inquiry foster?', options: ['Conflict', 'Community spirit and mutual support', 'Confusion', 'Expense'], correctIndex: 1, explanation: 'Hamjihatlik va o\'zaro yordam.' }
        ]
      },
      speaking: {
        dialogues: [
          { speaker: 'A', text: 'Do you study English every day?' },
          { speaker: 'B', text: 'Yes, I do. I practice speaking and learning vocabulary for an hour.' },
          { speaker: 'A', text: 'Does your teacher check your homework on the platform?' },
          { speaker: 'B', text: 'Yes, she does. She gives helpful feedback every week.' }
        ],
        questionsAndAnswers: [
          { question: 'Do you drink green tea in the morning?', answer: 'Yes, I do. It gives me great energy.' },
          { question: 'Does your father speak foreign languages?', answer: 'No, he doesn\'t, but he understands Russian.' }
        ],
        pronunciationDrills: [
          'Do you...? /duː juː/ (tez nutqda: /də jə/)',
          'Does he...? /dʌz hiː/',
          'Does she...? /dʌz ʃiː/'
        ],
        task: 'Sherigingizga uning qiziqishlari haqida 3 ta "Do you...?" savolini bering va model javoblarini ayting.'
      },
      writing: {
        prompt: 'Suhbatdoshni tanishish uchun 5 ta savol tuzing ("Do you live...?", "Do you like...?", "Does your family...?").',
        sentenceStarters: [
          'Do you live in ...?',
          'Do you work or ...?',
          'Do you like ...?',
          'Does your friend ...?',
          'Do you speak ...?'
        ],
        modelResponse: '1. Do you live near the university? 2. Do you study computer engineering? 3. Do you like reading English books? 4. Does your brother play video games with you? 5. Do you wake up early on Mondays?'
      },
      interactivePractice: [
        { id: 'p22-1', type: 'multiple_choice', prompt: '___ you like chocolate?', options: ['Do', 'Does', 'Are', 'Is'], correctAnswer: 'Do', points: 10 },
        { id: 'p22-2', type: 'multiple_choice', prompt: '___ she work in a bank?', options: ['Does', 'Do', 'Is', 'Has'], correctAnswer: 'Does', points: 10 },
        { id: 'p22-3', type: 'fill_blank', prompt: '___ he speak English? (Do / Does)', correctAnswer: 'Does', points: 10 },
        { id: 'p22-4', type: 'fill_blank', prompt: 'Does she ___ (live) in Tashkent? (live / lives)', correctAnswer: 'live', points: 10 },
        { id: 'p22-5', type: 'sentence_reorder', prompt: 'Make question:', words: ['you', 'Do', 'coffee', 'drink', '?'], correctSentence: 'Do you drink coffee ?', points: 10 },
        { id: 'p22-6', type: 'matching', prompt: 'Match questions and short answers:', pairs: [
          { left: 'Do you like pizza?', right: 'Yes, I do.' },
          { left: 'Does he drive?', right: 'No, he doesn\'t.' },
          { left: 'Do they have pets?', right: 'No, they don\'t.' },
          { left: 'Does it work?', right: 'Yes, it does.' }
        ], points: 15 },
        { id: 'p22-7', type: 'true_false', prompt: '"Does she plays tennis?" is grammatically correct.', correctAnswer: 'false', points: 10, explanation: 'Noto\'g\'ri! Does bo\'lganda "play" bo\'ladi.' },
        { id: 'p22-8', type: 'translation', prompt: 'Tarjima: "Siz inglizcha gapirasizmi?"', correctAnswer: 'Do you speak English?', options: ['Do you speak English?', 'Are you speak English?', 'Does you speak English?', 'You speak English?'], points: 10 },
        { id: 'p22-9', type: 'error_correction', prompt: 'Fix error: "Do your brother work here?"', sentenceWithMistake: 'Do your brother work here?', correctedSentence: 'Does your brother work here?', points: 10 },
        { id: 'p22-10', type: 'dialogue_complete', prompt: 'A: "Does your mother cook plov?" B: "Yes, ___."', options: ['she does', 'she do', 'she is', 'she has'], correctAnswer: 'she does', points: 10 },
        { id: 'p22-11', type: 'multiple_choice', prompt: 'Choose correct question for "they":', options: ['Do they understand?', 'Does they understand?', 'Are they understand?', 'Have they understand?'], correctAnswer: 'Do they understand?', points: 10 },
        { id: 'p22-12', type: 'word_order', prompt: 'Order:', words: ['they', 'Do', 'here', 'work', '?'], correctSentence: 'Do they work here ?', points: 10 },
        { id: 'p22-13', type: 'fill_blank', prompt: '___ your parents live in Samarkand? (Do / Does)', correctAnswer: 'Do', points: 10, explanation: 'Parents ko\'plik bo\'lgani uchun Do.' },
        { id: 'p22-14', type: 'multiple_choice', prompt: 'Short negative answer to "Do you smoke?":', options: ['No, I don\'t.', 'No, I doesn\'t.', 'No, I not.', 'No, I am not.'], correctAnswer: 'No, I don\'t.', points: 10 },
        { id: 'p22-15', type: 'multiple_choice', prompt: 'Does the lesson ___ at 9:00 AM?', options: ['start', 'starts', 'starting', 'started'], correctAnswer: 'start', points: 10 }
      ],
      gamification: {
        xpReward: 100,
        badgeUnlocked: 'Question Master',
        badgeIcon: 'HelpCircle',
        streakBonus: true
      },
      finalQuiz: [
        { id: 'fq22-1', question: 'Which auxiliary is used with "he/she/it" for questions?', options: ['Does', 'Do', 'Is', 'Are'], correctIndex: 0, explanation: 'Does.' },
        { id: 'fq22-2', question: '"___ your sister like reading novels?"', options: ['Does', 'Do', 'Is', 'Are'], correctIndex: 0, explanation: 'Your sister (she) -> Does.' },
        { id: 'fq22-3', question: '"Do they speak German?" — "No, they ___."', options: ['don\'t', 'doesn\'t', 'aren\'t', 'haven\'t'], correctIndex: 0, explanation: 'No, they don\'t.' },
        { id: 'fq22-4', question: 'Choose correct word order:', options: ['Do you like swimming?', 'You do like swimming?', 'Like you swimming do?', 'Do like you swimming?'], correctIndex: 0, explanation: 'Do you like swimming?' },
        { id: 'fq22-5', question: 'What is the correct form: "Does he ___ coffee?"', options: ['drink', 'drinks', 'drinking', 'drank'], correctIndex: 0, explanation: 'drink (bare infinitive).' },
        { id: 'fq22-6', question: 'How do you politely answer: "Do you live in Tashkent?"', options: ['Yes, I do.', 'Yes, I live.', 'Yes, I am.', 'Yes, me do.'], correctIndex: 0, explanation: 'Yes, I do.' },
        { id: 'fq22-7', question: 'Complete: "___ cats like water?"', options: ['Do', 'Does', 'Are', 'Is'], correctIndex: 0, explanation: 'cats (ko\'plik) -> Do.' },
        { id: 'fq22-8', question: 'Complete: "___ a cat like water?"', options: ['Does', 'Do', 'Is', 'Are'], correctIndex: 0, explanation: 'a cat (birlik) -> Does.' },
        { id: 'fq22-9', question: 'Which question is correct?', options: ['Does John have a bicycle?', 'Does John has a bicycle?', 'Do John have a bicycle?', 'Is John have a bicycle?'], correctIndex: 0, explanation: 'Does John have a bicycle?' },
        { id: 'fq22-10', question: '"Does the bus stop here?" — "Yes, it ___."', options: ['does', 'do', 'is', 'stops'], correctIndex: 0, explanation: 'Yes, it does.' }
      ],
      homework: {
        taskTitle: 'Intervyu savollari tuzish',
        instructions: 'Yangi ishga kirayotgan dasturchidan so\'rash uchun 6 ta savol tuzing ("Do you work...?", "Do you know...?", "Does your project...?").',
        minWords: 50,
        submissionType: 'text'
      },
      teacherReview: {
        criteria: ['Do va Does to\'g\'ri qo\'llanilishi', 'Savolda fe\'l shaklining tozaligi (-s yo\'qligi)', 'So\'roq belgisi va so\'z tartibi'],
        aiReviewPrompt: 'Check inverted word order with Do/Does and absence of -s on main verbs in questions.'
      },
      completion: {
        minPassingScore: 75,
        unlockNextLesson: true
      }
    },

    // LESSON 23: Adverbs of Frequency
    {
      id: 'les-a1-23',
      order: 23,
      moduleId: 'mod-a1-6',
      moduleTitle: 'MODUL 6. GRAMMAR FOUNDATIONS',
      level: 'A1',
      title: '23. Adverbs of Frequency (Takroriylik ravishlari)',
      description: 'Ish-harakatning qanchalik tez-tez bajarilishini ifodalash: always, usually, often, sometimes, rarely, never va ularning gapdagi o\'rni.',
      objectives: [
        'Takroriylik foizlari (100% dan 0% gacha) va so\'zlarning ma\'nolarini bilish',
        'Ravishlarning gapdagi o\'rnini (Asosiy fe\'ldan OLDIN, lekin "to be" fe\'lidan KEYIN) mukammal o\'rganish',
        '"Never" so\'zi qatnashgan gapda inkor qo\'shimchasi (don\'t/doesn\'t) ishlatilmasligini anglash'
      ],
      learningOutcomes: [
        'O\'zingizning odatlaringiz qanchalik tez-tez sodir bo\'lishini aniq foizlarda tushuntirasiz',
        '"How often do you...?" savoliga ravon javob bera olasiz'
      ],
      estimatedMinutes: 45,
      videoLesson: {
        title: 'Adverbs of Frequency in English: Always, Usually, Often, Sometimes, Never',
        videoUrl: 'https://www.youtube.com/embed/5U_JtGzL4Z8',
        durationMinutes: 8,
        explanationUz: 'Ushbu videoda ravishlar foizlar ko\'rsatkichi va gapdagi aniq o\'rni chiroyli jadvallarda tushuntiriladi.',
        transcriptEn: 'Adverbs of frequency tell us how often something happens: Always is 100%, usually is 80%, often is 60%, sometimes is 50%, rarely is 10%, and never is 0%. Position rule: Put them before the main verb (I always wake up), but AFTER the verb to be (I am always happy)!',
        subtitlesEn: 'Always (100%), Usually (80%), Often (60%), Sometimes (50%), Rarely (10%), Never (0%).',
        questions: [
          { id: 'vq23-1', question: 'Which adverb represents 0% frequency?', options: ['Always', 'Never', 'Sometimes', 'Often'], correctIndex: 1, explanation: 'Never = hech qachon (0%).' },
          { id: 'vq23-2', question: 'Where does the adverb go if the sentence has the verb "to be"?', options: ['Before to be', 'After to be', 'At the end of the sentence', 'Before the subject'], correctIndex: 1, explanation: '"To be" fe\'lidan KEYIN keladi: He is always on time.' }
        ]
      },
      detailedTheory: {
        summaryUz: 'Takroriylik ravishlari (Adverbs of Frequency) harakatning takrorlanish darajasini bildiradi.',
        rules: [
          {
            title: '1. Foizlar shkalasi',
            rule: 'Always = 100% (har doim)\nUsually / Normally = 80-90% (odatda)\nOften = 60-70% (tez-tez)\nSometimes = 50% (ba\'zan)\nRarely / Seldom / Hardly ever = 10% (kamdan-kam)\nNever = 0% (hech qachon)',
            explanationUz: 'O\'zingizning harakatlaringiz takrorlanishiga qarab to\'g\'ri so\'zni tanlaysiz.'
          },
          {
            title: '2. Gapdagi o\'rni (Word Order)',
            rule: '1) Asosiy fe\'ldan OLDIN: Subject + Adverb + Verb\n2) "To Be" (am, is, are) fe\'lidan KEYIN: Subject + To Be + Adverb',
            formula: 'I ALWAYS eat breakfast. / I am ALWAYS busy.',
            commonMistakes: [
              'Xato: "I always am hungry." -> To\'g\'ri: "I am always hungry."',
              'Xato: "I don\'t never eat meat." -> To\'g\'ri: "I never eat meat." (Never o\'zi inkor so\'z, ikkinchi inkor shart emas!)'
            ]
          },
          {
            title: '3. "How often...?" savoli',
            rule: 'Harakat qanchalik tez-tez bo\'lishini so\'rash uchun ishlatiladi.',
            formula: 'How often do you + Verb?',
            explanationUz: '"How often do you go to the gym?" — "I usually go three times a week."'
          }
        ]
      },
      explanation: `Takroriylik ravishlari qoidalari:
- **Always (100%):** I always brush my teeth before bed.
- **Usually (80%):** She usually drinks tea in the morning.
- **Often (70%):** We often play football on Saturdays.
- **Sometimes (50%):** I sometimes go to the cinema.
- **Rarely (10%):** He rarely eats fast food.
- **Never (0%):** They never arrive late.

To be bilan:
- He is always punctual.
- She is never angry.
- They are usually at home by 7 PM.`,
      grammarRules: [
        {
          rule: 'Never so\'zida bittalik inkor qoidasi',
          formula: 'Subject + never + affirmative verb',
          explanationUz: 'Ingliz tilida bitta gapda ikkita inkor bo\'lmaydi. Shuning uchun "never" bilan "don\'t" qo\'shilmaydi.',
          examples: [
            { english: 'He never drinks alcohol.', uzbek: 'U hech qachon spirtli ichimlik ichmaydi.' }
          ]
        }
      ],
      examples: [
        { id: 'ex23-1', english: 'I always do my homework before dinner.', uzbek: 'Men kechki ovqatdan oldin har doim uy vazifamni bajaraman.', audioText: 'I always do my homework before dinner.' },
        { id: 'ex23-2', english: 'She is always very polite and helpful to everyone.', uzbek: 'U hammaga doimo juda xushmuomala va yordamga shay.', audioText: 'She is always very polite and helpful to everyone.' },
        { id: 'ex23-3', english: 'We usually travel to Samarkand during spring holidays.', uzbek: 'Biz odatda bahorgi ta\'tilda Samarqandga sayohat qilamiz.', audioText: 'We usually travel to Samarkand during spring holidays.' },
        { id: 'ex23-4', english: 'He often listens to English podcasts while walking.', uzbek: 'U piyoda yurayotganda tez-tez inglizcha podkastlarni tinglaydi.', audioText: 'He often listens to English podcasts while walking.' },
        { id: 'ex23-5', english: 'I sometimes forget my umbrella when it is cloudy.', uzbek: 'Havo bulutli bo\'lganda ba\'zan soyabonimni unutib qoldiraman.', audioText: 'I sometimes forget my umbrella when it is cloudy.' },
        { id: 'ex23-6', english: 'They are rarely late for their morning lectures.', uzbek: 'Ular ertalabki ma\'ruzalarga kamdan-kam kechikadilar.', audioText: 'They are rarely late for their morning lectures.' },
        { id: 'ex23-7', english: 'My grandfather never uses social media.', uzbek: 'Bobom hech qachon ijtimoiy tarmoqlardan foydalanmaydi.', audioText: 'My grandfather never uses social media.' },
        { id: 'ex23-8', english: 'How often do you clean your study desk?', uzbek: 'Yozuv stolingizni qanchalik tez-tez tozalab turasiz?', audioText: 'How often do you clean your study desk?' },
        { id: 'ex23-9', english: 'We hardly ever eat dinner after nine o\'clock at night.', uzbek: 'Biz kechki soat to\'qqizdan keyin deyarli kechki ovqat yemaymiz.', audioText: 'We hardly ever eat dinner after nine o\'clock at night.' },
        { id: 'ex23-10', english: 'Is she always so cheerful in the morning?', uzbek: 'U ertalablari har doim shunchalik xushchaqchaqmi?', audioText: 'Is she always so cheerful in the morning?' }
      ],
      vocabulary: [
        { id: 'v23-1', word: 'always', transcription: '/ˈɔːlweɪz/', partOfSpeech: 'adverb', translation: 'har doim (100%)', example: 'I always smile.', audioText: 'always' },
        { id: 'v23-2', word: 'usually', transcription: '/ˈjuːʒuəli/', partOfSpeech: 'adverb', translation: 'odatda (80%)', example: 'We usually eat at 1.', audioText: 'usually' },
        { id: 'v23-3', word: 'often', transcription: '/ˈɒfn/', partOfSpeech: 'adverb', translation: 'tez-tez (70%)', example: 'He often calls.', audioText: 'often' },
        { id: 'v23-4', word: 'sometimes', transcription: '/ˈsʌmtaɪmz/', partOfSpeech: 'adverb', translation: 'ba\'zan (50%)', example: 'Sometimes it rains.', audioText: 'sometimes' },
        { id: 'v23-5', word: 'rarely', transcription: '/ˈreəli/', partOfSpeech: 'adverb', translation: 'kamdan-kam (10%)', example: 'I rarely eat sugar.', audioText: 'rarely' },
        { id: 'v23-6', word: 'never', transcription: '/ˈnevə/', partOfSpeech: 'adverb', translation: 'hech qachon (0%)', example: 'Never give up.', audioText: 'never' },
        { id: 'v23-7', word: 'hardly ever', transcription: '/ˈhɑːdli ˈevə/', partOfSpeech: 'phrase', translation: 'deyarli hech qachon', example: 'He hardly ever complains.', audioText: 'hardly ever' },
        { id: 'v23-8', word: 'frequently', transcription: '/ˈfriːkwəntli/', partOfSpeech: 'adverb', translation: 'tez-tez, muntazam', example: 'We meet frequently.', audioText: 'frequently' },
        { id: 'v23-9', word: 'seldom', transcription: '/ˈseldəm/', partOfSpeech: 'adverb', translation: 'kamdan-kam', example: 'They seldom go out.', audioText: 'seldom' },
        { id: 'v23-10', word: 'occasionally', transcription: '/əˈkeɪʒnəli/', partOfSpeech: 'adverb', translation: 'vaqti-vaqti bilan', example: 'I occasionally bake bread.', audioText: 'occasionally' },
        { id: 'v23-11', word: 'how often', transcription: '/haʊ ˈɒfn/', partOfSpeech: 'phrase', translation: 'qanchalik tez-tez', example: 'How often do you train?', audioText: 'how often' },
        { id: 'v23-12', word: 'once', transcription: '/wʌns/', partOfSpeech: 'adverb', translation: 'bir marta', example: 'Once a week.', audioText: 'once' },
        { id: 'v23-13', word: 'twice', transcription: '/twaɪs/', partOfSpeech: 'adverb', translation: 'ikki marta', example: 'Twice a month.', audioText: 'twice' },
        { id: 'v23-14', word: 'three times', transcription: '/θriː taɪmz/', partOfSpeech: 'phrase', translation: 'uch marta', example: 'Three times a day.', audioText: 'three times' },
        { id: 'v23-15', word: 'every day', transcription: '/ˈevri deɪ/', partOfSpeech: 'phrase', translation: 'har kuni', example: 'Practice every day.', audioText: 'every day' },
        { id: 'v23-16', word: 'punctual', transcription: '/ˈpʌŋktʃuəl/', partOfSpeech: 'adjective', translation: 'o\'z vaqtida yuradigan', example: 'He is always punctual.', audioText: 'punctual' },
        { id: 'v23-17', word: 'cheerful', transcription: '/ˈtʃɪəfl/', partOfSpeech: 'adjective', translation: 'xushchaqchaq', example: 'She is always cheerful.', audioText: 'cheerful' },
        { id: 'v23-18', word: 'busy', transcription: '/ˈbɪzi/', partOfSpeech: 'adjective', translation: 'band', example: 'I am often busy.', audioText: 'busy' },
        { id: 'v23-19', word: 'tired', transcription: '/ˈtaɪəd/', partOfSpeech: 'adjective', translation: 'charchagan', example: 'He is sometimes tired.', audioText: 'tired' },
        { id: 'v23-20', word: 'healthy', transcription: '/ˈhelθi/', partOfSpeech: 'adjective', translation: 'sog\'lom', example: 'Eat healthy food.', audioText: 'healthy' }
      ],
      listening: {
        title: 'Healthy Lifestyle Habits',
        audioUrl: '',
        speakers: ['Coach', 'Athlete'],
        transcript: `Coach: Let\'s review your training routine. How often do you go running?
Athlete: I usually run four times a week in the early morning.
Coach: Good. Do you ever skip warm-up exercises?
Athlete: No, I never skip warm-up because it prevents serious injuries.
Coach: Excellent. And how often do you drink water during workouts?
Athlete: I always drink small sips of water every fifteen minutes.`,
        translationUz: `Murabbiy: Keling, mashg'ulotlaringiz tartibini ko'rib chiqamiz. Qanchalik tez-tez yugurasiz?
Sportchi: Odatda haftasiga to'rt marta erta tongda yuguraman.
Murabbiy: Yaxshi. Qizdiruvchi (warm-up) mashqlarni hech qoldirganmisiz?
Sportchi: Yo'q, men hech qachon qoldirmayman, chunki bu jiddiy jarohatlarning oldini oladi.
Murabbiy: Ajoyib. Mashq paytida suvni qanchalik tez-tez ichasiz?
Sportchi: Har 15 daqiqada doimo oz-ozdan ho'plab ichaman.`,
        questions: [
          { id: 'lq23-1', question: 'How often does the athlete skip warm-up?', options: ['Always', 'Sometimes', 'Never', 'Often'], correctIndex: 2, explanation: 'Hech qachon qoldirmaydi (never).' },
          { id: 'lq23-2', question: 'How often does he run?', options: ['Every single day', 'Usually four times a week', 'Once a month', 'Rarely'], correctIndex: 1, explanation: 'Usually four times a week.' }
        ]
      },
      reading: {
        title: 'The Daily Rhythm of High Achievers',
        content: `Successful professionals often credit their achievements to consistency rather than sheer luck.

They always plan their tasks the night before. By doing so, they rarely feel overwhelmed when Monday morning arrives. In the afternoon, high achievers usually designate specific distraction-free hours for deep creative work. They turn off phone notifications and never browse random feeds while solving complex problems. However, they are not robots; they sometimes take spontaneous walks in the park to recharge their creative energy. Consistency turns small actions into remarkable lifetime accomplishments.`,
        translationUz: `Muvaffaqiyatli mutaxassislar o'z yutuqlarini tasodifiy omadga emas, balki qat'iy izchillikka bog'laydilar.

Ular o'z vazifalarini har doim (always) bir kecha oldin rejalashtiradilar. Shu sababli, dushanba tongi kelganda ular kamdan-kam (rarely) tushkunlikka tushadilar. Tushdan keyin yuqori natijador insonlar odatda chuqur ijodiy ish uchun chalg'ituvchi omillardan holi soatlarni ajratadilar. Ular telefon bildirishnomalarini o'chirib qo'yishadi va murakkab masalalarni yechayotganda hech qachon (never) ijtimoiy tarmoqlarni kezmaydilar. Shunga qaramay, ular robot emas; ijodiy quvvatni tiklash uchun ba'zan (sometimes) bog'da sayr qilishadi.`,
        vocabularyFootnotes: [
          { word: 'consistency', meaning: 'izchillik, qat\'iyat' },
          { word: 'overwhelmed', meaning: 'haddan ortiq toliqish hissi' },
          { word: 'accomplishment', meaning: 'yutuq, natija' }
        ],
        comprehensionQuestions: [
          { id: 'rq23-1', question: 'When do high achievers plan their tasks?', options: ['The night before', 'At noon', 'Never', 'Only at weekends'], correctIndex: 0, explanation: 'The night before.' },
          { id: 'rq23-2', question: 'Do high achievers browse feeds while working?', options: ['Yes, always', 'Never', 'Frequently', 'Hourly'], correctIndex: 1, explanation: 'Never browse random feeds.' }
        ]
      },
      speaking: {
        dialogues: [
          { speaker: 'A', text: 'How often do you go to the cinema?' },
          { speaker: 'B', text: 'I rarely go to the cinema. I usually watch movies on my laptop.' },
          { speaker: 'A', text: 'Are you always this punctual?' },
          { speaker: 'B', text: 'Yes, I hate being late. I am always five minutes early.' }
        ],
        questionsAndAnswers: [
          { question: 'How often do you eat out at restaurants?', answer: 'I sometimes eat at a restaurant with friends on Friday evenings.' },
          { question: 'Do you ever drink energy drinks?', answer: 'No, I never drink them. They are bad for the heart.' }
        ],
        pronunciationDrills: [
          'Always /ˈɔːlweɪz/',
          'Usually /ˈjuːʒuəli/',
          'Often /ˈɒfn/ (eslatma: "t" harfi aytilmaydi!)',
          'Rarely /ˈreəli/'
        ],
        task: 'O\'zingizning odatlaringiz haqida always, usually, sometimes va never so\'zlarini ishlatib 4 ta gap ayting.'
      },
      writing: {
        prompt: 'O\'z haftalik odatlaringiz haqida takroriylik ravishlari ("always", "usually", "often", "sometimes", "never") ishtirokida 6 ta gap yozing.',
        sentenceStarters: [
          'I always ...',
          'I usually ...',
          'I often ...',
          'I am usually ...',
          'I sometimes ...',
          'I never ...'
        ],
        modelResponse: 'I always wake up early at 6:30 AM. I am usually energetic in the morning. I often read English articles before lunch. I sometimes cook dinner for my parents. I am rarely late for appointments. I never drink coffee before going to bed.'
      },
      interactivePractice: [
        { id: 'p23-1', type: 'multiple_choice', prompt: 'Which sentence has correct word order?', options: ['He always is happy.', 'He is always happy.', 'Always he is happy.', 'He happy is always.'], correctAnswer: 'He is always happy.', points: 10, explanation: '"To be" dan keyin keladi.' },
        { id: 'p23-2', type: 'multiple_choice', prompt: 'Choose correct word order:', options: ['I drink always coffee.', 'I always drink coffee.', 'Always I drink coffee.', 'I coffee always drink.'], correctAnswer: 'I always drink coffee.', points: 10, explanation: 'Asosiy fe\'ldan oldin keladi.' },
        { id: 'p23-3', type: 'matching', prompt: 'Match frequency with percentage:', pairs: [
          { left: 'Always', right: '100%' },
          { left: 'Usually', right: '80%' },
          { left: 'Sometimes', right: '50%' },
          { left: 'Never', right: '0%' }
        ], points: 15 },
        { id: 'p23-4', type: 'sentence_reorder', prompt: 'Order words:', words: ['eats', 'She', 'vegetables', 'always'], correctSentence: 'She always eats vegetables', points: 10 },
        { id: 'p23-5', type: 'true_false', prompt: 'In the word "often", the letter "T" is silent.', correctAnswer: 'true', points: 10, explanation: '"Often" /ˈɒfn/ deb o\'qiladi, T aytilmaydi.' },
        { id: 'p23-6', type: 'fill_blank', prompt: 'I ___ (0%) drink alcohol.', correctAnswer: 'never', points: 10 },
        { id: 'p23-7', type: 'translation', prompt: 'Tarjima: "U (qiz bola) odatda soat 7 da uyg\'onadi."', correctAnswer: 'She usually wakes up at seven', options: ['She usually wakes up at seven', 'She wakes usually up seven', 'Usually she wakes at seven', 'She is usually wake seven'], points: 10 },
        { id: 'p23-8', type: 'error_correction', prompt: 'Fix: "I don\'t never eat meat."', sentenceWithMistake: 'I don\'t never eat meat.', correctedSentence: 'I never eat meat.', points: 10 },
        { id: 'p23-9', type: 'multiple_choice', prompt: '"How ___ do you exercise?" — "Twice a week."', options: ['often', 'much', 'many', 'long'], correctAnswer: 'often', points: 10 },
        { id: 'p23-10', type: 'fill_blank', prompt: 'They are ___ (har doim) on time.', correctAnswer: 'always', points: 10 },
        { id: 'p23-11', type: 'word_order', prompt: 'Order words:', words: ['late', 'are', 'We', 'never'], correctSentence: 'We are never late', points: 10 },
        { id: 'p23-12', type: 'multiple_choice', prompt: 'What does "hardly ever" mean?', options: ['Deyarli hech qachon', 'Har doim', 'Juda tez-tez', 'Kunda bir marta'], correctAnswer: 'Deyarli hech qachon', points: 10 },
        { id: 'p23-13', type: 'fill_blank', prompt: 'He ___ (tez-tez) goes to the gym.', correctAnswer: 'often', points: 10 },
        { id: 'p23-14', type: 'multiple_choice', prompt: 'Where does "sometimes" go?', options: ['Before main verbs or at start of sentence', 'Only after nouns', 'Only at the end', 'Cannot be used'], correctAnswer: 'Before main verbs or at start of sentence', points: 10 },
        { id: 'p23-15', type: 'sentence_reorder', prompt: 'Build sentence:', words: ['tired', 'is', 'often', 'He', 'evening', 'in', 'the'], correctSentence: 'He is often tired in the evening', points: 10 }
      ],
      gamification: {
        xpReward: 100,
        badgeUnlocked: 'Consistency Champion',
        badgeIcon: 'Activity',
        streakBonus: true
      },
      finalQuiz: [
        { id: 'fq23-1', question: 'Which adverb represents 100% frequency?', options: ['Always', 'Usually', 'Often', 'Never'], correctIndex: 0, explanation: 'Always.' },
        { id: 'fq23-2', question: 'Choose the correct sentence:', options: ['She is always smiling.', 'She always is smiling.', 'Always she is smiling.', 'She smiling always is.'], correctIndex: 0, explanation: '"To be" dan keyin keladi.' },
        { id: 'fq23-3', question: 'Choose the correct sentence with a main verb:', options: ['He usually wakes up early.', 'He wakes up usually early.', 'He wakes usually up early.', 'Usually up he wakes early.'], correctIndex: 0, explanation: 'Asosiy fe\'ldan oldin.' },
        { id: 'fq23-4', question: 'How is "often" pronounced in modern British English?', options: ['/ˈɒfn/ (silent t)', '/ˈɒftən/ (hard t only)', '/ˈoʊftən/', '/ˈɒfɪn/'], correctIndex: 0, explanation: '/ˈɒfn/ (T harfi o\'qilmaydi).' },
        { id: 'fq23-5', question: 'What is the opposite of "always"?', options: ['Never', 'Sometimes', 'Often', 'Usually'], correctIndex: 0, explanation: 'Never (0%).' },
        { id: 'fq23-6', question: 'How do you ask about frequency?', options: ['How often...?', 'How many...?', 'How long...?', 'How much...?'], correctIndex: 0, explanation: 'How often...?' },
        { id: 'fq23-7', question: 'What does "rarely" mean?', options: ['Kamdan-kam (10%)', 'Tez-tez', 'Hech qachon', 'Har doim'], correctIndex: 0, explanation: 'Kamdan-kam.' },
        { id: 'fq23-8', question: 'Which sentence is grammatically correct?', options: ['I never drink soda.', 'I don\'t never drink soda.', 'I never don\'t drink soda.', 'Never I don\'t drink soda.'], correctIndex: 0, explanation: 'I never drink soda.' },
        { id: 'fq23-9', question: 'What does "twice a week" mean?', options: ['Haftasiga ikki marta', 'Haftada bir marta', 'Oyda ikki marta', 'Ikki haftada bir marta'], correctIndex: 0, explanation: 'Haftada 2 marta.' },
        { id: 'fq23-10', question: 'Complete: "He is ___ late; he always arrives early."', options: ['never', 'always', 'usually', 'frequently'], correctIndex: 0, explanation: 'never late.' }
      ],
      homework: {
        taskTitle: 'O\'zingizning odatlaringiz foizlarda',
        instructions: 'O\'zingizning 5 ta odatingizni yozing va har biriga mos ravish (always, usually, often, sometimes, never) qo\'llab, nima uchun bundayligini tushuntiring.',
        minWords: 60,
        submissionType: 'text'
      },
      teacherReview: {
        criteria: ['Ravishlarning gapdagi o\'rni (before main verb, after to be)', 'Never bilan to\'g\'ri inkorlash', 'Foizlar uyg\'unligi'],
        aiReviewPrompt: 'Check position of adverbs of frequency in sentences relative to main verbs and to be.'
      },
      completion: {
        minPassingScore: 75,
        unlockNextLesson: true
      }
    },

    // LESSON 24: Wh-Questions
    {
      id: 'les-a1-24',
      order: 24,
      moduleId: 'mod-a1-6',
      moduleTitle: 'MODUL 6. GRAMMAR FOUNDATIONS',
      level: 'A1',
      title: '24. Wh-Questions (Maxsus so\'roq so\'zlari)',
      description: 'Who, What, Where, When, Why, Which, How orqali batafsil ma\'lumot so\'rash va maxsus savollar so\'z tartibi.',
      objectives: [
        'Barcha 7 ta asosiy Wh-so\'roq so\'zlarining ma\'nosi va vazifasini o\'rganish',
        'Maxsus so\'roq formulasi: Wh-word + do/does + Subject + Verb?',
        'Yes/No savollari va Wh-savollari intonatsiyasi va javob berish uslublarini farqlash'
      ],
      learningOutcomes: [
        'Istalgan mavzuda aniq va mazmunli savollar bera olasiz (kim, nima, qayerda, qachon, nega, qanday)',
        'Chet elliklar bilan erkin suhbat qurganda chuqur ma\'lumot almasha olasiz'
      ],
      estimatedMinutes: 45,
      videoLesson: {
        title: 'Wh-Questions in English: Who, What, Where, When, Why, How Made Super Easy',
        videoUrl: 'https://www.youtube.com/embed/S2gP10q7F6A',
        durationMinutes: 9,
        explanationUz: 'Ushbu videoda barcha Wh-so\'roq so\'zlari va ularning gapdagi so\'z tartibi qadamma-qadam ko\'rsatilgan.',
        transcriptEn: 'Wh-questions ask for specific information. What is for things, Who is for people, Where is for places, When is for time, Why is for reasons, and How is for manner. Formula: Question Word + Do/Does + Subject + Verb? Where do you live? What do you do?',
        subtitlesEn: 'What, Who, Where, When, Why, Which, How.',
        questions: [
          { id: 'vq24-1', question: 'Which question word asks for a person?', options: ['What', 'Who', 'Where', 'When'], correctIndex: 1, explanation: 'Who = Kim.' },
          { id: 'vq24-2', question: 'What is the correct structure of a Wh-question?', options: ['Wh-word + do/does + subject + verb', 'Wh-word + subject + verb + do', 'Do + Wh-word + subject', 'Wh-word + verb + do'], correctIndex: 0, explanation: 'Wh-word + do/does + subject + verb.' }
        ]
      },
      detailedTheory: {
        summaryUz: 'Maxsus so\'roq gaplar (Wh-questions) aniq ma\'lumot olish uchun tuziladi. Ularga shunchaki "ha" yoki "yo\'q" deb javob berib bo\'lmaydi.',
        rules: [
          {
            title: '1. So\'roq so\'zlari va ularning vazifalari',
            rule: '- What? = Nima? / Qanday? (narsalar, kasblar)\n- Who? = Kim? (insonlar)\n- Where? = Qayerda? / Qayerga? (joylar)\n- When? = Qachon? (vaqt)\n- Why? = Nega? / Nimaga? (sabab, "Because" bilan javob beriladi)\n- Which? = Qaysi? (tanlov mavjud bo\'lganda)\n- How? = Qanday? / Qanaqa? (usul, holat)',
            explanationUz: 'Har bir so\'roq so\'zi aniq ma\'lumot turini so\'raydi.'
          },
          {
            title: '2. Maxsus so\'roq formulasi',
            rule: 'Savol so\'zi eng birinchi o\'ringa chiqadi, keyin Do/Does, keyin ega va fe\'l keladi.',
            formula: 'Wh-word + DO / DOES + Subject + Base Verb + ...?',
            explanationUz: 'Where do you live? (Qayerda yashaysiz?)\nWhat does she study? (U nima o\'qiydi?)\nWhen does the train leave? (Poyezd qachon jo\'naydi?)',
            commonMistakes: [
              'Katta xato: "Where you live?" (Do/does yordamchisi tushib qolishi noto\'g\'ri!)',
              'Xato: "Why he doesn\'t come?" -> To\'g\'ri: "Why doesn\'t he come?"'
            ]
          }
        ]
      },
      explanation: `Wh-savollari jadvali:
1. **What:** What do you want? (Nimani xohlaysiz?)
2. **Where:** Where do they work? (Ular qayerda ishlashadi?)
3. **When:** When do you wake up? (Qachon uyg'onasiz?)
4. **Who:** Who do you live with? (Kim bilan yashaysiz?)
5. **Why:** Why do you study English? (Nega ingliz tilini o'rganasiz?)
   -> "Because I want to study abroad."
6. **How:** How do you travel to work? (Ishga qanday borasiz?)
   -> "By metro."`,
      grammarRules: [
        {
          rule: '"How" bilan yasaladigan iboralar',
          formula: 'How old (yosh), How much (narx/miqdor), How many (soni), How often (tez-tezligi)',
          explanationUz: '"How" so\'zi boshqa sifatlar bilan birikib yangi so\'roq birikmalarini hosil qiladi.',
          examples: [
            { english: 'How much does this cost?', uzbek: 'Bu qancha turadi?' },
            { english: 'How many brothers do you have?', uzbek: 'Nechta akangiz bor?' }
          ]
        }
      ],
      examples: [
        { id: 'ex24-1', english: 'What do you do in your free time?', uzbek: 'Bo\'sh vaqtingizda nima qilasiz?', audioText: 'What do you do in your free time?' },
        { id: 'ex24-2', english: 'Where does your father work?', uzbek: 'Otangiz qayerda ishlaydilar?', audioText: 'Where does your father work?' },
        { id: 'ex24-3', english: 'When does the library open in the morning?', uzbek: 'Kutubxona ertalab soat nechada ochiladi?', audioText: 'When does the library open in the morning?' },
        { id: 'ex24-4', english: 'Why do you want to learn English?', uzbek: 'Nima uchun ingliz tilini o\'rganishni xohlaysiz?', audioText: 'Why do you want to learn English?' },
        { id: 'ex24-5', english: 'Who do you play tennis with on Sundays?', uzbek: 'Yakshanba kunlari kim bilan tennis o\'ynaysiz?', audioText: 'Who do you play tennis with on Sundays?' },
        { id: 'ex24-6', english: 'Which flavour of ice cream do you prefer?', uzbek: 'Qaysi muzqaymoq ta\'mini afzal ko\'rasiz?', audioText: 'Which flavour of ice cream do you prefer?' },
        { id: 'ex24-7', english: 'How do you commute to your office?', uzbek: 'Ofisingizga qanday qatnaysiz?', audioText: 'How do you commute to your office?' },
        { id: 'ex24-8', english: 'How many hours do you sleep at night?', uzbek: 'Kechasi necha soat uxlaysiz?', audioText: 'How many hours do you sleep at night?' },
        { id: 'ex24-9', english: 'What time does your plane arrive in London?', uzbek: 'Samolyotingiz Londonga soat nechada yetib boradi?', audioText: 'What time does your plane arrive in London?' },
        { id: 'ex24-10', english: 'Where do they spend their summer holidays?', uzbek: 'Ular yozgi ta\'tillarini qayerda o\'tkazadilar?', audioText: 'Where do they spend their summer holidays?' }
      ],
      vocabulary: [
        { id: 'v24-1', word: 'what', transcription: '/wɒt/', partOfSpeech: 'pronoun', translation: 'nima, qanday', example: 'What is your name?', audioText: 'what' },
        { id: 'v24-2', word: 'who', transcription: '/huː/', partOfSpeech: 'pronoun', translation: 'kim', example: 'Who is your teacher?', audioText: 'who' },
        { id: 'v24-3', word: 'where', transcription: '/weə/', partOfSpeech: 'adverb', translation: 'qayerda, qayerga', example: 'Where do you live?', audioText: 'where' },
        { id: 'v24-4', word: 'when', transcription: '/wen/', partOfSpeech: 'adverb', translation: 'qachon', example: 'When do we start?', audioText: 'when' },
        { id: 'v24-5', word: 'why', transcription: '/waɪ/', partOfSpeech: 'adverb', translation: 'nega, nima uchun', example: 'Why are you late?', audioText: 'why' },
        { id: 'v24-6', word: 'which', transcription: '/wɪtʃ/', partOfSpeech: 'pronoun', translation: 'qaysi biri', example: 'Which colour do you want?', audioText: 'which' },
        { id: 'v24-7', word: 'how', transcription: '/haʊ/', partOfSpeech: 'adverb', translation: 'qanday, qanaqa', example: 'How are you?', audioText: 'how' },
        { id: 'v24-8', word: 'because', transcription: '/bɪˈkɒz/', partOfSpeech: 'conjunction', translation: 'chunki', example: 'Because it is cold.', audioText: 'because' },
        { id: 'v24-9', word: 'reason', transcription: '/ˈriːzn/', partOfSpeech: 'noun', translation: 'sabab', example: 'What is the reason?', audioText: 'reason' },
        { id: 'v24-10', word: 'how much', transcription: '/haʊ mʌtʃ/', partOfSpeech: 'phrase', translation: 'qancha (narx/sanalmaydigan)', example: 'How much is this?', audioText: 'how much' },
        { id: 'v24-11', word: 'how many', transcription: '/haʊ ˈmeni/', partOfSpeech: 'phrase', translation: 'nechta (sanaladigan)', example: 'How many books?', audioText: 'how many' },
        { id: 'v24-12', word: 'how long', transcription: '/haʊ lɒŋ/', partOfSpeech: 'phrase', translation: 'qancha vaqt / qancha uzunlikda', example: 'How long does it take?', audioText: 'how long' },
        { id: 'v24-13', word: 'how far', transcription: '/haʊ fɑː/', partOfSpeech: 'phrase', translation: 'qanchalik uzoq', example: 'How far is the airport?', audioText: 'how far' },
        { id: 'v24-14', word: 'commute', transcription: '/kəˈmjuːt/', partOfSpeech: 'verb', translation: 'qatnamoq (ishga/o\'qishga)', example: 'I commute by train.', audioText: 'commute' },
        { id: 'v24-15', word: 'spend', transcription: '/spend/', partOfSpeech: 'verb', translation: 'o\'tkazmoq (vaqt)', example: 'Spend holidays well.', audioText: 'spend' },
        { id: 'v24-16', word: 'choose', transcription: '/tʃuːz/', partOfSpeech: 'verb', translation: 'tanlamoq', example: 'Choose your seat.', audioText: 'choose' },
        { id: 'v24-17', word: 'mean', transcription: '/miːn/', partOfSpeech: 'verb', translation: 'anglatmoq', example: 'What does this mean?', audioText: 'mean' },
        { id: 'v24-18', word: 'information', transcription: '/ˌɪnfəˈmeɪʃn/', partOfSpeech: 'noun', translation: 'ma\'lumot', example: 'Ask for information.', audioText: 'information' },
        { id: 'v24-19', word: 'direction', transcription: '/daɪˈrekʃn/', partOfSpeech: 'noun', translation: 'yo\'nalish', example: 'Which direction?', audioText: 'direction' },
        { id: 'v24-20', word: 'abroad', transcription: '/əˈbrɔːd/', partOfSpeech: 'adverb', translation: 'chet elda, xorijda', example: 'Travel abroad.', audioText: 'abroad' }
      ],
      listening: {
        title: 'At the Tourist Information Desk',
        audioUrl: '',
        speakers: ['Tourist', 'Officer'],
        transcript: `Tourist: Good morning! Can you help me? Where can I buy bus tickets?
Officer: Good morning! You can buy tickets right here or from the automated machine near the entrance.
Tourist: Great. And what time does the city tour bus start?
Officer: It starts at ten o\'clock every morning from the central square.
Tourist: How much does a one-day ticket cost?
Officer: It costs fifteen dollars per person.
Tourist: Why is the museum closed today?
Officer: Because it is Monday, and museums in our city are always closed on Mondays.`,
        translationUz: `Sayyoh: Xayrli tong! Menga yordam bera olasizmi? Avtobus chiptalarini qayerdan sotib olsam bo'ladi?
Xodim: Xayrli tong! Chiptalarni aynan shu yerdan yoki kirish eshigi yonidagi avtomat apparatdan olishingiz mumkin.
Sayyoh: Ajoyib. Shahar bo'ylab ekskursiya avtobusi soat nechada boshlanadi?
Xodim: Har kuni ertalab soat o'nda markaziy maydondan yo'lga chiqadi.
Sayyoh: Bir kunlik chipta qancha turadi?
Xodim: Bir kishi uchun 15 dollar turadi.
Sayyoh: Nega bugun muzey yopiq?
Xodim: Chunki bugun dushanba, shahrimizdagi muzeylar dushanba kunlari doim yopiq bo'ladi.`,
        questions: [
          { id: 'lq24-1', question: 'Where does the city tour start from?', options: ['The airport', 'The central square', 'The hotel', 'The train station'], correctIndex: 1, explanation: 'Markaziy maydondan (central square).' },
          { id: 'lq24-2', question: 'Why is the museum closed?', options: ['It is under repair', 'Because it is Monday', 'It is raining', 'It is too late'], correctIndex: 1, explanation: 'Chunki bugun dushanba (Monday).' }
        ]
      },
      reading: {
        title: 'Why Do We Learn Languages?',
        content: `Why do millions of individuals dedicate precious hours every week to mastering a foreign language like English? The reasons are diverse and compelling.

What motivates young students? Many desire to enroll in prestigious universities abroad. When they acquire fluency, they can read authentic scientific literature and attend lectures delivered by world-renowned professors. Where do professionals find motivation? In the global marketplace, international enterprises require team members who can negotiate confidently across borders. How does language learning impact our brains? Neuroscientists discover that bilingual brains stay sharper, solve problems faster, and adapt to novel challenges with greater resilience throughout lifetime.`,
        translationUz: `Nima sababdan millionlab insonlar har hafta qimmatli soatlarini ingliz tili kabi xorijiy tilni o'rganishga bag'ishlaydilar? Sabablari rang-barang va jozibalidir.

Yosh talabalarni nima ilhomlantiradi? Ko'pchilik xorijdagi nufuzli universitetlarga o'qishga kirishni istaydi. Ular ravonlikka erishganlarida, asl ilmiy adabiyotlarni o'qishlari va jahonga mashhur professorlarning ma'ruzalarini tinglashlari mumkin. Mutaxassislar motivatsiyani qayerdan topadilar? Global bozorda xalqaro korxonalar chegaralar osha ishonch bilan muzokaralar olib boradigan jamoa a'zolariga muhtoj. Til o'rganish miyamizga qanday ta'sir qiladi? Neyrobiologlar ikki tilda so'zlashuvchi miya ancha o'tkir bo'lishini, muammolarni tezroq yechishini aniqlashgan.`,
        vocabularyFootnotes: [
          { word: 'compelling', meaning: 'jozibali, kuchli' },
          { word: 'authentic', meaning: 'asl, haqiqiy' },
          { word: 'resilience', meaning: 'chidamlilik, moslashuvchanlik' }
        ],
        comprehensionQuestions: [
          { id: 'rq24-1', question: 'Why do students want to learn English according to the text?', options: ['To enroll in prestigious universities abroad', 'To play games', 'To watch cartoons', 'To stay at home'], correctIndex: 0, explanation: 'Xorijiy universitetlarga kirish uchun.' },
          { id: 'rq24-2', question: 'What do neuroscientists say about bilingual brains?', options: ['They get tired quickly', 'They stay sharper and solve problems faster', 'They forget words', 'No effect'], correctIndex: 1, explanation: 'Miya o\'tkir bo\'ladi va muammolarni tezroq yechadi.' }
        ]
      },
      speaking: {
        dialogues: [
          { speaker: 'A', text: 'Where do you come from?' },
          { speaker: 'B', text: 'I come from Bukhara, but I live and study in Tashkent now.' },
          { speaker: 'A', text: 'Why did you choose this university?' },
          { speaker: 'B', text: 'Because it has a modern computer science department and great professors.' }
        ],
        questionsAndAnswers: [
          { question: 'What do you usually eat for breakfast?', answer: 'I usually eat eggs, cheese, and fresh bread with black tea.' },
          { question: 'When do you usually go to sleep?', answer: 'I usually go to sleep at around eleven at night.' }
        ],
        pronunciationDrills: [
          'What /wɒt/, Where /weə/, When /wen/, Why /waɪ/',
          'Who /huː/ (diqqat: W o\'qilmaydi, /h/ tovushi bilan boshlanadi!)',
          'How /haʊ/'
        ],
        task: 'O\'zingizga yoqqan 4 ta Wh-savolini (Where, What, When, Why) ingliz tilida erkin va ravon talaffuz qiling.'
      },
      writing: {
        prompt: 'Biror mashhur insondan (masalan dasturchi yoki sportchi) intervyu olish uchun 6 ta Wh-savoli tuzing (What, Where, When, Why, How, Who).',
        sentenceStarters: [
          'What do you ...?',
          'Where do you ...?',
          'When do you ...?',
          'Why do you ...?',
          'How do you ...?'
        ],
        modelResponse: '1. What is your daily morning routine? 2. Where do you work on your main projects? 3. When do you start your working day? 4. Why did you decide to become a software architect? 5. How do you deal with difficult technical problems? 6. Who inspires you the most in your career?'
      },
      interactivePractice: [
        { id: 'p24-1', type: 'multiple_choice', prompt: '___ do you live? — In Tashkent.', options: ['Where', 'What', 'Who', 'When'], correctAnswer: 'Where', points: 10 },
        { id: 'p24-2', type: 'multiple_choice', prompt: '___ do you wake up? — At 7 AM.', options: ['When', 'Where', 'Who', 'Why'], correctAnswer: 'When', points: 10 },
        { id: 'p24-3', type: 'multiple_choice', prompt: '___ is your English teacher? — Mr. Smith.', options: ['Who', 'What', 'Where', 'Which'], correctAnswer: 'Who', points: 10 },
        { id: 'p24-4', type: 'fill_blank', prompt: '___ do you study English? — Because I love it.', correctAnswer: 'Why', points: 10 },
        { id: 'p24-5', type: 'matching', prompt: 'Match question words with their purpose:', pairs: [
          { left: 'Where', right: 'Place (Joy)' },
          { left: 'When', right: 'Time (Vaqt)' },
          { left: 'Who', right: 'Person (Shaxs)' },
          { left: 'Why', right: 'Reason (Sabab)' }
        ], points: 15 },
        { id: 'p24-6', type: 'sentence_reorder', prompt: 'Make Wh-question:', words: ['you', 'Where', 'do', 'work', '?'], correctSentence: 'Where do you work ?', points: 10 },
        { id: 'p24-7', type: 'error_correction', prompt: 'Fix: "Where you live?"', sentenceWithMistake: 'Where you live?', correctedSentence: 'Where do you live?', points: 10 },
        { id: 'p24-8', type: 'translation', prompt: 'Tarjima: "U (qiz bola) nima o\'qiydi?"', correctAnswer: 'What does she study?', options: ['What does she study?', 'What she studies?', 'What do she study?', 'What is she study?'], points: 10 },
        { id: 'p24-9', type: 'multiple_choice', prompt: 'How ___ is this book? — It is $10.', options: ['much', 'many', 'often', 'far'], correctAnswer: 'much', points: 10 },
        { id: 'p24-10', type: 'fill_blank', prompt: 'How ___ brothers do you have? — Two.', correctAnswer: 'many', points: 10 },
        { id: 'p24-11', type: 'dialogue_complete', prompt: 'A: "___ do you go to school?" B: "By bus."', options: ['How', 'What', 'Where', 'Why'], correctAnswer: 'How', points: 10 },
        { id: 'p24-12', type: 'true_false', prompt: 'In the question word "Who", the letter W is pronounced.', correctAnswer: 'false', points: 10, explanation: 'Noto\'g\'ri! "Who" so\'zida W o\'qilmaydi (/huː/).' },
        { id: 'p24-13', type: 'word_order', prompt: 'Order words:', words: ['does', 'leave', 'When', 'train', 'the', '?'], correctSentence: 'When does the train leave ?', points: 10 },
        { id: 'p24-14', type: 'multiple_choice', prompt: 'Which word asks for choice between two items?', options: ['Which', 'What', 'Where', 'When'], correctAnswer: 'Which', points: 10 },
        { id: 'p24-15', type: 'fill_blank', prompt: 'What ___ does the concert start? — At 8 PM.', correctAnswer: 'time', points: 10 }
      ],
      gamification: {
        xpReward: 100,
        badgeUnlocked: 'Information Seeker',
        badgeIcon: 'Search',
        streakBonus: true
      },
      finalQuiz: [
        { id: 'fq24-1', question: 'Which question word is used to ask for a person?', options: ['Who', 'What', 'Where', 'When'], correctIndex: 0, explanation: 'Who.' },
        { id: 'fq24-2', question: 'Which question word asks about reasons and motives?', options: ['Why', 'What', 'When', 'Where'], correctIndex: 0, explanation: 'Why.' },
        { id: 'fq24-3', question: 'Choose the correct question word order:', options: ['Where does your brother live?', 'Where your brother lives?', 'Where lives your brother?', 'Your brother lives where?'], correctIndex: 0, explanation: 'Where does your brother live?' },
        { id: 'fq24-4', question: '"How ___ books do you read a month?"', options: ['many', 'much', 'often', 'long'], correctIndex: 0, explanation: 'books sanaladi -> How many.' },
        { id: 'fq24-5', question: '"How ___ does this jacket cost?"', options: ['much', 'many', 'often', 'far'], correctIndex: 0, explanation: 'Narx so\'ralganda -> How much.' },
        { id: 'fq24-6', question: 'What does "Which" mean?', options: ['Qaysi biri (tanlovda)', 'Nima', 'Qachon', 'Nega'], correctIndex: 0, explanation: 'Which = Qaysi biri.' },
        { id: 'fq24-7', question: 'How is "Who" pronounced?', options: ['/huː/', '/wuː/', '/hoʊ/', '/hʌ/'], correctIndex: 0, explanation: '/huː/ (W o\'qilmaydi).' },
        { id: 'fq24-8', question: 'Complete: "___ do you go to sleep?" — "At 11 PM."', options: ['When', 'Where', 'Who', 'Why'], correctIndex: 0, explanation: 'When.' },
        { id: 'fq24-9', question: 'Complete: "___ is your favourite food?" — "Plov."', options: ['What', 'Where', 'When', 'Who'], correctIndex: 0, explanation: 'What.' },
        { id: 'fq24-10', question: 'Why questions are usually answered starting with:', options: ['Because...', 'Yes, I do.', 'At 5 o\'clock.', 'In London.'], correctIndex: 0, explanation: 'Because (chunki).' }
      ],
      homework: {
        taskTitle: 'Yangi do\'st bilan intervyu savollari',
        instructions: 'Chet ellik yangi tanishingiz haqida ko\'proq bilish uchun 7 ta Wh-savolini (Who, What, Where, When, Why, Which, How) tuzing.',
        minWords: 60,
        submissionType: 'text'
      },
      teacherReview: {
        criteria: ['Wh-word + do/does tartibiga to\'liq amal qilingani', 'Savol so\'zlarining to\'g\'ri tanlanishi', 'Imlo va so\'roq belgilari'],
        aiReviewPrompt: 'Verify correct question inversion following Wh-words in Present Simple.'
      },
      completion: {
        minPassingScore: 75,
        unlockNextLesson: true
      }
    }
  ]
};
