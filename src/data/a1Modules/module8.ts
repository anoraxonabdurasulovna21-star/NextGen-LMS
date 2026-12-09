import { EnglishModule } from '../../types';

export const MODULE_8: EnglishModule = {
  id: 'mod-a1-8',
  order: 8,
  title: 'MODUL 8. MY CITY AND PLACES (Shahrim va Joylar)',
  description: 'Shahar binolari va joylari, o\'rin-joy predloglari (between, opposite, next to), yo\'nalish so\'rash va ko\'rsatish (Directions) hamda buyruq mayli (Imperatives).',
  finalExam: {
    id: 'exam-mod-8',
    title: 'Modul 8 Yakuniy Nazorat Testi: City and Directions Mastery',
    passingScore: 80,
    questions: [
      { id: 'm8-q1', type: 'single', prompt: 'Which place do you visit to borrow books for free?', options: ['Bookshop', 'Library', 'Cinema', 'Museum'], correctAnswer: 1, points: 10, explanation: 'Library — kutubxona (bookshop esa kitob do\'koni).' },
      { id: 'm8-q2', type: 'single', prompt: 'Which preposition means "ikkitasining o\'rtasida"?', options: ['Behind', 'In front of', 'Between', 'Next to'], correctAnswer: 2, points: 10, explanation: 'Between = o\'rtasida.' },
      { id: 'm8-q3', type: 'single', prompt: 'How do you say "to\'g\'riga qarab yuring"?', options: ['Turn left', 'Go straight on', 'Go back', 'Turn around'], correctAnswer: 1, points: 10, explanation: 'Go straight on = to\'g\'riga yuring.' },
      { id: 'm8-q4', type: 'single', prompt: 'How do you form a negative imperative in English?', options: ['No turn left!', 'Don\'t turn left!', 'Not turn left!', 'Doesn\'t turn left!'], correctAnswer: 1, points: 10, explanation: 'Buyruq inkor shakli "Don\'t + V1" orqali yasaladi: "Don\'t turn left!"' },
      { id: 'm8-q5', type: 'fill_blank', prompt: 'Turn ___ at the traffic lights. (chapga)', correctAnswer: 'left', points: 10, explanation: 'Turn left = chapga buriling.' },
      { id: 'm8-q6', type: 'single', prompt: 'What is the opposite of "behind"?', options: ['Under', 'In front of', 'Between', 'Opposite'], correctAnswer: 1, points: 10, explanation: 'Behind (orqasida) <-> In front of (oldida).' },
      { id: 'm8-q7', type: 'single', prompt: 'Where do you catch an international flight?', options: ['Bus station', 'Railway station', 'Airport', 'Harbour'], correctAnswer: 2, points: 10, explanation: 'Samolyotga aeroportda chiqiladi (airport).' },
      { id: 'm8-q8', type: 'single', prompt: 'What does "cross the street" mean?', options: ['Ko\'chada yuguring', 'Ko\'chani kesib o\'ting', 'Ko\'chani tozalang', 'Ko\'chada to\'xtang'], correctAnswer: 1, points: 10, explanation: 'Ko\'chani kesib o\'tmoq.' },
      { id: 'm8-q9', type: 'fill_blank', prompt: 'The pharmacy is ___ to the hospital. (yonida)', correctAnswer: 'next', points: 10, explanation: 'next to = yonida.' },
      { id: 'm8-q10', type: 'single', prompt: 'Choose the polite way to ask for directions:', options: ['Where is bank?', 'Excuse me, could you tell me the way to the bank?', 'Tell me bank now.', 'I want bank.'], correctAnswer: 1, points: 10, explanation: '"Excuse me, could you tell me the way to the bank?" eng muloyim usul.' }
    ]
  },
  lessons: [
    // LESSON 29: Places in Town
    {
      id: 'les-a1-29',
      order: 29,
      moduleId: 'mod-a1-8',
      moduleTitle: 'MODUL 8. MY CITY AND PLACES',
      level: 'A1',
      title: '29. Places in Town (Shahardagi joylar va binolar)',
      description: 'Shahar infratuzilmasi: hospital, library, museum, bank, supermarket, cinema, park, pharmacy, post office va boshqalar.',
      objectives: [
        'Shahardagi 20 dan ortiq asosiy bino va muassasalar nomlarini o\'rganish',
        'Library (kutubxona) va Bookshop (kitob do\'koni) kabi oson adashiladigan so\'zlarni farqlash',
        'O\'z shahringizda qanday qiziqarli joylar borligini tasvirlash'
      ],
      learningOutcomes: [
        'Begona shaharda kerakli muassasani topish va nomini to\'g\'ri aytish',
        'Shahringizning madaniy va ijtimoiy obyektlari haqida inglizcha so\'zlash'
      ],
      estimatedMinutes: 45,
      videoLesson: {
        title: 'Places in the City - Vocabulary for Beginners with Pictures',
        videoUrl: 'https://www.youtube.com/embed/n4sL8QfE1qE',
        durationMinutes: 8,
        explanationUz: 'Ushbu videoda shahar binolari va ularning vazifalari qiziqarli animatsiyalarda ko\'rsatilgan.',
        transcriptEn: 'Welcome to our town! In our city, there is a large hospital, a historic museum, a modern cinema, a public library, and a peaceful green park. Where do you deposit money? At the bank! Where do you buy medicine? At the pharmacy!',
        subtitlesEn: 'Hospital, school, bank, post office, library, cinema, park.',
        questions: [
          { id: 'vq29-1', question: 'Where do people go to watch new movies on a big screen?', options: ['Theatre', 'Cinema / Movie theater', 'Library', 'Stadium'], correctIndex: 1, explanation: 'Cinema — kinoteatr.' },
          { id: 'vq29-2', question: 'Where do you buy medicines?', options: ['At the pharmacy / chemist', 'At the bakery', 'At the bank', 'At the zoo'], correctIndex: 0, explanation: 'Dorixona — pharmacy / chemist.' }
        ]
      },
      detailedTheory: {
        summaryUz: 'Shahar joylarini bilish har qanday sayohatchi va shahar fuqarosi uchun hayotiy zaruratdir.',
        rules: [
          {
            title: '1. Muhim shahar obyektlari',
            rule: '- hospital (shifoxona), clinic (poliklinika)\n- pharmacy / chemist\'s (dorixona)\n- library (kutubxona - kitob o\'qish joyi)\n- bookshop / bookstore (kitob do\'koni - kitob sotib olish joyi)\n- bank (bank)\n- post office (pochta bo\'limi)\n- museum (muzey)\n- cinema / movie theater (kinoteatr)\n- theatre (teatr)\n- railway station / train station (temir yo\'l vokzali)\n- bus stop / bus station (avtobus bekati / avtovokzal)\n- airport (aeroport)',
            commonMistakes: [
              'O\'quvchilar ko\'p adashtiradigan so\'z: "Library" kitob do\'koni emas, KUTUBXONA! Kitob sotib oladigan joy "Bookshop" deyiladi.'
            ]
          },
          {
            title: '2. "There is / There are" bilan shahar tavsifi',
            rule: 'Shaharda nimalar borligini aytish uchun "There is a..." va "There are..." dan foydalanamiz.',
            explanationUz: '"There is a historic museum in the city center." / "There are many green parks in Tashkent."'
          }
        ]
      },
      explanation: `Shahardagi joylar lug'ati:
- School = Maktab
- University = Universitet
- Hospital = Shifoxona
- Pharmacy = Dorixona
- Supermarket = Supermarket
- Bank = Bank
- Post office = Pochta
- Police station = Politsiya bo'limi
- Fire station = O't o'chirish bo'limi
- Library = Kutubxona
- Museum = Muzey
- Park = Istirohat bog'i
- Cinema = Kinoteatr
- Restaurant = Restoran
- Gym / Sports centre = Sport zali
- Airport = Aeroport
- Train station = Vokzal
- Bus stop = Avtobus bekati`,
      grammarRules: [
        {
          rule: 'Shahar muassasalariga borishda "to the" qo\'llanilishi',
          formula: 'go to the + place (go to the bank, go to the cinema)',
          explanationUz: 'Muayyan jamoat joyiga borishda odatda aniq artikl "the" ishlatiladi.',
          examples: [
            { english: 'I need to go to the bank to withdraw cash.', uzbek: 'Naqd pul yechish uchun bankka borishim kerak.' }
          ]
        }
      ],
      examples: [
        { id: 'ex29-1', english: 'Tashkent has a world-class underground metro system.', uzbek: 'Toshkentda jahon darajasidagi yerosti metro tizimi bor.', audioText: 'Tashkent has a world-class underground metro system.' },
        { id: 'ex29-2', english: 'You can borrow up to three books from the city library.', uzbek: 'Shahar kutubxonasidan uchtagacha kitobni o\'qishga olib turishingiz mumkin.', audioText: 'You can borrow up to three books from the city library.' },
        { id: 'ex29-3', english: 'There is a modern pharmacy on the corner that opens 24/7.', uzbek: 'Burchakda 24 soat ishlaydigan zamonaviy dorixona bor.', audioText: 'There is a modern pharmacy on the corner that opens 24/7.' },
        { id: 'ex29-4', english: 'We watched an exciting historical documentary at the cinema.', uzbek: 'Biz kinoteatrda qiziqarli tarixiy hujjatli filmni tomosha qildik.', audioText: 'We watched an exciting historical documentary at the cinema.' },
        { id: 'ex29-5', english: 'My father exchanged currency at the central bank.', uzbek: 'Otam markaziy bankda valyuta almashtirdi.', audioText: 'My father exchanged currency at the central bank.' },
        { id: 'ex29-6', english: 'The State Museum displays ancient silk manuscripts and coins.', uzbek: 'Davlat muzeyida qadimiy ipak qo\'lyozmalar va tangalar namoyish etilgan.', audioText: 'The State Museum displays ancient silk manuscripts and coins.' },
        { id: 'ex29-7', english: 'Children love feeding ducks in the public park.', uzbek: 'Bolalar jamoat bog\'ida o\'rdaklarga don berishni yaxshi ko\'rishadi.', audioText: 'Children love feeding ducks in the public park.' },
        { id: 'ex29-8', english: 'The train station is crowded with travellers every Friday evening.', uzbek: 'Temir yo\'l vokzali har juma oqshomida yo\'lovchilar bilan gavjum bo\'ladi.', audioText: 'The train station is crowded with travellers every Friday evening.' },
        { id: 'ex29-9', english: 'I posted two letters at the district post office.', uzbek: 'Tuman pochta bo\'limidan ikkita xat jo\'natdim.', audioText: 'I posted two letters at the district post office.' },
        { id: 'ex29-10', english: 'The fire station responded to the emergency in four minutes.', uzbek: 'O\'t o\'chiruvchilar favqulodda vaziyatga to\'rt daqiqada yetib keldilar.', audioText: 'The fire station responded to the emergency in four minutes.' }
      ],
      vocabulary: [
        { id: 'v29-1', word: 'hospital', transcription: '/ˈhɒspɪtl/', partOfSpeech: 'noun', translation: 'shifoxona', example: 'Go to the hospital.', audioText: 'hospital' },
        { id: 'v29-2', word: 'pharmacy', transcription: '/ˈfɑːməsi/', partOfSpeech: 'noun', translation: 'dorixona', example: 'Buy aspirin at the pharmacy.', audioText: 'pharmacy' },
        { id: 'v29-3', word: 'library', transcription: '/ˈlaɪbrəri/', partOfSpeech: 'noun', translation: 'kutubxona', example: 'Quiet in the library.', audioText: 'library' },
        { id: 'v29-4', word: 'bookshop', transcription: '/ˈbʊkʃɒp/', partOfSpeech: 'noun', translation: 'kitob do\'koni', example: 'Buy novels at the bookshop.', audioText: 'bookshop' },
        { id: 'v29-5', word: 'museum', transcription: '/mjuˈziːəm/', partOfSpeech: 'noun', translation: 'muzey', example: 'Visit the history museum.', audioText: 'museum' },
        { id: 'v29-6', word: 'cinema', transcription: '/ˈsɪnəmɑː/', partOfSpeech: 'noun', translation: 'kinoteatr', example: 'See a film at the cinema.', audioText: 'cinema' },
        { id: 'v29-7', word: 'theatre', transcription: '/ˈθɪətə/', partOfSpeech: 'noun', translation: 'teatr', example: 'Watch a play at the theatre.', audioText: 'theatre' },
        { id: 'v29-8', word: 'bank', transcription: '/bæŋk/', partOfSpeech: 'noun', translation: 'bank', example: 'Deposit cash in the bank.', audioText: 'bank' },
        { id: 'v29-9', word: 'post office', transcription: '/ˈpəʊst ˌɒfɪs/', partOfSpeech: 'noun', translation: 'pochta bo\'limi', example: 'Send a parcel at post office.', audioText: 'post office' },
        { id: 'v29-10', word: 'police station', transcription: '/pəˈliːs ˌsteɪʃn/', partOfSpeech: 'noun', translation: 'politsiya bo\'limi', example: 'Report to police station.', audioText: 'police station' },
        { id: 'v29-11', word: 'airport', transcription: '/ˈeəpɔːt/', partOfSpeech: 'noun', translation: 'aeroport', example: 'Fly from the airport.', audioText: 'airport' },
        { id: 'v29-12', word: 'train station', transcription: '/ˈtreɪn ˌsteɪʃn/', partOfSpeech: 'noun', translation: 'temir yo\'l vokzali', example: 'The high-speed train arrives.', audioText: 'train station' },
        { id: 'v29-13', word: 'bus stop', transcription: '/ˈbʌs stɒp/', partOfSpeech: 'noun', translation: 'avtobus bekati', example: 'Wait at the bus stop.', audioText: 'bus stop' },
        { id: 'v29-14', word: 'park', transcription: '/pɑːk/', partOfSpeech: 'noun', translation: 'istirohat bog\'i', example: 'Walk in the green park.', audioText: 'park' },
        { id: 'v29-15', word: 'square', transcription: '/skweə/', partOfSpeech: 'noun', translation: 'maydon (shahar markazi)', example: 'Meet at Amir Timur Square.', audioText: 'square' },
        { id: 'v29-16', word: 'bridge', transcription: '/brɪdʒ/', partOfSpeech: 'noun', translation: 'ko\'prik', example: 'Cross the river bridge.', audioText: 'bridge' },
        { id: 'v29-17', word: 'supermarket', transcription: '/ˈsuːpəmɑːkɪt/', partOfSpeech: 'noun', translation: 'supermarket', example: 'Fresh food at supermarket.', audioText: 'supermarket' },
        { id: 'v29-18', word: 'hotel', transcription: '/həʊˈtel/', partOfSpeech: 'noun', translation: 'mehmonxona', example: 'Stay in a five-star hotel.', audioText: 'hotel' },
        { id: 'v29-19', word: 'gym', transcription: '/dʒɪm/', partOfSpeech: 'noun', translation: 'sport zali', example: 'Workout at the gym.', audioText: 'gym' },
        { id: 'v29-20', word: 'bazaar', transcription: '/bəˈzɑː/', partOfSpeech: 'noun', translation: 'bozor', example: 'Chorsu Bazaar has fresh spices.', audioText: 'bazaar' }
      ],
      listening: {
        title: 'Exploring Samarkand',
        audioUrl: '',
        speakers: ['Guide', 'Tourist'],
        transcript: `Guide: Welcome to historic Samarkand! Today our tour covers several remarkable locations.
Tourist: Excellent! Are we visiting the famous Registan Square first?
Guide: Yes, Registan Square with its three madrasahs is our first stop. After that, we will visit the Bibi-Khanym Mosque and Siab Bazaar.
Tourist: Can I buy handmade souvenirs and dried fruits at the bazaar?
Guide: Absolutely! Siab Bazaar has hundreds of local vendors. And at 4 PM, we will visit the Ulugh Beg Observatory museum.`,
        translationUz: `Gid: Qadimiy Samarqandga xush kelibsiz! Bugungi sayohatimiz bir nechta ajoyib maskanlarni qamrab oladi.
Sayyoh: Ajoyib! Avval mashhur Registon maydoniga boramizmi?
Gid: Ha, Registon maydoni va uning uchta madrasasi birinchi manzilimiz. Shundan so'ng Bibi-Xonim masjidi va Siyob bozoriga tashrif buyuramiz.
Sayyoh: Bozordan qo'lda yasalgan suvenirlar va quruq mevalar sotib olsam bo'ladimi?
Gid: Albatta! Siyob bozorida yuzlab mahalliy sotuvchilar bor. Soat 16:00 da esa Mirzo Ulug'bek rasadxonasi muzeyiga boramiz.`,
        questions: [
          { id: 'lq29-1', question: 'What is the first stop of the tour?', options: ['Siab Bazaar', 'Registan Square', 'The airport', 'Train station'], correctIndex: 1, explanation: 'Registon maydoni.' },
          { id: 'lq29-2', question: 'Where can the tourist buy souvenirs and fruits?', options: ['At the hospital', 'At Siab Bazaar', 'At the hotel', 'At the library'], correctIndex: 1, explanation: 'Siyob bozorida.' }
        ]
      },
      reading: {
        title: 'Tashkent: A Blend of Ancient Heritage and Modern Life',
        content: `Tashkent, the vibrant capital city of Uzbekistan, harmoniously combines centuries-old architectural heritage with dynamic contemporary infrastructure.

In the historic quarter of Hast Imam, visitors admire the sacred Uthman Quran preserved inside an ornate library museum. Just a few metro stops away, the city transforms into a modern metropolis with gleaming skyscrapers, corporate headquarters, and luxury hotels at Tashkent City Park.

Public amenities are abundant. Families gather at Alisher Navoi National Park for picnics, while students frequent the National Library of Uzbekistan, equipped with thousands of digital workstations. Healthcare institutions and international universities make Tashkent the primary educational and medical hub of Central Asia.`,
        translationUz: `O'zbekistonning jo'shqin poytaxti Toshkent ko'p asrlik me'moriy merosni zamonaviy dinamik infratuzilma bilan uyg'unlashtiradi.

Tarixiy Hazrati Imom (Hast Imom) majmuasida tashrif buyuruvchilar naqshinkor kutubxona-muzey ichida saqlanayotgan muqaddas Usmon Qur'oni nusxasini tomosha qiladilar. Bir necha metro bekati narida esa shahar osmono'par binolar, korporativ bosh ofislar va "Tashkent City" bog'idagi hashamatli mehmonxonalarga ega zamonaviy megapolisga aylanadi.

Jamoat qulayliklari serob. Oilalar Alisher Navoiy nomidagi Milliy bog'da hordiq chiqarish uchun to'planishadi, talabalar esa minglab raqamli kompyuterlar bilan jihozlangan O'zbekiston Milliy kutubxonasiga tashrif buyurishadi. Tibbiyot muassasalari va xalqaro universitetlar Toshkentni butun O'rta Osiyoning asosiy ta'lim va tibbiyot markaziga aylantirgan.`,
        vocabularyFootnotes: [
          { word: 'heritage', meaning: 'meros' },
          { word: 'skyscrapers', meaning: 'osmono\'par binolar' },
          { word: 'amenities', meaning: 'qulayliklar, sharoitlar' }
        ],
        comprehensionQuestions: [
          { id: 'rq29-1', question: 'Where is the sacred Uthman Quran preserved?', options: ['In Tashkent City Park', 'At Hast Imam complex library museum', 'At the train station', 'At the circus'], correctIndex: 1, explanation: 'Hast Imom majmuasida.' },
          { id: 'rq29-2', question: 'Where do students go to access digital workstations?', options: ['The National Library of Uzbekistan', 'The zoo', 'The airport', 'The cinema'], correctIndex: 0, explanation: 'O\'zbekiston Milliy kutubxonasida.' }
        ]
      },
      speaking: {
        dialogues: [
          { speaker: 'A', text: 'Where can I borrow this English novel?' },
          { speaker: 'B', text: 'You can borrow it from the National Library on Navoi Avenue.' },
          { speaker: 'A', text: 'Is it free for students?' },
          { speaker: 'B', text: 'Yes, library membership is completely free.' }
        ],
        questionsAndAnswers: [
          { question: 'What is your favourite place in your hometown?', answer: 'My favourite place is the central park because it has tall trees and quiet fountains.' },
          { question: 'Where do people go when they feel unwell?', answer: 'They go to the hospital or visit the nearest pharmacy.' }
        ],
        pronunciationDrills: [
          'Museum /mjuˈziːəm/ (urg\'u 2-bo\'g\'inda)',
          'Library /ˈlaɪbrəri/',
          'Pharmacy /ˈfɑːməsi/'
        ],
        task: 'O\'zingiz yashaydigan shahar yoki tuman markazidagi 4 ta asosiy joy haqida gapiring.'
      },
      writing: {
        prompt: 'O\'zingiz yashaydigan shahar yoki qishloq haqida 6-8 ta gap yozing ("There is a...", "There are...", "In my town, you can visit...").',
        sentenceStarters: [
          'I live in ...',
          'In my town, there is a ...',
          'There are many ...',
          'My favourite place is ... because ...',
          'You can visit ...'
        ],
        modelResponse: 'I live in Bukhara, one of the most ancient cities in Uzbekistan. In my city, there is an incredible ancient fortress called the Ark. There are many historic mosques, madrasahs, and trading domes. My favourite spot is the Lyabi-Khauz square with its historic pool and ancient mulberry trees. You can visit colorful bazaars and buy handmade suzani carpets.'
      },
      interactivePractice: [
        { id: 'p29-1', type: 'multiple_choice', prompt: 'Where do you borrow books for free?', options: ['Library', 'Bookshop', 'Bank', 'Pharmacy'], correctAnswer: 'Library', points: 10 },
        { id: 'p29-2', type: 'multiple_choice', prompt: 'Where do you buy medicine?', options: ['Pharmacy', 'Cinema', 'Museum', 'Library'], correctAnswer: 'Pharmacy', points: 10 },
        { id: 'p29-3', type: 'fill_blank', prompt: 'Where do airplanes land and take off? At the ___.', correctAnswer: 'airport', points: 10 },
        { id: 'p29-4', type: 'matching', prompt: 'Match places with functions:', pairs: [
          { left: 'Hospital', right: 'Treat sick people' },
          { left: 'Bank', right: 'Keep money and cards' },
          { left: 'Cinema', right: 'Watch new films' },
          { left: 'Post office', right: 'Send parcels and letters' }
        ], points: 15 },
        { id: 'p29-5', type: 'sentence_reorder', prompt: 'Put words in order:', words: ['is', 'big', 'There', 'park', 'a', 'here'], correctSentence: 'There is a big park here', points: 10 },
        { id: 'p29-6', type: 'true_false', prompt: 'A "library" is a place where you buy books to keep permanently.', correctAnswer: 'false', points: 10, explanation: 'Kitob sotib oladigan joy bookshop deyiladi, kutubxonadan esa vaqtincha olib turiladi.' },
        { id: 'p29-7', type: 'translation', prompt: 'Tarjima: "Shahar markazida muzey bor."', correctAnswer: 'There is a museum in the city center', options: ['There is a museum in the city center', 'Museum is city center there', 'There are museum in center', 'City center has museum is'], points: 10 },
        { id: 'p29-8', type: 'error_correction', prompt: 'Fix: "I bought a book at the library."', sentenceWithMistake: 'I bought a book at the library.', correctedSentence: 'I bought a book at the bookshop.', points: 10 },
        { id: 'p29-9', type: 'multiple_choice', prompt: 'Where do trains arrive?', options: ['Railway station / Train station', 'Airport', 'Bus stop', 'Harbour'], correctAnswer: 'Railway station / Train station', points: 10 },
        { id: 'p29-10', type: 'dialogue_complete', prompt: 'A: "Where is Dr. Anvar?" B: "He is examining patients at the ___."', options: ['hospital', 'cinema', 'theatre', 'museum'], correctAnswer: 'hospital', points: 10 },
        { id: 'p29-11', type: 'fill_blank', prompt: 'You can exercise and lift weights at the ___.', correctAnswer: 'gym', points: 10 },
        { id: 'p29-12', type: 'word_order', prompt: 'Order words:', words: ['museum', 'the', 'visited', 'We'], correctSentence: 'We visited the museum', points: 10 },
        { id: 'p29-13', type: 'multiple_choice', prompt: 'Which word means a large open public area in a town?', options: ['Square', 'Bridge', 'Wall', 'Ceiling'], correctAnswer: 'Square', points: 10 },
        { id: 'p29-14', type: 'fill_blank', prompt: 'Wait for bus number 28 at the bus ___.', correctAnswer: 'stop', points: 10 },
        { id: 'p29-15', type: 'multiple_choice', prompt: 'Correct spelling for the place with ancient artifacts:', options: ['Museum', 'Musem', 'Musium', 'Muzeum'], correctAnswer: 'Museum', points: 10 }
      ],
      gamification: {
        xpReward: 100,
        badgeUnlocked: 'Urban Navigator',
        badgeIcon: 'Compass',
        streakBonus: true
      },
      finalQuiz: [
        { id: 'fq29-1', question: 'What is the difference between a library and a bookshop?', options: ['You borrow books in a library, but buy them in a bookshop', 'They are completely identical', 'A library sells coffee', 'A bookshop is free'], correctIndex: 0, explanation: 'Kutubxonadan o\'qishga olinadi, kitob do\'konidan sotib olinadi.' },
        { id: 'fq29-2', question: 'Where do you send letters and packages?', options: ['Post office', 'Police station', 'Fire station', 'Train station'], correctIndex: 0, explanation: 'Post office.' },
        { id: 'fq29-3', question: 'How is "museum" pronounced?', options: ['/mjuˈziːəm/', '/ˈmjuːziːəm/', '/mjuˈseɪəm/', '/muˈzeʊm/'], correctIndex: 0, explanation: '/mjuˈziːəm/.' },
        { id: 'fq29-4', question: 'What is a "chemist\'s" in British English?', options: ['Pharmacy / Dorixona', 'Supermarket', 'Gym', 'Cinema'], correctIndex: 0, explanation: 'Chemist\'s = dorixona.' },
        { id: 'fq29-5', question: 'Where do you see live actors performing on a stage?', options: ['Theatre', 'Cinema', 'Bank', 'Airport'], correctIndex: 0, explanation: 'Theatre (teatr).' },
        { id: 'fq29-6', question: 'What does "bus stop" mean in Uzbek?', options: ['Avtobus bekati', 'Poyezd vokzali', 'Aeroport', 'Port'], correctIndex: 0, explanation: 'Avtobus bekati.' },
        { id: 'fq29-7', question: 'Which place has police officers?', options: ['Police station', 'Hospital', 'Library', 'Bakery'], correctIndex: 0, explanation: 'Police station.' },
        { id: 'fq29-8', question: 'Where do people stay when travelling to another city?', options: ['Hotel', 'Hospital', 'Bank', 'Post office'], correctIndex: 0, explanation: 'Hotel.' },
        { id: 'fq29-9', question: 'What is "square" in urban geography?', options: ['Maydon (Amir Temur maydoni kabi)', 'Tor ko\'cha', 'Ko\'prik', 'Baland tog\''], correctIndex: 0, explanation: 'Shahar maydoni.' },
        { id: 'fq29-10', question: 'Complete: "The fire truck left the ___ station immediately."', options: ['fire', 'bus', 'train', 'police'], correctIndex: 0, explanation: 'fire station.' }
      ],
      homework: {
        taskTitle: 'Mening mahallam xaritasi',
        instructions: 'Yashayotgan mahallangizda qanday binolar va xizmat ko\'rsatish obyektlari borligini ingliz tilida 60-80 so\'zda bayon qiling.',
        minWords: 60,
        submissionType: 'text'
      },
      teacherReview: {
        criteria: ['Shahar obyektlari nomlarining to\'g\'ri yozilishi', 'There is / There are qo\'llanilishi', 'Predloglar aniqligi'],
        aiReviewPrompt: 'Verify urban place names and spatial descriptions.'
      },
      completion: {
        minPassingScore: 75,
        unlockNextLesson: true
      }
    },

    // LESSON 30: Prepositions of Place
    {
      id: 'les-a1-30',
      order: 30,
      moduleId: 'mod-a1-8',
      moduleTitle: 'MODUL 8. MY CITY AND PLACES',
      level: 'A1',
      title: '30. Prepositions of Place (O\'rin-joy predloglari)',
      description: 'Joylashuvni aniq ko\'rsatish: in, on, under, behind, in front of, next to, between, opposite, near va among.',
      objectives: [
        'O\'rin-joy predloglarining barcha 10 ta asosiy shaklini va fazoviy ma\'nolarini o\'rganish',
        'Next to (yonida), Between (o\'rtasida) va Opposite (ro\'parasida) farqlarini ajratish',
        'Xarita yoki xonadagi buyumlarning joylashuvini aniq bayon qilish'
      ],
      learningOutcomes: [
        'Istalgan bino yoki narsaning aniq qayerda joylashganini inglizcha tushuntira olasiz',
        'Xaritalar va rejalarni xatosiz o\'qib, joylashuvlarni anglaysiz'
      ],
      estimatedMinutes: 45,
      videoLesson: {
        title: 'Prepositions of Place: In, On, Under, Behind, In Front of, Next to, Between',
        videoUrl: 'https://www.youtube.com/embed/xyMrLQ4zi-4',
        durationMinutes: 8,
        explanationUz: 'Ushbu videoda quvnoq qahramon va quti yordamida har bir predlog vizual tarzda ko\'rsatiladi.',
        transcriptEn: 'Where is the cat? The cat is IN the box, ON the box, UNDER the box. Now behind the box, in front of the box, NEXT TO the box. And if there are two boxes, the cat is BETWEEN the boxes! Across the street is OPPOSITE.',
        subtitlesEn: 'In, on, under, next to, between, in front of, behind, opposite.',
        questions: [
          { id: 'vq30-1', question: 'Which preposition means face-to-face across a road or table?', options: ['Behind', 'Opposite', 'Under', 'Between'], correctIndex: 1, explanation: 'Opposite = ro\'parasida (yuzma-yuz).' },
          { id: 'vq30-2', question: 'When something is in the middle of two objects, we use:', options: ['Between', 'Among', 'Next to', 'On'], correctIndex: 0, explanation: 'Ikki narsa o\'rtasida bo\'lsa "between" ishlatiladi.' }
        ]
      },
      detailedTheory: {
        summaryUz: 'O\'rin-joy predloglari biror narsaning ikkinchi narsaga nisbatan fazoviy joylashuvini bildiradi.',
        rules: [
          {
            title: '1. Asosiy predloglar',
            rule: '- in = ichida (in the bag, in the room)\n- on = ustida (on the table, on the wall)\n- under = ostida / tagida (under the bed)\n- next to = yonida / yonma-yon (next to the bank)\n- near = yaqinida (near my home)\n- in front of = oldida / ro\'parasida (in front of the school)\n- behind = orqasida (behind the tree)\n- between = o\'rtasida (between the bank and the pharmacy - 2 ta narsa orasida)\n- opposite = ro\'parasida (opposite the supermarket - ko\'chaning qarama-qarshi tomonida)',
            commonMistakes: [
              'Xato: "Between three trees." (Uch yoki undan ko\'p narsa orasida bo\'lsa "among" ishlatiladi, between faqat 2 ta narsa orasida!).',
              'Xato: "In front of" bilan "opposite"ni adashtirish: opposite ko\'chaning narigi betidagi ro\'parama-ro\'paralikni bildiradi.'
            ]
          }
        ]
      },
      explanation: `O'rin-joy predloglari:
- The cat is **under** the table. (Mushuk stol tagida)
- The bank is **next to** the supermarket. (Bank supermarket yonida)
- The cafe is **between** the cinema and the library. (Kafe kinoteatr va kutubxona o'rtasida)
- The bus stop is **in front of** the hotel. (Avtobus bekati mehmonxona oldida)
- The parking lot is **behind** the building. (Avtoturargoh bino orqasida)
- The pharmacy is **opposite** the hospital. (Dorixona shifoxonaning ro'parasida)`,
      grammarRules: [
        {
          rule: 'Between A and B formulasi',
          formula: 'between + Item 1 + AND + Item 2',
          explanationUz: 'Between predlogi doimo "and" (va) bog\'lovchisi bilan birikadi.',
          examples: [
            { english: 'Our house is between the park and the school.', uzbek: 'Uyimiz bog\' va maktab o\'rtasida.' }
          ]
        }
      ],
      examples: [
        { id: 'ex30-1', english: 'The bookstore is between the bank and the coffee shop.', uzbek: 'Kitob do\'koni bank va qahvaxona o\'rtasida joylashgan.', audioText: 'The bookstore is between the bank and the coffee shop.' },
        { id: 'ex30-2', english: 'There is a postbox right in front of the building entrance.', uzbek: 'Bino kirish eshigi roppa-rosa oldida pochta qutisi bor.', audioText: 'There is a postbox right in front of the building entrance.' },
        { id: 'ex30-3', english: 'My dog loves sleeping under the kitchen table.', uzbek: 'Itim oshxona stoli ostida uxlashni yoqtiradi.', audioText: 'My dog loves sleeping under the kitchen table.' },
        { id: 'ex30-4', english: 'The pharmacy is opposite the central hospital.', uzbek: 'Dorixona markaziy shifoxonaning ro\'parasida.', audioText: 'The pharmacy is opposite the central hospital.' },
        { id: 'ex30-5', english: 'Who is that standing behind the tree?', uzbek: 'Daraxt orqasida turgan u kim?', audioText: 'Who is that standing behind the tree?' },
        { id: 'ex30-6', english: 'The remote control is on the coffee table.', uzbek: 'Masofaviy pult kofe stoli ustida.', audioText: 'The remote control is on the coffee table.' },
        { id: 'ex30-7', english: 'The museum has a small souvenir shop next to the ticket counter.', uzbek: 'Muzeyning chiptaxona yonida kichik suvenirlar do\'koni bor.', audioText: 'The museum has a small souvenir shop next to the ticket counter.' },
        { id: 'ex30-8', english: 'There is a beautiful fountain in the middle of the square.', uzbek: 'Maydon o\'rtasida chiroyli favvora bor.', audioText: 'There is a beautiful fountain in the middle of the square.' },
        { id: 'ex30-9', english: 'We sat near the open window to enjoy the cool breeze.', uzbek: 'Salqin shabadadan bahramand bo\'lish uchun ochiq deraza yaqiniga o\'tirdik.', audioText: 'We sat near the open window to enjoy the cool breeze.' },
        { id: 'ex30-10', english: 'The keys are in my jacket pocket.', uzbek: 'Kalitlar kurtkamning cho\'ntagida.', audioText: 'The keys are in my jacket pocket.' }
      ],
      vocabulary: [
        { id: 'v30-1', word: 'in', transcription: '/ɪn/', partOfSpeech: 'preposition', translation: 'ichida', example: 'In the bag.', audioText: 'in' },
        { id: 'v30-2', word: 'on', transcription: '/ɒn/', partOfSpeech: 'preposition', translation: 'ustida', example: 'On the desk.', audioText: 'on' },
        { id: 'v30-3', word: 'under', transcription: '/ˈʌndə/', partOfSpeech: 'preposition', translation: 'ostida, tagida', example: 'Under the bed.', audioText: 'under' },
        { id: 'v30-4', word: 'behind', transcription: '/bɪˈhaɪnd/', partOfSpeech: 'preposition', translation: 'orqasida', example: 'Behind the door.', audioText: 'behind' },
        { id: 'v30-5', word: 'in front of', transcription: '/ɪn frʌnt əv/', partOfSpeech: 'preposition', translation: 'oldida', example: 'In front of the car.', audioText: 'in front of' },
        { id: 'v30-6', word: 'next to', transcription: '/nekst tuː/', partOfSpeech: 'preposition', translation: 'yonida, yonginasida', example: 'Next to the bank.', audioText: 'next to' },
        { id: 'v30-7', word: 'between', transcription: '/bɪˈtwiːn/', partOfSpeech: 'preposition', translation: 'o\'rtasida (2 ta narsa orasida)', example: 'Between two trees.', audioText: 'between' },
        { id: 'v30-8', word: 'opposite', transcription: '/ˈɒpəzɪt/', partOfSpeech: 'preposition', translation: 'ro\'parasida (qarama-qarshi)', example: 'Opposite the station.', audioText: 'opposite' },
        { id: 'v30-9', word: 'near', transcription: '/nɪə/', partOfSpeech: 'preposition', translation: 'yaqinida', example: 'Near the river.', audioText: 'near' },
        { id: 'v30-10', word: 'far from', transcription: '/fɑː frɒm/', partOfSpeech: 'phrase', translation: 'uzoqda', example: 'Far from town.', audioText: 'far from' },
        { id: 'v30-11', word: 'above', transcription: '/əˈbʌv/', partOfSpeech: 'preposition', translation: 'tepasida (tegib turmagan)', example: 'Above the mirror.', audioText: 'above' },
        { id: 'v30-12', word: 'below', transcription: '/bɪˈləʊ/', partOfSpeech: 'preposition', translation: 'pastida', example: 'Below the surface.', audioText: 'below' },
        { id: 'v30-13', word: 'among', transcription: '/əˈmʌŋ/', partOfSpeech: 'preposition', translation: 'orasida (ko\'pchilik orasida)', example: 'Among the crowd.', audioText: 'among' },
        { id: 'v30-14', word: 'inside', transcription: '/ˌɪnˈsaɪd/', partOfSpeech: 'preposition', translation: 'ichkarisida', example: 'Inside the building.', audioText: 'inside' },
        { id: 'v30-15', word: 'outside', transcription: '/ˌaʊtˈsaɪd/', partOfSpeech: 'preposition', translation: 'tashqarisida', example: 'Wait outside.', audioText: 'outside' },
        { id: 'v30-16', word: 'at the corner', transcription: '/æt ðə ˈkɔːnə/', partOfSpeech: 'phrase', translation: 'burchakda', example: 'At the corner of the street.', audioText: 'at the corner' },
        { id: 'v30-17', word: 'across', transcription: '/əˈkrɒs/', partOfSpeech: 'preposition', translation: 'narigi tomonida / kesib', example: 'Across the road.', audioText: 'across' },
        { id: 'v30-18', word: 'middle', transcription: '/ˈmɪdl/', partOfSpeech: 'noun', translation: 'o\'rta, markaz', example: 'In the middle of the room.', audioText: 'middle' },
        { id: 'v30-19', word: 'beside', transcription: '/bɪˈsaɪd/', partOfSpeech: 'preposition', translation: 'yonida', example: 'Sit beside me.', audioText: 'beside' },
        { id: 'v30-20', word: 'against', transcription: '/əˈɡenst/', partOfSpeech: 'preposition', translation: 'suyanib, qarshi', example: 'Lean against the wall.', audioText: 'against' }
      ],
      listening: {
        title: 'Meeting at the City Mall',
        audioUrl: '',
        speakers: ['Olim', 'Farrux'],
        transcript: `Olim: Farrux, where are you right now? I am inside the shopping mall.
Farrux: I am on the second floor. I am standing right next to the bookstore.
Olim: Is the bookstore opposite the electronics shop?
Farrux: Yes, exactly! It is between the electronics shop and the juice bar.
Olim: Perfect, I see the escalator in front of me. I will be there in one minute.`,
        translationUz: `Olim: Farrux, hozir qayerdasan? Men savdo markazining ichidaman.
Farrux: Men ikkinchi qavatdaman. Kitob do'konining yonginasida turibman.
Olim: Kitob do'koni elektronika do'konining ro'parasidami?
Farrux: Ha, aynan shunday! U elektronika do'koni va sharbat bari o'rtasida.
Olim: Ajoyib, oldimda eskalatorni ko'ryapman. Bir daqiqada yetib boraman.`,
        questions: [
          { id: 'lq30-1', question: 'Where is Farrux standing?', options: ['Outside the mall', 'Next to the bookstore on the second floor', 'In the parking lot', 'Under the stairs'], correctIndex: 1, explanation: 'Kitob do\'koni yonida, 2-qavatda.' },
          { id: 'lq30-2', question: 'What is between the electronics shop and the juice bar?', options: ['The bookstore', 'The cinema', 'A bench', 'A fountain'], correctIndex: 0, explanation: 'Kitob do\'koni (the bookstore).' }
        ]
      },
      reading: {
        title: 'The Blueprint of an Ancient Silk Road Caravanserai',
        content: `Archaeologists studying medieval trade networks have reconstructed the spatial design of ancient desert caravanserais.

These fortress-like structures featured thick defensive brick walls. The main entrance gate opened onto an expansive inner courtyard. In the middle of the courtyard, there was a deep stone water well that sustained hundreds of camels and horses.

Guest sleeping quarters were positioned along the northern and eastern wings, placed safely behind high vaulted corridors. Stables were located opposite the guest rooms on the southern perimeter to keep noise and odours at a distance. Storage depots for silk, porcelain, and precious spices were situated securely between the manager\'s office and guard towers. Every architectural element was positioned with military precision to ensure security, hygiene, and hospitality.`,
        translationUz: `O'rta asrlar savdo yo'llarini o'rganayotgan arxeologlar qadimgi cho'l karvonsaroylarining fazoviy dizaynini tikladilar.

Bu qal'asimon inshootlar qalin himoya g'isht devorlariga ega bo'lgan. Asosiy kirish darvozasi keng ichki hovliga ochilar edi. Hovli o'rtasida (in the middle) yuzlab tuya va otlarni suv bilan ta'minlaydigan chuqur tosh quduq bo'lgan.

Mehmonlar yotoqxonalari baland gumbazli yo'laklar orqasida (behind) xavfsiz joylashtirilgan. Ot-ulovlar joyi shovqin va hid yetib bormasligi uchun janubiy tomonda mehmon xonalarining ro'parasida (opposite) joylashgan edi. Ipak, chinni va qimmatbaho ziravorlar omborlari esa boshqaruvchi xonasi va qo'riqchi minoralari o'rtasida (between) ishonchli saqlangan.`,
        vocabularyFootnotes: [
          { word: 'caravanserai', meaning: 'karvonsaroy' },
          { word: 'vaulted', meaning: 'gumbazsimon' },
          { word: 'precision', meaning: 'aniqlik' }
        ],
        comprehensionQuestions: [
          { id: 'rq30-1', question: 'What was in the middle of the inner courtyard?', options: ['A palace', 'A deep stone water well', 'A market stall', 'A fountain'], correctIndex: 1, explanation: 'Chuqur tosh quduq (deep stone water well).' },
          { id: 'rq30-2', question: 'Where were the storage depots situated?', options: ['Under the ground', 'Between the manager\'s office and guard towers', 'Outside the walls', 'On the roof'], correctIndex: 1, explanation: 'Between the manager\'s office and guard towers.' }
        ]
      },
      speaking: {
        dialogues: [
          { speaker: 'A', text: 'Where is my passport?' },
          { speaker: 'B', text: 'It is on the desk, under your English dictionary.' },
          { speaker: 'A', text: 'And where are the house keys?' },
          { speaker: 'B', text: 'They are inside the drawer next to your laptop.' }
        ],
        questionsAndAnswers: [
          { question: 'Where is the supermarket located?', answer: 'It is opposite the school, next to the bus stop.' },
          { question: 'Where do you keep your books?', answer: 'I keep my books on the wooden shelf above my desk.' }
        ],
        pronunciationDrills: [
          'Behind /bɪˈhaɪnd/',
          'Between /bɪˈtwiːn/',
          'Opposite /ˈɒpəzɪt/'
        ],
        task: 'Xonangizdagi 4 ta buyumning qayerdaligini prepositions of place yordamida ayting.'
      },
      writing: {
        prompt: 'Ish yoki o\'qish stolingiz ustidagi narsalar joylashuvini 5-7 ta gapda tasvirlang (on, next to, under, behind, between).',
        sentenceStarters: [
          'On my study desk, there is ...',
          'Next to the computer, I have ...',
          'My notebook is between ... and ...',
          'Under the desk, there is ...',
          'Behind the monitor, there is ...'
        ],
        modelResponse: 'On my study desk, my laptop is in the center. Next to the laptop, there is a warm desk lamp and a notebook. My pen is between the dictionary and the phone. Behind the screen, there are neat cable organizers. Under the desk, there is a small footrest and a wastebasket.'
      },
      interactivePractice: [
        { id: 'p30-1', type: 'multiple_choice', prompt: 'The cat is ___ the bed. (ostida)', options: ['under', 'on', 'in', 'between'], correctAnswer: 'under', points: 10 },
        { id: 'p30-2', type: 'multiple_choice', prompt: 'The bank is ___ the library and the cafe. (o\'rtasida)', options: ['between', 'next to', 'opposite', 'under'], correctAnswer: 'between', points: 10 },
        { id: 'p30-3', type: 'fill_blank', prompt: 'The pharmacy is ___ to the clinic. (yonida)', correctAnswer: 'next', points: 10 },
        { id: 'p30-4', type: 'matching', prompt: 'Match prepositions with Uzbek:', pairs: [
          { left: 'Behind', right: 'Orqasida' },
          { left: 'In front of', right: 'Oldida' },
          { left: 'Opposite', right: 'Ro\'parasida' },
          { left: 'Under', right: 'Tagida / ostida' }
        ], points: 15 },
        { id: 'p30-5', type: 'sentence_reorder', prompt: 'Put words in order:', words: ['table', 'the', 'is', 'The', 'on', 'laptop'], correctSentence: 'The laptop is on the table', points: 10 },
        { id: 'p30-6', type: 'true_false', prompt: '"Between" is used when an object is in the middle of ten trees.', correctAnswer: 'false', points: 10, explanation: 'Ko\'p narsalar orasida "among" ishlatiladi, between 2 ta narsa orasida.' },
        { id: 'p30-7', type: 'translation', prompt: 'Tarjima: "Uydan tashqarida kuting."', correctAnswer: 'Wait outside the house', options: ['Wait outside the house', 'Wait inside house', 'Wait on house', 'Wait under the house'], points: 10 },
        { id: 'p30-8', type: 'error_correction', prompt: 'Fix: "The shop is between of the banks."', sentenceWithMistake: 'The shop is between of the banks.', correctedSentence: 'The shop is between the banks.', points: 10 },
        { id: 'p30-9', type: 'multiple_choice', prompt: 'Which word means across the road face-to-face?', options: ['Opposite', 'Under', 'Behind', 'Inside'], correctAnswer: 'Opposite', points: 10 },
        { id: 'p30-10', type: 'dialogue_complete', prompt: 'A: "Where is my pen?" B: "It is ___ your notebook." (tagida)', options: ['under', 'between', 'opposite', 'among'], correctAnswer: 'under', points: 10 },
        { id: 'p30-11', type: 'fill_blank', prompt: 'Stand in ___ of the camera and smile. (oldida)', correctAnswer: 'front', points: 10 },
        { id: 'p30-12', type: 'word_order', prompt: 'Order:', words: ['door', 'behind', 'the', 'Look'], correctSentence: 'Look behind the door', points: 10 },
        { id: 'p30-13', type: 'multiple_choice', prompt: 'Opposite of "inside":', options: ['Outside', 'Between', 'Next', 'Under'], correctAnswer: 'Outside', points: 10 },
        { id: 'p30-14', type: 'fill_blank', prompt: 'The mirror is hanging ___ (ustida / tepasida) the sink.', correctAnswer: 'above', points: 10 },
        { id: 'p30-15', type: 'sentence_reorder', prompt: 'Put words in order:', words: ['between', 'is', 'He', 'his', 'parents', 'sitting'], correctSentence: 'He is sitting between his parents', points: 10 }
      ],
      gamification: {
        xpReward: 100,
        badgeUnlocked: 'Spatial Genius',
        badgeIcon: 'Crosshair',
        streakBonus: true
      },
      finalQuiz: [
        { id: 'fq30-1', question: 'Which preposition means "ikkitasining o\'rtasida"?', options: ['Between', 'Among', 'Behind', 'Under'], correctIndex: 0, explanation: 'Between.' },
        { id: 'fq30-2', question: 'Which preposition is the opposite of "behind"?', options: ['In front of', 'Between', 'Next to', 'On'], correctIndex: 0, explanation: 'In front of.' },
        { id: 'fq30-3', question: 'Complete: "The cinema is ___ the street from the bank."', options: ['across', 'between', 'under', 'in'], correctIndex: 0, explanation: 'across the street.' },
        { id: 'fq30-4', question: 'What is the full phrase for "yonida"?', options: ['next to', 'next on', 'next with', 'next of'], correctIndex: 0, explanation: 'next to.' },
        { id: 'fq30-5', question: 'Where do you hang a clock on a wall?', options: ['on the wall', 'in the wall', 'under the wall', 'between the wall'], correctIndex: 0, explanation: 'on the wall.' },
        { id: 'fq30-6', question: 'What does "opposite" mean in street descriptions?', options: ['Ro\'parasida (ko\'chaning narigi tomonida)', 'Orqasida', 'Tagida', 'Uzoqda'], correctIndex: 0, explanation: 'Ro\'parasida.' },
        { id: 'fq30-7', question: 'Choose correct sentence:', options: ['The car is parked in front of the house.', 'The car is parked in front the house.', 'The car is parked front of house.', 'The car parked front house.'], correctIndex: 0, explanation: 'in front of the house.' },
        { id: 'fq30-8', question: 'When do we use "among" instead of "between"?', options: ['When referring to three or more people or items', 'Only with numbers', 'Only with water', 'Never'], correctIndex: 0, explanation: '3 yoki undan ko\'p narsalar orasida.' },
        { id: 'fq30-9', question: 'What is "under"?', options: ['Ostida / tagida', 'Ustida', 'Yonida', 'Ichida'], correctIndex: 0, explanation: 'Ostida.' },
        { id: 'fq30-10', question: 'Complete: "The keys are ___ my bag."', options: ['in', 'on', 'at', 'to'], correctIndex: 0, explanation: 'in my bag.' }
      ],
      homework: {
        taskTitle: 'Xonam plani tasviri',
        instructions: 'Xonangizdagi mebellar va buyumlarning bir-biriga nisbatan joylashuvini 6 xil o\'rin-joy predlogi (on, in, next to, under, behind, opposite) yordamida yozib bering.',
        minWords: 60,
        submissionType: 'text'
      },
      teacherReview: {
        criteria: ['Predloglarning aniq qo\'llanilishi', 'Between va next to to\'g\'ri moslashtirilishi', 'Gap tuzilishi'],
        aiReviewPrompt: 'Verify preposition choice for spatial relationships.'
      },
      completion: {
        minPassingScore: 75,
        unlockNextLesson: true
      }
    },

    // LESSON 31: Asking for and Giving Directions
    {
      id: 'les-a1-31',
      order: 31,
      moduleId: 'mod-a1-8',
      moduleTitle: 'MODUL 8. MY CITY AND PLACES',
      level: 'A1',
      title: '31. Asking for and Giving Directions (Yo\'l so\'rash va ko\'rsatish)',
      description: 'Yo\'l so\'rash madaniyati, "How do I get to...?", burilishlar (turn left/right), to\'g\'riga yurish (go straight on) va mo\'ljallar (landmarks).',
      objectives: [
        'Yo\'l so\'rashning xushmuomala kirish jumlalarini ("Excuse me, could you tell me...?") bilish',
        'Yo\'nalish ko\'rsatishdagi asosiy iboralarni (turn left, go straight on, cross the road) erkin qo\'llash',
        'Mo\'ljallar (traffic lights, roundabout, corner) orqali manzilni aniq tushuntirish'
      ],
      learningOutcomes: [
        'Har qanday xorijiy shaharda adashmasdan yo\'l so\'rab yetib olasiz',
        'Sayyohlarga shahringizdagi joylarga borish yo\'lini ingliz tilida ravon ko\'rsata olasiz'
      ],
      estimatedMinutes: 45,
      videoLesson: {
        title: 'Asking for and Giving Directions in English - Easy Real Life Street Guide',
        videoUrl: 'https://www.youtube.com/embed/jZ_y9wQ7Hqo',
        durationMinutes: 9,
        explanationUz: 'Ushbu videoda ko\'chada adashib qolgan odam qanday yo\'l so\'rashi va xarita bo\'ylab yo\'l ko\'rsatish amalda o\'rgatiladi.',
        transcriptEn: 'Excuse me, where is the railway station? Go straight on Main Street. Turn left at the traffic lights. Walk past the post office. It is on your right, opposite the park. You can\'t miss it!',
        subtitlesEn: 'Go straight on, turn left, turn right, cross the street, at the roundabout.',
        questions: [
          { id: 'vq31-1', question: 'What does "You can\'t miss it!" mean?', options: ['It is impossible to find', 'It is very easy to see and find', 'You must throw a ball', 'Don\'t go there'], correctIndex: 1, explanation: '"Uni topish juda oson / ko\'rmay qolishingiz imkonsiz!" degani.' },
          { id: 'vq31-2', question: 'What is a "roundabout" in road navigation?', options: ['A circular intersection', 'A straight highway', 'A bridge', 'A tunnel'], correctIndex: 0, explanation: 'Aylanma harakat chorrahasi (doira).' }
        ]
      },
      detailedTheory: {
        summaryUz: 'Yo\'l so\'rash doimo muloyimlik bilan ("Excuse me...") boshlanadi va qisqa, aniq buyruq fe\'llari bilan yo\'naltiriladi.',
        rules: [
          {
            title: '1. Yo\'l so\'rash usullari (Asking)',
            rule: '- "Excuse me, how do I get to the central station?"\n- "Excuse me, could you tell me the way to the museum?"\n- "Is there a pharmacy near here?"\n- "How far is the metro station from here?"',
            explanationUz: 'Har doim "Excuse me" bilan boshlash ingliz odob-axloqining oltin qoidasidir.'
          },
          {
            title: '2. Yo\'l ko\'rsatish iboralari (Giving)',
            rule: '- Go straight on / Go straight ahead (To\'g\'riga yuring)\n- Turn left (Chapga buriling)\n- Turn right (O\'ngga buriling)\n- Take the first / second turning on the left/right (Birinchi/ikkinchi burilishdan chapga/o\'ngga kiring)\n- Go past the bank (Bankning yonidan o\'tib keting)\n- Cross the street / road (Ko\'chani kesib o\'ting)\n- It\'s on your left / right (U sizning chap/o\'ng tomoningizda bo\'ladi)',
            commonMistakes: [
              'Xato: "Turn on the left" (To\'g\'risi: "Turn left" yoki "Take the turning on the left").'
            ]
          },
          {
            title: '3. Yo\'l mo\'ljallari (Landmarks)',
            rule: 'traffic lights (svetofor), roundabout (aylanma yo\'l), pedestrian crossing / zebra crossing (piyodalar o\'tish joyi), corner (burchak).',
            explanationUz: '"At the traffic lights, turn right."'
          }
        ]
      },
      explanation: `Yo'l so'rash va ko'rsatish iboralari:
- Excuse me, where is the...?
- How do I get to...?
- Go straight on. (To'g'riga yuring)
- Turn left. (Chapga buriling)
- Turn right. (O'ngga buriling)
- Cross the street. (Ko'chani kesib o'ting)
- Go past the bank. (Bankdan o'tib keting)
- At the traffic lights. (Svetoforda)
- At the roundabout. (Aylanma harakatda)
- It's on your left/right. (Chap/o'ng tomoningizda)
- You can't miss it! (Adashib ketmaysiz!)`,
      grammarRules: [
        {
          rule: 'Masofa va vaqtni ifodalash: "It is a 5-minute walk"',
          formula: 'It is a + number-minute walk / drive',
          explanationUz: 'Piyoda yoki mashinada necha daqiqalik yo\'l ekanligini ixcham aytish.',
          examples: [
            { english: 'It is a ten-minute walk from here.', uzbek: 'Bu yerdan piyoda o\'n daqiqalik yo\'l.' }
          ]
        }
      ],
      examples: [
        { id: 'ex31-1', english: 'Excuse me, could you tell me how to get to the history museum?', uzbek: 'Kechirasiz, tarix muzeyiga qanday borishni aytib yubora olasizmi?', audioText: 'Excuse me, could you tell me how to get to the history museum?' },
        { id: 'ex31-2', english: 'Go straight on for two hundred meters along this avenue.', uzbek: 'Bu xiyobon bo\'ylab ikki yuz metr to\'g\'riga yuring.', audioText: 'Go straight on for two hundred meters along this avenue.' },
        { id: 'ex31-3', english: 'Turn right at the first traffic lights onto Navoi street.', uzbek: 'Birinchi svetoforda o\'ngga, Navoiy ko\'chasiga buriling.', audioText: 'Turn right at the first traffic lights onto Navoi street.' },
        { id: 'ex31-4', english: 'Walk past the big supermarket, and the bank will be on your left.', uzbek: 'Katta supermarket yonidan o\'ting, bank sizning chap tomoningizda bo\'ladi.', audioText: 'Walk past the big supermarket, and the bank will be on your left.' },
        { id: 'ex31-5', english: 'Cross the road carefully at the zebra crossing.', uzbek: 'Piyodalar o\'tish joyidan ko\'chani ehtiyotkorlik bilan kesib o\'ting.', audioText: 'Cross the road carefully at the zebra crossing.' },
        { id: 'ex31-6', english: 'Take the second exit at the roundabout.', uzbek: 'Aylanma yo\'ldan ikkinchi chiqishga buriling.', audioText: 'Take the second exit at the roundabout.' },
        { id: 'ex31-7', english: 'Is the metro station far from here? — No, it is a five-minute walk.', uzbek: 'Metro bekati bu yerdan uzoqmi? — Yo\'q, besh daqiqalik piyoda yo\'l.', audioText: 'Is the metro station far from here? No, it is a five-minute walk.' },
        { id: 'ex31-8', english: 'You will see a large glass building; you can\'t miss it!', uzbek: 'Katta shisha binoni ko\'rasiz; uni ko\'rmay qolishingiz imkonsiz!', audioText: 'You will see a large glass building; you can\'t miss it!' },
        { id: 'ex31-9', english: 'Follow this pedestrian street until you reach the central square.', uzbek: 'Markaziy maydonga yetguncha shu piyodalar ko\'chasi bo\'ylab yuring.', audioText: 'Follow this pedestrian street until you reach the central square.' },
        { id: 'ex31-10', english: 'Thank you very much for your kind help! — You are welcome!', uzbek: 'Yordamingiz uchun katta rahmat! — Arzimaydi!', audioText: 'Thank you very much for your kind help! You are welcome!' }
      ],
      vocabulary: [
        { id: 'v31-1', word: 'direction', transcription: '/daɪˈrekʃn/', partOfSpeech: 'noun', translation: 'yo\'nalish', example: 'Ask for directions.', audioText: 'direction' },
        { id: 'v31-2', word: 'straight', transcription: '/streɪt/', partOfSpeech: 'adverb', translation: 'to\'g\'riga', example: 'Go straight ahead.', audioText: 'straight' },
        { id: 'v31-3', word: 'turn left', transcription: '/tɜːn left/', partOfSpeech: 'phrase', translation: 'chapga burilmoq', example: 'Turn left here.', audioText: 'turn left' },
        { id: 'v31-4', word: 'turn right', transcription: '/tɜːn raɪt/', partOfSpeech: 'phrase', translation: 'o\'ngga burilmoq', example: 'Turn right at the corner.', audioText: 'turn right' },
        { id: 'v31-5', word: 'cross', transcription: '/krɒs/', partOfSpeech: 'verb', translation: 'kesib o\'tmoq', example: 'Cross the street.', audioText: 'cross' },
        { id: 'v31-6', word: 'past', transcription: '/pɑːst/', partOfSpeech: 'preposition', translation: 'yonidan o\'tib', example: 'Walk past the bank.', audioText: 'past' },
        { id: 'v31-7', word: 'traffic lights', transcription: '/ˈtræfɪk laɪts/', partOfSpeech: 'noun', translation: 'svetofor', example: 'Stop at red traffic lights.', audioText: 'traffic lights' },
        { id: 'v31-8', word: 'roundabout', transcription: '/ˈraʊndəbaʊt/', partOfSpeech: 'noun', translation: 'aylanma yo\'l, halqa', example: 'Exit the roundabout.', audioText: 'roundabout' },
        { id: 'v31-9', word: 'corner', transcription: '/ˈkɔːnə/', partOfSpeech: 'noun', translation: 'burchak', example: 'On the corner of the street.', audioText: 'corner' },
        { id: 'v31-10', word: 'zebra crossing', transcription: '/ˈzebrə ˌkrɒsɪŋ/', partOfSpeech: 'noun', translation: 'piyodalar o\'tish joyi ("zebra")', example: 'Cross at the zebra crossing.', audioText: 'zebra crossing' },
        { id: 'v31-11', word: 'avenue', transcription: '/ˈævənjuː/', partOfSpeech: 'noun', translation: 'xiyobon, keng ko\'cha', example: 'Broadway Avenue.', audioText: 'avenue' },
        { id: 'v31-12', word: 'turning', transcription: '/ˈtɜːnɪŋ/', partOfSpeech: 'noun', translation: 'burilish joyi', example: 'Take the first turning.', audioText: 'turning' },
        { id: 'v31-13', word: 'miss', transcription: '/mɪs/', partOfSpeech: 'verb', translation: 'o\'tkazib yubormoq, ko\'rmay qolmoq', example: 'You can\'t miss it.', audioText: 'miss' },
        { id: 'v31-14', word: 'walk', transcription: '/wɔːk/', partOfSpeech: 'noun', translation: 'piyoda yurish (masofa)', example: 'A five-minute walk.', audioText: 'walk' },
        { id: 'v31-15', word: 'far', transcription: '/fɑː/', partOfSpeech: 'adverb', translation: 'uzoq', example: 'Is it far?', audioText: 'far' },
        { id: 'v31-16', word: 'near', transcription: '/nɪə/', partOfSpeech: 'adverb', translation: 'yaqin', example: 'It is very near.', audioText: 'near' },
        { id: 'v31-17', word: 'landmark', transcription: '/ˈlændmɑːk/', partOfSpeech: 'noun', translation: 'mo\'ljal, diqqatga sazovor bino', example: 'A famous landmark.', audioText: 'landmark' },
        { id: 'v31-18', word: 'pedestrian', transcription: '/pəˈdestriən/', partOfSpeech: 'noun', translation: 'piyoda', example: 'Pedestrian street.', audioText: 'pedestrian' },
        { id: 'v31-19', word: 'block', transcription: '/blɒk/', partOfSpeech: 'noun', translation: 'kvartal (shahar uylari bloki)', example: 'Walk two blocks.', audioText: 'block' },
        { id: 'v31-20', word: 'entrance', transcription: '/ˈentrəns/', partOfSpeech: 'noun', translation: 'kirish joyi', example: 'At the main entrance.', audioText: 'entrance' }
      ],
      listening: {
        title: 'Lost in the City Center',
        audioUrl: '',
        speakers: ['Lost Tourist', 'Local Resident'],
        transcript: `Tourist: Excuse me! I am lost. Can you help me find the National Theatre?
Resident: Of course! You are not very far. Go straight on along this street until you see the big clock tower.
Tourist: The clock tower, okay. And then?
Resident: At the clock tower, turn left onto Pushkin street. Walk past the post office and the bakery.
Tourist: Will it be on my left or right?
Resident: It will be right on your right, opposite the green park with fountains. You can\'t miss it!
Tourist: Thank you so much for your directions!
Resident: You\'re very welcome. Enjoy the show!`,
        translationUz: `Sayyoh: Kechirasiz! Adashib qoldim. Milliy teatrni topishga yordam bera olasizmi?
Mahalliy kishi: Albatta! Unchalik uzoqda emassiz. Katta soat minorasini ko'rmaguningizcha shu ko'cha bo'ylab to'g'riga yuring.
Sayyoh: Soat minorasi, xo'p. Keyin-chi?
Mahalliy kishi: Soat minorasi yonidan Pushkin ko'chasiga chapga buriling. Pochta va novvoyxona yonidan o'ting.
Sayyoh: U mening chap tomonimda bo'ladimi yoki o'ngdami?
Mahalliy kishi: Favvoralari bor yashil bog'ning ro'parasida, roppa-rosa o'ng tomoningizda bo'ladi. Uni ko'rmay qolishingiz imkonsiz!
Sayyoh: Yo'l ko'rsatganingiz uchun katta rahmat!
Mahalliy kishi: Arzimaydi. Tomoshadan rohatlaning!`,
        questions: [
          { id: 'lq31-1', question: 'Where should the tourist turn left?', options: ['At the traffic lights', 'At the clock tower onto Pushkin street', 'At the airport', 'At the hotel'], correctIndex: 1, explanation: 'Soat minorasi yonida Pushkin ko\'chasiga.' },
          { id: 'lq31-2', question: 'Where is the theatre located?', options: ['Opposite the green park on the right', 'Inside the clock tower', 'Behind the station', 'Under the bridge'], correctIndex: 0, explanation: 'Bog\' ro\'parasida, o\'ng tomonda.' }
        ]
      },
      reading: {
        title: 'Navigating Historic Cities: The Art of Direction',
        content: `Before the invention of digital GPS maps and satellite navigation on smartphones, travellers navigated unfamiliar towns using cardinal landmarks, celestial positions, and local advice.

In ancient Silk Road trade hubs like Bukhara and Khiva, street structures were deliberately intricate and labyrinthine to confuse invading armies and provide cooling shade during sweltering summers. A merchant navigating towards the trading dome had to follow sensory clues: the rhythmic hammering of coppersmiths meant turn left towards the metal bazaar, while the aromatic scent of cumin and saffron signaled the spice square straight ahead.

Even today, asking local residents for street directions fosters spontaneous human connection. Hearing "Go straight past the minaret and turn right at the blue gate" provides warmth and local charm that no cold digital voice can replicate.`,
        translationUz: `Smartfonlardagi raqamli GPS xaritalari va sun'iy yo'ldosh navigatsiyasi ixtiro qilinishidan oldin, sayohatchilar notanish shaharlarda asosiy mo'ljallar, osmon yoritqichlari va mahalliy aholi maslahatlaridan foydalanib yo'l topganlar.

Buxoro va Xiva kabi qadimiy Ipak yo'li savdo markazlarida ko'cha tuzilmalari bosqinchi qo'shinlarni chalg'itish va jazirama yozda salqin soya berish uchun ataylab chigal va labirintsimon qilib qurilgan edi. Savdo gumbazlariga qarab ketayotgan savdogar his-tuyg'ular mo'ljaliga tayangan: miskarlarning bir maromdagi bolg'a zarbasi metall bozoriga qarab chapga burilishni bildirgan, zira va za'faronning xushbo'y isi esa to'g'rida ziravorlar maydoni borligidan darak bergan.

Bugun ham mahalliy aholidan yo'l so'rash insoniy munosabatlarni mustahkamlaydi. "Minora yonidan to'g'riga o'tib, ko'k darvoza yonidan o'ngga buriling" degan so'zlarni eshitish hech qanday raqamli sun'iy ovoz bera olmaydigan samimiyat va jozibani tuhfa etadi.`,
        vocabularyFootnotes: [
          { word: 'intricate', meaning: 'chigal, murakkab' },
          { word: 'sweltering', meaning: 'jazirama, dim' },
          { word: 'sensory clues', meaning: 'sezgi mo\'ljallari (tovush, hid)' }
        ],
        comprehensionQuestions: [
          { id: 'rq31-1', question: 'Why were ancient Silk Road streets built like labyrinths?', options: ['To confuse invaders and provide shade', 'They had no architects', 'To make people buy cars', 'By accident'], correctIndex: 0, explanation: 'Bosqinchilarni chalg\'itish va soya berish uchun.' },
          { id: 'rq31-2', question: 'What did the hammering of coppersmiths signal to ancient merchants?', options: ['To turn left towards the metal bazaar', 'To run away', 'To sleep', 'To stop trading'], correctIndex: 0, explanation: 'Metall bozoriga chapga burilish.' }
        ]
      },
      speaking: {
        dialogues: [
          { speaker: 'A', text: 'Excuse me, is there a post office near here?' },
          { speaker: 'B', text: 'Yes, go straight on and take the first turning on your right. It\'s next to the pharmacy.' },
          { speaker: 'A', text: 'Thank you very much!' },
          { speaker: 'B', text: 'You\'re welcome. Have a nice day!' }
        ],
        questionsAndAnswers: [
          { question: 'How do I get to the central railway station?', answer: 'Go straight along this avenue for two blocks, then turn left at the traffic lights.' },
          { question: 'How far is the nearest supermarket?', answer: 'It is very close, just a three-minute walk around the corner.' }
        ],
        pronunciationDrills: [
          'Go straight on /ɡəʊ streɪt ɒn/ ("gh" harflari o\'qilmaydi!)',
          'Turn left /tɜːn left/',
          'Roundabout /ˈraʊndəbaʊt/'
        ],
        task: 'O\'zingiz turgan joydan eng yaqin do\'kongacha qanday borish yo\'lini 4 ta gapda inglizcha tushuntiring.'
      },
      writing: {
        prompt: 'Uyingizdan eng yaqin metro yoki avtobus bekatigacha borish yo\'lini tushuntiruvchi 5-7 ta gap yozing ("First, go straight...", "Turn right at...", "Walk past...").',
        sentenceStarters: [
          'To get to the station from my house, first ...',
          'Go straight on until ...',
          'Turn left/right at ...',
          'Walk past the ...',
          'The station is on your ...'
        ],
        modelResponse: 'To get to the nearest metro station from my house, first exit the main gate and turn right. Go straight on along the street for about one hundred meters. At the pharmacy, turn left onto the main avenue. Walk past the supermarket and the bank. Cross the street at the pedestrian crossing. The metro station entrance is directly on your right.'
      },
      interactivePractice: [
        { id: 'p31-1', type: 'multiple_choice', prompt: 'Which phrase means "to\'g\'riga yuring"?', options: ['Go straight on', 'Turn left', 'Turn right', 'Go back'], correctAnswer: 'Go straight on', points: 10 },
        { id: 'p31-2', type: 'fill_blank', prompt: 'Turn ___ at the traffic lights. (o\'ngga)', correctAnswer: 'right', points: 10 },
        { id: 'p31-3', type: 'multiple_choice', prompt: 'How do you politely begin asking a stranger for directions?', options: ['Excuse me, ...', 'Hey you, ...', 'Tell me, ...', 'Listen here, ...'], correctAnswer: 'Excuse me, ...', points: 10 },
        { id: 'p31-4', type: 'matching', prompt: 'Match direction phrases with translations:', pairs: [
          { left: 'Turn left', right: 'Chapga buriling' },
          { left: 'Cross the street', right: 'Ko\'chani kesib o\'ting' },
          { left: 'Go past the bank', right: 'Bank yonidan o\'tib keting' },
          { left: 'On your right', right: 'O\'ng tomoningizda' }
        ], points: 15 },
        { id: 'p31-5', type: 'sentence_reorder', prompt: 'Put words in order:', words: ['can\'t', 'You', 'it', 'miss', '!'], correctSentence: 'You can\'t miss it !', points: 10 },
        { id: 'p31-6', type: 'true_false', prompt: 'In the word "straight", the letters "gh" are pronounced like "f".', correctAnswer: 'false', points: 10, explanation: '"Straight" /streɪt/ so\'zida gh o\'qilmaydi.' },
        { id: 'p31-7', type: 'translation', prompt: 'Tarjima: "Svetoforda chapga buriling."', correctAnswer: 'Turn left at the traffic lights', options: ['Turn left at the traffic lights', 'Turn on left traffic lights', 'Left turn lights traffic', 'Go left on light'], points: 10 },
        { id: 'p31-8', type: 'error_correction', prompt: 'Fix: "Go to straight."', sentenceWithMistake: 'Go to straight.', correctedSentence: 'Go straight on.', points: 10 },
        { id: 'p31-9', type: 'multiple_choice', prompt: 'Circular road intersection is called a:', options: ['Roundabout', 'Straight', 'Bridge', 'Crossing'], correctAnswer: 'Roundabout', points: 10 },
        { id: 'p31-10', type: 'dialogue_complete', prompt: 'A: "How far is the museum?" B: "It is a five-minute ___ from here."', options: ['walk', 'turn', 'stop', 'flight'], correctAnswer: 'walk', points: 10 },
        { id: 'p31-11', type: 'fill_blank', prompt: 'Cross the road at the zebra ___.', correctAnswer: 'crossing', points: 10 },
        { id: 'p31-12', type: 'word_order', prompt: 'Order words:', words: ['past', 'Walk', 'supermarket', 'the'], correctSentence: 'Walk past the supermarket', points: 10 },
        { id: 'p31-13', type: 'multiple_choice', prompt: 'What does "take the second turning on the left" mean?', options: ['Chap tomondagi ikkinchi ko\'chaga buriling', 'Ikkinchi avtobusga mining', 'Chapga ikki marta qarang', 'Ikki daqiqa kuting'], correctAnswer: 'Chap tomondagi ikkinchi ko\'chaga buriling', points: 10 },
        { id: 'p31-14', type: 'fill_blank', prompt: 'The hotel will be on your ___ (chap).', correctAnswer: 'left', points: 10 },
        { id: 'p31-15', type: 'multiple_choice', prompt: 'Which word means colored lights controlling traffic?', options: ['Traffic lights', 'Headlights', 'Street lamps', 'Candles'], correctAnswer: 'Traffic lights', points: 10 }
      ],
      gamification: {
        xpReward: 100,
        badgeUnlocked: 'Route Master',
        badgeIcon: 'Navigation',
        streakBonus: true
      },
      finalQuiz: [
        { id: 'fq31-1', question: 'How do you say "to\'g\'riga qarab yuring"?', options: ['Go straight on / ahead', 'Turn around', 'Walk backwards', 'Stop here'], correctIndex: 0, explanation: 'Go straight on.' },
        { id: 'fq31-2', question: 'What does "turn right" mean?', options: ['O\'ngga buriling', 'Chapga buriling', 'To\'g\'riga yuring', 'To\'xtang'], correctIndex: 0, explanation: 'O\'ngga buriling.' },
        { id: 'fq31-3', question: 'What is a polite starter when asking a stranger for the way?', options: ['Excuse me...', 'Listen to me...', 'Hey man...', 'I need you...'], correctIndex: 0, explanation: 'Excuse me.' },
        { id: 'fq31-4', question: 'What does "You can\'t miss it" signify?', options: ['It is extremely easy to see', 'You will be lost', 'It is closed', 'It is very tiny'], correctIndex: 0, explanation: 'Uni ko\'rmay qolishingiz imkonsiz / juda oson topiladi.' },
        { id: 'fq31-5', question: 'How is "straight" pronounced?', options: ['/streɪt/ (silent gh)', '/streɪɡt/', '/straɪt/', '/straɪɡht/'], correctIndex: 0, explanation: '/streɪt/.' },
        { id: 'fq31-6', question: 'Complete: "Take the first ___ on the right."', options: ['turning', 'turner', 'turns', 'turned'], correctIndex: 0, explanation: 'turning.' },
        { id: 'fq31-7', question: 'Where do pedestrians safely cross busy avenues?', options: ['At the zebra crossing', 'Anywhere between fast cars', 'Under lorries', 'On the roof'], correctIndex: 0, explanation: 'Zebra crossing.' },
        { id: 'fq31-8', question: 'What does "walk past the bank" mean?', options: ['Bankning yonidan o\'tib keting', 'Bank ichiga kiring', 'Bank oldida uxlang', 'Bankni buzing'], correctIndex: 0, explanation: 'Bank yonidan o\'tib keting.' },
        { id: 'fq31-9', question: 'Complete: "The cinema is on your ___ (o\'ng)."', options: ['right', 'left', 'straight', 'ahead'], correctIndex: 0, explanation: 'on your right.' },
        { id: 'fq31-10', question: 'What does "roundabout" mean?', options: ['Aylanma harakat chorrahasi', 'To\'g\'ri ko\'cha', 'Ko\'prik', 'Baland bino'], correctIndex: 0, explanation: 'Aylanma yo\'l.' }
      ],
      homework: {
        taskTitle: 'Sayyohga yo\'l ko\'rsatish xati',
        instructions: 'Chet ellik sayyoh sizdan aeroportdan mehmonxonagacha qanday borishni so\'radi deb tasavvur qiling. Unga 6-8 ta gapda aniq yo\'l yo\'riq yozib bering.',
        minWords: 60,
        submissionType: 'text'
      },
      teacherReview: {
        criteria: ['Yo\'l ko\'rsatish iboralarining aniqligi', 'Buyruq fe\'llari to\'g\'ri qo\'llanishi', 'Svetofor, burilish va mo\'ljallar kiritilgani'],
        aiReviewPrompt: 'Evaluate directional instructions for logical order and navigation vocabulary accuracy.'
      },
      completion: {
        minPassingScore: 75,
        unlockNextLesson: true
      }
    },

    // LESSON 32: Imperatives
    {
      id: 'les-a1-32',
      order: 32,
      moduleId: 'mod-a1-8',
      moduleTitle: 'MODUL 8. MY CITY AND PLACES',
      level: 'A1',
      title: '32. Imperatives (Buyruq mayli)',
      description: 'Buyruq, iltimos, ko\'rsatma va taqiqlarni ifodalash: "Open the door", "Don\'t touch", "Please", "Let\'s...".',
      objectives: [
        'Buyruq gaplarning egasiz (shaxs olmoshisiz) to\'g\'ridan-to\'g\'ri fe\'l bilan boshlanishini o\'rganish',
        'Taqiq (Negative imperative) "Don\'t + V1" formulasini o\'zlashtirish',
        '"Please" so\'zi orqali buyruqni muloyim iltimosga aylantirish va "Let\'s" bilan birgalikda harakat qilish'
      ],
      learningOutcomes: [
        'Ko\'rsatmalar, retseptlar va qoidalarni ingliz tilida aniq bera olasiz',
        'Biror kishidan biror narsani muloyim iltimos qila olasiz'
      ],
      estimatedMinutes: 45,
      videoLesson: {
        title: 'Imperatives in English - Orders, Warnings, Instructions and Requests',
        videoUrl: 'https://www.youtube.com/embed/6qLhW7y1Dfs',
        durationMinutes: 8,
        explanationUz: 'Ushbu videoda buyruq maylining darak, inkor va "Please" qo\'shilgan yumshoq shakllari tushuntiriladi.',
        transcriptEn: 'Imperatives are sentences with no subject pronoun! Just start with the base verb: "Listen carefully!", "Sit down!", "Be quiet!". For negative orders or warnings, put DON\'T in front: "Don\'t run!", "Don\'t touch that!". To be polite, add "please": "Please sit down."',
        subtitlesEn: 'Open, close, listen, write. Don\'t talk, don\'t smoke. Please help me.',
        questions: [
          { id: 'vq32-1', question: 'Do imperative sentences have a subject pronoun like "You"?', options: ['No, they start directly with the base verb', 'Yes, always with "You"', 'Only with "He"', 'Never use verbs'], correctIndex: 0, explanation: 'Buyruq gaplarda ega aytilmaydi, to\'g\'ridan-to\'g\'ri fe\'l bilan boshlanadi.' },
          { id: 'vq32-2', question: 'How do you make an imperative polite?', options: ['Add "please" at the start or end', 'Scream louder', 'Say it five times', 'Add "don\'t"'], correctIndex: 0, explanation: '"Please" so\'zini boshiga yoki oxiriga qo\'shish orqali.' }
        ]
      },
      detailedTheory: {
        summaryUz: 'Buyruq mayli (The Imperative) buyruq berish, ko\'rsatma berish, ogohlantirish, taklif va muloyim iltimoslar uchun ishlatiladi.',
        rules: [
          {
            title: '1. Tasdiq buyruq (Affirmative Imperative)',
            rule: 'Gap to\'g\'ridan-to\'g\'ri fe\'lning asosiy (infinitive) shakli bilan boshlanadi. Hech qanday "you" yoki boshqa ega qo\'yilmaydi!',
            formula: 'Verb(base) + Object / Complement',
            explanationUz: 'Open your books. (Kitoblaringizni oching.)\nTurn off your mobile phones. (Mobil telefonlaringizni o\'chiring.)\nBe quiet! (Tinchlaning!)'
          },
          {
            title: '2. Inkor buyruq va taqiqlar (Negative Imperative)',
            rule: 'Har doim "Don\'t" (Do not) so\'zi fe\'l oldiga qo\'yiladi.',
            formula: 'DON\'T + Verb(base)',
            explanationUz: 'Don\'t open the window. (Derazani ochmang.)\nDon\'t touch that hot pan! (U issiq tovaga tegmang!)',
            commonMistakes: [
              'Katta xato: "No smoke here!" -> To\'g\'ri: "Don\'t smoke here!"',
              'Xato: "Doesn\'t talk!" -> To\'g\'ri: "Don\'t talk!" (Buyruqda har doim DON\'T ishlatiladi, doesn\'t hech qachon ishlatilmaydi!).'
            ]
          },
          {
            title: '3. "Let\'s" bilan birgalikdagi taklif',
            rule: 'O\'zingiz ham qo\'shilib "Keling, ... qilaylik" demoqchi bo\'lsangiz "Let\'s" (let us) ishlatiladi.',
            formula: 'Let\'s + Verb (Let\'s go! / Let\'s study together!)'
          }
        ]
      },
      explanation: `Buyruq mayli misollari:
- **Buyruq va ko'rsatmalar:**
  - Stand up! (O'rningizdan turing!)
  - Sit down, please. (O'tiring, iltimos.)
  - Read page 25. (25-betni o'qing.)
- **Taqiqlar:**
  - Don't talk during the test! (Test paytida gaplashmang!)
  - Don't be late! (Kechikmang!)
  - Don't worry! (Xavotirlanmang!)
- **Muloyim iltimos:**
  - Please pass the salt. (Iltimos, tuzni uzatib yuboring.)
  - Help me with this box, please. (Iltimos, bu quti bilan yordam bering.)
- **Birgalikda taklif:**
  - Let's take a break. (Keling, tanaffus qilaylik.)
  - Let's eat lunch together. (Keling, birga tushlik qilaylik.)`,
      grammarRules: [
        {
          rule: '"Be" fe\'li bilan sifatlarni buyruq qilish',
          formula: 'Be + adjective! (Be careful! Be quiet! Be patient!)',
          explanationUz: 'Sifat bilan buyruq berganda "Be" ishlatiladi.',
          examples: [
            { english: 'Be careful when crossing the street.', uzbek: 'Ko\'chani kesib o\'tayotganda ehtiyot bo\'ling.' },
            { english: 'Don\'t be afraid.', uzbek: 'Qo\'rqmang.' }
          ]
        }
      ],
      examples: [
        { id: 'ex32-1', english: 'Please close the window; it is getting chilly outside.', uzbek: 'Iltimos, derazani yoping; tashqarida havo soviyapti.', audioText: 'Please close the window; it is getting chilly outside.' },
        { id: 'ex32-2', english: 'Don\'t use your smartphone during the English examination.', uzbek: 'Ingliz tili imtihoni paytida smartfoningizdan foydalanmang.', audioText: 'Don\'t use your smartphone during the English examination.' },
        { id: 'ex32-3', english: 'Listen carefully to the audio and answer the questions.', uzbek: 'Audioni diqqat bilan tinglang va savollarga javob bering.', audioText: 'Listen carefully to the audio and answer the questions.' },
        { id: 'ex32-4', english: 'Be quiet in the library so others can concentrate.', uzbek: 'Boshqalar diqqatini jamlashi uchun kutubxonada tinchlik saqlang.', audioText: 'Be quiet in the library so others can concentrate.' },
        { id: 'ex32-5', english: 'Let\'s practice these new vocabulary words together.', uzbek: 'Keling, bu yangi so\'zlarni birgalikda mashq qilaylik.', audioText: 'Let\'s practice these new vocabulary words together.' },
        { id: 'ex32-6', english: 'Don\'t forget to charge your laptop before class.', uzbek: 'Darsdan oldin noutbukingizni quvvatlashni unutmang.', audioText: 'Don\'t forget to charge your laptop before class.' },
        { id: 'ex32-7', english: 'Take a deep breath and relax.', uzbek: 'Chuqur nafas oling va bo\'shashing.', audioText: 'Take a deep breath and relax.' },
        { id: 'ex32-8', english: 'Don\'t eat fast food every day; eat more fresh fruit.', uzbek: 'Har kuni fastfud yemang; ko\'proq yangi meva iste\'mol qiling.', audioText: 'Don\'t eat fast food every day; eat more fresh fruit.' },
        { id: 'ex32-9', english: 'Help yourself to some tea and traditional sweets.', uzbek: 'Marhamat, choy va milliy shirinliklardan oling.', audioText: 'Help yourself to some tea and traditional sweets.' },
        { id: 'ex32-10', english: 'Always wear a helmet when riding a bicycle or scooter.', uzbek: 'Velosiped yoki skuter minganda doimo shlem kiying.', audioText: 'Always wear a helmet when riding a bicycle or scooter.' }
      ],
      vocabulary: [
        { id: 'v32-1', word: 'open', transcription: '/ˈəʊpən/', partOfSpeech: 'verb', translation: 'ochmoq', example: 'Open your book.', audioText: 'open' },
        { id: 'v32-2', word: 'close', transcription: '/kləʊz/', partOfSpeech: 'verb', translation: 'yopmoq', example: 'Close the door.', audioText: 'close' },
        { id: 'v32-3', word: 'listen', transcription: '/ˈlɪsn/', partOfSpeech: 'verb', translation: 'tinglamoq', example: 'Listen to me.', audioText: 'listen' },
        { id: 'v32-4', word: 'look', transcription: '/lʊk/', partOfSpeech: 'verb', translation: 'qaramoq', example: 'Look at the board.', audioText: 'look' },
        { id: 'v32-5', word: 'stop', transcription: '/stɒp/', partOfSpeech: 'verb', translation: 'to\'xtatmoq, to\'xtamoq', example: 'Stop making noise.', audioText: 'stop' },
        { id: 'v32-6', word: 'wait', transcription: '/weɪt/', partOfSpeech: 'verb', translation: 'kutmoq', example: 'Wait for me here.', audioText: 'wait' },
        { id: 'v32-7', word: 'remember', transcription: '/rɪˈmembə/', partOfSpeech: 'verb', translation: 'esda tutmoq', example: 'Remember this rule.', audioText: 'remember' },
        { id: 'v32-8', word: 'forget', transcription: '/fəˈɡet/', partOfSpeech: 'verb', translation: 'unutmoq', example: 'Don\'t forget your pen.', audioText: 'forget' },
        { id: 'v32-9', word: 'touch', transcription: '/tʌtʃ/', partOfSpeech: 'verb', translation: 'tegmoq, ushlamoq', example: 'Don\'t touch the wet paint.', audioText: 'touch' },
        { id: 'v32-10', word: 'shout', transcription: '/ʃaʊt/', partOfSpeech: 'verb', translation: 'baqirmoq', example: 'Don\'t shout inside.', audioText: 'shout' },
        { id: 'v32-11', word: 'be careful', transcription: '/biː ˈkeəfl/', partOfSpeech: 'phrase', translation: 'ehtiyot bo\'lmoq', example: 'Be careful on stairs.', audioText: 'be careful' },
        { id: 'v32-12', word: 'be quiet', transcription: '/biː ˈkwaɪət/', partOfSpeech: 'phrase', translation: 'tinch bo\'lmoq', example: 'Be quiet in class.', audioText: 'be quiet' },
        { id: 'v32-13', word: 'let\'s', transcription: '/lets/', partOfSpeech: 'contraction', translation: 'keling, ...aylik', example: 'Let\'s go together.', audioText: 'let\'s' },
        { id: 'v32-14', word: 'please', transcription: '/pliːz/', partOfSpeech: 'adverb', translation: 'iltimos', example: 'Help me, please.', audioText: 'please' },
        { id: 'v32-15', word: 'turn on', transcription: '/tɜːn ɒn/', partOfSpeech: 'phrasal verb', translation: 'yoqmoq (chiroq/texnika)', example: 'Turn on the lights.', audioText: 'turn on' },
        { id: 'v32-16', word: 'turn off', transcription: '/tɜːn ɒf/', partOfSpeech: 'phrasal verb', translation: 'o\'chirmoq (chiroq/texnika)', example: 'Turn off the TV.', audioText: 'turn off' },
        { id: 'v32-17', word: 'wake up', transcription: '/weɪk ʌp/', partOfSpeech: 'phrasal verb', translation: 'uyg\'onmoq', example: 'Wake up, it\'s 7 AM.', audioText: 'wake up' },
        { id: 'v32-18', word: 'sit down', transcription: '/sɪt daʊn/', partOfSpeech: 'phrase', translation: 'o\'tirmoq', example: 'Sit down, please.', audioText: 'sit down' },
        { id: 'v32-19', word: 'stand up', transcription: '/stænd ʌp/', partOfSpeech: 'phrase', translation: 'o\'rnidan turmoq', example: 'Stand up and answer.', audioText: 'stand up' },
        { id: 'v32-20', word: 'hurry up', transcription: '/ˈhʌri ʌp/', partOfSpeech: 'phrase', translation: 'shoshilmoq', example: 'Hurry up, we are late!', audioText: 'hurry up' }
      ],
      listening: {
        title: 'Safety Instructions in a Science Lab',
        audioUrl: '',
        speakers: ['Lab Instructor', 'Students'],
        transcript: `Instructor: Attention, students! Welcome to the chemistry lab. Please listen carefully to three safety rules.
Rule one: Always wear your safety goggles and lab coat.
Rule two: Never eat or drink anything inside the laboratory.
Rule three: Don\'t touch any chemicals with bare hands. Wash your hands thoroughly before leaving.
Now, open your lab manuals to page ten and read the experiment instructions. Let\'s begin safely!`,
        translationUz: `O'qituvchi: Diqqat, talabalar! Kimyo laboratoriyasiga xush kelibsiz. Iltimos, uchta xavfsizlik qoidasini diqqat bilan tinglang.
Birinchi qoida: Doimo himoya ko'zoynagi va laboratoriya xalatini kiying.
Ikkinchi qoida: Hech qachon laboratoriya ichida biror narsa yemang yoki ichmang.
Uchinchi qoida: Hech qanday kimyoviy moddaga yalang'och qo'l bilan tegmang. Chiqishdan oldin qo'lingizni yaxshilab yuving.
Endi, laboratoriya qo'llanmasining o'ninchi sahifasini oching va tajriba ko'rsatmalarini o'qing. Keling, xavfsiz boshlaylik!`,
        questions: [
          { id: 'lq32-1', question: 'What must students always wear in the laboratory?', options: ['Safety goggles and lab coat', 'Warm coats', 'Sunglasses', 'Gloves only'], correctIndex: 0, explanation: 'Himoya ko\'zoynagi va xalat.' },
          { id: 'lq32-2', question: 'Can students eat or drink inside the lab?', options: ['Yes, during breaks', 'No, never eat or drink inside', 'Only tea', 'Only snacks'], correctIndex: 1, explanation: 'Hech qachon yemang va ichmang.' }
        ]
      },
      reading: {
        title: 'Emergency Flight Safety Briefing',
        content: `Before an aircraft taxiing onto the runway, flight attendants perform a mandatory safety demonstration.

"Ladies and gentlemen, welcome aboard Flight 702. Please direct your attention to the cabin crew. Fasten your seatbelt securely low and tight across your hips. Place your carry-on luggage in the overhead bin or under the seat in front of you.

Do not smoke on this aircraft, as smoke detectors are active in all lavatories. In the unlikely event of cabin depressurization, oxygen masks will drop from above. Put on your own mask first before assisting children or fellow passengers. In an emergency, leave all personal belongings behind and follow the illuminated exit floor path. Thank you and enjoy your pleasant flight."`,
        translationUz: `Samolyot uchish-qo'nish yo'lagiga chiqishidan oldin, styuardessalar majburiy xavfsizlik yo'riqnomasini o'tkazadilar.

"Xonimlar va janoblar, 702-reysga xush kelibsiz. Iltimos, diqqatingizni kabina xodimlariga qarating. Xavfsizlik kamaringizni mahkam taqing. Qo'l yuklaringizni tepa javonlariga yoki oldingizdagi o'rindiq ostiga joylashtiring.

Ushbu samolyotda chekmang, chunki barcha hojatxonalarda tutun datchiklari faol. Bosim pasayishi holatida kislorod niqoblari tepadan tushadi. Bolalarga yoki boshqalarga yordam berishdan oldin avval o'z niqobingizni taqing. Favqulodda vaziyatda shaxsiy buyumlaringizni qoldiring va yoritilgan chiqish yo'lagiga ergashing. Rahmat va maroqli parvoz tilaymiz."`,
        vocabularyFootnotes: [
          { word: 'mandatory', meaning: 'majburiy' },
          { word: 'depressurization', meaning: 'bosimning pasayishi' },
          { word: 'illuminated', meaning: 'yoritilgan' }
        ],
        comprehensionQuestions: [
          { id: 'rq32-1', question: 'Whose oxygen mask should a passenger put on first?', options: ['Their child\'s', 'Their own mask first', 'The pilot\'s', 'No mask'], correctIndex: 1, explanation: 'Avval o\'z niqobini taqishi kerak.' },
          { id: 'rq32-2', question: 'What should passengers do with personal belongings during an emergency exit?', options: ['Take all heavy suitcases', 'Leave all personal belongings behind', 'Take only laptops', 'Sell them'], correctIndex: 1, explanation: 'Hamma buyumlarni qoldirish kerak (leave behind).' }
        ]
      },
      speaking: {
        dialogues: [
          { speaker: 'A', text: 'Please help me carry this heavy suitcase.' },
          { speaker: 'B', text: 'Of course! Hold the door open, please.' },
          { speaker: 'A', text: 'Thank you. Don\'t drop it, it has fragile souvenirs inside.' }
        ],
        questionsAndAnswers: [
          { question: 'How do you tell someone not to make noise in English?', answer: 'You say: "Please be quiet" or "Don\'t make noise."' },
          { question: 'How do you suggest going to the cinema together?', answer: 'You say: "Let\'s go to the cinema tonight!"' }
        ],
        pronunciationDrills: [
          'Be quiet! /biː ˈkwaɪət/',
          'Don\'t touch! /dəʊnt tʌtʃ/',
          'Let\'s go! /lets ɡəʊ/'
        ],
        task: 'Do\'stingizga 3 ta maslahatli buyruq (masalan: darsni o\'qi, erta uxla, ko\'p suv ich) ayting.'
      },
      writing: {
        prompt: 'Sinfxonada yoki kutubxonada amal qilinishi kerak bo\'lgan 5 ta qoidani buyruq maylida yozing ("Turn off...", "Don\'t shout...", "Please...").',
        sentenceStarters: [
          'Rule 1: Please ...',
          'Rule 2: Don\'t ...',
          'Rule 3: Always ...',
          'Rule 4: Never ...',
          'Rule 5: Be ...'
        ],
        modelResponse: '1. Please silence your mobile phones before entering the library. 2. Don\'t eat crunchy snacks or drink sodas near books. 3. Always return borrowed books on time. 4. Be quiet and respect other readers. 5. Keep your study desk clean and tidy.'
      },
      interactivePractice: [
        { id: 'p32-1', type: 'multiple_choice', prompt: 'Choose correct negative imperative: "___ run in the hallway!"', options: ['Don\'t', 'Not', 'No', 'Doesn\'t'], correctAnswer: 'Don\'t', points: 10 },
        { id: 'p32-2', type: 'multiple_choice', prompt: '___ your books to page 45.', options: ['Open', 'Opens', 'Opening', 'You open'], correctAnswer: 'Open', points: 10 },
        { id: 'p32-3', type: 'fill_blank', prompt: '___ (not / touch) that hot kettle!', correctAnswer: "Don't touch", points: 10 },
        { id: 'p32-4', type: 'matching', prompt: 'Match imperatives with situations:', pairs: [
          { left: 'Be quiet!', right: 'In the library' },
          { left: 'Fasten seatbelts!', right: 'On an airplane' },
          { left: 'Don\'t run!', right: 'Near the swimming pool' },
          { left: 'Wash your hands!', right: 'Before eating' }
        ], points: 15 },
        { id: 'p32-5', type: 'sentence_reorder', prompt: 'Put words in order:', words: ['window', 'the', 'close', 'Please'], correctSentence: 'Please close the window', points: 10 },
        { id: 'p32-6', type: 'true_false', prompt: 'We can say "Doesn\'t make noise!" as a command.', correctAnswer: 'false', points: 10, explanation: 'Buyruqda faqat "Don\'t" ishlatiladi, doesn\'t xato!' },
        { id: 'p32-7', type: 'translation', prompt: 'Tarjima: "Ehtiyot bo\'ling!"', correctAnswer: 'Be careful!', options: ['Be careful!', 'Do careful!', 'Make careful!', 'Have careful!'], points: 10 },
        { id: 'p32-8', type: 'error_correction', prompt: 'Fix: "No smoke here."', sentenceWithMistake: 'No smoke here.', correctedSentence: 'Don\'t smoke here.', points: 10 },
        { id: 'p32-9', type: 'multiple_choice', prompt: 'What word turns a command into a friendly invitation with "biz"?', options: ['Let\'s', 'Don\'t', 'Please', 'Shall'], correctAnswer: 'Let\'s', points: 10 },
        { id: 'p32-10', type: 'dialogue_complete', prompt: 'A: "I am so tired." B: "___ have a ten-minute break."', options: ['Let\'s', 'Don\'t', 'Not', 'No'], correctAnswer: 'Let\'s', points: 10 },
        { id: 'p32-11', type: 'fill_blank', prompt: '___ late for the exam! (Kechikmang)', correctAnswer: "Don't be", points: 10 },
        { id: 'p32-12', type: 'word_order', prompt: 'Order:', words: ['listen', 'carefully', 'Please'], correctSentence: 'Please listen carefully', points: 10 },
        { id: 'p32-13', type: 'multiple_choice', prompt: 'Which sentence is a polite request?', options: ['Pass the sugar, please.', 'Give sugar!', 'Sugar now.', 'You pass sugar.'], correctAnswer: 'Pass the sugar, please.', points: 10 },
        { id: 'p32-14', type: 'fill_blank', prompt: '___ quiet! The baby is sleeping.', correctAnswer: 'Be', points: 10 },
        { id: 'p32-15', type: 'multiple_choice', prompt: 'Choose correct structure: "___ forget your passport."', options: ['Don\'t', 'Doesn\'t', 'No', 'Not to'], correctAnswer: 'Don\'t', points: 10 }
      ],
      gamification: {
        xpReward: 100,
        badgeUnlocked: 'Commander of Speech',
        badgeIcon: 'Award',
        streakBonus: true
      },
      finalQuiz: [
        { id: 'fq32-1', question: 'How does an affirmative imperative sentence start?', options: ['With the base form of the verb (no pronoun)', 'With "You are"', 'With an adverb only', 'With "He"'], correctIndex: 0, explanation: 'To\'g\'ridan-to\'g\'ri fe\'l bilan.' },
        { id: 'fq32-2', question: 'How do you form a negative imperative (taqiq)?', options: ['Don\'t + base verb', 'No + verb', 'Doesn\'t + verb', 'Not + verb'], correctIndex: 0, explanation: 'Don\'t + base verb.' },
        { id: 'fq32-3', question: 'What does "Let\'s study" mean?', options: ['Keling, o\'qiylik', 'Sen o\'qi', 'Men o\'qiyman', 'O\'qima'], correctIndex: 0, explanation: 'Keling, o\'qiylik.' },
        { id: 'fq32-4', question: 'Which sentence is grammatically correct?', options: ['Don\'t be late!', 'Doesn\'t be late!', 'Not be late!', 'No be late!'], correctIndex: 0, explanation: 'Don\'t be late!' },
        { id: 'fq32-5', question: 'How do you politely soften an order?', options: ['Add "please" at the beginning or end', 'Use capital letters', 'Speak faster', 'Repeat it twice'], correctIndex: 0, explanation: '"Please" qo\'shish orqali.' },
        { id: 'fq32-6', question: 'Complete: "___ careful with that hot tea!"', options: ['Be', 'Do', 'Have', 'Make'], correctIndex: 0, explanation: 'Be careful.' },
        { id: 'fq32-7', question: 'What does "Turn off the lights" mean?', options: ['Chiroqlarni o\'chiring', 'Chiroqlarni yoqing', 'Chiroqni sindiring', 'Chiroqni sotib oling'], correctIndex: 0, explanation: 'Chiroqlarni o\'chiring.' },
        { id: 'fq32-8', question: 'Which sentence is used in recipes?', options: ['Add two cups of flour and mix well.', 'You will maybe add flour.', 'He added flour yesterday.', 'Flour is adding.'], correctIndex: 0, explanation: 'Retseptlarda buyruq fe\'llari ishlatiladi (Add, mix).' },
        { id: 'fq32-9', question: 'What is the full form of "Let\'s"?', options: ['Let us', 'Let is', 'Let has', 'Let was'], correctIndex: 0, explanation: 'Let us.' },
        { id: 'fq32-10', question: 'Complete: "___ shout! I can hear you clearly."', options: ['Don\'t', 'Doesn\'t', 'No', 'Not'], correctIndex: 0, explanation: 'Don\'t shout.' }
      ],
      homework: {
        taskTitle: 'Uy xavfsizligi qoidalari',
        instructions: 'Kichik yoshdagi bolalar uchun uyda xavfsizlik bo\'yicha 5 ta qoidani (buyruq va taqiqlarni: "Don\'t touch...", "Always wash...", "Be careful with...") yozing.',
        minWords: 50,
        submissionType: 'text'
      },
      teacherReview: {
        criteria: ['Buyruq mayli qoidalariga aniq amal qilingani', 'Don\'t va Please dan to\'g\'ri foydalanilgani', 'Lug\'at boyligi'],
        aiReviewPrompt: 'Verify imperative sentence structures (base verb start, negative with Don\'t, polite forms with please).'
      },
      completion: {
        minPassingScore: 75,
        unlockNextLesson: true
      }
    }
  ]
};
