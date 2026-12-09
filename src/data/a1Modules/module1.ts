import { EnglishModule } from '../../types';

export const MODULE_1: EnglishModule = {
  id: 'mod-a1-1',
  order: 1,
  title: 'MODUL 1. FIRST STEPS (Birinchi qadamlar)',
  description: 'Ingliz alfaviti, asosiy tovushlar va to\'g\'ri talaffuz, salomlashish odoblari, raqamlar, yosh va telefon raqamlari.',
  finalExam: {
    id: 'exam-mod-1',
    title: 'Modul 1 Yakuniy Nazorat Testi: First Steps Mastery Exam',
    passingScore: 80,
    questions: [
      {
        id: 'm1-q1',
        type: 'single',
        prompt: 'How many letters are there in the English alphabet and how many vowels?',
        options: [
          '26 letters, 5 vowels (A, E, I, O, U)',
          '28 letters, 6 vowels',
          '24 letters, 4 vowels',
          '30 letters, 7 vowels'
        ],
        correctAnswer: 0,
        points: 10,
        explanation: 'Ingliz alfavitida 26 ta harf bor, ulardan 5 tasi unli: A, E, I, O, U.'
      },
      {
        id: 'm1-q2',
        type: 'single',
        prompt: 'Which word has the voiceless /θ/ sound like in "think"?',
        options: ['Mother', 'Thank you', 'Brother', 'This'],
        correctAnswer: 1,
        points: 10,
        explanation: '"Thank you" so\'zida "th" jarang hisoblanmagan /θ/ (jarangsiz) tovushini beradi.'
      },
      {
        id: 'm1-q3',
        type: 'single',
        prompt: 'Choose the most polite and professional greeting in the morning:',
        options: ['What\'s up?', 'Good morning, Mr. Smith.', 'Hey dude.', 'See ya!'],
        correctAnswer: 1,
        points: 10,
        explanation: '"Good morning, Mr. Smith" rasmiy va xushmuomala salomlashishdir.'
      },
      {
        id: 'm1-q4',
        type: 'single',
        prompt: 'What is the correct English for number 44?',
        options: ['Fourty-four', 'Forty-four', 'Fourteen-four', 'Fourth-four'],
        correctAnswer: 1,
        points: 10,
        explanation: '40 soni ingliz tilida "forty" deb yoziladi ("u" harfisiz).'
      },
      {
        id: 'm1-q5',
        type: 'fill_blank',
        prompt: 'How do you ask someone\'s age? "How ___ are you?"',
        correctAnswer: 'old',
        points: 10,
        explanation: 'Yoshni so\'rashda "How old are you?" iborasi ishlatiladi.'
      },
      {
        id: 'm1-q6',
        type: 'single',
        prompt: 'How should you pronounce the digit "0" when giving a telephone number in British English?',
        options: ['Zero or Oh', 'Only Null', 'Cipher', 'Empty'],
        correctAnswer: 0,
        points: 10,
        explanation: 'Telefon raqamlarida 0 raqami ko\'pincha "oh" yoki "zero" deb aytiladi.'
      },
      {
        id: 'm1-q7',
        type: 'single',
        prompt: 'Complete: "Nice to meet you!" — "___"',
        options: ['Nice to meet you too!', 'Yes, I am.', 'I am fine.', 'Goodbye!'],
        correctAnswer: 0,
        points: 10,
        explanation: '"Nice to meet you" ga javob sifatida "Nice to meet you too!" deyiladi.'
      },
      {
        id: 'm1-q8',
        type: 'single',
        prompt: 'Which letter comes between "P" and "R" in the alphabet?',
        options: ['Q', 'O', 'S', 'T'],
        correctAnswer: 0,
        points: 10,
        explanation: 'Alfavitda P dan keyin Q, undan keyin R keladi (P, Q, R).'
      },
      {
        id: 'm1-q9',
        type: 'fill_blank',
        prompt: 'Spell the word for number 12 in English:',
        correctAnswer: 'twelve',
        points: 10,
        explanation: '12 soni "twelve" deb yoziladi.'
      },
      {
        id: 'm1-q10',
        type: 'single',
        prompt: 'If someone asks "How are you doing?", what is the natural friendly response?',
        options: [
          'I am doing great, thank you! How about you?',
          'I am 25 years old.',
          'My name is Jasur.',
          'At the airport.'
        ],
        correctAnswer: 0,
        points: 10,
        explanation: '"How are you doing?" hol-ahvol so\'rash iborasidir.'
      }
    ]
  },
  lessons: [
    // LESSON 1: English Alphabet
    {
      id: 'les-a1-1',
      order: 1,
      moduleId: 'mod-a1-1',
      moduleTitle: 'MODUL 1. FIRST STEPS',
      level: 'A1',
      title: '1. English Alphabet (Ingliz Alfaviti)',
      description: 'Ingliz tilidagi 26 ta harf, katta va kichik harflar (Uppercase / Lowercase), unli va undosh tovushlar tizimi va harflar nomlanishi.',
      objectives: [
        'Ingliz alfavitining barcha 26 ta harfini ketma-ketlikda yod olish va to\'g\'ri talaffuz qilish',
        'Unli (A, E, I, O, U) va undosh harflar farqini aniq ajrata bilish',
        'O\'z ism va familiyangizni harflab (spelling) aytib bera olish',
        'Ingliz tilidagi bosh harf (Capital letter) qo\'llanilish qoidalarini o\'rganish'
      ],
      learningOutcomes: [
        'Harflarni ko\'rganda ularning to\'g\'ri inglizcha nomlarini ikkilanmay ayta olasiz',
        'Rasmiy joylarda (aeroport, bank, mehmonxona) ismingizni "spelling" qila olasiz',
        'Lug\'atlardan so\'z qidirishda alfavit tartibidan samarali foydalana olasiz'
      ],
      estimatedMinutes: 45,
      videoLesson: {
        title: 'Mastering the 26 Letters of the English Alphabet with Native Sounds',
        videoUrl: 'https://www.youtube.com/embed/HQSt_3_92jE',
        durationMinutes: 8,
        explanationUz: 'Ushbu videoda ingliz tili mutaxassisi 26 ta harfning britancha va amerikacha talaffuzini to\'g\'ri artikulyatsiya bilan ko\'rsatib beradi. Harflar ritm bilan aytiladi.',
        transcriptEn: 'Welcome everyone! Today we learn the 26 letters of the English alphabet: A, B, C, D, E, F, G, H, I, J, K, L, M, N, O, P, Q, R, S, T, U, V, W, X, Y, Z. Remember, five of these letters are vowels: A, E, I, O, and U. Let us practice together!',
        subtitlesEn: 'A /eɪ/, B /biː/, C /siː/, D /diː/, E /iː/, F /ef/, G /dʒiː/...',
        questions: [
          {
            id: 'vq1-1',
            question: 'How many letters are in the standard English alphabet?',
            options: ['24', '26', '28', '32'],
            correctIndex: 1,
            explanation: 'Ingliz tilida jami 26 ta harf mavjud.'
          },
          {
            id: 'vq1-2',
            question: 'Which of the following is ALWAYS a vowel in English?',
            options: ['B', 'P', 'E', 'K'],
            correctIndex: 2,
            explanation: 'E harfi har doim unli harf hisoblanadi.'
          }
        ]
      },
      detailedTheory: {
        summaryUz: 'Ingliz alfaviti lotin yozuviga asoslangan bo\'lib, 26 ta harfdan iborat. Ulardan 5 tasi sof unli (A, E, I, O, U), ba\'zan Y harfi ham unli vazifasini bajaradi, qolgan 21 tasi esa undosh harflardir.',
        rules: [
          {
            title: '1. Harflar va Ularning Inglizcha Nomlanishi',
            rule: 'Harf nomi uning so\'z ichidagi talaffuzidan farq qilishi mumkin.',
            formula: 'Letter -> Pronunciation Name: A /eɪ/, B /biː/, C /siː/, D /diː/, E /iː/, F /ef/...',
            explanationUz: 'Masalan, "C" harfining nomi /siː/, lekin "cat" so\'zida u /k/ tovushini beradi. Harf nomini bilish so\'zlarni harflab aytishda (spelling) o\'ta zarur.',
            commonMistakes: [
              'E va I harflarini adashtirish: E harfi /iː/ deb o\'qiladi, I harfi esa /aɪ/ deb o\'qiladi!',
              'G va J harflarini adashtirish: G harfi /dʒiː/, J harfi esa /dʒeɪ/ deb nomlanadi.'
            ]
          },
          {
            title: '2. Katta Harflar (Capital Letters) Qoidasi',
            rule: 'Ingliz tilida bosh harflar o\'zbek tiliga qaraganda ko\'proq o\'rinlarda qo\'llaniladi.',
            explanationUz: '1) Gap boshida: "The sky is blue."\n2) "I" (men) olmoshi doimo KATTA harf bilan yoziladi: "Ali and I are friends."\n3) Hafta kunlari va oylar: Monday, July\n4) Mamlakat, millat va tillar: Uzbekistan, Uzbek, English',
            exceptions: 'Fasl nomlari (spring, summer, autumn, winter) odatda kichik harf bilan yoziladi.',
            commonMistakes: [
              'Xato: ali and i -> To\'g\'ri: Ali and I',
              'Xato: english book -> To\'g\'ri: English book (tillar doim katta harf bilan boshlanadi)'
            ]
          }
        ]
      },
      explanation: `Ingliz alfaviti (The English Alphabet) 26 ta harfdan iborat:
A, B, C, D, E, F, G, H, I, J, K, L, M, N, O, P, Q, R, S, T, U, V, W, X, Y, Z.

Harflar ikki turga bo'linadi:
1. **Unli harflar (Vowels):** A, E, I, O, U (va ba'zan Y).
2. **Undosh harflar (Consonants):** B, C, D, F, G, H, J, K, L, M, N, P, Q, R, S, T, V, W, X, Y, Z.

**Spelling (Harflab aytish):**
Chet elliklar bilan gaplashganda ismingizni yoki elektron pochtangizni harflab aytishingiz so'raladi:
- "Could you spell your name, please?" (Ismingizni harflab aytib bera olasizmi?)
- "Yes, of course: M-A-L-I-K-A" (/em/ /eɪ/ /el/ /aɪ/ /keɪ/ /eɪ/).`,
      grammarRules: [
        {
          rule: 'Harf nomlari va ularning tovush guruhlari',
          formula: '/eɪ/ guruhi: A, H, J, K | /iː/ guruhi: B, C, D, E, G, P, T, V | /e/ guruhi: F, L, M, N, S, X, Z',
          explanationUz: 'Harflarni o\'xshash qofiyadosh tovush guruhlariga ajratib yodlash ularni eslab qolishni 3 barobar osonlashtiradi.',
          examples: [
            { english: 'A, H, J, K all share the /eɪ/ sound.', uzbek: 'A, H, J, K harflarida /eɪ/ tovushi qofiyadosh.' },
            { english: 'B, C, D, E, G, P, T, V all share the /iː/ sound.', uzbek: 'Bu harflarning barchasida /iː/ tovushi mavjud.' }
          ]
        }
      ],
      examples: [
        { title: 'Harflab aytish (Spelling name)', english: 'How do you spell your first name? — A-N-O-R-A.', uzbek: 'Ismingizni qanday harflaysiz? — A-N-O-R-A.', note: 'Har bir harf alohida pauza bilan aytiladi.' },
        { title: 'Shahar nomi (City spelling)', english: 'I live in Tashkent: T-A-S-H-K-E-N-T.', uzbek: 'Men Toshkentda yashayman: T-O-S-H-K-E-N-T.', note: 'Joy nomlari ham katta harf bilan boshlanadi.' },
        { title: 'Email aytish', english: 'My email address begins with letter M.', uzbek: 'Mening elektron pochtam M harfi bilan boshlanadi.', note: 'Email yozishda harf aniqligi muhim.' },
        { title: 'Lug\'atdagi alfavit tartibi', english: 'Apple comes before Banana in the dictionary.', uzbek: 'Lug\'atda Apple so\'zi Banana so\'zidan oldin keladi.', note: 'A harfi B dan oldin keladi.' },
        { title: 'Bosh harf qoidasi ("I")', english: 'Dilnoza and I are studying English together.', uzbek: 'Dilnoza va men birga ingliz tilini o\'rganyapmiz.', note: '"I" (men) gap o\'rtasida ham katta harf bilan yoziladi.' },
        { title: 'Hafta kuni katta harf', english: 'Our English lesson is on Monday.', uzbek: 'Bizning ingliz tili darsimiz dushanba kuni.', note: 'Hafta kunlari doim bosh harf bilan yoziladi.' },
        { title: 'Til nomi katta harf', english: 'We speak Uzbek and learn English.', uzbek: 'Biz o\'zbekcha gapiramiz va ingliz tilini o\'rganamiz.', note: 'Uzbek va English har doim katta harfda.' },
        { title: 'Millat katta harf', english: 'She is an Uzbek student living in London.', uzbek: 'U Londonda yashayotgan o\'zbek talabasi.', note: 'Millatlar ham doim bosh harfda.' },
        { title: 'Unlilar soni', english: 'There are five vowel letters in English: A, E, I, O, U.', uzbek: 'Ingliz tilida beshta unli harf bor: A, E, I, O, U.', note: 'Y harfi yarim unli hisoblanadi.' },
        { title: 'Undoshlar soni', english: 'There are twenty-one consonant letters in the alphabet.', uzbek: 'Alfavitda yigirma bitta undosh harf bor.', note: 'Qolgan barcha harflar undoshdir.' }
      ],
      vocabulary: [
        { id: 'v1-1', word: 'Alphabet', phonetic: '/ˈælfəbet/', partOfSpeech: 'noun', meaningUz: 'Alfavit, alifbo', definitionEn: 'A set of letters arranged in a fixed order used for writing.', exampleSentence: 'The English alphabet has 26 letters.' },
        { id: 'v1-2', word: 'Letter', phonetic: '/ˈletər/', partOfSpeech: 'noun', meaningUz: 'Harf; xat', definitionEn: 'A written or printed sign representing a sound in speech.', exampleSentence: 'The first letter of the alphabet is A.' },
        { id: 'v1-3', word: 'Vowel', phonetic: '/ˈvaʊəl/', partOfSpeech: 'noun', meaningUz: 'Unli tovush/harf', definitionEn: 'A speech sound produced without obstructing the vocal tract.', exampleSentence: 'There are five main vowels in English.' },
        { id: 'v1-4', word: 'Consonant', phonetic: '/ˈkɒnsənənt/', partOfSpeech: 'noun', meaningUz: 'Undosh tovush/harf', definitionEn: 'A basic speech sound in which the breath is at least partly obstructed.', exampleSentence: 'B, C, and D are consonants.' },
        { id: 'v1-5', word: 'Spell', phonetic: '/spel/', partOfSpeech: 'verb', meaningUz: 'Harflab aytmoq/yozmoq', definitionEn: 'To write or name the letters that make up a word in order.', exampleSentence: 'Can you spell your surname, please?' },
        { id: 'v1-6', word: 'Pronounce', phonetic: '/prəˈnaʊns/', partOfSpeech: 'verb', meaningUz: 'Talaffuz qilmoq', definitionEn: 'To make the sound of a word or letter in a particular way.', exampleSentence: 'How do you pronounce this word correctly?' },
        { id: 'v1-7', word: 'Capital letter', phonetic: '/ˈkæpɪtl ˈletər/', partOfSpeech: 'noun', meaningUz: 'Bosh harf, katta harf', definitionEn: 'An uppercase letter used at the beginning of a sentence or proper noun.', exampleSentence: 'Names always start with a capital letter.' },
        { id: 'v1-8', word: 'Lowercase', phonetic: '/ˌləʊəˈkeɪs/', partOfSpeech: 'noun/adj', meaningUz: 'Kichik harf', definitionEn: 'Small letters of the alphabet as opposed to capitals.', exampleSentence: 'Write your email address in lowercase.' },
        { id: 'v1-9', word: 'Word', phonetic: '/wɜːd/', partOfSpeech: 'noun', meaningUz: 'So\'z', definitionEn: 'A single distinct meaningful element of speech or writing.', exampleSentence: 'Every sentence is made of words.' },
        { id: 'v1-10', word: 'Sentence', phonetic: '/ˈsentəns/', partOfSpeech: 'noun', meaningUz: 'Gap', definitionEn: 'A set of words that is complete in itself, typically with a subject and verb.', exampleSentence: 'A sentence starts with a capital letter.' },
        { id: 'v1-11', word: 'Name', phonetic: '/neɪm/', partOfSpeech: 'noun', meaningUz: 'Ism, nom', definitionEn: 'A word or set of words by which a person or thing is known.', exampleSentence: 'My full name is Akmal Qodirov.' },
        { id: 'v1-12', word: 'Surname', phonetic: '/ˈsɜːneɪm/', partOfSpeech: 'noun', meaningUz: 'Familiya', definitionEn: 'A hereditary name common to all members of a family.', exampleSentence: 'Her surname is Karimova.' },
        { id: 'v1-13', word: 'English', phonetic: '/ˈɪŋɡlɪʃ/', partOfSpeech: 'noun/adj', meaningUz: 'Ingliz tili; inglizcha', definitionEn: 'The language originating in England, now spoken worldwide.', exampleSentence: 'We practice English every single day.' },
        { id: 'v1-14', word: 'Repeat', phonetic: '/rɪˈpiːt/', partOfSpeech: 'verb', meaningUz: 'Qaytarmoq', definitionEn: 'To say or do something again.', exampleSentence: 'Please listen and repeat after the teacher.' },
        { id: 'v1-15', word: 'Listen', phonetic: '/ˈlɪsn/', partOfSpeech: 'verb', meaningUz: 'Tinglamoq, quloq solmoq', definitionEn: 'To give attention to sound or action.', exampleSentence: 'Listen carefully to the audio.' },
        { id: 'v1-16', word: 'Read', phonetic: '/riːd/', partOfSpeech: 'verb', meaningUz: 'O\'qimoq', definitionEn: 'To look at and comprehend the meaning of written words.', exampleSentence: 'Read the text aloud.' },
        { id: 'v1-17', word: 'Write', phonetic: '/raɪt/', partOfSpeech: 'verb', meaningUz: 'Yozmoq', definitionEn: 'To mark letters or words on a surface with a pen or keyboard.', exampleSentence: 'Write your answers in your notebook.' },
        { id: 'v1-18', word: 'Speak', phonetic: '/spiːk/', partOfSpeech: 'verb', meaningUz: 'Gapirmoq, so\'zlamoq', definitionEn: 'To say words orally in order to communicate.', exampleSentence: 'Try to speak in English with confidence.' },
        { id: 'v1-19', word: 'Understand', phonetic: '/ˌʌndəˈstænd/', partOfSpeech: 'verb', meaningUz: 'Tushunmoq', definitionEn: 'To perceive the intended meaning of words or ideas.', exampleSentence: 'Do you understand the grammar rule?' },
        { id: 'v1-20', word: 'Practice', phonetic: '/ˈpræktɪs/', partOfSpeech: 'noun/verb', meaningUz: 'Amaliyot, mashq qilmoq', definitionEn: 'Repeated exercise in an activity so as to acquire proficiency.', exampleSentence: 'Practice makes perfect.' }
      ],
      listeningActivity: {
        id: 'list-a1-1',
        title: 'Dialogue at the Airport Check-in Desk: Spelling Names',
        audioScript: [
          { speaker: 'Agent', text: 'Good morning! May I have your passport, please?' },
          { speaker: 'Passenger', text: 'Good morning! Yes, here is my passport.' },
          { speaker: 'Agent', text: 'Thank you. Could you please spell your surname for the passenger list?' },
          { speaker: 'Passenger', text: 'Certainly. It is Q-O-D-I-R-O-V.' },
          { speaker: 'Agent', text: 'Thank you, Mr. Qodirov. And your first name is Akmal: A-K-M-A-L, correct?' },
          { speaker: 'Passenger', text: 'Yes, that is exactly right.' },
          { speaker: 'Agent', text: 'Wonderful! Here is your boarding pass for Gate 14.' }
        ],
        translationUz: 'Aeroport xodimi va yo\'lovchi o\'rtasidagi ism-familiyani harflab tasdiqlash muloqoti.',
        questions: [
          { id: 'lq1', question: 'What does the agent ask the passenger to spell?', options: ['His first name', 'His surname', 'His city name', 'His phone number'], correctIndex: 1, explanation: 'Agent so\'raydi: "Could you please spell your surname?"' },
          { id: 'lq2', question: 'How is the passenger\'s first name spelled?', options: ['A-K-M-A-L', 'A-N-V-A-R', 'A-L-I-S-H-E-R', 'A-Z-I-Z'], correctIndex: 0, explanation: 'Dialogda: "your first name is Akmal: A-K-M-A-L".' },
          { id: 'lq3', question: 'Which gate is mentioned at the end?', options: ['Gate 4', 'Gate 10', 'Gate 14', 'Gate 22'], correctIndex: 2, explanation: 'Agent aytadi: "Gate 14".' }
        ]
      },
      readingActivity: {
        id: 'read-a1-1',
        title: 'The Story of Letters: How English Is Written',
        level: 'A1',
        wordCount: 120,
        passage: `The English alphabet comes from the Latin script. Today, it is used by billions of people across the globe. There are twenty-six letters in total. Five of these letters are called vowels: A, E, I, O, and U. All the other twenty-one letters are consonants.

When you learn English, spelling is very important. English words are not always pronounced exactly as they are written. For example, the letter C can sound like /k/ in "cat", but like /s/ in "city". By practicing the letters and their sounds every day, you will become a confident reader and speaker.`,
        uzbekTranslation: `Ingliz alfaviti lotin yozuvidan kelib chiqqan. Bugungi kunda u butun dunyo bo'ylab milliardlab odamlar tomonidan qo'llaniladi. Jami yigirma oltita harf bor. Ulardan beshtasi unlilar deb ataladi: A, E, I, O va U. Qolgan barcha yigirma bitta harf undoshlardir.

Ingliz tilini o'rganayotganda, so'zlarni to'g'ri harflab yozish (spelling) juda muhimdir. Inglizcha so'zlar har doim ham yozilganidek talaffuz qilinavermaydi. Masalan, C harfi "cat" so'zida /k/ kabi, lekin "city" so'zida /s/ kabi yangrashi mumkin. Harflar va ularning tovushlarini har kuni mashq qilish orqali siz ishonchli o'quvchi va so'zlashuvchiga aylanasiz.`,
        footnotes: [
          { term: 'across the globe', definition: 'butun dunyo bo\'ylab' },
          { term: 'confident', definition: 'o\'ziga ishongan, dadil' }
        ],
        questions: [
          { id: 'rq1', question: 'How many total letters are in the English alphabet?', options: ['20', '21', '25', '26'], correctIndex: 3, explanation: 'Matnda: "There are twenty-six letters in total".' },
          { id: 'rq2', question: 'How can the letter C sound in the word "city"?', options: ['Like /k/', 'Like /s/', 'Like /tʃ/', 'Like /d/'], correctIndex: 1, explanation: 'Matnda: "like /s/ in city".' }
        ],
        trueFalseQuestions: [
          { question: 'The English alphabet has 7 vowel letters.', isTrue: false, explanation: 'Ingliz tilida 7 ta emas, 5 ta asosiy unli harf bor (A, E, I, O, U).' },
          { question: 'English words are always pronounced exactly as they are written.', isTrue: false, explanation: 'Ingliz tilida harflar har doim yozilganidek o\'qilmaydi.' },
          { question: 'The English alphabet comes from the Latin script.', isTrue: true, explanation: 'Matnda birinchi jumlada shunday deyilgan.' }
        ]
      },
      speakingTask: {
        id: 'sp-a1-1',
        topic: 'Spelling Your Name and City',
        prompt: 'Ovoz yozish tugmasini bosing yoki ovoz chiqarib ayting: Ismingizni, familiyangizni va yashaydigan shahringizni harflab inglizcha talaffuz qiling. Masalan: "My name is Malika: M-A-L-I-K-A. I live in Samarkand: S-A-M-A-R-K-A-N-D."',
        prepTimeSeconds: 30,
        speakTimeSeconds: 60,
        criteria: [
          'Har bir harfning inglizcha nomini aniq aytish',
          'E va I harflarini xatosiz talaffuz qilish',
          'Ritmik va tushunarli pauzalar qilish'
        ],
        sampleAnswerText: 'Hello teacher! My name is Bekzod: B-E-K-Z-O-D. My surname is Rahimov: R-A-H-I-M-O-V. I am from Tashkent: T-A-S-H-K-E-N-T.',
        sampleDialogues: [
          { speaker: 'Interviewer', text: 'What is your full name, please?', translationUz: 'To\'liq ismingiz nima, iltimos?' },
          { speaker: 'Student', text: 'My name is Anora Abdurasulovna: A-N-O-R-A.', translationUz: 'Mening ismim Anora Abdurasulovna: A-N-O-R-A.' }
        ]
      },
      writingTask: {
        id: 'w-a1-1',
        title: 'Spelling and Capital Letters Writing Drill',
        prompt: 'Quyidagi 4 ta vazifani bajaring va o\'qituvchiga yuboring:\n1. O\'z to\'liq ism va familiyangizni harflab yozing (masalan: M-A-L-I-K-A K-A-R-I-M-O-V-A).\n2. Ingliz tilidagi 5 ta unli harfni yozing.\n3. Katta harf bilan yozilishi shart bo\'lgan 3 ta gap tuzing (ism, shahar va til nomi qatnashsin).\n4. "I learn english on mondays" gapidagi bosh harf xatolarini to\'g\'rilab yozing.',
        minWords: 20,
        maxWords: 80,
        sampleAnswer: '1. My name spelled out: A-N-O-R-A A-B-D-U-R-A-S-U-L-O-V-N-A.\n2. The 5 vowels are: A, E, I, O, U.\n3. My friend Jasur lives in Samarkand. We study English together.\n4. Correct sentence: I learn English on Mondays.',
        rubric: {
          taskAchievement: 'Barcha 4 ta savolga to\'liq javob berilganligi',
          coherence: 'Raqamlangan aniq va toza format',
          lexicalResource: 'Mavzuga oid so\'zlarning to\'g\'ri yozilishi',
          grammaticalAccuracy: 'Katta harflar qoidasiga (I, English, Mondays) to\'liq rioya qilish'
        }
      },
      interactiveExercises: [
        { id: 'ex1-1', type: 'multiple_choice', prompt: 'Which letter comes immediately after "J" in the alphabet?', options: ['I', 'K', 'L', 'H'], correctAnswer: 1, explanation: 'J dan keyin K harfi keladi (H, I, J, K).' },
        { id: 'ex1-2', type: 'multiple_choice', prompt: 'How is the letter "E" pronounced when spelling?', options: ['/eɪ/', '/iː/', '/aɪ/', '/juː/'], correctAnswer: 1, explanation: 'E harfining inglizcha nomi /iː/ deb talaffuz qilinadi.' },
        { id: 'ex1-3', type: 'multiple_choice', prompt: 'How is the letter "I" pronounced when spelling?', options: ['/iː/', '/aɪ/', '/eɪ/', '/əʊ/'], correctAnswer: 1, explanation: 'I harfining inglizcha nomi /aɪ/ bo\'ladi.' },
        { id: 'ex1-4', type: 'fill_blank', prompt: 'Fill in the missing vowel: A, E, ___, O, U', correctAnswer: 'I', explanation: 'Uchinchi unli harf I harfidir.' },
        { id: 'ex1-5', type: 'fill_blank', prompt: 'Complete the word: A capital letter is also called an ___case letter. (upper / lower)', correctAnswer: 'upper', explanation: 'Katta harf ingliz tilida "uppercase" deyiladi.' },
        { id: 'ex1-6', type: 'true_false', prompt: 'True or False: The word "English" should always start with a capital letter.', correctAnswer: true, explanation: 'Tillar nomlari har doim bosh harf bilan yoziladi.' },
        { id: 'ex1-7', type: 'true_false', prompt: 'True or False: There are 28 letters in the English alphabet.', correctAnswer: false, explanation: 'Ingliz alfavitida 26 ta harf bor.' },
        { id: 'ex1-8', type: 'correct_mistake', prompt: 'Correct the mistake: "i speak english in class."', options: ['I speak english in class.', 'I speak English in class.', 'i Speak English in class.', 'I Speak english in class.'], correctAnswer: 1, explanation: '"I" (men) va "English" (til nomi) har doim katta harfda bo\'lishi shart.' },
        { id: 'ex1-9', type: 'sentence_building', prompt: 'Put the words in order to make a polite question:', words: ['spell', 'Could', 'you', 'name,', 'your', 'please?'], correctAnswer: 'Could you spell your name, please?', explanation: 'Xushmuomala so\'rov: "Could you spell your name, please?"' },
        { id: 'ex1-10', type: 'word_ordering', prompt: 'Order the letters in alphabetical order:', words: ['B', 'D', 'A', 'C'], correctAnswer: 'A B C D', explanation: 'To\'g\'ri alfavit tartibi: A, B, C, D.' },
        { id: 'ex1-11', type: 'translation', prompt: '"Mening ismimni harflab ayta olaman" jumlasining to\'g\'ri tarjimasi:', options: ['I can spell my name.', 'I write my name.', 'I speak my name.', 'I read my name.'], correctAnswer: 0, explanation: '"Spell" fe\'li harflab aytishni bildiradi.' },
        { id: 'ex1-12', type: 'matching', prompt: 'Match the letter with its rhyming group sound:', matchingPairs: [{ left: 'B', right: '/iː/' }, { left: 'A', right: '/eɪ/' }, { left: 'F', right: '/e/' }], correctAnswer: true, explanation: 'B /iː/ guruhida, A /eɪ/ guruhida, F esa /e/ guruhida.' },
        { id: 'ex1-13', type: 'multiple_choice', prompt: 'Which of these is a CONSONANT?', options: ['A', 'E', 'O', 'T'], correctAnswer: 3, explanation: 'T harfi undosh (consonant) harfdir.' },
        { id: 'ex1-14', type: 'multiple_choice', prompt: 'How do you pronounce the letter "W"?', options: ['/viː/', '/ˈdʌbljuː/', '/dʌbl vee/', '/weɪ/'], correctAnswer: 1, explanation: 'W harfining nomi /ˈdʌbljuː/ (double U) deb aytiladi.' },
        { id: 'ex1-15', type: 'complete_dialogue', prompt: 'A: "Could you spell that?" — B: "___"', options: ['Yes, it is J-A-S-U-R.', 'I am fine, thank you.', 'It is 5 o\'clock.', 'Goodbye!'], correctAnswer: 0, explanation: 'Harflab berish so\'ralganda harflar aytiladi.' }
      ],
      gamification: {
        xp: 100,
        badgeName: 'Alphabet Master',
        badgeIcon: '🔤',
        achievementDescription: '26 ta ingliz harfini va bosh harflar qoidasini to\'liq o\'zlashtirdi!'
      },
      finalQuiz: {
        id: 'qz-a1-1',
        title: 'Lesson 1 Mastery Quiz: The English Alphabet',
        passingScore: 80,
        questions: [
          { id: 'q1-1', type: 'single', prompt: 'How many letters are in the English alphabet?', options: ['24', '25', '26', '28'], correctAnswer: 2, points: 10, explanation: 'Ingliz alfavitida 26 ta harf bor.' },
          { id: 'q1-2', type: 'single', prompt: 'Which of the following is NOT a vowel in English?', options: ['A', 'E', 'I', 'M'], correctAnswer: 3, points: 10, explanation: 'M harfi undosh harfdir.' },
          { id: 'q1-3', type: 'single', prompt: 'Which letter comes between "U" and "W"?', options: ['T', 'V', 'X', 'Y'], correctAnswer: 1, points: 10, explanation: 'U dan keyin V, undan keyin W keladi.' },
          { id: 'q1-4', type: 'single', prompt: 'How is the letter "G" pronounced in spelling?', options: ['/dʒiː/', '/dʒeɪ/', '/ɡiː/', '/eɪ/'], correctAnswer: 0, points: 10, explanation: 'G harfi /dʒiː/ deb aytiladi.' },
          { id: 'q1-5', type: 'single', prompt: 'Which sentence has correct capitalization?', options: ['I live in tashkent.', 'i live in Tashkent.', 'I live in Tashkent.', 'I Live in tashkent.'], correctAnswer: 2, points: 10, explanation: '"I" va "Tashkent" katta harf bilan yozilishi shart.' },
          { id: 'q1-6', type: 'fill_blank', prompt: 'Spell the word: The sound of letters together forms a ___ (w-o-r-d).', correctAnswer: 'word', points: 10, explanation: 'Harflar birlashib so\'z (word) hosil qiladi.' },
          { id: 'q1-7', type: 'single', prompt: 'What is the last letter of the English alphabet?', options: ['Y', 'Z', 'W', 'X'], correctAnswer: 1, points: 10, explanation: 'Z harfi alfavitning 26-chi, oxirgi harfidir.' },
          { id: 'q1-8', type: 'single', prompt: 'Which letter sounds like /kjuː/?', options: ['K', 'Q', 'C', 'U'], correctAnswer: 1, points: 10, explanation: 'Q harfi /kjuː/ deb nomlanadi.' },
          { id: 'q1-9', type: 'single', prompt: 'Which day of the week is capitalized correctly?', options: ['friday', 'Friday', 'fRiday', 'friDay'], correctAnswer: 1, points: 10, explanation: 'Hafta kunlari bosh harf bilan yoziladi: Friday.' },
          { id: 'q1-10', type: 'fill_blank', prompt: 'Type the letter that comes before "B":', correctAnswer: 'A', points: 10, explanation: 'B dan oldin A keladi.' }
        ]
      },
      homework: {
        id: 'hw-a1-1',
        title: 'Alphabet & Spelling Practice Homework',
        instructions: 'Daftaringizga quyidagi topshiriqlarni bajaring va yozma yoki audio javobingizni yuklang:\n1. O\'zingiz, ota-onangiz va yaqin do\'stingizning ismini katta harflar bilan yozib, yoniga harflab aytilish transkripsiyasini yozing.\n2. Ingliz alfavitining barcha 26 ta harfini ovoz chiqarib ayting va ovozli xabar (audio) qilib biriktiring.\n3. Berilgan gaplardagi 5 ta bosh harf xatosini to\'g\'rilang: "my teacher is from london. her name is sarah and i like english."',
        dueDateOffsetDays: 3,
        tasks: [
          'Write down 3 names with letter-by-letter spelling',
          'Record and upload your audio recitation of the 26 letters',
          'Correct capitalization in the provided paragraph'
        ],
        allowFileUpload: true,
        allowAudioUpload: true
      }
    },

    // LESSON 2: Sounds and Pronunciation
    {
      id: 'les-a1-2',
      order: 2,
      moduleId: 'mod-a1-1',
      moduleTitle: 'MODUL 1. FIRST STEPS',
      level: 'A1',
      title: '2. Sounds and Pronunciation (Tovushlar va Talaffuz)',
      description: 'Ingliz tilidagi 44 ta asosiy tovush (IPA fonetikasi), qisqa va cho\'ziq unlilar (/ɪ/ vs /iː/), "th" tovushlari (/θ/ vs /ð/), va so\'z urg\'usi (Word Stress).',
      objectives: [
        'Ingliz tilidagi 26 ta harfdan 44 ta tovush hosil bo\'lish sababini tushunish',
        'Cho\'ziq va qisqa unlilar farqini (ship vs sheep) to\'g\'ri talaffuz qila olish',
        '"TH" tovushlarini tishlar orasiga til uchini qo\'yib to\'g\'ri aytish (/θ/ think, /ð/ this)',
        'So\'z urg\'usini (stress) to\'g\'ri qo\'yish orqali tabiiy inglizcha intonatsiyani shakllantirish'
      ],
      learningOutcomes: [
        'Inglizcha so\'zlarni eshitganda fonetik jihatdan aniq ajrata olasiz',
        'O\'zbek tilida yo\'q bo\'lgan inglizcha tovushlarni (/θ/, /ð/, /w/, /ŋ/) xatosiz chiqara olasiz',
        'So\'zlarning ma\'nosi talaffuz tufayli o\'zgarib ketishining (masalan, live vs leave) oldini olasiz'
      ],
      estimatedMinutes: 50,
      videoLesson: {
        title: 'English Phonetics: How to Pronounce Tricky Sounds with Native Precision',
        videoUrl: 'https://www.youtube.com/embed/n4NVPg2kHv4',
        durationMinutes: 10,
        explanationUz: 'BBC Learning English mutaxassisi /iː/ va /ɪ/, shuningdek /θ/ va /ð/ tovushlarining artikulyatsiyasini lab va til harakatlari bilan batafsil ko\'rsatadi.',
        transcriptEn: 'Hello learners! Today we explore English sounds. Did you know English has only 26 letters, but around 44 sounds? Notice the difference between "ship" with a short /ɪ/ and "sheep" with a long /iː/. Now put your tongue between your teeth for "think" /θ/ and "this" /ð/. Fantastic!',
        subtitlesEn: 'Short /ɪ/ vs Long /iː/. Voiceless /θ/ vs Voiced /ð/.',
        questions: [
          { id: 'vq2-1', question: 'How many sounds approximately exist in English speech?', options: ['26', '32', '44', '50'], correctIndex: 2, explanation: 'Ingliz tilida 26 ta harf bo\'lsa-da, taxminan 44 ta tovush mavjud.' },
          { id: 'vq2-2', question: 'Which word contains a long /iː/ sound?', options: ['Sit', 'Fit', 'Seat', 'Hit'], correctIndex: 2, explanation: '"Seat" so\'zida cho\'ziq /iː/ tovushi bor.' }
        ]
      },
      detailedTheory: {
        summaryUz: 'Ingliz tilida harf boshqa, tovush boshqa narsadir. Xalqaro Fonetik Alfavit (IPA) belgilarini tushunish har qanday yangi so\'zni lug\'atdan to\'g\'ri o\'qish imkonini beradi.',
        rules: [
          {
            title: '1. Qisqa va Cho\'ziq Unlilar (Short vs Long Vowels)',
            rule: 'Cho\'ziq tovushlar IPA transkripsiyasida ikki nuqta (ː) belgisi bilan ko\'rsatiladi.',
            formula: '/iː/ (cho\'ziq) vs /ɪ/ (qisqa)',
            explanationUz: 'Talaffuz vaqtida unlini cho\'zish yoki qisqa aytish so\'z ma\'nosini butunlay o\'zgartirib yuboradi:\n- Ship /ʃɪp/ (kema) — Sheep /ʃiːp/ (qo\'y)\n- Fit /fɪt/ (mos) — Feet /fiːt/ (oyoqlar)\n- Live /lɪv/ (yashamoq) — Leave /liːv/ (tark etmoq)',
            commonMistakes: [
              'Xato: "I live in Tashkent" jumlasida "live" so\'zini cho\'ziq /liːv/ deb aytish (u holda "Men Toshkentni tark etaman" bo\'lib qoladi!). Qisqa /lɪv/ deb aytish lozim.'
            ]
          },
          {
            title: '2. "TH" Tovushlari: Jarangsiz /θ/ va Jarangli /ð/',
            rule: 'Til uchi yuqori va pastki tishlar orasiga ozgina chiqariladi va havo puflanadi.',
            explanationUz: '1) Jarangsiz /θ/ (havo ovozsiz chiqadi): think, thank, three, tooth, healthy.\n2) Jarangli /ð/ (ovoz paychalari tebranadi): this, that, mother, father, brother, they.',
            commonMistakes: [
              '"Think" so\'zini /s/ (sink) yoki /f/ (fink) deb aytish katta xato. "Sink" so\'zi inglizcha "cho\'kmoq" ma\'nosini beradi!'
            ]
          },
          {
            title: '3. "W" va "V" Tovushlari Farqi',
            rule: 'W tovushida lablar yumaloqlanadi (/w/), V tovushida esa yuqori tishlar pastki labga tegadi (/v/).',
            explanationUz: 'West /west/ (g\'arb) vs Vest /vest/ (nimcha); Wet /wet/ (ho\'l) vs Vet /vet/ (veterinar).',
            commonMistakes: ['O\'zbek tilida V harfi bitta bo\'lgani uchun inglizcha "water" so\'zini qattiq V bilan aytish. Lablarni doira qilib "Uoter" (/ˈwɔːtər/) aytish kerak.']
          }
        ]
      },
      explanation: `Ingliz tili fonetikasining eng muhim qoidasi: so'zlar har doim ham yozilganidek o'qilmaydi!

**1. Unlilar:**
- /iː/ (cho'ziq i) -> eat, see, meet, read
- /ɪ/ (qisqa i) -> it, sit, in, big
- /uː/ (cho'ziq u) -> food, blue, shoe, two
- /ʊ/ (qisqa u) -> book, good, look, foot
- /æ/ (keng e/a) -> cat, bad, apple, black

**2. "TH" Tovushi:**
O'zbek tilida bu tovush yo'q. Uni chiqarish uchun tilingiz uchini oldingi tishlaringiz orasiga qo'yib nafas chiqaring:
- Jarangsiz: **three, thank, think, math**
- Jarangli: **this, that, mother, with**`,
      grammarRules: [
        {
          rule: 'So\'z urg\'usi (Word Stress)',
          formula: 'Ikki bo\'g\'inli otlarda urg\'u 1-bo\'g\'inga, fe\'llarda 2-bo\'g\'inga tushadi',
          explanationUz: 'Masalan: REcord (ot - yozuv) vs reCORD (fe\'l - yozib olmoq). Urg\'uli bo\'g\'in balandroq va cho\'ziqroq aytiladi.',
          examples: [
            { english: 'TEA-cher (urg\'u 1-bo\'g\'inda)', uzbek: 'O\'qituvchi' },
            { english: 'doc-TOR (urg\'u 1-bo\'g\'inda: DOC-tor)', uzbek: 'Shifokor' }
          ]
        }
      ],
      examples: [
        { title: 'Minimal juftlik /ɪ/ va /iː/', english: 'Sit on this seat, please.', uzbek: 'Iltimos, mana bu o\'rindiqqa o\'tiring.', note: '"Sit" qisqa, "seat" cho\'ziq.' },
        { title: 'Jarangsiz TH /θ/', english: 'I think three thousand people were there.', uzbek: 'Menimcha, u yerda uch ming odam bor edi.', note: 'Think, three, thousand — barchasida /θ/.' },
        { title: 'Jarangli TH /ð/', english: 'This is my mother and that is my father.', uzbek: 'Bu mening onam va anavi mening otam.', note: 'This, mother, that, father — barchasida /ð/.' },
        { title: 'W tovushi (/w/)', english: 'We want fresh cold water in winter.', uzbek: 'Biz qishda toza sovuq suvni xohlaymiz.', note: 'Lablar aylana shaklida tutiladi.' },
        { title: 'V tovushi (/v/)', english: 'Victor visited a very lovely village.', uzbek: 'Viktor juda yoqimli qishloqqa tashrif buyurdi.', note: 'Yuqori tishlar pastki labga tegadi.' },
        { title: 'Keng /æ/ tovushi', english: 'The black cat is on the fat man\'s hat.', uzbek: 'Qora mushuk semiz kishining shlyapasida.', note: 'Og\'iz keng ochilib /æ/ aytiladi.' },
        { title: 'Cho\'ziq /uː/ tovushi', english: 'Good food gives you cool energy.', uzbek: 'Yaxshi taom sizga ajoyib energiya beradi.', note: 'Food /fuːd/ cho\'ziq, good /ɡʊd/ qisqa.' },
        { title: 'Burun tovushi /ŋ/', english: 'She is singing a morning song.', uzbek: 'U tonggi qo\'shiqni kuylamoqda.', note: '"-ng" til orqasini tanglayga bosib aytiladi.' },
        { title: 'Silent (o\'qilmaydigan) harf "K"', english: 'I know how to use this knife.', uzbek: 'Men bu pichoqni qanday ishlatishni bilaman.', note: 'Know va knife da "k" harfi o\'qilmaydi.' },
        { title: 'Silent harf "W"', english: 'Write your answer with the right pen.', uzbek: 'Javobingizni to\'g\'ri ruchka bilan yozing.', note: '"Write" so\'zida "w" harfi talaffuz qilinmaydi.' }
      ],
      vocabulary: [
        { id: 'v2-1', word: 'Sound', phonetic: '/saʊnd/', partOfSpeech: 'noun', meaningUz: 'Tovush, ovoz', definitionEn: 'Vibrations that travel through the air and can be heard.', exampleSentence: 'English has 44 unique speech sounds.' },
        { id: 'v2-2', word: 'Pronunciation', phonetic: '/prəˌnʌnsiˈeɪʃn/', partOfSpeech: 'noun', meaningUz: 'Talaffuz', definitionEn: 'The way in which a word is pronounced.', exampleSentence: 'Clear pronunciation helps people understand you.' },
        { id: 'v2-3', word: 'Vowel sound', phonetic: '/ˈvaʊəl saʊnd/', partOfSpeech: 'noun', meaningUz: 'Unli tovush', definitionEn: 'A sound produced without vocal tract constriction.', exampleSentence: 'Long vowel sounds have two dots in the dictionary.' },
        { id: 'v2-4', word: 'Consonant sound', phonetic: '/ˈkɒnsənənt saʊnd/', partOfSpeech: 'noun', meaningUz: 'Undosh tovush', definitionEn: 'A speech sound produced by obstructing breath.', exampleSentence: 'The /p/ and /t/ sounds are voiceless consonants.' },
        { id: 'v2-5', word: 'Stress', phonetic: '/stres/', partOfSpeech: 'noun', meaningUz: 'Urg\'u', definitionEn: 'Emphasis given to a particular syllable or word in speech.', exampleSentence: 'Place the stress on the first syllable.' },
        { id: 'v2-6', word: 'Syllable', phonetic: '/ˈsɪləbl/', partOfSpeech: 'noun', meaningUz: 'Bo\'g\'in', definitionEn: 'A unit of pronunciation having one vowel sound.', exampleSentence: 'The word "water" has two syllables: wa-ter.' },
        { id: 'v2-7', word: 'Intonation', phonetic: '/ˌɪntəˈneɪʃn/', partOfSpeech: 'noun', meaningUz: 'Intonatsiya, ohang', definitionEn: 'The rise and fall of the voice in speaking.', exampleSentence: 'Questions usually end with rising intonation.' },
        { id: 'v2-8', word: 'Voice', phonetic: '/vɔɪs/', partOfSpeech: 'noun', meaningUz: 'Ovoz', definitionEn: 'The sound produced in a person\'s larynx and uttered through the mouth.', exampleSentence: 'She has a calm, clear speaking voice.' },
        { id: 'v2-9', word: 'Voiced', phonetic: '/vɔɪst/', partOfSpeech: 'adjective', meaningUz: 'Jarangli (tovush)', definitionEn: 'Uttered with vibration of the vocal cords.', exampleSentence: 'The /b/ and /d/ sounds are voiced.' },
        { id: 'v2-10', word: 'Voiceless', phonetic: '/ˈvɔɪsləs/', partOfSpeech: 'adjective', meaningUz: 'Jarangsiz (tovush)', definitionEn: 'Uttered without vibration of the vocal cords.', exampleSentence: 'The /p/ and /t/ sounds are voiceless.' },
        { id: 'v2-11', word: 'Tongue', phonetic: '/tʌŋ/', partOfSpeech: 'noun', meaningUz: 'Til (a\'zo)', definitionEn: 'The fleshy muscular organ in the mouth used for tasting and speaking.', exampleSentence: 'Put your tongue between your teeth for "th".' },
        { id: 'v2-12', word: 'Teeth', phonetic: '/tiːθ/', partOfSpeech: 'noun', meaningUz: 'Tishlar', definitionEn: 'Plural of tooth; hard structures in jaws used for chewing and sound.', exampleSentence: 'Touch your upper teeth with your bottom lip for /v/.' },
        { id: 'v2-13', word: 'Lips', phonetic: '/lɪps/', partOfSpeech: 'noun', meaningUz: 'Lablar', definitionEn: 'The two fleshy parts forming the edges of the mouth.', exampleSentence: 'Round your lips when making the /w/ sound.' },
        { id: 'v2-14', word: 'Mouth', phonetic: '/maʊθ/', partOfSpeech: 'noun', meaningUz: 'Og\'iz', definitionEn: 'The opening in the lower part of the human face.', exampleSentence: 'Open your mouth wide for the /æ/ sound.' },
        { id: 'v2-15', word: 'Silent letter', phonetic: '/ˈsaɪlənt ˈletər/', partOfSpeech: 'noun', meaningUz: 'O\'qilmaydigan harf', definitionEn: 'A letter that is written but not pronounced.', exampleSentence: 'The letter K is silent in the word "know".' },
        { id: 'v2-16', word: 'Accent', phonetic: '/ˈæksent/', partOfSpeech: 'noun', meaningUz: 'Lahja, aksent', definitionEn: 'A distinctive mode of pronunciation of a language.', exampleSentence: 'He has a clear British accent.' },
        { id: 'v2-17', word: 'Rhythm', phonetic: '/ˈrɪðəm/', partOfSpeech: 'noun', meaningUz: 'Ritm, ohangdorlik', definitionEn: 'A strong, regular repeated pattern of sound.', exampleSentence: 'English has a natural poetic rhythm.' },
        { id: 'v2-18', word: 'Mistake', phonetic: '/mɪˈsteɪk/', partOfSpeech: 'noun', meaningUz: 'Xato', definitionEn: 'An action or judgment that is misguided or wrong.', exampleSentence: 'Do not be afraid of making pronunciation mistakes.' },
        { id: 'v2-19', word: 'Correct', phonetic: '/kəˈrekt/', partOfSpeech: 'adjective/verb', meaningUz: 'To\'g\'ri; to\'g\'irlamoq', definitionEn: 'Free from error; in accordance with fact or truth.', exampleSentence: 'Is this the correct pronunciation?' },
        { id: 'v2-20', word: 'Fluency', phonetic: '/ˈfluːənsi/', partOfSpeech: 'noun', meaningUz: 'Ravonlik, erkin so\'zlash', definitionEn: 'The ability to speak easily and smoothly.', exampleSentence: 'Good pronunciation leads to natural fluency.' }
      ],
      listeningActivity: {
        id: 'list-a1-2',
        title: 'Pronunciation Clinic: Distinguishing Minimal Pairs',
        audioScript: [
          { speaker: 'Teacher', text: 'Listen carefully, students. Word number one: ship. Word number two: sheep.' },
          { speaker: 'Student', text: 'Teacher, is "sheep" the one with the long vowel sound?' },
          { speaker: 'Teacher', text: 'Exactly right! "Sheep" has the long /iː/, like in "meet". Now listen: think... and sink.' },
          { speaker: 'Student', text: 'For "think", my tongue touches my teeth: /θ/ think.' },
          { speaker: 'Teacher', text: 'Excellent! Your pronunciation is improving wonderfully.' }
        ],
        translationUz: 'Ustoz va talaba o\'rtasidagi nozik talaffuz farqlarini ajratish mashqi.',
        questions: [
          { id: 'lq2-1', question: 'What is the vowel difference between "ship" and "sheep"?', options: ['Ship is long, sheep is short', 'Ship is short /ɪ/, sheep is long /iː/', 'They have identical vowels', 'Sheep has no vowel'], correctIndex: 1, explanation: 'Ship qisqa /ɪ/, sheep esa cho\'ziq /iː/ tovushiga ega.' },
          { id: 'lq2-2', question: 'How is the /θ/ sound in "think" produced?', options: ['With lips closed', 'With tongue touching teeth', 'With throat only', 'Without breath'], correctIndex: 1, explanation: 'Tilingiz uchini tishlar orasiga qo\'yib hosil qilinadi.' }
        ]
      },
      readingActivity: {
        id: 'read-a1-2',
        title: 'Why English Pronunciation Is Unique',
        level: 'A1',
        wordCount: 130,
        passage: `Many students wonder why English spelling and pronunciation seem different. The English language has borrowed words from French, Latin, German, and Greek throughout its history. Because of this rich history, one letter can represent several sounds.

For example, consider the letters O-U-G-H. In "though", it sounds like /əʊ/. In "through", it sounds like /uː/. In "thought", it sounds like /ɔː/. This may seem challenging at first, but with daily listening and shadowing practice, your ears and mouth adapt quickly. Good pronunciation does not mean losing your unique identity; it means communicating clearly so the world understands your message.`,
        uzbekTranslation: `Ko'plab talabalar inglizcha imlo va talaffuz nega bir-biridan farq qilishiga hayron bo'lishadi. Ingliz tili o'z tarixi davomida fransuz, lotin, nemis va yunon tillaridan so'zlarni o'zlashtirgan. Ushbu boy tarix sababli, bitta harf bir nechta turli tovushlarni ifodalashi mumkin.

Masalan, O-U-G-H harflarini ko'ring: "though" so'zida u /əʊ/, "through" so'zida /uː/, "thought" so'zida esa /ɔː/ kabi yangraydi. Bu boshida qiyindek tuyulishi mumkin, lekin har kungi tinglash va takrorlash amaliyoti bilan quloqlaringiz va tilingiz tezda ko'nikadi. Yaxshi talaffuz sizning o'zligingizni yo'qotish degani emas, balki butun dunyo sizning fikringizni aniq tushunishi uchun ravon muloqot qilish demakdir.`,
        footnotes: [
          { term: 'borrowed', definition: 'o\'zlashtirgan, qabul qilgan' },
          { term: 'shadowing', definition: 'eshitib orqasidan darhol takrorlash metodi' }
        ],
        questions: [
          { id: 'rq2-1', question: 'Why does one English letter represent several sounds?', options: ['Because English has few letters', 'Because English borrowed words from many languages', 'Because grammar rules changed recently', 'Because of the alphabet order'], correctIndex: 1, explanation: 'Matnda: "borrowed words from French, Latin, German, and Greek throughout history".' },
          { id: 'rq2-2', question: 'What does good pronunciation mean according to the text?', options: ['Speaking like a robot', 'Communicating clearly so the world understands you', 'Never making mistakes', 'Speaking as fast as possible'], correctIndex: 1, explanation: 'Matn oxirida: "communicating clearly so the world understands your message".' }
        ],
        trueFalseQuestions: [
          { question: 'English words are all from a single original language.', isTrue: false, explanation: 'Ingliz tili lotin, fransuz, nemis va yunon tillaridan so\'z olgan.' },
          { question: 'The word "though" has the same sound as "through".', isTrue: false, explanation: '"Though" va "through" turlicha o\'qiladi (/əʊ/ vs /uː/).' }
        ]
      },
      speakingTask: {
        id: 'sp-a1-2',
        topic: 'Minimal Pairs Pronunciation Drill',
        prompt: 'Mikrofon tugmasini bosing va quyidagi so\'z juftliklarini to\'g\'ri talaffuz qilib o\'qib bering:\n1. Ship — Sheep\n2. Fit — Feet\n3. Think — This\n4. West — Vest\n5. Bad — Bed',
        prepTimeSeconds: 30,
        speakTimeSeconds: 60,
        criteria: [
          'Cho\'ziq va qisqa unlilarni aniq farqlash',
          'TH tovushlarini lab bilan emas, tish bilan chiqarish',
          'W va V tovushlarini to\'g\'ri artikulyatsiya qilish'
        ],
        sampleAnswerText: 'Ship... Sheep. Fit... Feet. Think... This. West... Vest. Bad... Bed. Clear pronunciation makes communication easy!'
      },
      writingTask: {
        id: 'w-a1-2',
        title: 'Silent Letters and Pronunciation Rules Writing Exercise',
        prompt: 'Quyidagi 4 ta vazifani yozma bajaring va o\'qituvchiga yuboring:\n1. Ichida o\'qilmaydigan (silent) harf bo\'lgan 3 ta inglizcha so\'z yozing (masalan: know, write, listen).\n2. "TH" jarangsiz /θ/ tovushiga ega 3 ta so\'z yozing.\n3. "TH" jarangli /ð/ tovushiga ega 3 ta so\'z yozing.\n4. "Why is good pronunciation important in life?" mavzusida 2-3 ta qisqa gap yozing.',
        minWords: 25,
        maxWords: 80,
        sampleAnswer: '1. Silent letters: knife (k), write (w), listen (t).\n2. Voiceless /θ/: thank, think, three.\n3. Voiced /ð/: this, that, mother.\n4. Good pronunciation is important because it helps people understand my ideas easily and builds confidence when speaking with international friends.',
        rubric: {
          taskAchievement: 'Barcha 4 ta savolga aniq javob berilganligi',
          coherence: 'Mantiqiy ketma-ketlik va toza uslub',
          lexicalResource: 'Fonetik atamalar va to\'g\'ri so\'zlar',
          grammaticalAccuracy: 'To\'g\'ri gap tuzilishi'
        }
      },
      interactiveExercises: [
        { id: 'ex2-1', type: 'multiple_choice', prompt: 'Which word has the /θ/ sound like in "three"?', options: ['Mother', 'Thanks', 'Brother', 'They'], correctAnswer: 1, explanation: '"Thanks" jarangsiz /θ/ tovushiga ega.' },
        { id: 'ex2-2', type: 'multiple_choice', prompt: 'Which word contains the short vowel sound /ɪ/?', options: ['Sheep', 'Sleep', 'Ship', 'Eat'], correctAnswer: 2, explanation: '"Ship" qisqa /ɪ/ tovushiga ega.' },
        { id: 'ex2-3', type: 'multiple_choice', prompt: 'In which word is the letter "K" silent (not pronounced)?', options: ['Kitchen', 'Know', 'Keep', 'King'], correctAnswer: 1, explanation: '"Know" so\'zida "k" harfi o\'qilmaydi.' },
        { id: 'ex2-4', type: 'multiple_choice', prompt: 'In which word is the letter "W" silent?', options: ['Water', 'Winter', 'Write', 'Work'], correctAnswer: 2, explanation: '"Write" so\'zida "w" harfi o\'qilmaydi (/raɪt/).' },
        { id: 'ex2-5', type: 'fill_blank', prompt: 'Choose the word meaning an animal: "Look at that white ___ (ship / sheep)."', correctAnswer: 'sheep', explanation: '"Sheep" qo\'y degan ma\'noni bildiradi.' },
        { id: 'ex2-6', type: 'fill_blank', prompt: 'Complete: "I drink ___ (water / vater) every morning."', correctAnswer: 'water', explanation: 'Ingliz tilida "water" to\'g\'ri yoziladi.' },
        { id: 'ex2-7', type: 'true_false', prompt: 'True or False: English has exactly 44 letters.', correctAnswer: false, explanation: 'Ingliz tilida 44 ta harf emas, 26 ta harf va 44 ta tovush bor.' },
        { id: 'ex2-8', type: 'true_false', prompt: 'True or False: The word "listen" has a silent "t".', correctAnswer: true, explanation: '"Listen" so\'zida "t" harfi o\'qilmaydi (/ˈlɪsn/).' },
        { id: 'ex2-9', type: 'matching', prompt: 'Match the word with its vowel length:', matchingPairs: [{ left: 'Seat', right: 'Long /iː/' }, { left: 'Sit', right: 'Short /ɪ/' }], correctAnswer: true, explanation: 'Seat cho\'ziq, sit qisqa.' },
        { id: 'ex2-10', type: 'translation', prompt: '"Uning talaffuzi juda tushunarli" jumlasining tarjimasi:', options: ['His pronunciation is very clear.', 'His reading is very fast.', 'His writing is very big.', 'His alphabet is very new.'], correctAnswer: 0, explanation: '"Pronunciation is very clear" to\'g\'ri tarjima.' },
        { id: 'ex2-11', type: 'correct_mistake', prompt: 'Find the correctly pronounced word for 3:', options: ['Tree', 'Three', 'Free', 'Tee'], correctAnswer: 1, explanation: '3 soni "Three" (/θriː/) deb yoziladi va aytiladi ("tree" bu daraxt!).' },
        { id: 'ex2-12', type: 'multiple_choice', prompt: 'Where is the stress in the word "TEACHER"?', options: ['First syllable (TEA-cher)', 'Second syllable (tea-CHER)', 'Equal stress', 'No stress'], correctAnswer: 0, explanation: 'Ingliz tilida ikki bo\'g\'inli otlarda odatda 1-bo\'g\'inga tushadi: TEA-cher.' },
        { id: 'ex2-13', type: 'word_ordering', prompt: 'Put words in correct order:', words: ['pronunciation', 'makes', 'Good', 'communication', 'clear.'], correctAnswer: 'Good pronunciation makes communication clear.', explanation: 'To\'g\'ri gap: "Good pronunciation makes communication clear."' },
        { id: 'ex2-14', type: 'multiple_choice', prompt: 'Which word rhymes with "cat"?', options: ['Hat', 'Hot', 'Hut', 'Hate'], correctAnswer: 0, explanation: '"Cat" va "Hat" ikkalasi ham /æt/ bilan qofiyalanadi.' },
        { id: 'ex2-15', type: 'complete_dialogue', prompt: 'A: "Do you know how to say this word?" — B: "___"', options: ['Yes, let me pronounce it for you.', 'I am fine.', 'It is red.', 'No, it is Monday.'], correctAnswer: 0, explanation: 'Mantiqiy javob: "Yes, let me pronounce it for you."' }
      ],
      gamification: {
        xp: 110,
        badgeName: 'Pronunciation Pro',
        badgeIcon: '🎙',
        achievementDescription: 'Qisqa/cho\'ziq unlilar va TH tovushlarini muvaffaqiyatli o\'zlashtirdi!'
      },
      finalQuiz: {
        id: 'qz-a1-2',
        title: 'Lesson 2 Mastery Quiz: Sounds & Pronunciation',
        passingScore: 80,
        questions: [
          { id: 'q2-1', type: 'single', prompt: 'How many phonemes (speech sounds) are generally recognized in English?', options: ['26', '36', '44', '52'], correctAnswer: 2, points: 10, explanation: 'Ingliz tilida 44 ta tovush mavjud.' },
          { id: 'q2-2', type: 'single', prompt: 'Which sound is in the word "this"?', options: ['Voiced /ð/', 'Voiceless /θ/', 'Sound /s/', 'Sound /z/'], correctAnswer: 0, points: 10, explanation: '"This" jarangli /ð/ tovushiga ega.' },
          { id: 'q2-3', type: 'single', prompt: 'Which word contains a silent letter?', options: ['Cat', 'Dog', 'Knife', 'Pen'], correctAnswer: 2, points: 10, explanation: '"Knife" so\'zida "k" harfi o\'qilmaydi.' },
          { id: 'q2-4', type: 'single', prompt: 'Which word has the long /uː/ sound?', options: ['Book', 'Look', 'Food', 'Foot'], correctAnswer: 2, points: 10, explanation: '"Food" so\'zida cho\'ziq /uː/ tovushi bor.' },
          { id: 'q2-5', type: 'fill_blank', prompt: 'Complete: To say /w/ properly, round your ___ (lips / ears).', correctAnswer: 'lips', points: 10, explanation: '/w/ tovushida lablar yumaloqlanadi.' },
          { id: 'q2-6', type: 'single', prompt: 'Which word means a boat or vessel on water?', options: ['Sheep', 'Ship', 'Chip', 'Shop'], correctAnswer: 1, points: 10, explanation: '"Ship" kema degani.' },
          { id: 'q2-7', type: 'single', prompt: 'Which word has the voiceless /θ/ sound?', options: ['Mother', 'Father', 'Brother', 'Thank'], correctAnswer: 3, points: 10, explanation: '"Thank" so\'zida jarangsiz /θ/ tovushi bor.' },
          { id: 'q2-8', type: 'single', prompt: 'In English, how does word stress affect vowels?', options: ['Stressed vowels are clearer and louder', 'Unstressed vowels are louder', 'All vowels sound the same', 'Vowels disappear entirely'], correctAnswer: 0, points: 10, explanation: 'Urg\'uli unlilar balandroq, cho\'ziqroq va aniqroq aytiladi.' },
          { id: 'q2-9', type: 'fill_blank', prompt: 'Type the missing word: "Practice makes ___."', correctAnswer: 'perfect', points: 10, explanation: 'Mashhur maqol: "Practice makes perfect."' },
          { id: 'q2-10', type: 'single', prompt: 'Which of the following rhymes with "blue"?', options: ['Two', 'Blow', 'Low', 'No'], correctAnswer: 0, points: 10, explanation: '"Blue" va "Two" ikkalasi ham /uː/ bilan tugaydi.' }
        ]
      },
      homework: {
        id: 'hw-a1-2',
        title: 'Pronunciation Audio Recording & Minimal Pairs Table',
        instructions: '1. "Ship/Sheep", "Think/This", "West/Vest" juftliklaridagi farqlarni o\'zbek tilida 1 jumlada yozib bering.\n2. Telefoningizda ushbu 6 ta so\'zni talaffuz qilib, audioni platformaga yuklang.\n3. Kundalik hayotda eshitgan 3 ta inglizcha so\'zning to\'g\'ri talaffuzini lug\'atdan tekshirib yozing.',
        dueDateOffsetDays: 3,
        tasks: [
          'Submit written explanation of 3 minimal pairs',
          'Record and upload your audio pronouncing the pairs',
          'Document 3 newly learned pronounced words'
        ],
        allowFileUpload: true,
        allowAudioUpload: true
      }
    },

    // LESSON 3: Greetings and Introductions
    {
      id: 'les-a1-3',
      order: 3,
      moduleId: 'mod-a1-1',
      moduleTitle: 'MODUL 1. FIRST STEPS',
      level: 'A1',
      title: '3. Greetings and Introductions (Salomlashish va Tanishtirish)',
      description: 'Rasmiy va norasmiy salomlashuvlar (Formal & Informal Greetings), xayrlashish usullari, o\'zini va boshqalarni tanishtirish hamda xushmuomala suhbat iboralari.',
      objectives: [
        'Kunning turli vaqtlariga mos rasmiy salomlashishlarni erkin qo\'llash (Good morning, Good afternoon, Good evening)',
        'Do\'stona va norasmiy salomlashishlarni o\'rganish (Hi, Hello, How are you doing?)',
        'O\'zini boshqalarga samimiy tanishtirish (My name is..., I am from...)',
        'Boshqa insonni uchinchi shaxsga tanishtirish qoidasini bilish (This is my colleague, Jasur)'
      ],
      learningOutcomes: [
        'Xalqaro muhitda birinchi suhbatni ishonch bilan boshlay olasiz',
        'Rasmiy (ish, konferensiya) va norasmiy (do\'stlar) vaziyatlarga mos iboralarni to\'g\'ri tanlaysiz',
        'Suhbat yakunida xushmuomala xayrlashishni (Have a nice day, See you soon) bilasiz'
      ],
      estimatedMinutes: 45,
      videoLesson: {
        title: 'How to Greet People and Introduce Yourself Naturally in English',
        videoUrl: 'https://www.youtube.com/embed/5U_7Kj0bYjA',
        durationMinutes: 9,
        explanationUz: 'Ushbu videoda kundalik hayotdagi 3 ta real vaziyat ko\'rsatiladi: ofisdagi rasmiy salomlashish, ko\'chadagi do\'stona uchrashuv va yangi odam bilan tanishuv.',
        transcriptEn: 'Hello! When meeting someone for the first time, smile and say: "Hello, my name is Sarah. Pleased to meet you." In the morning until 12 PM say "Good morning". From 12 PM until 5 PM say "Good afternoon", and after 5 PM say "Good evening". Let us practice!',
        subtitlesEn: 'Good morning / Good afternoon / Good evening / Pleased to meet you.',
        questions: [
          { id: 'vq3-1', question: 'What do you say when meeting someone in the morning before 12:00 PM?', options: ['Good afternoon', 'Good night', 'Good morning', 'Good evening'], correctIndex: 2, explanation: 'Ertalab soat 12:00 gacha "Good morning" aytiladi.' },
          { id: 'vq3-2', question: 'What does "Good night" usually mean?', options: ['Hello in the evening', 'Goodbye before going to sleep', 'Nice to meet you', 'How are you'], correctIndex: 1, explanation: '"Good night" salomlashish emas, kechasi uxlashga yotish oldidan yoki ketayotganda xayrlashish iborasidir.' }
        ]
      },
      detailedTheory: {
        summaryUz: 'Ingliz madaniyatida salomlashish va tanishuv suhbatning eng muhim qismidir. To\'g\'ri tanlangan salomlashish suhbatdoshda darhol ijobiy taassurot qoldiradi.',
        rules: [
          {
            title: '1. Rasmiy Salomlashuvlar (Formal Greetings)',
            rule: 'Vaqtga qarab quyidagi iboralar ishlatiladi:',
            formula: 'Morning (06:00-12:00): Good morning | Afternoon (12:00-17:00): Good afternoon | Evening (17:00+): Good evening',
            explanationUz: 'Rasmiy vaziyatlarda (ishxonada, darsda, intervyuda) "Hi" yoki "Hey" o\'rniga ushbu iboralar qo\'llaniladi.',
            commonMistakes: [
              '"Good night" ni salomlashish deb o\'ylash! Kechqurun uchrashganda "Good evening" aytiladi. "Good night" esa faqat ketayotganda yoki uxlashga ketayotganda "Xayrli tun" ma\'nosida aytiladi.'
            ]
          },
          {
            title: '2. Tanishuv Iboralari (Introductions)',
            rule: 'O\'zini tanishtirish va boshqalarni tanishtirish shakllari.',
            formula: 'Self: "My name is [Name]" or "I am [Name]" | Others: "This is [Name]"',
            explanationUz: 'Boshqa odamni tanishtirganda "He is my friend" emas, balki "This is my friend, Jasur" deyiladi.',
            commonMistakes: ['Xato: "He is Jasur" tanishtirishda emas, ta\'riflashda ishlatiladi. Tanishuv paytida "This is..." ishlatiladi.']
          },
          {
            title: '3. Hol-Ahvol So\'rash va Javob Berish',
            rule: '"How are you?" iborasiga madaniy to\'g\'ri javob berish.',
            formula: 'Question: "How are you?" -> Answer: "I am fine, thank you! And you?"',
            explanationUz: 'Ingliz tilida bu ko\'pincha shunchaki xushmuomalalik belgisi bo\'lgani uchun juda uzun muammolarni aytib ketish o\'rniga ijobiy javob beriladi: "Very well, thank you", "I\'m great".'
          }
        ]
      },
      explanation: `Salomlashish va tanishtirish kundalik muloqotning birinchi kalitidir.

**1. Rasmiy salomlashuvlar:**
- Good morning! (Xayrli tong! — 12:00 gacha)
- Good afternoon! (Xayrli kun! — 12:00 dan 17:00 gacha)
- Good evening! (Xayrli kech! — 17:00 dan keyin)
- Pleased to meet you. / Nice to meet you. (Siz bilan tanishganimdan mamnunman.)

**2. Norasmiy salomlashuvlar:**
- Hello! / Hi! (Salom!)
- How are you? / How are you doing? (Qandaysiz? Ishlar qalay?)
- How is it going? (Ishlar qalay ketmoqda?)

**3. Xayrlashishlar (Goodbyes):**
- Goodbye! / Bye! (Xayr!)
- See you later! (Keyinroq ko'rishguncha!)
- See you tomorrow! (Ertaga ko'rishguncha!)
- Have a nice day! (Kuningiz xayrli o'tsin!)
- Good night! (Xayrli tun! — faqat uxlashga ketayotganda)`,
      grammarRules: [
        {
          rule: 'Tanishtirish iboralari formulasi',
          formula: 'My name is + [Ism] | I am + [Ism] | This is + [Do\'stingiz ismi]',
          explanationUz: 'O\'zingizni aytganda "My name is...", yonidagi sherigingizni tanishtirganda esa "This is..." deyiladi.',
          examples: [
            { english: 'Hello, my name is Malika.', uzbek: 'Salom, mening ismim Malika.' },
            { english: 'Akmal, this is my colleague, Dilshod.', uzbek: 'Akmal, bu mening hamkasbim Dilshod.' }
          ]
        }
      ],
      examples: [
        { title: 'Rasmiy uchrashuv', english: 'Good morning, Professor Higgins! — Good morning, Anora!', uzbek: 'Xayrli tong, professor Xiggins! — Xayrli tong, Anora!', note: 'Unvon va familiya bilan murojaat qilingan.' },
        { title: 'Do\'stona salomlashish', english: 'Hi Alex! How is it going? — Pretty good, thanks! How about you?', uzbek: 'Salom Aleks! Qalaysan? — Juda yaxshi, rahmat! O\'zingdachi?', note: 'Kundalik norasmiy do\'stona ohang.' },
        { title: 'Birinchi marta tanishuv', english: 'Nice to meet you, Mr. Brown. — Pleased to meet you too.', uzbek: 'Siz bilan tanishganimdan xursandman, janob Braun. — Men ham juda mamnunman.', note: 'Birinchi uchrashuvdagi odobli ibora.' },
        { title: 'Hamkasbni tanishtirish', english: 'Elena, this is my business partner, Aziz.', uzbek: 'Elena, bu mening biznes hamkorig\'im Aziz.', note: '"This is" iborasi tanishtirishda qo\'llanilgan.' },
        { title: 'Qayerdan ekanlikni aytish', english: 'Where are you from? — I am from Uzbekistan.', uzbek: 'Siz qayerdansiz? — Men O\'zbekistondanman.', note: 'Tanishuvdan keyingi eng keng tarqalgan savol.' },
        { title: 'Shaharni qo\'shib aytish', english: 'I am from Tashkent, the capital city of Uzbekistan.', uzbek: 'Men Toshkentdanman, O\'zbekiston poytaxtidan.', note: 'Tushuntiruvchi qo\'shimcha ma\'lumot.' },
        { title: 'Kechki salomlashish', english: 'Good evening, ladies and gentlemen!', uzbek: 'Xayrli kech, xonimlar va janoblar!', note: 'Tadbir yoki kechki uchrashuvdagi rasmiy boshlanish.' },
        { title: 'Xayrlashish va tilak', english: 'Have a wonderful weekend! — Thank you, same to you!', uzbek: 'Dam olish kunlaringiz ajoyib o\'tsin! — Rahmat, sizga ham!', note: '"Same to you" — sizga ham shuni tilayman.' },
        { title: 'Keyinroq ko\'rishish', english: 'I have to go now. See you soon! — Bye, take care!', uzbek: 'Hozir ketishim kerak. Tez orada ko\'rishguncha! — Xayr, o\'zingni ehtiyot qil!', note: '"Take care" — o\'zingni asra/ehtiyot qil.' },
        { title: 'Uzr so\'rash bilan suhbat boshlash', english: 'Excuse me, are you Mr. Anderson? — Yes, that is me.', uzbek: 'Kechirasiz, siz janob Andersonsizmi? — Ha, bu menman.', note: '"Excuse me" — notanish kishiga murojaat boshlanishi.' }
      ],
      vocabulary: [
        { id: 'v3-1', word: 'Greeting', phonetic: '/ˈɡriːtɪŋ/', partOfSpeech: 'noun', meaningUz: 'Salomlashish, salom', definitionEn: 'A polite word or sign of welcome.', exampleSentence: 'A warm greeting makes people smile.' },
        { id: 'v3-2', word: 'Introduction', phonetic: '/ˌɪntrəˈdʌkʃn/', partOfSpeech: 'noun', meaningUz: 'Tanishtirish, tanishuv', definitionEn: 'The formal presentation of one person to another.', exampleSentence: 'Allow me to make a quick introduction.' },
        { id: 'v3-3', word: 'Good morning', phonetic: '/ɡʊd ˈmɔːnɪŋ/', partOfSpeech: 'phrase', meaningUz: 'Xayrli tong (12:00 gacha)', definitionEn: 'Used to express good wishes on meeting in the morning.', exampleSentence: 'Good morning, class!' },
        { id: 'v3-4', word: 'Good afternoon', phonetic: '/ɡʊd ˌɑːftəˈnuːn/', partOfSpeech: 'phrase', meaningUz: 'Xayrli kun (12:00-17:00)', definitionEn: 'Used to express good wishes on meeting in the afternoon.', exampleSentence: 'Good afternoon, sir!' },
        { id: 'v3-5', word: 'Good evening', phonetic: '/ɡʊd ˈiːvnɪŋ/', partOfSpeech: 'phrase', meaningUz: 'Xayrli kech (17:00 dan keyin)', definitionEn: 'Used to express good wishes on meeting in the evening.', exampleSentence: 'Good evening everyone, welcome to our event.' },
        { id: 'v3-6', word: 'Good night', phonetic: '/ɡʊd ˈnaɪt/', partOfSpeech: 'phrase', meaningUz: 'Xayrli tun (uyquga ketganda)', definitionEn: 'Used to express good wishes in the late evening or before sleep.', exampleSentence: 'Good night, sleep well!' },
        { id: 'v3-7', word: 'Hello', phonetic: '/həˈləʊ/', partOfSpeech: 'exclamation', meaningUz: 'Salom, assalomu alaykum', definitionEn: 'Used as a greeting or to begin a telephone conversation.', exampleSentence: 'Hello! How are you today?' },
        { id: 'v3-8', word: 'Hi', phonetic: '/haɪ/', partOfSpeech: 'exclamation', meaningUz: 'Salom (norasmiy)', definitionEn: 'An informal, friendly greeting.', exampleSentence: 'Hi guys, nice to see you!' },
        { id: 'v3-9', word: 'Goodbye', phonetic: '/ˌɡʊdˈbaɪ/', partOfSpeech: 'exclamation', meaningUz: 'Xayr, salomat bo\'ling', definitionEn: 'Used to express good wishes when parting.', exampleSentence: 'Goodbye, see you on Wednesday.' },
        { id: 'v3-10', word: 'Bye', phonetic: '/baɪ/', partOfSpeech: 'exclamation', meaningUz: 'Xayr (qisqa)', definitionEn: 'Informal short form of goodbye.', exampleSentence: 'Bye, take care!' },
        { id: 'v3-11', word: 'Pleased to meet you', phonetic: '/pliːzd tə miːt juː/', partOfSpeech: 'phrase', meaningUz: 'Tanishganimdan juda mamnunman', definitionEn: 'Polite phrase said upon being introduced to someone.', exampleSentence: 'Pleased to meet you, Dr. Watson.' },
        { id: 'v3-12', word: 'Nice to meet you', phonetic: '/naɪs tə miːt juː/', partOfSpeech: 'phrase', meaningUz: 'Tanishganimdan xursandman', definitionEn: 'A polite expression used upon meeting someone for the first time.', exampleSentence: 'Nice to meet you too!' },
        { id: 'v3-13', word: 'How are you?', phonetic: '/haʊ ɑː juː/', partOfSpeech: 'phrase', meaningUz: 'Qandaysiz? Ahvolingiz qalay?', definitionEn: 'A standard polite inquiry about someone\'s well-being.', exampleSentence: 'Hello Bob! How are you doing?' },
        { id: 'v3-14', word: 'Fine', phonetic: '/faɪn/', partOfSpeech: 'adjective', meaningUz: 'Yaxshi, joyida', definitionEn: 'In a satisfactory or healthy state.', exampleSentence: 'I am fine, thank you.' },
        { id: 'v3-15', word: 'Thank you', phonetic: '/ˈθæŋk juː/', partOfSpeech: 'phrase', meaningUz: 'Rahmat, tashakkur', definitionEn: 'Polite expression of gratitude.', exampleSentence: 'Thank you very much for your help.' },
        { id: 'v3-16', word: 'Thanks', phonetic: '/θæŋks/', partOfSpeech: 'exclamation', meaningUz: 'Rahmat (norasmiy)', definitionEn: 'Informal expression of gratitude.', exampleSentence: 'Thanks a lot, my friend!' },
        { id: 'v3-17', word: 'Welcome', phonetic: '/ˈwelkəm/', partOfSpeech: 'exclamation/verb', meaningUz: 'Xush kelibsiz; arzimaydi', definitionEn: 'Greet someone arriving in a glad and polite manner.', exampleSentence: 'Welcome to Uzbekistan!' },
        { id: 'v3-18', word: 'Colleague', phonetic: '/ˈkɒliːɡ/', partOfSpeech: 'noun', meaningUz: 'Hamkasb', definitionEn: 'A person with whom one works in a profession or business.', exampleSentence: 'This is my colleague, Nigora.' },
        { id: 'v3-19', word: 'Friend', phonetic: '/frend/', partOfSpeech: 'noun', meaningUz: 'Do\'st, o\'rtoq', definitionEn: 'A person whom one knows and with whom one has a bond of affection.', exampleSentence: 'Jasur is my best friend from childhood.' },
        { id: 'v3-20', word: 'See you', phonetic: '/siː juː/', partOfSpeech: 'phrase', meaningUz: 'Ko\'rishguncha', definitionEn: 'An informal expression said upon parting.', exampleSentence: 'See you tomorrow at school!' }
      ],
      listeningActivity: {
        id: 'list-a1-3',
        title: 'Dialogue: First Day at the International University',
        audioScript: [
          { speaker: 'Malika', text: 'Good morning! Is this the registration room for the English department?' },
          { speaker: 'David', text: 'Good morning! Yes, it is. Welcome! My name is David.' },
          { speaker: 'Malika', text: 'Pleased to meet you, David. I am Malika from Samarkand.' },
          { speaker: 'David', text: 'Pleased to meet you too, Malika! How are you doing today?' },
          { speaker: 'Malika', text: 'I am doing great, thank you! I am very excited to start this course.' },
          { speaker: 'David', text: 'Wonderful. Let me introduce you to our teacher, Mr. Akmal. Akmal, this is Malika.' }
        ],
        translationUz: 'Xalqaro universitetning ro\'yxatga olish xonasidagi samimiy tanishuv suhbati.',
        questions: [
          { id: 'lq3-1', question: 'Where is Malika from?', options: ['London', 'Samarkand', 'Bukhara', 'Tokyo'], correctIndex: 1, explanation: 'Malika aytadi: "I am Malika from Samarkand".' },
          { id: 'lq3-2', question: 'What time of day is this conversation taking place?', options: ['In the morning', 'In the afternoon', 'In the evening', 'Late at night'], correctIndex: 0, explanation: 'Ular "Good morning" deb boshladilar.' },
          { id: 'lq3-3', question: 'How does David introduce the teacher to Malika?', options: ['"He is Akmal"', '"This is Malika... and this is our teacher, Mr. Akmal"', '"You are teacher"', '"No introduction"'], correctIndex: 1, explanation: 'David tanishtiradi: "Let me introduce you to our teacher, Mr. Akmal. Akmal, this is Malika."' }
        ]
      },
      readingActivity: {
        id: 'read-a1-3',
        title: 'Meeting New Friends in Global Environments',
        level: 'A1',
        wordCount: 125,
        passage: `Meeting new people is one of the most exciting parts of learning English. In many countries, people greet each other with a warm smile and a handshake. When meeting someone for the first time, it is common to say: "Hello, my name is Alex. Nice to meet you."

If you meet in the morning, saying "Good morning" shows respect. In the afternoon, you can say "Good afternoon", and after sunset, you can say "Good evening". Learning to ask "How are you?" and answering "I am doing well, thank you" makes your conversation friendly and polite. Remember, a smile is an international language understood by everyone.`,
        uzbekTranslation: `Yangi odamlar bilan uchrashish ingliz tilini o'rganishning eng hayajonli qismlaridan biridir. Ko'plab mamlakatlarda odamlar bir-birlari bilan samimiy tabassum va qo'l berib ko'rishish orqali salomlashadilar. Kimdir bilan birinchi marta uchrashganda: "Salom, mening ismim Aleks. Tanishganimdan xursandman" deb aytish odat tusiga kirgan.

Agar ertalab uchrashsangiz, "Good morning" deyish hurmatni bildiradi. Tushdan keyin "Good afternoon", quyosh botgandan keyin esa "Good evening" deb aytishingiz mumkin. "Ahvolingiz qalay?" deb so'rashni va "Yaxshiman, rahmat" deb javob berishni o'rganish suhbatingizni do'stona va xushmuomala qiladi. Unutmang, tabassum — har bir inson tushunadigan xalqaro tildir.`,
        footnotes: [
          { term: 'handshake', definition: 'qo\'l berib ko\'rishish' },
          { term: 'respect', definition: 'hurmat, ehtirom' }
        ],
        questions: [
          { id: 'rq3-1', question: 'What shows respect when meeting someone in the morning?', options: ['Saying "Goodbye"', 'Saying "Good morning"', 'Saying "Good night"', 'Not speaking'], correctIndex: 1, explanation: 'Matnda: "saying Good morning shows respect".' },
          { id: 'rq3-2', question: 'What is described as an international language understood by everyone?', options: ['A computer', 'A smile', 'A book', 'A watch'], correctIndex: 1, explanation: 'Matn oxirida: "a smile is an international language".' }
        ],
        trueFalseQuestions: [
          { question: '"Good evening" is used after sunset.', isTrue: true, explanation: 'Quyosh botgach (kechqurun) "Good evening" aytiladi.' },
          { question: 'A handshake and smile are common ways to greet people.', isTrue: true, explanation: 'Matnda shunday ta\'riflangan.' }
        ]
      },
      speakingTask: {
        id: 'sp-a1-3',
        topic: 'Introduce Yourself to the Class',
        prompt: 'Mikrofonni yoqing va 45-60 soniya davomida o\'zingizni tanishtiring:\n1. Vaqtga mos salomlashing (Good morning / Good afternoon).\n2. Ism va familiyangizni ayting.\n3. Qayerdan ekanligingizni ayting.\n4. Tanishganingizdan xursand ekanligingizni bildiring (Nice to meet you all).\n5. Xayrlashing (Have a wonderful day).',
        prepTimeSeconds: 30,
        speakTimeSeconds: 60,
        criteria: [
          'Tabiiy va samimiy intonatsiya',
          'Vaqtga mos salomlashish so\'zini to\'g\'ri qo\'llash',
          '"Nice to meet you" iborasini ravon aytish'
        ],
        sampleAnswerText: 'Good morning, dear teacher and classmates! My name is Bekzod Rahimov. I am from Tashkent, Uzbekistan. I am very pleased to meet you all and learn English together. Have a great day everyone!'
      },
      writingTask: {
        id: 'w-a1-3',
        title: 'Writing a Polite Introduction Email/Message',
        prompt: 'Yangi ingliz tili o\'qituvchingizga (Mr. Smith) qisqa tanishtiruv xati yozing:\n- Rasmiy salomlashing (Good morning, Mr. Smith)\n- O\'z ismingiz va yashash shahringizni yozing\n- Kursga yozilganingizdan mamnun ekanligingizni bildiring\n- Xayrlashuv iborasi bilan yakunlang (Best regards, [Ismingiz])',
        minWords: 30,
        maxWords: 80,
        sampleAnswer: 'Dear Mr. Smith,\n\nGood morning! My name is Malika Karimova and I am a new student from Samarkand, Uzbekistan. I am very pleased to join your Beginner A1 English course. I look forward to learning with you.\n\nBest regards,\nMalika Karimova',
        rubric: {
          taskAchievement: 'Rasmiy xat strukturasi to\'liq bajarilgan',
          coherence: 'Mantiqiy paragraflar va xushmuomala ton',
          lexicalResource: 'Mavzuga xos salomlashuv va tanishuv so\'zlari',
          grammaticalAccuracy: 'To\'g\'ri bosh harflar va punktuatsiya'
        }
      },
      interactiveExercises: [
        { id: 'ex3-1', type: 'multiple_choice', prompt: 'It is 09:30 in the morning. How should you formally greet your boss?', options: ['Good afternoon!', 'Good morning!', 'Good night!', 'Hey buddy!'], correctAnswer: 1, explanation: 'Ertalab soat 09:30 da "Good morning!" deyiladi.' },
        { id: 'ex3-2', type: 'multiple_choice', prompt: 'You meet someone for the first time. What do you politely say?', options: ['How old are you?', 'Nice to meet you.', 'Give me money.', 'Good night.'], correctAnswer: 1, explanation: 'Birinchi tanishuvda "Nice to meet you" aytiladi.' },
        { id: 'ex3-3', type: 'multiple_choice', prompt: 'How do you reply to "Nice to meet you!"?', options: ['Nice to meet you too!', 'I don\'t know.', 'No, thank you.', 'See you yesterday.'], correctAnswer: 0, explanation: 'Javob: "Nice to meet you too!"' },
        { id: 'ex3-4', type: 'multiple_choice', prompt: 'How do you introduce your friend Jasur to Elena?', options: ['He is Jasur.', 'This is my friend, Jasur.', 'You are Jasur.', 'I am Jasur.'], correctAnswer: 1, explanation: 'Tanishuvda: "This is my friend, Jasur."' },
        { id: 'ex3-5', type: 'fill_blank', prompt: 'Complete: "How ___ you doing today?" (am / is / are)', correctAnswer: 'are', explanation: '"You" bilan "are" ishlatiladi: "How are you doing today?"' },
        { id: 'ex3-6', type: 'fill_blank', prompt: 'Complete the farewell: "Have a nice ___! — Thank you, you too!" (day / yesterday)', correctAnswer: 'day', explanation: '"Have a nice day!" — Kuningiz xayrli o\'tsin.' },
        { id: 'ex3-7', type: 'true_false', prompt: 'True or False: "Good night" is used as a greeting when arriving at a party at 7 PM.', correctAnswer: false, explanation: '"Good night" ketayotganda xayrlashuv uchun ishlatiladi, kelganda "Good evening" deyiladi.' },
        { id: 'ex3-8', type: 'true_false', prompt: 'True or False: "Pleased to meet you" is a polite and formal phrase.', correctAnswer: true, explanation: '"Pleased to meet you" juda xushmuomala va rasmiy iboradir.' },
        { id: 'ex3-9', type: 'matching', prompt: 'Match time with correct greeting:', matchingPairs: [{ left: '09:00 AM', right: 'Good morning' }, { left: '02:00 PM', right: 'Good afternoon' }, { left: '07:00 PM', right: 'Good evening' }], correctAnswer: true, explanation: 'Vaqtlarga mos salomlashuvlar.' },
        { id: 'ex3-10', type: 'translation', prompt: '"Siz bilan tanishganimdan mamnunman" iborasi:', options: ['Pleased to meet you.', 'I know you.', 'Where are you?', 'Who are you?'], correctAnswer: 0, explanation: '"Pleased to meet you" to\'g\'ri tarjima.' },
        { id: 'ex3-11', type: 'sentence_building', prompt: 'Order words to form an introduction:', words: ['is', 'name', 'My', 'Dilshod.', 'hello,', 'Hello,', 'is'], correctAnswer: 'Hello, my name is Dilshod.', explanation: 'To\'g\'ri gap: "Hello, my name is Dilshod."' },
        { id: 'ex3-12', type: 'correct_mistake', prompt: 'Fix mistake: "This are my colleague Sarah."', options: ['This is my colleague Sarah.', 'These is my colleague Sarah.', 'He are my colleague Sarah.', 'She are my colleague Sarah.'], correctAnswer: 0, explanation: 'Birlikda: "This is my colleague Sarah."' },
        { id: 'ex3-13', type: 'complete_dialogue', prompt: 'A: "How are you?" — B: "___"', options: ['I am fine, thank you. And you?', 'My name is John.', 'I live in London.', 'I am 20 years old.'], correctAnswer: 0, explanation: 'Hol-ahvol so\'ralganda: "I am fine, thank you. And you?"' },
        { id: 'ex3-14', type: 'multiple_choice', prompt: 'What is a friendly goodbye to a classmate you will see tomorrow?', options: ['See you tomorrow!', 'Good morning!', 'Hello!', 'Welcome!'], correctAnswer: 0, explanation: '"See you tomorrow!" — Ertaga ko\'rishguncha.' },
        { id: 'ex3-15', type: 'multiple_choice', prompt: 'What does "Welcome to Tashkent" mean in Uzbek?', options: ['Toshkentga xush kelibsiz', 'Toshkent qayerda', 'Toshkentda yashaysizmi', 'Toshkent katta shahar'], correctAnswer: 0, explanation: '"Welcome to Tashkent" — Toshkentga xush kelibsiz.' }
      ],
      gamification: {
        xp: 120,
        badgeName: 'Social Diplomat',
        badgeIcon: '🤝',
        achievementDescription: 'Salomlashish, tanishish va xushmuomala xayrlashuvlarni to\'liq egalladi!'
      },
      finalQuiz: {
        id: 'qz-a1-3',
        title: 'Lesson 3 Mastery Quiz: Greetings & Introductions',
        passingScore: 80,
        questions: [
          { id: 'q3-1', type: 'single', prompt: 'Which greeting is appropriate at 3:00 PM?', options: ['Good morning', 'Good afternoon', 'Good evening', 'Good night'], correctAnswer: 1, points: 10, explanation: 'Tushdan keyin soat 15:00 da "Good afternoon" aytiladi.' },
          { id: 'q3-2', type: 'single', prompt: 'How do you introduce someone else to a third person?', options: ['This is [Name]', 'I am [Name]', 'You are [Name]', 'Who is [Name]'], correctAnswer: 0, points: 10, explanation: 'Birovni tanishtirishda "This is..." ishlatiladi.' },
          { id: 'q3-3', type: 'single', prompt: 'Complete: "Nice to meet you!" — "Nice to meet you ___!"', options: ['too', 'two', 'to', 'so'], correctAnswer: 0, points: 10, explanation: '"too" (ham) deb javob qaytariladi.' },
          { id: 'q3-4', type: 'single', prompt: 'When should you say "Good night"?', options: ['When meeting someone in the morning', 'When meeting someone in the afternoon', 'When saying goodbye at bedtime', 'When entering an office'], correctAnswer: 2, points: 10, explanation: 'Uxlashga yotish oldidan xayrlashganda "Good night" aytiladi.' },
          { id: 'q3-5', type: 'fill_blank', prompt: 'Fill in the blank: "My ___ is Akmal." (name / age)', correctAnswer: 'name', points: 10, explanation: '"My name is Akmal" — mening ismim Akmal.' },
          { id: 'q3-6', type: 'single', prompt: 'Which of the following is informal?', options: ['Good morning, Mr. President.', 'Hi, what\'s up?', 'Pleased to make your acquaintance.', 'Good afternoon, Madam.'], correctAnswer: 1, points: 10, explanation: '"Hi, what\'s up?" norasmiy do\'stona ibora.' },
          { id: 'q3-7', type: 'single', prompt: 'How do you politely reply to "Thank you"?', options: ['You are welcome.', 'Never mind.', 'I am fine.', 'Goodbye.'], correctAnswer: 0, points: 10, explanation: '"Rahmat" ga javoban: "You are welcome" (Arzimaydi).' },
          { id: 'q3-8', type: 'single', prompt: 'What does "See you later" mean?', options: ['Kecha ko\'rdim', 'Keyinroq ko\'rishguncha', 'Hech qachon ko\'rmayman', 'Ertaga ertalab'], correctAnswer: 1, points: 10, explanation: '"See you later" — Keyinroq ko\'rishguncha.' },
          { id: 'q3-9', type: 'fill_blank', prompt: 'Complete: "Where are you ___? — I am from Uzbekistan."', correctAnswer: 'from', points: 10, explanation: '"Where are you from?" — Qayerdansiz?' },
          { id: 'q3-10', type: 'single', prompt: 'If someone asks "How are you?", what is a good reply?', options: ['I am doing great, thanks!', 'I have two brothers.', 'At home.', 'Yes, I do.'], correctAnswer: 0, points: 10, explanation: 'Hol-ahvolga javob: "I am doing great, thanks!"' }
        ]
      },
      homework: {
        id: 'hw-a1-3',
        title: 'Greetings & Introduction Scenario Dialogue',
        instructions: '1. O\'zingiz va chet ellik talaba o\'rtasidagi 6 jumlali tanishuv dialogini ingliz tilida yozing.\n2. Dialogda salomlashish, ismlarni aytish, shahar/mamlakatni aytish va xushmuomala xayrlashish qatnashsin.\n3. Ushbu dialogni ovoz chiqarib o\'qib, audiosini biriktiring.',
        dueDateOffsetDays: 3,
        tasks: [
          'Write a 6-line introduction dialogue',
          'Include greetings, hometown, and polite farewell',
          'Record and upload your audio dialogue'
        ],
        allowFileUpload: true,
        allowAudioUpload: true
      }
    },

    // LESSON 4: Numbers, Age and Phone Numbers
    {
      id: 'les-a1-4',
      order: 4,
      moduleId: 'mod-a1-1',
      moduleTitle: 'MODUL 1. FIRST STEPS',
      level: 'A1',
      title: '4. Numbers, Age and Phone Numbers (Sonlar, Yosh va Telefon Raqamlari)',
      description: 'Ingliz tilida sanoq sonlar (0 dan 100 gacha), yoshni so\'rash va to\'g\'ri aytish ("I am 20 years old"), telefon raqamlari talaffuzi va kundalik raqamli ma\'lumotlar.',
      objectives: [
        '0 dan 100 gacha bo\'lgan barcha sonlarni to\'g\'ri yozish va talaffuz qilish',
        '-teen (13-19) va -ty (20, 30...90) sonlari orasidagi nozik farqni o\'zlashtirish (thirteen vs thirty)',
        'Yosh so\'rash va to\'g\'ri aytish ("How old are you?" -> "I am 22 years old")',
        'Telefon raqamlarini xalqaro standartda (raqamma-raqam, 0 = "oh" yoki "zero") aytish va tushunish'
      ],
      learningOutcomes: [
        'Do\'konlarda narxlarni, hisob-kitob va xonalar raqamini adashmay aytasiz',
        'Yosh aytganda "I have 20 years" xatosini qilmaysiz (inglizcha "I am 20 years old")',
        'Telefon raqamingizni ingliz tilida erkin aytib bera olasiz va boshqalarnikini eshitib yoza olasiz'
      ],
      estimatedMinutes: 50,
      videoLesson: {
        title: 'Mastering Numbers 0 to 100, Age and Phone Numbers in English',
        videoUrl: 'https://www.youtube.com/embed/D0Ajq682yrA',
        durationMinutes: 10,
        explanationUz: 'Ushbu dars videosida 0 dan 100 gacha bo\'lgan sonlar, ayniqsa 14 (fourteen) va 40 (forty) kabi chalkash sonlarning urg\'u farqi amalda tushuntiriladi.',
        transcriptEn: 'Welcome back! Today we count from zero to one hundred. Notice the stress pattern: fourTEEN ends high, while FORty ends low. To say your age: "I am twenty-five years old." For telephone numbers, say each digit individually: 9-9-8-9-0... Let us practice!',
        subtitlesEn: 'Numbers 0-100 / Age: I am ... years old / Phone: digit by digit.',
        questions: [
          { id: 'vq4-1', question: 'How do you say your age correctly in English?', options: ['I have 20 years', 'I am 20 years old', 'My age has 20', 'I got 20 years'], correctIndex: 1, explanation: 'Ingliz tilida yosh "I am ... years old" yoki qisqacha "I am 20" shaklida aytiladi.' },
          { id: 'vq4-2', question: 'Where is the stress on teen numbers like "fifteen"?', options: ['On the first syllable: FIF-teen', 'On the second syllable: fif-TEEN', 'No stress', 'Depends on day'], correctIndex: 1, explanation: '13-19 sonlarida urg\'u -TEEN qo\'shimchasiga tushadi (fif-TEEN).' }
        ]
      },
      detailedTheory: {
        summaryUz: 'Sonlar kundalik hayotning har bir jabhasi: narxlar, vaqt, yosh, telefon, sana va parollarda uchraydi. Ularni to\'g\'ri talaffuz qilish va eshitib ilg\'ay olish A1 darajadagi eng muhim amaliy ko\'nikmadir.',
        rules: [
          {
            title: '1. Sanoq Sonlar Guruhlari (0 dan 100 gacha)',
            rule: '0-12 alohida so\'zlar, 13-19 "-teen" bilan, 20-90 "-ty" bilan yasaladi.',
            formula: '0: zero | 1-12: one, two, three, four, five, six, seven, eight, nine, ten, eleven, twelve | 13-19: thirteen, fourteen... | 20, 30..90: twenty, thirty, forty, fifty... | 100: one hundred',
            explanationUz: 'Diqqat: "four" (4) "u" bilan yoziladi, lekin "forty" (40) da "u" tushib qoladi! "thirteen" (13) va "thirty" (30) so\'zlarining bosh qismi o\'xshash bo\'lsa-da, urg\'usi farq qiladi.',
            commonMistakes: [
              'Xato: fourty -> To\'g\'ri: forty (40 da u harfi yo\'q!)',
              'Fourteen (14) urg\'usi orqada (four-TEEN), Forty (40) urg\'usi oldinda (FOR-ty).'
            ]
          },
          {
            title: '2. Yoshni Aytish Qoidasi (Saying Age)',
            rule: 'Ingliz tilida yosh aytishda "have" (ega bo\'lmoq) fe\'li ISHLATILMAYDI! "To be" fe\'li qo\'llaniladi.',
            formula: 'Subject + am/is/are + [Number] + (years old)',
            explanationUz: 'To\'g\'ri: "I am 20 years old" yoki "I am 20".\nQo\'pol xato: "I have 20 years" (bu fransuz yoki rus tilidan so\'zma-so\'z noto\'g\'ri tarjima).',
            commonMistakes: [
              'Xato: I have 25 years. (To\'g\'ri: I am 25 years old)',
              'Xato: He is 30 year old. (To\'g\'ri: He is 30 years old — ko\'plikda "years")'
            ]
          },
          {
            title: '3. Telefon Raqamlarini Aytish (Phone Numbers)',
            rule: 'Telefon raqamlari bittama-bitta raqam aytiladi, 0 raqami "oh" /əʊ/ yoki "zero" deyiladi.',
            formula: '+998 90 123 45 67 -> plus nine nine eight, nine zero, one two three, four five, six seven',
            explanationUz: 'Ikkita bir xil raqam ketma-ket kelsa, "double" so\'zi qo\'llanilishi mumkin: 77 -> double seven; 00 -> double zero (yoki double oh).'
          }
        ]
      },
      explanation: `Sonlar (Numbers) jadvali:
- 0: zero / oh
- 1: one, 2: two, 3: three, 4: four, 5: five, 6: six, 7: seven, 8: eight, 9: nine, 10: ten
- 11: eleven, 12: twelve
- 13: thirteen, 14: fourteen, 15: fifteen, 16: sixteen, 17: seventeen, 18: eighteen, 19: nineteen
- 20: twenty, 21: twenty-one, 22: twenty-two...
- 30: thirty, 40: forty, 50: fifty, 60: sixty, 70: seventy, 80: eighty, 90: ninety
- 100: one hundred (yoki a hundred)

**Yosh so'rash va aytish:**
- Savol: **How old are you?** (Yoshingiz nechada?)
- Javob: **I am 20 years old.** (Men 20 yoshdaman.)
- Uning yoshi: **How old is she? — She is 18 years old.**`,
      grammarRules: [
        {
          rule: 'Compound Numbers (Qo\'shma sonlar 21-99)',
          formula: 'O\'nlik + chiziqcha (-) + birlik',
          explanationUz: '21 dan 99 gacha bo\'lgan qo\'shma sonlar o\'rtasiga defis (chiziqcha) qo\'yiladi: twenty-one, thirty-five, forty-eight, ninety-nine.',
          examples: [
            { english: 'twenty-one (21)', uzbek: 'yigirma bir' },
            { english: 'fifty-five (55)', uzbek: 'ellik besh' },
            { english: 'ninety-nine (99)', uzbek: 'to\'qson to\'qqiz' }
          ]
        }
      ],
      examples: [
        { title: 'O\'z yoshini aytish', english: 'How old are you? — I am twenty-two years old.', uzbek: 'Yoshingiz nechada? — Men yigirma ikki yoshdaman.', note: 'To be fe\'li ishlatiladi.' },
        { title: 'Do\'stining yoshi', english: 'My best friend Jasur is twenty-four.', uzbek: 'Mening eng yaqin do\'stim Jasur yigirma to\'rtda.', note: '"years old" ni tushirib qoldirsa ham bo\'ladi.' },
        { title: 'Telefon raqam so\'rash', english: 'What is your phone number? — It is 998-90-123-4567.', uzbek: 'Telefon raqamingiz qanday? — 998-90-123-4567.', note: 'Raqamlar birma-bir aytiladi.' },
        { title: 'Xona raqami', english: 'Your hotel room is Room number 304 (three-oh-four).', uzbek: 'Sizning mehmonxona xonangiz 304-xona.', note: '0 bu yerda "oh" deb aytilgan.' },
        { title: 'Avtobus raqami', english: 'Take bus number 58 (fifty-eight) to the city center.', uzbek: 'Shahar markaziga borish uchun 58-avtobusga chiqing.', note: '58 -> fifty-eight.' },
        { title: 'Oila a\'zolarining yoshi', english: 'My mother is forty-six and my father is forty-nine.', uzbek: 'Mening onam qirq oltida, otam qirq to\'qqizda.', note: 'Forty (40) "u" siz yoziladi.' },
        { title: 'Uch xonali son', english: 'There are one hundred students in the lecture hall.', uzbek: 'Ma\'ruza zalida yuz nafar talaba bor.', note: '100 -> one hundred.' },
        { title: 'Narx aytish', english: 'This book is fifteen dollars, not fifty.', uzbek: 'Bu kitob ellik emas, o\'n besh dollar.', note: 'Fifteen /fɪfˈtiːn/ va fifty /ˈfɪfti/ farqi.' },
        { title: 'Double raqam', english: 'My phone number ends in double seven (77).', uzbek: 'Mening telefon raqamim ikkita yetti (77) bilan tugaydi.', note: '"double" qo\'llanilishi.' },
        { title: 'Yil aytish asoslari', english: 'We have 24 hours in one day and 7 days in a week.', uzbek: 'Bir kunda 24 soat va bir haftada 7 kun bor.', note: '24: twenty-four, 7: seven.' }
      ],
      vocabulary: [
        { id: 'v4-1', word: 'Number', phonetic: '/ˈnʌmbər/', partOfSpeech: 'noun', meaningUz: 'Son, raqam', definitionEn: 'An arithmetical value representing a particular quantity.', exampleSentence: 'What is your lucky number?' },
        { id: 'v4-2', word: 'Zero', phonetic: '/ˈzɪərəʊ/', partOfSpeech: 'number', meaningUz: 'Nol (0)', definitionEn: 'The figure or number 0.', exampleSentence: 'Water freezes at zero degrees.' },
        { id: 'v4-3', word: 'One', phonetic: '/wʌn/', partOfSpeech: 'number', meaningUz: 'Bir (1)', definitionEn: 'The lowest cardinal number; 1.', exampleSentence: 'I have one sister.' },
        { id: 'v4-4', word: 'Two', phonetic: '/tuː/', partOfSpeech: 'number', meaningUz: 'Ikki (2)', definitionEn: 'Equivalent to the sum of one and one; 2.', exampleSentence: 'He speaks two foreign languages.' },
        { id: 'v4-5', word: 'Three', phonetic: '/θriː/', partOfSpeech: 'number', meaningUz: 'Uch (3)', definitionEn: 'Equivalent to the sum of one and two; 3.', exampleSentence: 'We have three classes today.' },
        { id: 'v4-6', word: 'Four', phonetic: '/fɔːr/', partOfSpeech: 'number', meaningUz: 'To\'rt (4)', definitionEn: 'Equivalent to the sum of three and one; 4.', exampleSentence: 'There are four seasons in a year.' },
        { id: 'v4-7', word: 'Five', phonetic: '/faɪv/', partOfSpeech: 'number', meaningUz: 'Besh (5)', definitionEn: 'Equivalent to the sum of four and one; 5.', exampleSentence: 'A hand has five fingers.' },
        { id: 'v4-8', word: 'Six', phonetic: '/sɪks/', partOfSpeech: 'number', meaningUz: 'Olti (6)', definitionEn: 'Equivalent to the sum of five and one; 6.', exampleSentence: 'Class starts at six o\'clock.' },
        { id: 'v4-9', word: 'Seven', phonetic: '/ˈsevn/', partOfSpeech: 'number', meaningUz: 'Yetti (7)', definitionEn: 'Equivalent to the sum of six and one; 7.', exampleSentence: 'There are seven days in a week.' },
        { id: 'v4-10', word: 'Eight', phonetic: '/eɪt/', partOfSpeech: 'number', meaningUz: 'Sakkiz (8)', definitionEn: 'Equivalent to the sum of seven and one; 8.', exampleSentence: 'She sleeps eight hours every night.' },
        { id: 'v4-11', word: 'Nine', phonetic: '/naɪn/', partOfSpeech: 'number', meaningUz: 'To\'qqiz (9)', definitionEn: 'Equivalent to the sum of eight and one; 9.', exampleSentence: 'My sister is nine years old.' },
        { id: 'v4-12', word: 'Ten', phonetic: '/ten/', partOfSpeech: 'number', meaningUz: 'O\'n (10)', definitionEn: 'Equivalent to the sum of nine and one; 10.', exampleSentence: 'Top ten students received awards.' },
        { id: 'v4-13', word: 'Eleven', phonetic: '/ɪˈlevn/', partOfSpeech: 'number', meaningUz: 'O\'n bir (11)', definitionEn: 'One more than ten; 11.', exampleSentence: 'There are eleven players in a football team.' },
        { id: 'v4-14', word: 'Twelve', phonetic: '/twelv/', partOfSpeech: 'number', meaningUz: 'O\'n ikki (12)', definitionEn: 'One more than eleven; 12.', exampleSentence: 'There are twelve months in a year.' },
        { id: 'v4-15', word: 'Thirteen', phonetic: '/ˌθɜːˈtiːn/', partOfSpeech: 'number', meaningUz: 'O\'n uch (13)', definitionEn: 'One more than twelve; 13.', exampleSentence: 'A teenager is thirteen or older.' },
        { id: 'v4-16', word: 'Twenty', phonetic: '/ˈtwenti/', partOfSpeech: 'number', meaningUz: 'Yigirma (20)', definitionEn: 'Equivalent to two tens; 20.', exampleSentence: 'He is twenty years old.' },
        { id: 'v4-17', word: 'Thirty', phonetic: '/ˈθɜːti/', partOfSpeech: 'number', meaningUz: 'O\'ttiz (30)', definitionEn: 'Equivalent to three tens; 30.', exampleSentence: 'Thirty days has September.' },
        { id: 'v4-18', word: 'Forty', phonetic: '/ˈfɔːti/', partOfSpeech: 'number', meaningUz: 'Qirq (40)', definitionEn: 'Equivalent to four tens; 40.', exampleSentence: 'My mother is forty years old.' },
        { id: 'v4-19', word: 'Hundred', phonetic: '/ˈhʌndrəd/', partOfSpeech: 'number', meaningUz: 'Yuz (100)', definitionEn: 'The number equivalent to ten tens; 100.', exampleSentence: 'I scored one hundred points on the test!' },
        { id: 'v4-20', word: 'Phone number', phonetic: '/fəʊn ˈnʌmbər/', partOfSpeech: 'noun', meaningUz: 'Telefon raqami', definitionEn: 'A sequence of digits assigned to a telephone line.', exampleSentence: 'Could you give me your phone number?' }
      ],
      listeningActivity: {
        id: 'list-a1-4',
        title: 'Dialogue: Exchanging Phone Numbers and Age',
        audioScript: [
          { speaker: 'Receptionist', text: 'Good afternoon! Let me register your student profile. What is your full name?' },
          { speaker: 'Student', text: 'Good afternoon! My name is Jasur Aliyev.' },
          { speaker: 'Receptionist', text: 'Thank you, Jasur. How old are you?' },
          { speaker: 'Student', text: 'I am twenty-one years old.' },
          { speaker: 'Receptionist', text: 'Great. And what is your mobile phone number?' },
          { speaker: 'Student', text: 'It is 998, 90, 765, 43, 21.' },
          { speaker: 'Receptionist', text: 'Let me confirm: nine-nine-eight, nine-zero, seven-six-five, four-three, two-one. Is that correct?' },
          { speaker: 'Student', text: 'Yes, that is exactly correct. Thank you!' }
        ],
        translationUz: 'Talaba ro\'yxatdan o\'tishda yoshi va telefon raqamini taqdim qilmoqda.',
        questions: [
          { id: 'lq4-1', question: 'How old is Jasur?', options: ['18 years old', '20 years old', '21 years old', '25 years old'], correctIndex: 2, explanation: 'Jasur aytadi: "I am twenty-one years old".' },
          { id: 'lq4-2', question: 'What is the last pair of digits in Jasur\'s phone number?', options: ['12', '21', '43', '90'], correctIndex: 1, explanation: 'Raqam 21 (two-one) bilan tugaydi.' }
        ]
      },
      readingActivity: {
        id: 'read-a1-4',
        title: 'Numbers in Everyday Life',
        level: 'A1',
        wordCount: 125,
        passage: `Numbers are all around us. From the moment our alarm clock rings at 07:00 in the morning until we go to bed, numbers organize our world. We use numbers to check the time, buy groceries, count our steps, and connect with friends through mobile phones.

In English, talking about age is simple: you use the verb "to be". You say: "I am eighteen years old" or simply "I am eighteen". Phone numbers are also easy; you read each number one by one. For example, 555-0149 is pronounced "five-five-five, zero-one-four-nine" or "five-five-five, oh-one-four-nine". Knowing your numbers gives you independence in any foreign country.`,
        uzbekTranslation: `Sonlar har kuni atrofimizda. Ertalab soat 07:00 da budilnik jiringlagan daqiqadan to uyquga yotgunimizcha sonlar bizning dunyomizni tartibga soladi. Biz sonlardan vaqtni tekshirish, oziq-ovqat xarid qilish, qadamlarimizni sanash va mobil telefonlar orqali do'stlarimiz bilan bog'lanishda foydalanamiz.

Ingliz tilida yosh haqida gapirish oson: "to be" fe'lidan foydalanasiz. "I am eighteen years old" yoki shunchaki "I am eighteen" deysiz. Telefon raqamlari ham oson; har bir raqamni bittama-bitta o'qiysiz. Masalan, 555-0149 raqami "five-five-five, zero-one-four-nine" yoki "five-five-five, oh-one-four-nine" deb o'qiladi. Sonlarni bilish har qanday xorijiy mamlakatda sizga mustaqillik va erkinlik beradi.`,
        footnotes: [
          { term: 'groceries', definition: 'oziq-ovqat mahsulotlari' },
          { term: 'independence', definition: 'mustaqillik, erkinlik' }
        ],
        questions: [
          { id: 'rq4-1', question: 'How are phone numbers usually pronounced in English?', options: ['As millions and thousands', 'Digit by digit individually', 'In reverse order', 'Only in Uzbek'], correctIndex: 1, explanation: 'Matnda: "you read each number one by one".' },
          { id: 'rq4-2', question: 'Which verb is used to express age in English?', options: ['Verb "to have"', 'Verb "to do"', 'Verb "to be"', 'Verb "to make"'], correctIndex: 2, explanation: 'Matnda: "you use the verb to be".' }
        ],
        trueFalseQuestions: [
          { question: 'To say age, you must say "I have 20 years".', isTrue: false, explanation: '"I have 20 years" xato, ingliz tilida "I am 20 years old" deyiladi.' },
          { question: 'The digit 0 in phone numbers can be pronounced as "oh".', isTrue: true, explanation: 'Matnda: "oh-one-four-nine".' }
        ]
      },
      speakingTask: {
        id: 'sp-a1-4',
        topic: 'State Your Age and Phone Number',
        prompt: 'Ovoz yozish tugmasini bosing va ayting:\n1. O\'z yoshingizni to\'liq gap bilan ayting ("I am ... years old").\n2. Do\'stingiz yoki ota-onangizning yoshini ayting ("My mother is ... years old").\n3. O\'z telefon raqamingizni ingliz tilida bittama-bitta donalab aytib bering.',
        prepTimeSeconds: 30,
        speakTimeSeconds: 60,
        criteria: [
          'Yosh aytganda "I am" fe\'lini to\'g\'ri qo\'llash',
          '-teen va -ty sonlarini to\'g\'ri urg\'u bilan aytish',
          'Raqamlarni ravon va ikkilanmasdan ketma-ket sanash'
        ],
        sampleAnswerText: 'Hello teacher! I am twenty years old. My father is forty-eight years old. My mobile phone number is plus nine-nine-eight, nine-zero, one-two-three, four-five, six-seven. Thank you!'
      },
      writingTask: {
        id: 'w-a1-4',
        title: 'Numbers and Age Registration Form',
        prompt: 'Quyidagi ma\'lumotlarni so\'zlar bilan (raqam bilan emas, harflar bilan!) to\'liq yozing:\n1. Yoshingiz (Masalan: I am twenty-two years old.)\n2. Oilangizdagi a\'zolar soni (Masalan: There are five people in my family.)\n3. 40, 14, 50, 15, 12 sonlarining inglizcha yozilishi (so\'z bilan)\n4. Tasavvuringizdagi telefon raqamingizni so\'zma-so\'z yozing (Masalan: nine-nine-eight, nine-zero...)',
        minWords: 25,
        maxWords: 80,
        sampleAnswer: '1. I am twenty-one years old.\n2. There are four people in my family.\n3. The numbers in words: forty, fourteen, fifty, fifteen, twelve.\n4. My telephone number in words: nine-nine-eight, nine-one, two-three-four, five-six, seven-eight.',
        rubric: {
          taskAchievement: 'Barcha sonlarning so\'z bilan to\'g\'ri yozilganligi',
          coherence: 'Raqamlar va oraliq defislar (-ty chiziqchalari)',
          lexicalResource: 'Forty (u harfisiz) va twelve to\'g\'ri orfografiyasi',
          grammaticalAccuracy: 'I am ... years old to\'g\'ri sintaksisi'
        }
      },
      interactiveExercises: [
        { id: 'ex4-1', type: 'multiple_choice', prompt: 'Choose the correct spelling for number 40:', options: ['Fourty', 'Forty', 'Forteen', 'Fourth'], correctAnswer: 1, explanation: '40 soni "Forty" deb yoziladi ("u" harfisiz).' },
        { id: 'ex4-2', type: 'multiple_choice', prompt: 'Which sentence correctly states age in English?', options: ['I have 22 years.', 'I am 22 years old.', 'My age has 22.', 'I got 22 age.'], correctAnswer: 1, explanation: 'Ingliz tilida: "I am 22 years old."' },
        { id: 'ex4-3', type: 'multiple_choice', prompt: 'What is 15 + 15 in English words?', options: ['Twenty', 'Thirty', 'Thirteen', 'Fifty'], correctAnswer: 1, explanation: '15 + 15 = 30 (thirty).' },
        { id: 'ex4-4', type: 'fill_blank', prompt: 'Type number 12 in English words:', correctAnswer: 'twelve', explanation: '12 soni "twelve".' },
        { id: 'ex4-5', type: 'fill_blank', prompt: 'Type number 13 in English words:', correctAnswer: 'thirteen', explanation: '13 soni "thirteen".' },
        { id: 'ex4-6', type: 'true_false', prompt: 'True or False: In English phone numbers, 0 is often called "oh".', correctAnswer: true, explanation: '0 raqami ko\'pincha "oh" deb o\'qiladi.' },
        { id: 'ex4-7', type: 'true_false', prompt: 'True or False: "Fourteen" and "Forty" have the exact same spelling.', correctAnswer: false, explanation: 'Fourteen da "u" bor, lekin Forty da "u" yo\'q.' },
        { id: 'ex4-8', type: 'matching', prompt: 'Match digit with word:', matchingPairs: [{ left: '11', right: 'Eleven' }, { left: '12', right: 'Twelve' }, { left: '20', right: 'Twenty' }], correctAnswer: true, explanation: '11: Eleven, 12: Twelve, 20: Twenty.' },
        { id: 'ex4-9', type: 'sentence_building', prompt: 'Put words in order to ask someone\'s age:', words: ['old', 'are', 'How', 'you?'], correctAnswer: 'How old are you?', explanation: 'Yosh so\'rash: "How old are you?"' },
        { id: 'ex4-10', type: 'translation', prompt: '"Mening singlim o\'n sakkiz yoshda" jumlasining tarjimasi:', options: ['My sister is eighteen years old.', 'My sister has eighteen years.', 'My sister is eighty years old.', 'My sister eighty.'], correctAnswer: 0, explanation: '"My sister is eighteen years old" to\'g\'ri.' },
        { id: 'ex4-11', type: 'correct_mistake', prompt: 'Fix mistake: "My brother have 25 years old."', options: ['My brother is 25 years old.', 'My brother has 25 year old.', 'My brother are 25 years old.', 'My brother is 25 year old.'], correctAnswer: 0, explanation: 'To\'g\'ri shakl: "My brother is 25 years old."' },
        { id: 'ex4-12', type: 'multiple_choice', prompt: 'How do you say 77 in phone speech?', options: ['Seventy-seven or double seven', 'Seven seven only', 'Seven ten seven', 'Seventh seven'], correctAnswer: 0, explanation: '77 sonini "double seven" yoki "seven seven" deb aytiladi.' },
        { id: 'ex4-13', type: 'multiple_choice', prompt: 'What is 100 in English?', options: ['Ten ten', 'One hundred', 'A thousand', 'A million'], correctAnswer: 1, explanation: '100 — one hundred.' },
        { id: 'ex4-14', type: 'word_ordering', prompt: 'Arrange numbers from smallest to largest:', words: ['twenty', 'twelve', 'two', 'twenty-two'], correctAnswer: 'two twelve twenty twenty-two', explanation: '2, 12, 20, 22 tartibi.' },
        { id: 'ex4-15', type: 'complete_dialogue', prompt: 'A: "What is your mobile number?" — B: "___"', options: ['It is 998-90-123-4567.', 'I am 20.', 'Yes, I have.', 'At 5 o\'clock.'], correctAnswer: 0, explanation: 'Telefon raqam so\'ralganda raqam aytiladi.' }
      ],
      gamification: {
        xp: 130,
        badgeName: 'Number Wizard',
        badgeIcon: '🔢',
        achievementDescription: '0 dan 100 gacha sonlarni, yosh va telefon raqamlarni mukammal o\'zlashtirdi!'
      },
      finalQuiz: {
        id: 'qz-a1-4',
        title: 'Lesson 4 Mastery Quiz: Numbers, Age & Phone Numbers',
        passingScore: 80,
        questions: [
          { id: 'q4-1', type: 'single', prompt: 'Which is the correct spelling for 40?', options: ['Fourty', 'Forty', 'Fourtie', 'Fortie'], correctAnswer: 1, points: 10, explanation: '40 soni "Forty" deb yoziladi.' },
          { id: 'q4-2', type: 'single', prompt: 'How do you ask someone\'s age?', options: ['How many years you have?', 'How old are you?', 'What is your old?', 'How much years are you?'], correctAnswer: 1, points: 10, explanation: 'Yosh so\'rash: "How old are you?"' },
          { id: 'q4-3', type: 'single', prompt: 'Choose the correct answer: "How old is your brother?"', options: ['He has 19 years.', 'He is 19 years old.', 'His age 19.', 'He got 19.'], correctAnswer: 1, points: 10, explanation: '"He is 19 years old" to\'g\'ri.' },
          { id: 'q4-4', type: 'single', prompt: 'What is 8 + 7 in words?', options: ['Fourteen', 'Fifteen', 'Sixteen', 'Fifty'], correctAnswer: 1, points: 10, explanation: '8 + 7 = 15 (fifteen).' },
          { id: 'q4-5', type: 'fill_blank', prompt: 'Write number 20 in English words:', correctAnswer: 'twenty', points: 10, explanation: '20 — twenty.' },
          { id: 'q4-6', type: 'single', prompt: 'Which number has stress on the last syllable?', options: ['Forty', 'Fourteen', 'Fifty', 'Sixty'], correctAnswer: 1, points: 10, explanation: '14 (four-TEEN) urg\'usi ikkinchi bo\'g\'inda.' },
          { id: 'q4-7', type: 'single', prompt: 'How is digit 0 pronounced in phone numbers?', options: ['Oh or Zero', 'Only null', 'None', 'Empty'], correctAnswer: 0, points: 10, explanation: 'Telefon raqamlarida 0 "oh" yoki "zero" deb aytiladi.' },
          { id: 'q4-8', type: 'single', prompt: 'What is 100 - 1?', options: ['Ninety-eight', 'Ninety-nine', 'Ninety', 'Eighty-nine'], correctAnswer: 1, points: 10, explanation: '100 - 1 = 99 (ninety-nine).' },
          { id: 'q4-9', type: 'fill_blank', prompt: 'Fill in the blank: "I am ___ years old." (ten / have / got)', correctAnswer: 'ten', points: 10, explanation: 'Yosh raqami qo\'yiladi: "I am ten years old."' },
          { id: 'q4-10', type: 'single', prompt: 'How many days are there in a standard year?', options: ['365 (three hundred sixty-five)', '100', '52', '12'], correctAnswer: 0, points: 10, explanation: 'Bir yilda 365 kun bor.' }
        ]
      },
      homework: {
        id: 'hw-a1-4',
        title: 'Numbers, Age and Contact Card Submission',
        instructions: '1. O\'zingiz haqingizda "Personal Number Profile" tuzing:\n   - Yoshingiz (so\'z bilan)\n   - Oila a\'zolaringiz yoshi (kamida 2 kishi)\n   - Uy manzilingizdagi xonadon/bino raqami (so\'z bilan)\n   - Telefon raqamingiz (har bir raqam so\'z bilan)\n2. Ushbu ma\'lumotlarni audio qilib yozib, tizimga yuklang.',
        dueDateOffsetDays: 3,
        tasks: [
          'Submit written profile with numbers spelled in words',
          'Record and upload your audio reading of your profile',
          'Pass the Module 1 Final Exam with 80%+ score'
        ],
        allowFileUpload: true,
        allowAudioUpload: true
      }
    }
  ]
};
