import { EnglishModule } from '../../types';

export const MODULE_2: EnglishModule = {
  id: 'mod-a1-2',
  order: 2,
  title: 'MODUL 2. ABOUT ME (Men haqimda)',
  description: 'Kishilik olmoshlari (Subject Pronouns), To Be fe\'li (Darak, inkor va so\'roq shakllari) va shaxsiy ma\'lumotlar (Personal Information).',
  finalExam: {
    id: 'exam-mod-2',
    title: 'Modul 2 Yakuniy Nazorat Testi: About Me Mastery Exam',
    passingScore: 80,
    questions: [
      { id: 'm2-q1', type: 'single', prompt: 'Which pronoun replaces "Dilnoza and Karim"?', options: ['We', 'They', 'He', 'You'], correctAnswer: 1, points: 10, explanation: '"Dilnoza and Karim" 3-shaxs ko\'plik: "They" (Ular).' },
      { id: 'm2-q2', type: 'single', prompt: 'Choose the correct sentence:', options: ['She are a doctor.', 'She is a doctor.', 'She am a doctor.', 'Her is a doctor.'], correctAnswer: 1, points: 10, explanation: '"She" bilan "is" ishlatiladi.' },
      { id: 'm2-q3', type: 'single', prompt: 'How do you make "I am tired" negative?', options: ['I don\'t tired.', 'I am not tired.', 'I not am tired.', 'I am no tired.'], correctAnswer: 1, points: 10, explanation: 'Inkor shakl: "am not" -> "I am not tired."' },
      { id: 'm2-q4', type: 'single', prompt: 'Choose the correct question form:', options: ['Is they ready?', 'Are they ready?', 'Be they ready?', 'Do they ready?'], correctAnswer: 1, points: 10, explanation: '"They" bilan "Are" egadan oldinga chiqadi: "Are they ready?"' },
      { id: 'm2-q5', type: 'fill_blank', prompt: 'Complete short answer: "Are you from Tashkent?" — "Yes, I ___."', correctAnswer: 'am', points: 10, explanation: 'Qisqa tasdiq javobda to\'liq yoziladi: "Yes, I am."' },
      { id: 'm2-q6', type: 'single', prompt: 'Which pronoun replaces "The computer"?', options: ['He', 'She', 'It', 'They'], correctAnswer: 2, points: 10, explanation: 'Jonsiz narsa birlikda "It" bilan almashtiriladi.' },
      { id: 'm2-q7', type: 'single', prompt: 'What is the short negative form of "is not"?', options: ['isn\'t', 'aren\'t', 'amn\'t', 'don\'t'], correctAnswer: 0, points: 10, explanation: 'is not -> isn\'t.' },
      { id: 'm2-q8', type: 'single', prompt: 'What is the short negative form of "are not"?', options: ['isn\'t', 'aren\'t', 'ain\'t', 'doesn\'t'], correctAnswer: 1, points: 10, explanation: 'are not -> aren\'t.' },
      { id: 'm2-q9', type: 'fill_blank', prompt: 'Complete: "What ___ your occupation?" (am / is / are)', correctAnswer: 'is', points: 10, explanation: '"Your occupation" (kasbingiz) birlikda, shuning uchun "is".' },
      { id: 'm2-q10', type: 'single', prompt: 'Which pronoun represents the person you are speaking with directly?', options: ['I', 'You', 'He', 'We'], correctAnswer: 1, points: 10, explanation: '"You" suhbatdoshga (sen yoki siz) qaratilgan.' }
    ]
  },
  lessons: [
    // LESSON 5: Subject Pronouns
    {
      id: 'les-a1-5',
      order: 5,
      moduleId: 'mod-a1-2',
      moduleTitle: 'MODUL 2. ABOUT ME',
      level: 'A1',
      title: '5. Subject Pronouns (Kishilik Olmoshlari)',
      description: 'Ingliz tilidagi 7 ta kishilik olmoshi: I, You, He, She, It, We, They. Otlarni olmoshlar bilan almashtirish va gapdagi ega (Subject) vazifasi.',
      objectives: [
        'Kishilik olmoshlarining barcha 7 ta shaklini xatosiz bilish va to\'g\'ri talaffuz qilish',
        'Insonlar (He, She), narsalar/hayvonlar (It) va ko\'plik (They) farqini ajratish',
        '"You" olmoshining ham "sen", ham "siz", ham "sizlar" ma\'nolarida qo\'llanilishini o\'rganish',
        'Matnlarda takrorlanishlarning oldini olish uchun otlarni olmosh bilan almashtirish'
      ],
      learningOutcomes: [
        'Gap tuzishda har qanday gapning egasini aniq olmosh bilan ifodalay olasiz',
        'Narsa va hayvonlar uchun "It", ularning ko\'pligi uchun esa "They" ni to\'g\'ri qo\'llaysiz',
        'O\'zbek tilidagi "siz/sen" farqining ingliz tilida "You" ekanligini anglab erkin muloqot qilasiz'
      ],
      estimatedMinutes: 45,
      videoLesson: {
        title: 'Subject Pronouns in English: I, You, He, She, It, We, They Explained Clearly',
        videoUrl: 'https://www.youtube.com/embed/SWp_b_xK5gI',
        durationMinutes: 8,
        explanationUz: 'Ushbu videoda kishilik olmoshlari jonli suratlar va qahramonlar orqali tushuntiriladi.',
        transcriptEn: 'Hello everyone! Today we learn Subject Pronouns. When you speak about yourself, say "I". When speaking to one person or many, say "You". For a man, say "He". For a woman, say "She". For an object or animal, say "It". For our group, say "We". And for other people, say "They".',
        subtitlesEn: 'I, You, He, She, It, We, They.',
        questions: [
          { id: 'vq5-1', question: 'Which pronoun is used for a female person?', options: ['He', 'She', 'It', 'They'], correctIndex: 1, explanation: 'Ayol/qiz bolalar uchun "She" olmoshi ishlatiladi.' },
          { id: 'vq5-2', question: 'Which pronoun replaces plural objects like "three books"?', options: ['It', 'They', 'Them', 'We'], correctIndex: 1, explanation: 'Ko\'plikdagi narsalar uchun ham "They" ishlatiladi.' }
        ]
      },
      detailedTheory: {
        summaryUz: 'Kishilik olmoshlari (Subject Pronouns) gapda EGA vazifasini bajaradi va doimo fe\'ldan oldin keladi.',
        rules: [
          {
            title: '1. Yettita Asosiy Kishilik Olmoshi',
            rule: 'I (Men), You (Sen/Siz/Sizlar), He (U - erkak), She (U - ayol), It (U - narsa/hayvon), We (Biz), They (Ular).',
            explanationUz: 'Ingliz tilida ega tushirib qoldirilmaydi! O\'zbekcha "Talabaman" deyilsa, inglizchada albatta "I am a student" deyilishi shart.',
            commonMistakes: ['"It" faqat birlikdagi jonsiz narsalar uchun ishlatiladi. Agar kitoblar ko\'p bo\'lsa (books), "It" emas, "They" deyiladi!']
          }
        ]
      },
      explanation: `Kishilik olmoshlari ro'yxati:
- **I** — Men (doim katta harf bilan yoziladi)
- **You** — Sen / Siz / Sizlar
- **He** — U (erkaklar uchun: father, brother, boy, man)
- **She** — U (ayollar uchun: mother, sister, girl, woman)
- **It** — U (narsalar, hayvonlar va tushunchalar uchun: table, cat, rain)
- **We** — Biz (men va boshqalar)
- **They** — Ular (odamlar yoki narsalarning ko'pligi)`,
      grammarRules: [
        {
          rule: 'Otlarni olmoshlarga almashtirish',
          formula: 'Tom -> He | Mary -> She | The car -> It | Tom and Mary -> They | Tom and I -> We',
          explanationUz: 'Gapda ot takrorlanmasligi uchun uning o\'rniga mos kishilik olmoshi qo\'yiladi.',
          examples: [
            { english: 'Nodir is a student. He is smart.', uzbek: 'Nodir talaba. U aqlli.' },
            { english: 'The books are new. They are interesting.', uzbek: 'Kitoblar yangi. Ular qiziqarli.' }
          ]
        }
      ],
      examples: [
        { title: 'I olmoshi', english: 'I live in Bukhara.', uzbek: 'Men Buxoroda yashayman.', note: 'I har doim bosh harfda.' },
        { title: 'You olmoshi', english: 'You speak English very well.', uzbek: 'Siz inglizcha juda yaxshi gapirasiz.', note: 'You — sen yoki siz.' },
        { title: 'He olmoshi', english: 'Jasur is an engineer. He works at a tech company.', uzbek: 'Jasur muhandis. U texnologiya kompaniyasida ishlaydi.', note: 'He erkak kishi uchun.' },
        { title: 'She olmoshi', english: 'Malika is kind. She helps everyone.', uzbek: 'Malika mehribon. U hammaga yordam beradi.', note: 'She ayol kishi uchun.' },
        { title: 'It olmoshi (narsa)', english: 'The phone is on the desk. It is black.', uzbek: 'Telefon stolda. U qora.', note: 'Jonsiz narsa uchun It.' },
        { title: 'It olmoshi (ob-havo)', english: 'It is sunny today in Samarkand.', uzbek: 'Bugun Samarqandda havo quyoshli.', note: 'Ob-havoda It egasi qo\'yiladi.' },
        { title: 'We olmoshi', english: 'My brother and I study together. We are students.', uzbek: 'Akam va men birga o\'qiymiz. Biz talabalarmiz.', note: 'My brother and I -> We.' },
        { title: 'They olmoshi (odamlar)', english: 'Anvar and Dilshod are friends. They play tennis.', uzbek: 'Anvar va Dilshod do\'stlar. Ular tennis o\'ynashadi.', note: 'They odamlar uchun.' },
        { title: 'They olmoshi (narsalar)', english: 'Look at those cars. They are very fast.', uzbek: 'Anavi mashinalarga qarang. Ular juda tez.', note: 'They narsalarning ko\'pligi uchun.' },
        { title: 'Olmoshlar uyg\'unligi', english: 'She loves books, and he loves music.', uzbek: 'U (qiz) kitoblarni yoqtiradi, u (yigit) esa musiqani yoqtiradi.', note: 'He va She farqi.' }
      ],
      vocabulary: [
        { id: 'v5-1', word: 'Pronoun', phonetic: '/ˈprəʊnaʊn/', partOfSpeech: 'noun', meaningUz: 'Olmosh', definitionEn: 'A word that can function by itself as a noun phrase replacing a noun.', exampleSentence: 'A pronoun replaces a repeated noun.' },
        { id: 'v5-2', word: 'Subject', phonetic: '/ˈsʌbdʒɪkt/', partOfSpeech: 'noun', meaningUz: 'Ega (gapning bosh bo\'lagi)', definitionEn: 'The person or thing performing the action of the verb.', exampleSentence: 'Every English sentence requires a subject.' },
        { id: 'v5-3', word: 'I', phonetic: '/aɪ/', partOfSpeech: 'pronoun', meaningUz: 'Men', definitionEn: 'Used by a speaker to refer to himself or herself.', exampleSentence: 'I am excited about this lesson.' },
        { id: 'v5-4', word: 'You', phonetic: '/juː/', partOfSpeech: 'pronoun', meaningUz: 'Sen, siz, sizlar', definitionEn: 'Used to refer to the person or people being addressed.', exampleSentence: 'You are a wonderful student.' },
        { id: 'v5-5', word: 'He', phonetic: '/hiː/', partOfSpeech: 'pronoun', meaningUz: 'U (erkak)', definitionEn: 'Used to refer to a man, boy, or male person previously mentioned.', exampleSentence: 'He is my older brother.' },
        { id: 'v5-6', word: 'She', phonetic: '/ʃiː/', partOfSpeech: 'pronoun', meaningUz: 'U (ayol)', definitionEn: 'Used to refer to a woman, girl, or female person previously mentioned.', exampleSentence: 'She is a talented doctor.' },
        { id: 'v5-7', word: 'It', phonetic: '/ɪt/', partOfSpeech: 'pronoun', meaningUz: 'U (jonsiz narsa yoki hayvon)', definitionEn: 'Used to refer to a thing, animal, or situation previously mentioned.', exampleSentence: 'It is a sunny morning.' },
        { id: 'v5-8', word: 'We', phonetic: '/wiː/', partOfSpeech: 'pronoun', meaningUz: 'Biz', definitionEn: 'Used by a speaker to refer to himself or herself and one or more other people.', exampleSentence: 'We study English together.' },
        { id: 'v5-9', word: 'They', phonetic: '/ðeɪ/', partOfSpeech: 'pronoun', meaningUz: 'Ular', definitionEn: 'Used to refer to two or more people or things previously mentioned.', exampleSentence: 'They are very friendly neighbors.' },
        { id: 'v5-10', word: 'Replace', phonetic: '/rɪˈpleɪs/', partOfSpeech: 'verb', meaningUz: 'O\'rniga qo\'ymoq, almashtirmoq', definitionEn: 'To take the place of someone or something.', exampleSentence: 'Pronouns replace nouns in sentences.' },
        { id: 'v5-11', word: 'Person', phonetic: '/ˈpɜːsn/', partOfSpeech: 'noun', meaningUz: 'Inson, shaxs', definitionEn: 'A human being regarded as an individual.', exampleSentence: 'She is a very kind person.' },
        { id: 'v5-12', word: 'People', phonetic: '/ˈpiːpl/', partOfSpeech: 'noun', meaningUz: 'Odamlar, insonlar', definitionEn: 'Human beings in general or considered collectively.', exampleSentence: 'Many people live in Tashkent.' },
        { id: 'v5-13', word: 'Singular', phonetic: '/ˈsɪŋɡjələr/', partOfSpeech: 'noun/adj', meaningUz: 'Birlik (shakl)', definitionEn: 'Referring to just one person or thing.', exampleSentence: '"He" is a singular pronoun.' },
        { id: 'v5-14', word: 'Plural', phonetic: '/ˈplʊərəl/', partOfSpeech: 'noun/adj', meaningUz: 'Ko\'plik (shakl)', definitionEn: 'Referring to more than one person or thing.', exampleSentence: '"They" is a plural pronoun.' },
        { id: 'v5-15', word: 'Boy', phonetic: '/bɔɪ/', partOfSpeech: 'noun', meaningUz: 'O\'g\'il bola', definitionEn: 'A male child or young man.', exampleSentence: 'The boy is playing football.' },
        { id: 'v5-16', word: 'Girl', phonetic: '/ɡɜːl/', partOfSpeech: 'noun', meaningUz: 'Qiz bola', definitionEn: 'A female child or young woman.', exampleSentence: 'The girl is reading a story.' },
        { id: 'v5-17', word: 'Man', phonetic: '/mæn/', partOfSpeech: 'noun', meaningUz: 'Erkak kishi', definitionEn: 'An adult human male.', exampleSentence: 'He is a wise man.' },
        { id: 'v5-18', word: 'Woman', phonetic: '/ˈwʊmən/', partOfSpeech: 'noun', meaningUz: 'Ayol kishi', definitionEn: 'An adult human female.', exampleSentence: 'She is an ambitious woman.' },
        { id: 'v5-19', word: 'Object', phonetic: '/ˈɒbdʒɪkt/', partOfSpeech: 'noun', meaningUz: 'Jonsiz buyum, narsa', definitionEn: 'A material thing that can be seen and touched.', exampleSentence: 'A pen is an everyday object.' },
        { id: 'v5-20', word: 'Animal', phonetic: '/ˈænɪml/', partOfSpeech: 'noun', meaningUz: 'Hayvon', definitionEn: 'A living organism that feeds on organic matter.', exampleSentence: 'A tiger is a wild animal.' }
      ],
      listeningActivity: {
        id: 'list-a1-5',
        title: 'Dialogue: Talking About Family & Friends with Pronouns',
        audioScript: [
          { speaker: 'Anna', text: 'Who is the man in that photograph?' },
          { speaker: 'Jasur', text: 'He is my uncle, Rustam. He is an architect.' },
          { speaker: 'Anna', text: 'And the woman next to him?' },
          { speaker: 'Jasur', text: 'She is my aunt, Shahlo. They live in Bukhara.' },
          { speaker: 'Anna', text: 'Do you visit them often?' },
          { speaker: 'Jasur', text: 'Yes, we visit them every summer. We love that historic city!' }
        ],
        translationUz: 'Oilaviy fotosuratdagi insonlar haqida olmoshlar yordamida suhbat.',
        questions: [
          { id: 'lq5-1', question: 'Which pronoun does Jasur use for his uncle?', options: ['She', 'He', 'It', 'We'], correctIndex: 1, explanation: 'Jasur aytadi: "He is my uncle".' },
          { id: 'lq5-2', question: 'Where do the uncle and aunt live?', options: ['In Tashkent', 'In London', 'In Bukhara', 'In Samarkand'], correctIndex: 2, explanation: '"They live in Bukhara".' }
        ]
      },
      readingActivity: {
        id: 'read-a1-5',
        title: 'A Day in the Life of a Student Group',
        level: 'A1',
        wordCount: 120,
        passage: `My name is Nodir. I am a university student in Tashkent. I have two close study partners: Aziz and Dilnoza. 

Aziz is interested in artificial intelligence. He studies computer science every day. Dilnoza enjoys international law. She speaks three languages fluently. Together, we work on interesting research projects. In the library, there are hundreds of books. They help us prepare for our examinations. Our university campus is modern and green. It is a wonderful place to study and make lifelong friends.`,
        uzbekTranslation: `Mening ismim Nodir. Men Toshkentdagi universitet talabasiman. Mening ikkita yaqin o'qish sherigim bor: Aziz va Dilnoza.

Aziz sun'iy intellektga qiziqadi. U har kuni kompyuter fanlarini o'rganadi. Dilnoza xalqaro huquqni yaxshi ko'radi. U uchta tilda ravon gapiradi. Biz birgalikda qiziqarli tadqiqot loyihalari ustida ishlaymiz. Kutubxonada yuzlab kitoblar bor. Ular bizga imtihonlarga tayyorlanishda yordam beradi. Bizning universitet shaharchamiz zamonaviy va yashil. U o'qish va umrlik do'stlar orttirish uchun ajoyib joydir.`,
        footnotes: [
          { term: 'campus', definition: 'universitet hududi, shaharcha' },
          { term: 'lifelong', definition: 'bir umrlik' }
        ],
        questions: [
          { id: 'rq5-1', question: 'Which pronoun replaces "Dilnoza" in the text?', options: ['He', 'She', 'It', 'They'], correctIndex: 1, explanation: 'Dilnoza haqida gapirganda "She" olmoshi ishlatilgan.' },
          { id: 'rq5-2', question: 'Which pronoun replaces "the books in the library"?', options: ['It', 'He', 'They', 'We'], correctIndex: 2, explanation: 'Kitoblar ko\'plikda bo\'lgani uchun "They" ishlatilgan.' }
        ],
        trueFalseQuestions: [
          { question: 'Nodir and his partners are represented by the pronoun "We".', isTrue: true, explanation: 'Nodir o\'zi va sheriklari haqida "We work" deb aytadi.' },
          { question: '"The university campus" is referred to as "He".', isTrue: false, explanation: 'Shaharcha jonsiz narsa bo\'lgani uchun "It" deyilgan.' }
        ]
      },
      speakingTask: {
        id: 'sp-a1-5',
        topic: 'Describe Your Friends Using Pronouns',
        prompt: 'Ovoz yozish tugmasini bosing va 3 nafar odam yoki narsa haqida kishilik olmoshlarini ishlatib gapiring:\n1. O\'zingiz haqida ("I am...")\n2. Erkak do\'stingiz haqida ("He is...")\n3. Ayol do\'stingiz haqida ("She is...")\n4. Guruhdagi narsa yoki o\'qish joyingiz haqida ("It is...")',
        prepTimeSeconds: 30,
        speakTimeSeconds: 60,
        criteria: [
          'He, She, It, We, They ni to\'g\'ri qo\'llash',
          'Har bir shaxs uchun aniq gap tuzish',
          'Ravon va tushunarli nutq'
        ],
        sampleAnswerText: 'I am a passionate student. My friend Alisher is a designer; he creates beautiful logos. My sister Malika is a doctor; she works at a hospital. Our study room is quiet; it is very comfortable for learning.'
      },
      writingTask: {
        id: 'w-a1-5',
        title: 'Subject Pronoun Substitution Exercise',
        prompt: 'Berilgan otlarni to\'g\'ri kishilik olmoshi (He, She, It, We, They) bilan almashtirib, 5 ta to\'liq gap yozing:\n1. (My father) is at work. -> ...\n2. (My mother) is cooking dinner. -> ...\n3. (The laptop) is on the table. -> ...\n4. (Aziz and I) are classmates. -> ...\n5. (The students) are in the classroom. -> ...',
        minWords: 20,
        maxWords: 70,
        sampleAnswer: '1. He is at work.\n2. She is cooking dinner.\n3. It is on the table.\n4. We are classmates.\n5. They are in the classroom.',
        rubric: {
          taskAchievement: 'Barcha 5 ta ot to\'g\'ri olmoshga almashtirilgan',
          coherence: 'Raqamlangan toza format',
          lexicalResource: 'To\'g\'ri olmosh shakllari',
          grammaticalAccuracy: 'Katta harflar va nuqtalar'
        }
      },
      interactiveExercises: [
        { id: 'ex5-1', type: 'multiple_choice', prompt: 'Which pronoun replaces "My brother"?', options: ['She', 'He', 'It', 'We'], correctAnswer: 1, explanation: 'Erkak kishi birlikda: "He".' },
        { id: 'ex5-2', type: 'multiple_choice', prompt: 'Which pronoun replaces "My mother"?', options: ['He', 'She', 'It', 'They'], correctAnswer: 1, explanation: 'Ayol kishi birlikda: "She".' },
        { id: 'ex5-3', type: 'multiple_choice', prompt: 'Which pronoun replaces "The book"?', options: ['He', 'She', 'It', 'They'], correctAnswer: 2, explanation: 'Birlikdagi narsa: "It".' },
        { id: 'ex5-4', type: 'multiple_choice', prompt: 'Which pronoun replaces "Akmal and I"?', options: ['They', 'We', 'You', 'He'], correctAnswer: 1, explanation: 'Men va boshqa shaxs: "We" (Biz).' },
        { id: 'ex5-5', type: 'multiple_choice', prompt: 'Which pronoun replaces "The cars"?', options: ['It', 'They', 'We', 'He'], correctAnswer: 1, explanation: 'Ko\'plikdagi narsalar: "They" (Ular).' },
        { id: 'ex5-6', type: 'fill_blank', prompt: 'Replace with pronoun: "Sarah is a doctor." -> "___ is a doctor."', correctAnswer: 'She', explanation: 'Sarah ayol kishi, demak "She".' },
        { id: 'ex5-7', type: 'fill_blank', prompt: 'Replace with pronoun: "David is my friend." -> "___ is my friend."', correctAnswer: 'He', explanation: 'David erkak kishi, demak "He".' },
        { id: 'ex5-8', type: 'true_false', prompt: 'True or False: The pronoun "I" is always written as a capital letter in English.', correctAnswer: true, explanation: '"I" olmoshi ingliz tilida har doim katta harf bilan yoziladi.' },
        { id: 'ex5-9', type: 'true_false', prompt: 'True or False: "They" can only refer to humans, never to animals or objects.', correctAnswer: false, explanation: '"They" hayvonlar va jonsiz narsalarning ko\'pligi uchun ham ishlatiladi.' },
        { id: 'ex5-10', type: 'matching', prompt: 'Match noun with pronoun:', matchingPairs: [{ left: 'Dilnoza', right: 'She' }, { left: 'Jasur', right: 'He' }, { left: 'The phone', right: 'It' }], correctAnswer: true, explanation: 'Mos kishilik olmoshlari.' },
        { id: 'ex5-11', type: 'sentence_building', prompt: 'Put words in order:', words: ['students.', 'are', 'We', 'university'], correctAnswer: 'We are university students.', explanation: 'Ega (We) boshida keladi.' },
        { id: 'ex5-12', type: 'correct_mistake', prompt: 'Correct: "Me am a student."', options: ['I am a student.', 'Mine am a student.', 'Him am a student.', 'Her am a student.'], correctAnswer: 0, explanation: 'Gapning egasi "I" bo\'ladi, "Me" emas.' },
        { id: 'ex5-13', type: 'translation', prompt: '"Ular juda mehmondo\'st" jumlasining tarjimasi:', options: ['They are very hospitable.', 'We are very hospitable.', 'He is very hospitable.', 'She is very hospitable.'], correctAnswer: 0, explanation: '"They" — ular.' },
        { id: 'ex5-14', type: 'word_ordering', prompt: 'Arrange pronouns in standard order (1st, 2nd, 3rd person singular):', words: ['He', 'I', 'You'], correctAnswer: 'I You He', explanation: '1-shaxs I, 2-shaxs You, 3-shaxs He.' },
        { id: 'ex5-15', type: 'complete_dialogue', prompt: 'A: "Where are Jasur and Alisher?" — B: "___ are at the library."', options: ['They', 'We', 'He', 'It'], correctAnswer: 0, explanation: 'Jasur va Alisher ko\'plikda bo\'lgani uchun "They".' }
      ],
      gamification: {
        xp: 120,
        badgeName: 'Pronoun Champion',
        badgeIcon: '👤',
        achievementDescription: 'Kishilik olmoshlari tizimini to\'liq o\'zlashtirdi!'
      },
      finalQuiz: {
        id: 'qz-a1-5',
        title: 'Lesson 5 Mastery Quiz: Subject Pronouns',
        passingScore: 80,
        questions: [
          { id: 'q5-1', type: 'single', prompt: 'Which pronoun replaces "My sister"?', options: ['He', 'She', 'It', 'We'], correctAnswer: 1, points: 10, explanation: '"My sister" -> She.' },
          { id: 'q5-2', type: 'single', prompt: 'Which pronoun replaces "Karim and you"?', options: ['We', 'They', 'You', 'He'], correctAnswer: 2, points: 10, explanation: 'Karim va siz -> Sizlar (You).' },
          { id: 'q5-3', type: 'single', prompt: 'Which pronoun replaces "The house"?', options: ['He', 'She', 'It', 'They'], correctAnswer: 2, points: 10, explanation: 'Jonsiz bino -> It.' },
          { id: 'q5-4', type: 'single', prompt: 'Which pronoun replaces "The houses" (plural)?', options: ['It', 'They', 'These', 'We'], correctAnswer: 1, points: 10, explanation: 'Ko\'plikdagi binolar -> They.' },
          { id: 'q5-5', type: 'fill_blank', prompt: 'Complete: "Nodir and I are brothers. ___ live in Tashkent."', correctAnswer: 'We', points: 10, explanation: 'Nodir va men -> We (Biz).' },
          { id: 'q5-6', type: 'single', prompt: 'Which of the following is ALWAYS capitalized in English?', options: ['You', 'I', 'We', 'They'], correctAnswer: 1, points: 10, explanation: '"I" olmoshi har doim katta harfda yoziladi.' },
          { id: 'q5-7', type: 'single', prompt: 'Which pronoun refers to a male dog if you treat it generally as an animal?', options: ['It', 'He', 'She', 'You'], correctAnswer: 0, points: 10, explanation: 'Umumiy hayvonlar uchun "It" qo\'llaniladi.' },
          { id: 'q5-8', type: 'single', prompt: 'Which sentence has the correct pronoun subject?', options: ['Him is a doctor.', 'Her is a teacher.', 'She is a teacher.', 'Them are students.'], correctAnswer: 2, points: 10, explanation: 'Ega sifatida "She" to\'g\'ri keladi.' },
          { id: 'q5-9', type: 'fill_blank', prompt: 'Replace with pronoun: "The sun is hot." -> "___ is hot."', correctAnswer: 'It', points: 10, explanation: 'Quyosh -> It.' },
          { id: 'q5-10', type: 'single', prompt: 'Which pronoun represents the person speaking?', options: ['You', 'I', 'He', 'She'], correctAnswer: 1, points: 10, explanation: 'Gapirayotgan shaxs -> I.' }
        ]
      },
      homework: {
        id: 'hw-a1-5',
        title: 'Subject Pronoun Identification & Story Writing',
        instructions: '1. Oila a\'zolaringizdan 4 kishining ismini yozing va har birining yoniga mos kishilik olmoshini qo\'ying.\n2. O\'zingiz yoqtirgan 2 ta buyumni (masalan: telefon, kitob) yozib, ularga mos olmoshni ko\'rsating.\n3. Ushbu olmoshlar qatnashgan 4 ta sodda gap yozib, topshirig\'ingizni platformaga yuboring.',
        dueDateOffsetDays: 3,
        tasks: [
          'List 4 family members with pronouns',
          'List 2 objects with pronouns',
          'Write 4 simple sentences using I, He, She, We'
        ],
        allowFileUpload: true,
        allowAudioUpload: true
      }
    },

    // LESSON 6: Verb To Be: Am, Is, Are
    {
      id: 'les-a1-6',
      order: 6,
      moduleId: 'mod-a1-2',
      moduleTitle: 'MODUL 2. ABOUT ME',
      level: 'A1',
      title: '6. Verb To Be: Am, Is, Are (Darak Shakli)',
      description: '"To Be" (bo\'lmoq) fe\'lining hozirgi zamon darak shakli (Affirmative), to\'liq va qisqartma shakllar (Contractions: I\'m, You\'re, He\'s, She\'s, It\'s, We\'re, They\'re).',
      objectives: [
        '"To Be" fe\'lining mohiyatini va qaysi ega bilan qaysi shakl kelishini yod olish (I am, He/She/It is, We/You/They are)',
        'Qisqartma shakllarni (I\'m, You\'re, He\'s...) to\'g\'ri yozish va talaffuz qilish',
        'Kasblar, his-tuyg\'ular, joylashuv va sifatlarni To Be orqali ifodalash',
        'Kasblar oldidan "a / an" noaniq artiklini qo\'yishni o\'rganish (He is a doctor)'
      ],
      learningOutcomes: [
        '"I student" kabi xatolarni butunlay to\'xtatasiz va to\'g\'ri "I am a student" deysiz',
        'Kundalik holat va his-tuyg\'ularingizni (I am happy, She is busy) erkin bayon qilasiz',
        'So\'zlashuvda tabiiy qisqartmalardan (We\'re ready, They\'re here) to\'g\'ri foydalanasiz'
      ],
      estimatedMinutes: 50,
      videoLesson: {
        title: 'Verb TO BE in Present Simple: Am, Is, Are Made Easy',
        videoUrl: 'https://www.youtube.com/embed/n4NVPg2kHv4',
        durationMinutes: 10,
        explanationUz: 'Ushbu videoda To Be fe\'lining formulasi, har bir kishilik olmoshi bilan bog\'lanishi va qisqartma shakllari misollar bilan tushuntiriladi.',
        transcriptEn: 'Welcome back! Today is one of the most important lessons in English: the verb TO BE. In the present tense, we say: I am, You are, He is, She is, It is, We are, and They are. In everyday speech, we use contractions: I am becomes I\'m, He is becomes He\'s, and They are becomes They\'re.',
        subtitlesEn: 'I am = I\'m. You are = You\'re. He is = He\'s. We are = We\'re.',
        questions: [
          { id: 'vq6-1', question: 'Which form of To Be is used with "He"?', options: ['am', 'is', 'are', 'be'], correctIndex: 1, explanation: 'He bilan "is" ishlatiladi.' },
          { id: 'vq6-2', question: 'What is the contracted form of "They are"?', options: ['They\'s', 'They\'re', 'They\'m', 'Their'], correctIndex: 1, explanation: '"They are" qisqartmasi "They\'re" bo\'ladi.' }
        ]
      },
      detailedTheory: {
        summaryUz: 'Ingliz tilida har qanday to\'liq gapda fe\'l bo\'lishi shart. O\'zbek tilida "Men talabaman" deb aytilganda fe\'l ko\'rinmas bo\'lsa-da, ingliz tilida "am" bog\'lovchi fe\'li qo\'yiladi.',
        rules: [
          {
            title: '1. To Be ning Hozirgi Zamon Qoidasi',
            rule: 'I bilan AM; He, She, It bilan IS; We, You, They bilan ARE ishlatiladi.',
            formula: 'Subject + am / is / are + Noun / Adjective / Place',
            explanationUz: '1) Kimlik/Kasb: I am a teacher. He is an engineer.\n2) Sifat/Holat: She is happy. We are tired.\n3) Joylashuv: They are in Tashkent. It is on the table.',
            commonMistakes: [
              'Xato: I student. (To\'g\'ri: I am a student)',
              'Xato: He are doctor. (To\'g\'ri: He is a doctor — kasb oldidan "a" ham unutilmasin!)'
            ]
          },
          {
            title: '2. Qisqartmalar (Contractions)',
            rule: 'So\'zlashuvda va norasmiy yozuvda qisqartmalar ishlatiladi:',
            formula: 'I am = I\'m | You are = You\'re | He is = He\'s | She is = She\'s | It is = It\'s | We are = We\'re | They are = They\'re',
            explanationUz: '"You\'re" va "your" bir xil talaffuz qilinadi, lekin "You\'re" — siz ekansiz, "your" — sizning degani!'
          }
        ]
      },
      explanation: `To Be fe'lining darak shakllari jadvali:
- **I am** -> **I'm** (I'm from Uzbekistan)
- **You are** -> **You're** (You're welcome)
- **He is** -> **He's** (He's a doctor)
- **She is** -> **She's** (She's very polite)
- **It is** -> **It's** (It's 10 o'clock)
- **We are** -> **We're** (We're ready)
- **They are** -> **They're** (They're students)

Kasblar birlikda bo'lganda oldidan "a" yoki "an" qo'yiladi:
- a teacher, a doctor, a pilot
- an engineer, an architect (unli bilan boshlangani uchun "an")`,
      grammarRules: [
        {
          rule: 'To Be va kasblar oldida artikl',
          formula: 'Subject + is/am + a/an + Singular Profession',
          explanationUz: 'Birlikdagi kasb nomlari oldidan doim "a" yoki "an" artikli qo\'yiladi.',
          examples: [
            { english: 'She is a nurse.', uzbek: 'U hamshira.' },
            { english: 'He is an actor.', uzbek: 'U aktyor.' }
          ]
        }
      ],
      examples: [
        { title: 'O\'zini aytish', english: 'I am a university student in Samarkand.', uzbek: 'Men Samarqanddagi universitet talabasiman.', note: 'I am + a student.' },
        { title: 'Qisqartma I\'m', english: 'I\'m twenty-two years old.', uzbek: 'Men yigirma ikki yoshdaman.', note: 'I\'m qisqartmasi.' },
        { title: 'Kasb aytish (He)', english: 'Davron is an experienced software developer.', uzbek: 'Davron tajribali dasturiy ta\'minot yaratuvchisi.', note: 'an experienced developer.' },
        { title: 'Sifat bilan (She)', english: 'Malika is very hardworking and polite.', uzbek: 'Malika juda mehnatsevar va xushmuomala.', note: 'Sifat oldidan a/an qo\'yilmaydi.' },
        { title: 'Vaqt aytish (It)', english: 'It is five o\'clock in the afternoon.', uzbek: 'Kunning soat beshi.', note: 'Vaqt uchun It is.' },
        { title: 'Hissiyot aytish (We)', english: 'We are excited about our new English course.', uzbek: 'Biz yangi ingliz tili kursimizdan juda hayajondamiz.', note: 'We are + excited.' },
        { title: 'Joylashuv (They)', english: 'The teachers are in the conference room.', uzbek: 'O\'qituvchilar anjumanlar xonasida.', note: 'Joylashuv To Be bilan.' },
        { title: 'Qisqartma We\'re', english: 'We\'re ready to start our practical exercise.', uzbek: 'Biz amaliy mashqimizni boshlashga tayyormiz.', note: 'We\'re -> We are.' },
        { title: 'Qisqartma They\'re', english: 'They\'re from London, England.', uzbek: 'Ular Londondan (Angliya).', note: 'They\'re -> They are.' },
        { title: 'Jonsiz narsa (It)', english: 'This phone is modern and reliable.', uzbek: 'Bu telefon zamonaviy va ishonchli.', note: 'This phone -> is.' }
      ],
      vocabulary: [
        { id: 'v6-1', word: 'Am', phonetic: '/æm/', partOfSpeech: 'verb', meaningUz: 'Bo\'lmoq (faqat I bilan)', definitionEn: 'First person singular present of be.', exampleSentence: 'I am happy today.' },
        { id: 'v6-2', word: 'Is', phonetic: '/ɪz/', partOfSpeech: 'verb', meaningUz: 'Bo\'lmoq (He, She, It bilan)', definitionEn: 'Third person singular present of be.', exampleSentence: 'He is my teacher.' },
        { id: 'v6-3', word: 'Are', phonetic: '/ɑːr/', partOfSpeech: 'verb', meaningUz: 'Bo\'lmoq (We, You, They bilan)', definitionEn: 'Second person singular and plural present of be.', exampleSentence: 'They are ready.' },
        { id: 'v6-4', word: 'Doctor', phonetic: '/ˈdɒktər/', partOfSpeech: 'noun', meaningUz: 'Shifokor, do\'xtir', definitionEn: 'A qualified practitioner of medicine.', exampleSentence: 'She is a dedicated doctor.' },
        { id: 'v6-5', word: 'Teacher', phonetic: '/ˈtiːtʃər/', partOfSpeech: 'noun', meaningUz: 'O\'qituvchi', definitionEn: 'A person who teaches in a school or college.', exampleSentence: 'Mr. Akmal is our teacher.' },
        { id: 'v6-6', word: 'Student', phonetic: '/ˈstjuːdnt/', partOfSpeech: 'noun', meaningUz: 'Talaba, o\'quvchi', definitionEn: 'A person studying at school, college, or university.', exampleSentence: 'I am an English student.' },
        { id: 'v6-7', word: 'Engineer', phonetic: '/ˌendʒɪˈnɪər/', partOfSpeech: 'noun', meaningUz: 'Muhandis', definitionEn: 'A person who designs, builds, or maintains engines or structures.', exampleSentence: 'He is an electrical engineer.' },
        { id: 'v6-8', word: 'Nurse', phonetic: '/nɜːs/', partOfSpeech: 'noun', meaningUz: 'Hamshira', definitionEn: 'A person trained to care for the sick or infirm.', exampleSentence: 'My aunt is a hospital nurse.' },
        { id: 'v6-9', word: 'Happy', phonetic: '/ˈhæpi/', partOfSpeech: 'adjective', meaningUz: 'Xursand, baxtiyor', definitionEn: 'Feeling or showing pleasure or contentment.', exampleSentence: 'We are happy to learn.' },
        { id: 'v6-10', word: 'Ready', phonetic: '/ˈredi/', partOfSpeech: 'adjective', meaningUz: 'Tayyor', definitionEn: 'In a suitable state for an action or situation.', exampleSentence: 'Are you ready for class?' },
        { id: 'v6-11', word: 'Tired', phonetic: '/ˈtaɪəd/', partOfSpeech: 'adjective', meaningUz: 'Charchagan', definitionEn: 'In need of sleep or rest; weary.', exampleSentence: 'I am a little tired tonight.' },
        { id: 'v6-12', word: 'Busy', phonetic: '/ˈbɪzi/', partOfSpeech: 'adjective', meaningUz: 'Band', definitionEn: 'Having a great deal to do.', exampleSentence: 'The professor is busy right now.' },
        { id: 'v6-13', word: 'Excited', phonetic: '/ɪkˈsaɪtɪd/', partOfSpeech: 'adjective', meaningUz: 'Hayajonlangan, xursand', definitionEn: 'Very enthusiastic and eager.', exampleSentence: 'They are excited about the journey.' },
        { id: 'v6-14', word: 'Smart', phonetic: '/smɑːt/', partOfSpeech: 'adjective', meaningUz: 'Aqlli, zehnli', definitionEn: 'Having or showing a quick-witted intelligence.', exampleSentence: 'She is a smart pupil.' },
        { id: 'v6-15', word: 'Kind', phonetic: '/kaɪnd/', partOfSpeech: 'adjective', meaningUz: 'Mehribon, samimiy', definitionEn: 'Having or showing a friendly, generous, and considerate nature.', exampleSentence: 'Our neighbours are very kind.' },
        { id: 'v6-16', word: 'Late', phonetic: '/leɪt/', partOfSpeech: 'adjective', meaningUz: 'Kechikkan', definitionEn: 'Doing something or taking place after the expected time.', exampleSentence: 'We are late for the train.' },
        { id: 'v6-17', word: 'Early', phonetic: '/ˈɜːli/', partOfSpeech: 'adjective', meaningUz: 'Erta, vaqtli', definitionEn: 'Happening or done before the usual or expected time.', exampleSentence: 'He is early today.' },
        { id: 'v6-18', word: 'Cold', phonetic: '/kəʊld/', partOfSpeech: 'adjective', meaningUz: 'Sovuq', definitionEn: 'At a low temperature.', exampleSentence: 'It is cold in winter.' },
        { id: 'v6-19', word: 'Hot', phonetic: '/hɒt/', partOfSpeech: 'adjective', meaningUz: 'Issiq', definitionEn: 'Having a high degree of heat or a high temperature.', exampleSentence: 'It is hot in July.' },
        { id: 'v6-20', word: 'At home', phonetic: '/ət həʊm/', partOfSpeech: 'phrase', meaningUz: 'Uyda', definitionEn: 'In one\'s own house or residence.', exampleSentence: 'My parents are at home.' }
      ],
      listeningActivity: {
        id: 'list-a1-6',
        title: 'Dialogue: Introducing Team Members at Work',
        audioScript: [
          { speaker: 'Manager', text: 'Hello everyone! I am pleased to welcome our new team.' },
          { speaker: 'Employee', text: 'Thank you! We are very happy to be here.' },
          { speaker: 'Manager', text: 'This is Rustam. He is an experienced web designer.' },
          { speaker: 'Rustam', text: 'Pleased to meet you all! I am ready for the new projects.' },
          { speaker: 'Manager', text: 'And this is Nigora. She is our project coordinator. They are both exceptional specialists.' }
        ],
        translationUz: 'Kompaniya rahbarining yangi xodimlarni To Be fe\'li orqali tanishtirishi.',
        questions: [
          { id: 'lq6-1', question: 'What is Rustam\'s profession?', options: ['A teacher', 'A doctor', 'A web designer', 'A driver'], correctIndex: 2, explanation: '"He is an experienced web designer".' },
          { id: 'lq6-2', question: 'What is Nigora\'s role?', options: ['Project coordinator', 'Doctor', 'Student', 'Pilot'], correctIndex: 0, explanation: '"She is our project coordinator".' }
        ]
      },
      readingActivity: {
        id: 'read-a1-6',
        title: 'A Profile of an International Academy',
        level: 'A1',
        wordCount: 125,
        passage: `Welcome to the Global Language Academy! We are a community of dedicated learners from over twenty countries. 

Our teachers are experienced and friendly. Mr. Akmal is our senior lecturer; he is a specialist in general linguistics. Miss Sarah is our communication coach; she is from Oxford, England. Together, they are passionate about educational excellence. 

Our students are very diverse. Some are doctors, others are engineers, and many are high school graduates. The atmosphere in our classrooms is energetic and supportive. Learning English here is an enjoyable adventure.`,
        uzbekTranslation: `Global Til Akademiyasiga xush kelibsiz! Biz yigirmadan ortiq mamlakatdan kelgan fidoiy o'rganuvchilar jamoasimiz.

Bizning o'qituvchilarimiz tajribali va do'stonadir. Janob Akmal — bizning katta o'qituvchimiz; u umumiy tilshunoslik mutaxassisidir. Miss Sara — bizning muloqot murabbiyimiz; u Oksforddan (Angliya). Ular birgalikda ta'lim sifatini oshirishga juda qiziqishadi.

Bizning talabalarimiz juda rang-barang. Ba'zilari shifokorlar, boshqalari muhandislar, ko'plari esa maktab bitiruvchilaridir. Bizning darsxonalarimizdagi muhit jo'shqin va qo'llab-quvvatlovchidir. Bu yerda ingliz tilini o'rganish maroqli sarguzashtdir.`,
        footnotes: [
          { term: 'dedicated', definition: 'fidoiy, o\'z ishiga sodiq' },
          { term: 'atmosphere', definition: 'muhit' }
        ],
        questions: [
          { id: 'rq6-1', question: 'Where is Miss Sarah from?', options: ['From Samarkand', 'From Oxford, England', 'From New York', 'From Tokyo'], correctIndex: 1, explanation: 'Matnda: "she is from Oxford, England".' },
          { id: 'rq6-2', question: 'Which form of To Be describes the teachers in the text?', options: ['Our teachers is', 'Our teachers am', 'Our teachers are experienced', 'Our teachers be'], correctIndex: 2, explanation: 'Ko\'plikda "Our teachers are experienced".' }
        ],
        trueFalseQuestions: [
          { question: 'Mr. Akmal is a senior lecturer.', isTrue: true, explanation: 'Matnda shunday deyilgan.' },
          { question: 'All students have the exact same profession.', isTrue: false, explanation: 'Matnda ba\'zilari shifokor, ba\'zilari muhandis ekanligi aytilgan.' }
        ]
      },
      speakingTask: {
        id: 'sp-a1-6',
        topic: 'Talk About Yourself and Your Job/Studies',
        prompt: 'Mikrofonni yoqing va quyidagi 4 ta ma\'lumotni "To Be" fe\'lidan foydalanib gapirib bering:\n1. Ismingiz va yoshingiz ("I am...")\n2. Kasbingiz yoki o\'qishingiz ("I am a...")\n3. Hozirgi holatingiz ("I am happy / busy...")\n4. Yashash shahringiz ("I am in / from...")',
        prepTimeSeconds: 30,
        speakTimeSeconds: 60,
        criteria: [
          'I am / I\'m to\'g\'ri talaffuzi',
          'Kasb oldidan "a / an" qo\'llash',
          'Sifatlar bilan to\'g\'ri bog\'lash'
        ],
        sampleAnswerText: 'Hello teacher! My name is Malika. I am twenty years old. I am a university student and I am very happy to study English. I am from Samarkand.'
      },
      writingTask: {
        id: 'w-a1-6',
        title: 'Writing Sentences with Am, Is, Are',
        prompt: 'Quyidagi 5 ta gapni to\'g\'ri "am", "is" yoki "are" qo\'yib, to\'liq inglizcha gap holida yozing:\n1. I ___ an eager English learner.\n2. My father ___ a civil engineer.\n3. My mother ___ a mathematics teacher.\n4. We ___ from Uzbekistan.\n5. They ___ very friendly people.',
        minWords: 20,
        maxWords: 70,
        sampleAnswer: '1. I am an eager English learner.\n2. My father is a civil engineer.\n3. My mother is a mathematics teacher.\n4. We are from Uzbekistan.\n5. They are very friendly people.',
        rubric: {
          taskAchievement: 'Barcha 5 ta gap to\'g\'ri to be shakli bilan to\'ldirilgan',
          coherence: 'Raqamlangan toza format',
          lexicalResource: 'Kasblar va sifatlar to\'g\'ri yozilgan',
          grammaticalAccuracy: 'I am / He is / She is / We are / They are qoidasiga 100% rioya qilingan'
        }
      },
      interactiveExercises: [
        { id: 'ex6-1', type: 'multiple_choice', prompt: 'Choose correct form: "She ___ a talented doctor."', options: ['am', 'is', 'are', 'be'], correctAnswer: 1, explanation: 'She bilan "is" keladi.' },
        { id: 'ex6-2', type: 'multiple_choice', prompt: 'Choose correct form: "We ___ ready for the exam."', options: ['am', 'is', 'are', 'be'], correctAnswer: 2, explanation: 'We bilan "are" keladi.' },
        { id: 'ex6-3', type: 'multiple_choice', prompt: 'Choose correct form: "I ___ from Tashkent."', options: ['am', 'is', 'are', 'be'], correctAnswer: 0, explanation: 'I bilan "am" keladi.' },
        { id: 'ex6-4', type: 'multiple_choice', prompt: 'What is the contracted form of "She is"?', options: ['She\'re', 'She\'s', 'She\'m', 'Her\'s'], correctAnswer: 1, explanation: 'She is -> She\'s.' },
        { id: 'ex6-5', type: 'multiple_choice', prompt: 'Choose the correct profession sentence:', options: ['He is doctor.', 'He is a doctor.', 'He are a doctor.', 'He a doctor.'], correctAnswer: 1, explanation: 'Kasblar oldidan "a" qo\'yiladi: "He is a doctor."' },
        { id: 'ex6-6', type: 'fill_blank', prompt: 'Fill in the blank: "The weather ___ sunny today." (am / is / are)', correctAnswer: 'is', explanation: 'Weather (ob-havo) birlikda: "is".' },
        { id: 'ex6-7', type: 'fill_blank', prompt: 'Fill in the blank: "Akmal and Jasur ___ engineers." (am / is / are)', correctAnswer: 'are', explanation: 'Akmal and Jasur ko\'plikda: "are".' },
        { id: 'ex6-8', type: 'true_false', prompt: 'True or False: "You are" can be contracted to "You\'re".', correctAnswer: true, explanation: 'You are -> You\'re.' },
        { id: 'ex6-9', type: 'true_false', prompt: 'True or False: In English, you can say "I student" without "am".', correctAnswer: false, explanation: 'Ingliz tilida fe\'lsiz gap bo\'lmaydi: "I am a student" bo\'lishi shart.' },
        { id: 'ex6-10', type: 'matching', prompt: 'Match pronoun with To Be form:', matchingPairs: [{ left: 'I', right: 'am' }, { left: 'He', right: 'is' }, { left: 'They', right: 'are' }], correctAnswer: true, explanation: 'To Be shakllari.' },
        { id: 'ex6-11', type: 'correct_mistake', prompt: 'Fix mistake: "They is very happy."', options: ['They are very happy.', 'They am very happy.', 'They be very happy.', 'Them are very happy.'], correctAnswer: 0, explanation: '"They are very happy" to\'g\'ri.' },
        { id: 'ex6-12', type: 'sentence_building', prompt: 'Put words in order:', words: ['a', 'teacher.', 'kind', 'is', 'She'], correctAnswer: 'She is a kind teacher.', explanation: 'Tartib: She + is + a kind teacher.' },
        { id: 'ex6-13', type: 'translation', prompt: '"Biz bugun juda bandmiz" jumlasining tarjimasi:', options: ['We are very busy today.', 'We is very busy today.', 'We am very busy today.', 'We busy today.'], correctAnswer: 0, explanation: '"We are very busy today" to\'g\'ri.' },
        { id: 'ex6-14', type: 'word_ordering', prompt: 'Order words:', words: ['an', 'He', 'is', 'engineer.'], correctAnswer: 'He is an engineer.', explanation: 'He is an engineer.' },
        { id: 'ex6-15', type: 'complete_dialogue', prompt: 'A: "Who is that?" — B: "That ___ my teacher, Mr. Akmal."', options: ['is', 'are', 'am', 'be'], correctAnswer: 0, explanation: '"That is my teacher".' }
      ],
      gamification: {
        xp: 130,
        badgeName: 'To Be Master',
        badgeIcon: '⚡',
        achievementDescription: 'Am, Is, Are darak shaklini va kasblar qoidasini mukammal o\'zlashtirdi!'
      },
      finalQuiz: {
        id: 'qz-a1-6',
        title: 'Lesson 6 Mastery Quiz: Verb To Be (Affirmative)',
        passingScore: 80,
        questions: [
          { id: 'q6-1', type: 'single', prompt: 'Which form completes: "I ___ a student"?', options: ['am', 'is', 'are', 'be'], correctAnswer: 0, points: 10, explanation: 'I am a student.' },
          { id: 'q6-2', type: 'single', prompt: 'Which form completes: "He ___ an architect"?', options: ['am', 'is', 'are', 'be'], correctAnswer: 1, points: 10, explanation: 'He is an architect.' },
          { id: 'q6-3', type: 'single', prompt: 'Which form completes: "They ___ from Spain"?', options: ['am', 'is', 'are', 'be'], correctAnswer: 2, points: 10, explanation: 'They are from Spain.' },
          { id: 'q6-4', type: 'single', prompt: 'Which is the correct contraction for "We are"?', options: ['We\'re', 'We\'s', 'We\'m', 'Were'], correctAnswer: 0, points: 10, explanation: 'We are -> We\'re.' },
          { id: 'q6-5', type: 'single', prompt: 'Which sentence is grammatically correct?', options: ['She is nurse.', 'She is a nurse.', 'She are a nurse.', 'Her is nurse.'], correctAnswer: 1, points: 10, explanation: '"She is a nurse" (artikl bilan).' },
          { id: 'q6-6', type: 'fill_blank', prompt: 'Complete: "The cat ___ sleeping." (am / is / are)', correctAnswer: 'is', points: 10, explanation: 'The cat (It) birlikda -> is.' },
          { id: 'q6-7', type: 'single', prompt: 'Which form completes: "You and I ___ friends"?', options: ['am', 'is', 'are', 'be'], correctAnswer: 2, points: 10, explanation: '"You and I" ko\'plik (We), shuning uchun "are".' },
          { id: 'q6-8', type: 'single', prompt: 'What is the contracted form of "It is"?', options: ['It\'s', 'Its', 'It\'re', 'It\'m'], correctAnswer: 0, points: 10, explanation: 'It is -> It\'s.' },
          { id: 'q6-9', type: 'fill_blank', prompt: 'Complete: "Tashkent ___ the capital of Uzbekistan." (am / is / are)', correctAnswer: 'is', points: 10, explanation: 'Tashkent birlikda -> is.' },
          { id: 'q6-10', type: 'single', prompt: 'Which adjective means "enthusiastic about an upcoming event"?', options: ['Tired', 'Late', 'Excited', 'Cold'], correctAnswer: 2, points: 10, explanation: 'Excited — hayajonlangan, intiqlik bilan kutayotgan.' }
        ]
      },
      homework: {
        id: 'hw-a1-6',
        title: 'To Be Affirmative Mastery Sentences',
        instructions: '1. O\'zingiz, oilangiz va do\'stlaringiz haqida To Be fe\'li bilan 5 ta darak gap yozing.\n2. Gaplarning uchtasida qisqartmalardan (I\'m, He\'s, We\'re) foydalaning.\n3. Gaplarni ovoz chiqarib o\'qib, audiosini biriktiring.',
        dueDateOffsetDays: 3,
        tasks: [
          'Write 5 affirmative sentences using am, is, are',
          'Use at least 3 contractions (I\'m, He\'s, We\'re)',
          'Record and upload your audio'
        ],
        allowFileUpload: true,
        allowAudioUpload: true
      }
    },

    // LESSON 7: To Be: Negative and Questions
    {
      id: 'les-a1-7',
      order: 7,
      moduleId: 'mod-a1-2',
      moduleTitle: 'MODUL 2. ABOUT ME',
      level: 'A1',
      title: '7. To Be: Negative and Questions (Inkor va So\'roq Shakli)',
      description: '"To Be" fe\'lining inkor shakli (Negative: not, isn\'t, aren\'t), umumiy so\'roq gaplar (Yes/No questions) va qisqa javoblar (Short answers).',
      objectives: [
        '"not" yuklamasi orqali To Be ning inkor shakllarini yasash (am not, is not / isn\'t, are not / aren\'t)',
        'So\'roq tuzishda "am / is / are" ni egadan oldinga chiqarish qoidasini o\'rganish',
        'Qisqa javoblarni to\'g\'ri aytish ("Yes, I am" / "No, I am not")',
        'Inglizcha xushmuomala suhbatlarda rad etish va tasdiqlash odoblarini egallash'
      ],
      learningOutcomes: [
        'Har qanday noto\'g\'ri fikrni inkor qila olasiz ("I am not tired", "He isn\'t late")',
        'Suhbatdoshga savollar bera olasiz ("Are you from London?", "Is she ready?")',
        'Savollarga to\'liq gap aytib o\'tirmasdan tabiiy qisqa javob qaytarasiz'
      ],
      estimatedMinutes: 50,
      videoLesson: {
        title: 'Verb TO BE: Negatives and Questions with Short Answers',
        videoUrl: 'https://www.youtube.com/embed/SWp_b_xK5gI',
        durationMinutes: 9,
        explanationUz: 'Inkor yasashda "not" ning o\'rni va so\'roq yasashda To Be ning oldinga sakrashi (inversion) animatsiyalar bilan tushuntiriladi.',
        transcriptEn: 'Hello! To make a negative sentence with To Be, just add "not": "I am not tired." For questions, move To Be to the front: "You are a student" becomes "Are you a student?" Short answer: "Yes, I am" or "No, I am not / No, I\'m not."',
        subtitlesEn: 'Am not / Is not (Isn\'t) / Are not (Aren\'t). Are you...? Is he...?',
        questions: [
          { id: 'vq7-1', question: 'Where does the word "not" go in a negative To Be sentence?', options: ['Before the subject', 'After am/is/are', 'At the end of the sentence', 'Before the verb only'], correctIndex: 1, explanation: '"not" To Be fe\'lidan keyin qo\'yiladi: "He is not late".' },
          { id: 'vq7-2', question: 'Can you use a contraction in an affirmative short answer like "Yes, I\'m"?', options: ['Yes, always', 'No, you must say "Yes, I am"', 'Only in British English', 'Only in writing'], correctIndex: 1, explanation: 'Qisqa tasdiq javoblarda qisqartma ishlatilmaydi: "Yes, I am" deyiladi.' }
        ]
      },
      detailedTheory: {
        summaryUz: 'To Be fe\'lida inkor yasash uchun fe\'ldan keyin "not" qo\'yiladi. So\'roq tuzish uchun esa "am / is / are" egadan oldinga o\'tadi.',
        rules: [
          {
            title: '1. Inkor Shakli (Negative Form)',
            rule: 'Subject + am/is/are + NOT + Complement',
            formula: 'I am not | He/She/It is not (isn\'t) | We/You/They are not (aren\'t)',
            explanationUz: 'Eslatma: "am not" uchun "amn\'t" qisqartmasi mavjud emas! Faqat "I\'m not" deyiladi.',
            commonMistakes: ['Xato: I don\'t a doctor. (To\'g\'ri: I am not a doctor — To Be bor joyda do/does ishlatilmaydi!)']
          },
          {
            title: '2. So\'roq Shakli va Qisqa Javoblar (Questions & Short Answers)',
            rule: 'Am / Is / Are + Subject + Complement...?',
            formula: 'Are you ready? -> Yes, I am. / No, I\'m not. | Is he at home? -> Yes, he is. / No, he isn\'t.',
            explanationUz: 'Qisqa tasdiq javoblarda qisqartma (Yes, I\'m / Yes, he\'s) QAT\'IYAN ISHLATILMAYDI! To\'liq aytiladi: "Yes, I am", "Yes, he is".',
            commonMistakes: [
              'Xato: Are you a student? — Yes, I\'m. (To\'g\'ri: Yes, I am)',
              'Xato: Is she doctor? (To\'g\'ri: Is she a doctor?)'
            ]
          }
        ]
      },
      explanation: `**1. Inkor shakli (Negative):**
- I am not -> I'm not
- He is not -> He's not / He isn't
- She is not -> She's not / She isn't
- It is not -> It's not / It isn't
- We are not -> We're not / We aren't
- You are not -> You're not / You aren't
- They are not -> They're not / They aren't

**2. So'roq shakli (Questions):**
- Am I late? (Kechikdimmi?)
- Are you ready? (Tayyormisiz?)
- Is he your brother? (U sizning akangizmi?)
- Is she at university? (U universitetdami?)
- Is it expensive? (U qimmatmi?)
- Are we on time? (Biz o'z vaqtidamizmi?)
- Are they from Samarkand? (Ular Samarqanddanmi?)`,
      grammarRules: [
        {
          rule: 'To Be so\'roq inversiyasi',
          formula: 'Darak: S + Verb | So\'roq: Verb + S...?',
          explanationUz: 'To Be fe\'li yordamchi fe\'lsiz o\'zi egadan oldinga o\'tib so\'roq yasaydi.',
          examples: [
            { english: 'She is a doctor. -> Is she a doctor?', uzbek: 'U shifokor. -> U shifokormi?' },
            { english: 'They are students. -> Are they students?', uzbek: 'Ular talabalar. -> Ular talabalarmi?' }
          ]
        }
      ],
      examples: [
        { title: 'Inkor gap (I)', english: 'I am not tired at all today.', uzbek: 'Men bugun umuman charchamaganman.', note: 'am + not.' },
        { title: 'Inkor gap (He)', english: 'Davron isn\'t at the office right now.', uzbek: 'Davron hozir idorada emas.', note: 'isn\'t -> is not.' },
        { title: 'Inkor gap (They)', english: 'They aren\'t angry; they are very happy.', uzbek: 'Ular jahldor emas, ular juda xursand.', note: 'aren\'t -> are not.' },
        { title: 'Savol va tasdiq javob', english: 'Are you from Uzbekistan? — Yes, I am.', uzbek: 'Siz O\'zbekistondanmisiz? — Ha, shundayman.', note: 'Yes, I am (to\'liq).' },
        { title: 'Savol va inkor javob', english: 'Is this seat free? — No, it isn\'t.', uzbek: 'Bu o\'rindiq bo\'shmi? — Yo\'q, band.', note: 'No, it isn\'t.' },
        { title: 'Kasb so\'rovi', english: 'Is your mother a teacher? — Yes, she is.', uzbek: 'Onangiz o\'qituvchimi? — Ha, shunday.', note: 'Is she a teacher?' },
        { title: 'Holat so\'rovi', english: 'Are they ready for the lesson? — Yes, they are.', uzbek: 'Ular darsga tayyormi? — Ha, tayyor.', note: 'Are they ready?' },
        { title: 'Narx/Qimmatlik', english: 'Is that computer expensive? — No, it is quite cheap.', uzbek: 'Anavi kompyuter qimmatmi? — Yo\'q, ancha arzon.', note: 'Is it expensive?' },
        { title: 'Kechikish inkor', english: 'Don\'t worry, you aren\'t late.', uzbek: 'Xavotir olmang, siz kechikmadingiz.', note: 'You aren\'t late.' },
        { title: 'Qisqa javob qoidasi', english: 'Is he your friend? — Yes, he is.', uzbek: 'U sizning do\'stingizmi? — Ha, do\'stim.', note: '"Yes, he\'s" deb bo\'lmaydi.' }
      ],
      vocabulary: [
        { id: 'v7-1', word: 'Negative', phonetic: '/ˈneɡətɪv/', partOfSpeech: 'adjective/noun', meaningUz: 'Inkor (shakl)', definitionEn: 'Expressing denial or refusal.', exampleSentence: 'Add "not" to form a negative sentence.' },
        { id: 'v7-2', word: 'Question', phonetic: '/ˈkwestʃən/', partOfSpeech: 'noun', meaningUz: 'Savol', definitionEn: 'A sentence worded or expressed so as to elicit information.', exampleSentence: 'Ask a question if you do not understand.' },
        { id: 'v7-3', word: 'Short answer', phonetic: '/ʃɔːt ˈɑːnsər/', partOfSpeech: 'noun', meaningUz: 'Qisqa javob', definitionEn: 'A concise reply using a subject pronoun and auxiliary verb.', exampleSentence: '"Yes, I am" is a short answer.' },
        { id: 'v7-4', word: 'Not', phonetic: '/nɒt/', partOfSpeech: 'adverb', meaningUz: 'Emas (inkor yuklamasi)', definitionEn: 'Used with an auxiliary verb or "be" to form the negative.', exampleSentence: 'I am not late.' },
        { id: 'v7-5', word: 'Isn\'t', phonetic: '/ˈɪznt/', partOfSpeech: 'contraction', meaningUz: 'Is not ning qisqartmasi', definitionEn: 'Contraction of is not.', exampleSentence: 'He isn\'t at home.' },
        { id: 'v7-6', word: 'Aren\'t', phonetic: '/ɑːnt/', partOfSpeech: 'contraction', meaningUz: 'Are not ning qisqartmasi', definitionEn: 'Contraction of are not.', exampleSentence: 'They aren\'t ready.' },
        { id: 'v7-7', word: 'Free', phonetic: '/friː/', partOfSpeech: 'adjective', meaningUz: 'Bo\'sh; tekin', definitionEn: 'Not occupied; available.', exampleSentence: 'Is this chair free?' },
        { id: 'v7-8', word: 'Busy', phonetic: '/ˈbɪzi/', partOfSpeech: 'adjective', meaningUz: 'Band', definitionEn: 'Occupied with activity or work.', exampleSentence: 'They aren\'t busy today.' },
        { id: 'v7-9', word: 'Expensive', phonetic: '/ɪkˈspensɪv/', partOfSpeech: 'adjective', meaningUz: 'Qimmat', definitionEn: 'Costing a lot of money.', exampleSentence: 'This car is not expensive.' },
        { id: 'v7-10', word: 'Cheap', phonetic: '/tʃiːp/', partOfSpeech: 'adjective', meaningUz: 'Arzon', definitionEn: 'Low in price; worth more than its cost.', exampleSentence: 'The bus ticket is very cheap.' },
        { id: 'v7-11', word: 'Right', phonetic: '/raɪt/', partOfSpeech: 'adjective', meaningUz: 'To\'g\'ri, haq', definitionEn: 'True or correct as a fact.', exampleSentence: 'Are you right about this answer?' },
        { id: 'v7-12', word: 'Wrong', phonetic: '/rɒŋ/', partOfSpeech: 'adjective', meaningUz: 'Noto\'g\'ri, xato', definitionEn: 'Not correct; mistaken.', exampleSentence: 'No, that spelling is wrong.' },
        { id: 'v7-13', word: 'Sure', phonetic: '/ʃʊər/', partOfSpeech: 'adjective', meaningUz: 'Ishonchi komil', definitionEn: 'Confident in what one thinks or knows.', exampleSentence: 'Are you sure about the time?' },
        { id: 'v7-14', word: 'Hungry', phonetic: '/ˈhʌŋɡri/', partOfSpeech: 'adjective', meaningUz: 'Qorni och', definitionEn: 'Feeling or displaying the need for food.', exampleSentence: 'Are you hungry? Let us eat.' },
        { id: 'v7-15', word: 'Thirsty', phonetic: '/ˈθɜːsti/', partOfSpeech: 'adjective', meaningUz: 'Chanqagan', definitionEn: 'Feeling a need to drink.', exampleSentence: 'I am thirsty; I need water.' },
        { id: 'v7-16', word: 'Afraid', phonetic: '/əˈfreɪd/', partOfSpeech: 'adjective', meaningUz: 'Qo\'rqqan', definitionEn: 'Feeling fear or anxiety; frightened.', exampleSentence: 'He is not afraid of speaking English.' },
        { id: 'v7-17', word: 'Married', phonetic: '/ˈmærid/', partOfSpeech: 'adjective', meaningUz: 'Turmush qurgan, uylangan', definitionEn: 'Joined in marriage.', exampleSentence: 'Is she married or single?' },
        { id: 'v7-18', word: 'Single', phonetic: '/ˈsɪŋɡl/', partOfSpeech: 'adjective', meaningUz: 'Bo\'ydoq, turmush qurmagan', definitionEn: 'Not married or in a relationship.', exampleSentence: 'He is single.' },
        { id: 'v7-19', word: 'Together', phonetic: '/təˈɡeðər/', partOfSpeech: 'adverb', meaningUz: 'Birgalikda, birga', definitionEn: 'With or in proximity to another person or people.', exampleSentence: 'Are they together in this project?' },
        { id: 'v7-20', word: 'Alone', phonetic: '/əˈləʊn/', partOfSpeech: 'adjective/adverb', meaningUz: 'Yolg\'iz', definitionEn: 'Having no one else present; on one\'s own.', exampleSentence: 'She is not alone; her friends are here.' }
      ],
      listeningActivity: {
        id: 'list-a1-7',
        title: 'Dialogue: Quick Q&A at the Reception Desk',
        audioScript: [
          { speaker: 'Guest', text: 'Excuse me, are you the hotel manager?' },
          { speaker: 'Staff', text: 'No, I am not. I am the receptionist. The manager isn\'t here today.' },
          { speaker: 'Guest', text: 'I see. Is Room 204 ready for check-in?' },
          { speaker: 'Staff', text: 'Yes, it is! Here is your room key.' },
          { speaker: 'Guest', text: 'Thank you. Is breakfast included in the booking?' },
          { speaker: 'Staff', text: 'Yes, it is. Breakfast is served from 7 AM to 10 AM.' }
        ],
        translationUz: 'Mehmonxonada To Be ning inkor va so\'roq shakllariga oid real muloqot.',
        questions: [
          { id: 'lq7-1', question: 'Is the staff member the hotel manager?', options: ['Yes, he is', 'No, he isn\'t', 'He is the chef', 'Not mentioned'], correctIndex: 1, explanation: 'Xodim aytadi: "No, I am not. I am the receptionist".' },
          { id: 'lq7-2', question: 'Is Room 204 ready?', options: ['No, it isn\'t', 'Yes, it is', 'It is closed', 'Tomorrow'], correctIndex: 1, explanation: '"Yes, it is! Here is your room key".' }
        ]
      },
      readingActivity: {
        id: 'read-a1-7',
        title: 'Clearing Up Misunderstandings',
        level: 'A1',
        wordCount: 125,
        passage: `In international settings, asking polite questions helps avoid misunderstandings. For example, when you attend an international conference, you might ask: "Excuse me, is this seat free?" If the answer is "Yes, it is", you can sit comfortably. If the answer is "No, it isn't; my colleague is sitting here", you simply smile and find another seat.

Similarly, when meeting new colleagues, don't assume their professions. You can ask: "Are you an engineer?" They might reply: "No, I am not an engineer; I am a graphic designer." Asking clear questions and understanding negative answers makes you a respectful and confident communicator.`,
        uzbekTranslation: `Xalqaro muhitda xushmuomala savollar berish tushunmovchiliklarning oldini oladi. Masalan, xalqaro anjumanda qatnashayotganingizda: "Kechirasiz, bu o'rindiq bo'shmi?" deb so'rashingiz mumkin. Agar javob "Ha, bo'sh" (Yes, it is) bo'lsa, bemalol o'tirishingiz mumkin. Agar javob "Yo'q, bo'sh emas; hamkasbim bu yerda o'tiribdi" (No, it isn't) bo'lsa, shunchaki jilmayib boshqa o'rindiq topasiz.

Xuddi shunday, yangi hamkasblar bilan uchrashganda ularning kasbini taxmin qilib o'tirmang. "Siz muhandismisiz?" (Are you an engineer?) deb so'rashingiz mumkin. Ular: "Yo'q, men muhandis emasman; men grafik dizaynerman" (No, I am not an engineer; I am a graphic designer) deb javob berishlari mumkin. Aniq savollar berish va inkor javoblarni to'g'ri tushunish sizni hurmatli va o'ziga ishongan suhbatdoshga aylantiradi.`,
        footnotes: [
          { term: 'misunderstanding', definition: 'tushunmovchilik' },
          { term: 'assume', definition: 'taxmin qilmoq' }
        ],
        questions: [
          { id: 'rq7-1', question: 'What polite question can you ask about an empty chair?', options: ['Is this chair red?', 'Is this seat free?', 'Who made this chair?', 'How much is this chair?'], correctIndex: 1, explanation: 'Matnda: "Excuse me, is this seat free?".' },
          { id: 'rq7-2', question: 'What is the negative reply if someone is NOT an engineer?', options: ['No, I am not an engineer', 'Yes, I am', 'I have an engineer', 'He are not'], correctIndex: 0, explanation: 'To\'g\'ri inkor: "No, I am not an engineer".' }
        ],
        trueFalseQuestions: [
          { question: '"No, it isn\'t" means the seat is available.', isTrue: false, explanation: '"No, it isn\'t" o\'rindiq band ekanligini bildiradi.' },
          { question: 'Asking questions avoids misunderstandings.', isTrue: true, explanation: 'Matn boshida shunday ta\'kidlangan.' }
        ]
      },
      speakingTask: {
        id: 'sp-a1-7',
        topic: 'Yes/No Questions and Short Answers Drill',
        prompt: 'Mikrofonni yoqing va quyidagi 4 ta savolga inglizcha to\'g\'ri qisqa javob qaytaring:\n1. Are you a student? (Yes...)\n2. Are you from London? (No...)\n3. Is English difficult? (No...)\n4. Are you ready for today\'s challenge? (Yes...)',
        prepTimeSeconds: 30,
        speakTimeSeconds: 60,
        criteria: [
          'Qisqa tasdiq javobda to\'liq To Be aytish ("Yes, I am")',
          'Inkor javobda qisqartmani to\'g\'ri aytish ("No, I\'m not" / "No, it isn\'t")',
          'Intonatsiyani to\'g\'ri tushirish'
        ],
        sampleAnswerText: '1. Yes, I am. 2. No, I am not; I am from Uzbekistan. 3. No, it isn\'t; it is very interesting. 4. Yes, I am definitely ready!'
      },
      writingTask: {
        id: 'w-a1-7',
        title: 'Negative and Interrogative Transformation Task',
        prompt: 'Berilgan 4 ta darak gapni:\n   a) Inkor shaklga aylantiring (not / isn\'t / aren\'t)\n   b) So\'roq gapga aylantiring va qisqa javob yozing\n\n1. He is a doctor.\n2. They are from Spain.\n3. The coffee is hot.\n4. You are ready.',
        minWords: 30,
        maxWords: 90,
        sampleAnswer: '1. Negative: He is not a doctor. / Question: Is he a doctor? — Yes, he is.\n2. Negative: They aren\'t from Spain. / Question: Are they from Spain? — No, they aren\'t.\n3. Negative: The coffee isn\'t hot. / Question: Is the coffee hot? — Yes, it is.\n4. Negative: You aren\'t ready. / Question: Are you ready? — Yes, I am.',
        rubric: {
          taskAchievement: 'Barcha 4 ta gap inkor va so\'roqqa to\'g\'ri o\'girilgan',
          coherence: 'Aniq va tushunarli tartib',
          lexicalResource: 'isn\'t, aren\'t, am not to\'g\'ri qo\'llanilgan',
          grammaticalAccuracy: 'So\'roq inversiyasi va qisqa javoblar qoidasi 100% to\'g\'ri'
        }
      },
      interactiveExercises: [
        { id: 'ex7-1', type: 'multiple_choice', prompt: 'Make negative: "He is tired."', options: ['He not tired.', 'He is not tired.', 'He doesn\'t tired.', 'He isn\'t not tired.'], correctAnswer: 1, explanation: 'To\'g\'ri inkor: "He is not tired" yoki "He isn\'t tired".' },
        { id: 'ex7-2', type: 'multiple_choice', prompt: 'Turn into a question: "They are ready."', options: ['Are they ready?', 'They are ready?', 'Do they ready?', 'Is they ready?'], correctAnswer: 0, explanation: 'So\'roqda "Are" egadan oldinga o\'tadi: "Are they ready?"' },
        { id: 'ex7-3', type: 'multiple_choice', prompt: 'What is the correct short answer to: "Is she a doctor?"', options: ['Yes, she\'s.', 'Yes, she is.', 'Yes, she does.', 'Yes, she has.'], correctAnswer: 1, explanation: 'Tasdiq qisqa javobda qisqartma ishlatilmaydi: "Yes, she is."' },
        { id: 'ex7-4', type: 'fill_blank', prompt: 'Fill in the negative contraction: "He ___ at school today." (is not)', correctAnswer: "isn't", explanation: 'is not -> isn\'t.' },
        { id: 'ex7-5', type: 'fill_blank', prompt: 'Fill in the negative contraction: "We ___ late." (are not)', correctAnswer: "aren't", explanation: 'are not -> aren\'t.' },
        { id: 'ex7-6', type: 'true_false', prompt: 'True or False: "I am not" can be contracted to "I amn\'t".', correctAnswer: false, explanation: '"amn\'t" so\'zi mavjud emas, faqat "I\'m not" deyiladi.' },
        { id: 'ex7-7', type: 'true_false', prompt: 'True or False: In questions, To Be comes before the subject.', correctAnswer: true, explanation: 'To Be so\'roq gapda egadan oldinga chiqadi.' },
        { id: 'ex7-8', type: 'matching', prompt: 'Match question with answer:', matchingPairs: [{ left: 'Are you hungry?', right: 'Yes, I am.' }, { left: 'Is he late?', right: 'No, he isn\'t.' }, { left: 'Are they cold?', right: 'Yes, they are.' }], correctAnswer: true, explanation: 'Mos savol-javoblar.' },
        { id: 'ex7-9', type: 'correct_mistake', prompt: 'Fix mistake: "Do you are a student?"', options: ['Are you a student?', 'You are a student?', 'Is you a student?', 'Be you a student?'], correctAnswer: 0, explanation: 'To Be bor joyda "Do" ishlatilmaydi: "Are you a student?"' },
        { id: 'ex7-10', type: 'sentence_building', prompt: 'Put words in order to make a question:', words: ['from', 'she', 'Is', 'Samarkand?'], correctAnswer: 'Is she from Samarkand?', explanation: 'Tartib: Is + she + from Samarkand?' },
        { id: 'ex7-11', type: 'translation', prompt: '"Bu xato emas" jumlasining tarjimasi:', options: ['This is not wrong.', 'This are not wrong.', 'This not wrong.', 'This no wrong.'], correctAnswer: 0, explanation: '"This is not wrong" to\'g\'ri.' },
        { id: 'ex7-12', type: 'word_ordering', prompt: 'Order words in negative sentence:', words: ['tired.', 'not', 'am', 'I'], correctAnswer: 'I am not tired.', explanation: 'I am not tired.' },
        { id: 'ex7-13', type: 'multiple_choice', prompt: 'Choose correct negative: "The books ___ on the shelf."', options: ['isn\'t', 'aren\'t', 'amn\'t', 'not'], correctAnswer: 1, explanation: 'The books ko\'plikda bo\'lgani uchun "aren\'t".' },
        { id: 'ex7-14', type: 'complete_dialogue', prompt: 'A: "Is this your bag?" — B: "No, ___"', options: ['it isn\'t.', 'I am not.', 'she isn\'t.', 'they aren\'t.'], correctAnswer: 0, explanation: 'Bag jonsiz birlik -> "No, it isn\'t."' },
        { id: 'ex7-15', type: 'multiple_choice', prompt: 'Which sentence is NOT correct?', options: ['I\'m not a teacher.', 'He isn\'t here.', 'Yes, I\'m.', 'No, they aren\'t.'], correctAnswer: 2, explanation: '"Yes, I\'m" xato, tasdiq qisqa javobda "Yes, I am" deyiladi.' }
      ],
      gamification: {
        xp: 140,
        badgeName: 'Inversion Inquisitor',
        badgeIcon: '❓',
        achievementDescription: 'Inkor va so\'roq gaplarni, qisqa javoblarni to\'liq egalladi!'
      },
      finalQuiz: {
        id: 'qz-a1-7',
        title: 'Lesson 7 Mastery Quiz: To Be (Negative & Questions)',
        passingScore: 80,
        questions: [
          { id: 'q7-1', type: 'single', prompt: 'Which is the correct negative sentence?', options: ['She is no happy.', 'She is not happy.', 'She not happy.', 'She doesn\'t happy.'], correctAnswer: 1, points: 10, explanation: 'She is not happy.' },
          { id: 'q7-2', type: 'single', prompt: 'How do you ask if someone is a teacher?', options: ['Are you a teacher?', 'Do you a teacher?', 'Is you a teacher?', 'You a teacher?'], correctAnswer: 0, points: 10, explanation: 'Are you a teacher?' },
          { id: 'q7-3', type: 'single', prompt: 'What is the correct short answer to "Is it cold outside?" (Affirmative)', options: ['Yes, it\'s.', 'Yes, it is.', 'Yes, it does.', 'Yes, is.'], correctAnswer: 1, points: 10, explanation: 'Yes, it is.' },
          { id: 'q7-4', type: 'single', prompt: 'What is the contracted form of "We are not"?', options: ['We aren\'t', 'We isn\'t', 'We don\'t', 'We amn\'t'], correctAnswer: 0, points: 10, explanation: 'We aren\'t.' },
          { id: 'q7-5', type: 'fill_blank', prompt: 'Complete: "___ he your brother?" (Am / Is / Are)', correctAnswer: 'Is', points: 10, explanation: 'He bilan "Is" oldinga chiqadi.' },
          { id: 'q7-6', type: 'single', prompt: 'Complete: "Are you hungry?" — "No, ___"', options: ['I am not.', 'I aren\'t.', 'I not am.', 'I don\'t.'], correctAnswer: 0, points: 10, explanation: 'No, I am not.' },
          { id: 'q7-7', type: 'single', prompt: 'Which question is formed correctly?', options: ['Are the children asleep?', 'Is the children asleep?', 'Be the children asleep?', 'The children are asleep?'], correctAnswer: 0, points: 10, explanation: 'Children ko\'plik -> Are the children asleep?' },
          { id: 'q7-8', type: 'single', prompt: 'Which of the following is INCORRECT?', options: ['I\'m not ready.', 'She isn\'t ready.', 'They aren\'t ready.', 'He amn\'t ready.'], correctAnswer: 3, points: 10, explanation: '"amn\'t" xato shakl.' },
          { id: 'q7-9', type: 'fill_blank', prompt: 'Complete: "The tickets ___ expensive; they are only $5." (are not / is not)', correctAnswer: 'are not', points: 10, explanation: 'Tickets ko\'plikda -> are not.' },
          { id: 'q7-10', type: 'single', prompt: 'What does "Are you sure?" mean in Uzbek?', options: ['Ishonchingiz komilmi?', 'Qayerdasiz?', 'Kimsiz?', 'Qanchaga sotib oldingiz?'], correctAnswer: 0, points: 10, explanation: '"Are you sure?" — Ishonchingiz komilmi?' }
        ]
      },
      homework: {
        id: 'hw-a1-7',
        title: 'Negative & Questions Transformation Drill',
        instructions: '1. O\'zingiz haqingizda 3 ta inkor gap yozing (masalan: I am not lazy, I am not late...).\n2. Do\'stingizga berishingiz mumkin bo\'lgan 3 ta "Are you...?" yoki "Is he...?" savolini tuzing.\n3. Har bir savolga qisqa javob (Yes, I am / No, he isn\'t) biriktirib topshiring.',
        dueDateOffsetDays: 3,
        tasks: [
          'Write 3 negative sentences about yourself',
          'Write 3 questions with To Be',
          'Add short answers to each question'
        ],
        allowFileUpload: true,
        allowAudioUpload: true
      }
    },

    // LESSON 8: Personal Information
    {
      id: 'les-a1-8',
      order: 8,
      moduleId: 'mod-a1-2',
      moduleTitle: 'MODUL 2. ABOUT ME',
      level: 'A1',
      title: '8. Personal Information (Shaxsiy Ma\'lumotlar)',
      description: 'Shaxsiy anketalar va ro\'yxatga olish shakllarini to\'ldirish (First name, Last name, Address, Nationality, Occupation, Marital status, Email, Phone).',
      objectives: [
        'Xalqaro anketalardagi (First name, Surname, DOB, Nationality) atamalarni aniq tushunish',
        'Shaxsiy ma\'lumotlar haqidagi savollarni berish va javob berish (What is your name? What is your job?)',
        'Rasmiy vizalar, mehmonxonalar va kurslarga ro\'yxatdan o\'tish shakllarini xatosiz to\'ldirish',
        'O\'z shaxsiy profilingiz haqida 5-6 ta to\'liq gapdan iborat matn yozish'
      ],
      learningOutcomes: [
        'Aeroport va mehmonxona kirish anketalarini mustaqil ravishda to\'ldira olasiz',
        'Rasmiy muloqotda o\'z shaxsiy ma\'lumotlaringizni tushunarli bayon qilasiz',
        'Chet ellik hamkorlar bilan vizitka yoki profil ma\'lumotlarini almashasiz'
      ],
      estimatedMinutes: 50,
      videoLesson: {
        title: 'How to Fill in Official Forms and Give Personal Information in English',
        videoUrl: 'https://www.youtube.com/embed/5U_7Kj0bYjA',
        durationMinutes: 10,
        explanationUz: 'Ushbu videoda xalqaro anketa (Application form) namunalari ko\'rib chiqiladi: First name, Surname, Date of Birth (DOB), Nationality va Marital status bandlari tushuntiriladi.',
        transcriptEn: 'Welcome! When travelling or enrolling in an international school, you must complete registration forms. "First name" is your given name, "Surname" or "Last name" is your family name, "DOB" stands for Date of Birth, and "Occupation" is your job. Let us fill one out together!',
        subtitlesEn: 'First name / Surname / Nationality / Date of birth / Occupation.',
        questions: [
          { id: 'vq8-1', question: 'What does "Surname" mean on an official form?', options: ['Your first name', 'Your family name / last name', 'Your city name', 'Your pet name'], correctIndex: 1, explanation: 'Surname — bu familiya (last name).' },
          { id: 'vq8-2', question: 'What does "DOB" stand for?', options: ['Day of Business', 'Date of Birth', 'Department of Books', 'Date of Booking'], correctIndex: 1, explanation: 'DOB — Date of Birth (Tug\'ilgan sana).' }
        ]
      },
      detailedTheory: {
        summaryUz: 'Shaxsiy ma\'lumotlar bilan ishlash chet elga borganda, universitetga hujjat topshirganda yoki onlayn xizmatlardan ro\'yxatdan o\'tganda eng ko\'p talab qilinadigan ko\'nikmadir.',
        rules: [
          {
            title: '1. Asosiy Anketa Maydonlari (Form Fields)',
            rule: 'Har bir bandning xalqaro standart ma\'nosi bor:',
            formula: 'First name: Ism | Surname / Last name: Familiya | DOB: Tug\'ilgan sana | Country: Mamlakat | Nationality: Millat / Fuqarolik | Occupation: Kasb | Marital status: Oilaviy holat',
            explanationUz: 'Country (Mamlakat: Uzbekistan) va Nationality (Millat/Fuqarolik: Uzbek) bir-biridan farq qiladi. Kasb (Occupation) maydoniga "Student", "Engineer", "Teacher" kabi kasblar yoziladi.',
            commonMistakes: [
              'First name va Last name ni adashtirish: First name bu sizning ismingiz (masalan, Akmal), Last name esa familiyangiz (masalan, Qodirov).'
            ]
          },
          {
            title: '2. Shaxsiy Ma\'lumotlar Haqidagi Savollar',
            rule: '"What is your..." tuzilishi:',
            formula: 'What is your name? | What is your address? | What is your nationality? | What is your phone number? | What do you do? (Kasbingiz nima?)',
            explanationUz: '"What do you do?" savoli "Kasbingiz nima? Nima ish qilasiz?" degan ma\'noni beradi.'
          }
        ]
      },
      explanation: `Shaxsiy ma'lumotlar anketasi (Personal Information Form):
- **First Name:** Akmal
- **Surname / Last Name:** Qodirov
- **Age:** 25
- **Date of Birth (DOB):** 15/05/1999 (Day/Month/Year)
- **Nationality:** Uzbek
- **Country of Residence:** Uzbekistan
- **City:** Tashkent
- **Occupation:** Software Engineer
- **Marital Status:** Single / Married
- **Email:** akmal.qodirov@example.com
- **Phone Number:** +998 90 123 4567`,
      grammarRules: [
        {
          rule: 'Fuqarolik va kasb grammatikasi',
          formula: 'I am + Nationality (I am Uzbek) | I am a/an + Profession (I am an engineer)',
          explanationUz: 'Millat/fuqarolik oldidan artikl qo\'yilmaydi (I am Uzbek), lekin kasblar oldidan "a / an" qo\'yiladi (I am an engineer).',
          examples: [
            { english: 'She is Uzbek.', uzbek: 'U o\'zbek.' },
            { english: 'She is an Uzbek doctor.', uzbek: 'U o\'zbek shifokori.' }
          ]
        }
      ],
      examples: [
        { title: 'Ism so\'rash', english: 'What is your full name? — My full name is Anora Abdurasulovna.', uzbek: 'To\'liq ismingiz nima? — Mening to\'liq ismim Anora Abdurasulovna.', note: 'To\'liq ism-familiya.' },
        { title: 'Millat aytish', english: 'What is your nationality? — I am Uzbek.', uzbek: 'Millatingiz/fuqaroligingiz nima? — Men o\'zbekman.', note: 'Nationality oldidan artikl yo\'q.' },
        { title: 'Kasb so\'rash', english: 'What is your occupation? — I am an English teacher.', uzbek: 'Kasbingiz nima? — Men ingliz tili o\'qituvchisiman.', note: 'an English teacher.' },
        { title: 'Manzil aytish', english: 'What is your address? — I live at 14 Navoiy Street, Tashkent.', uzbek: 'Manzilingiz qayerda? — Men Toshkent shahri, Navoiy ko\'chasi 14-uyda yashayman.', note: 'Aniq manzil.' },
        { title: 'Oilaviy holat', english: 'What is your marital status? — I am single.', uzbek: 'Oilaviy holatingiz qanday? — Men bo\'ydoqman/turmush qurmaganman.', note: 'Single yoki Married.' },
        { title: 'Email aytish', english: 'My email address is student@academy.uz.', uzbek: 'Mening elektron pochtam student@academy.uz.', note: '@ belgisi "at", . belgisi "dot" deyiladi.' },
        { title: 'Tug\'ilgan joy', english: 'Where were you born? — I was born in Bukhara.', uzbek: 'Qayerda tug\'ilgansiz? — Men Buxoroda tug\'ilganman.', note: 'Tug\'ilgan joy.' },
        { title: 'Kasbni boshqacha so\'rash', english: 'What do you do for a living? — I am a web designer.', uzbek: 'Nima ish qilasiz? — Men veb-dizaynerman.', note: 'What do you do?' },
        { title: 'Anketa imzolash', english: 'Please sign your name at the bottom of the registration form.', uzbek: 'Iltimos, ro\'yxatga olish formasining pastki qismiga imzo cheking.', note: 'Sign your name — imzo qo\'ymoq.' },
        { title: 'Anketani topshirish', english: 'Here is my completed application form.', uzbek: 'Mana mening to\'ldirilgan ariza shaklim.', note: 'Completed application.' }
      ],
      vocabulary: [
        { id: 'v8-1', word: 'Personal', phonetic: '/ˈpɜːsənl/', partOfSpeech: 'adjective', meaningUz: 'Shaxsiy', definitionEn: 'Belonging to or affecting a particular person.', exampleSentence: 'Keep your personal password secure.' },
        { id: 'v8-2', word: 'Information', phonetic: '/ˌɪnfəˈmeɪʃn/', partOfSpeech: 'noun', meaningUz: 'Ma\'lumot', definitionEn: 'Facts provided or learned about something or someone.', exampleSentence: 'Fill in your personal information.' },
        { id: 'v8-3', word: 'First name', phonetic: '/ˈfɜːst neɪm/', partOfSpeech: 'noun', meaningUz: 'Ism (tug\'ilganda berilgan)', definitionEn: 'A personal name given to someone at birth.', exampleSentence: 'My first name is Jasur.' },
        { id: 'v8-4', word: 'Last name', phonetic: '/ˈlɑːst neɪm/', partOfSpeech: 'noun', meaningUz: 'Familiya', definitionEn: 'The name that you share with other members of your family; surname.', exampleSentence: 'His last name is Aliyev.' },
        { id: 'v8-5', word: 'Address', phonetic: '/əˈdres/', partOfSpeech: 'noun', meaningUz: 'Manzil', definitionEn: 'The particulars of the place where someone lives or an organization is situated.', exampleSentence: 'Write your home address clearly.' },
        { id: 'v8-6', word: 'Nationality', phonetic: '/ˌnæʃəˈnæləti/', partOfSpeech: 'noun', meaningUz: 'Millat, fuqarolik', definitionEn: 'The status of belonging to a particular nation.', exampleSentence: 'Her nationality is Uzbek.' },
        { id: 'v8-7', word: 'Country', phonetic: '/ˈkʌntri/', partOfSpeech: 'noun', meaningUz: 'Mamlakat, davlat', definitionEn: 'A nation with its own government, occupying a particular territory.', exampleSentence: 'Uzbekistan is a beautiful country.' },
        { id: 'v8-8', word: 'City', phonetic: '/ˈsɪti/', partOfSpeech: 'noun', meaningUz: 'Shahar', definitionEn: 'A large town.', exampleSentence: 'Samarkand is a historic city.' },
        { id: 'v8-9', word: 'Occupation', phonetic: '/ˌɒkjuˈpeɪʃn/', partOfSpeech: 'noun', meaningUz: 'Kasb, mashg\'ulot', definitionEn: 'A job or profession.', exampleSentence: 'His occupation is civil engineering.' },
        { id: 'v8-10', word: 'Job', phonetic: '/dʒɒb/', partOfSpeech: 'noun', meaningUz: 'Ish, kasb', definitionEn: 'A paid position of regular employment.', exampleSentence: 'She loves her teaching job.' },
        { id: 'v8-11', word: 'Date of birth', phonetic: '/deɪt əv bɜːθ/', partOfSpeech: 'noun', meaningUz: 'Tug\'ilgan sana', definitionEn: 'The day, month, and year on which someone was born.', exampleSentence: 'My date of birth is 12 August 2000.' },
        { id: 'v8-12', word: 'Age', phonetic: '/eɪdʒ/', partOfSpeech: 'noun', meaningUz: 'Yosh', definitionEn: 'The length of time that a person has lived.', exampleSentence: 'What is your current age?' },
        { id: 'v8-13', word: 'Marital status', phonetic: '/ˈmærɪtl ˈsteɪtəs/', partOfSpeech: 'noun', meaningUz: 'Oilaviy holat', definitionEn: 'The state of being married or single.', exampleSentence: 'Marital status: single.' },
        { id: 'v8-14', word: 'Married', phonetic: '/ˈmærid/', partOfSpeech: 'adjective', meaningUz: 'Turmush qurgan', definitionEn: 'Joined in marriage.', exampleSentence: 'They are happily married.' },
        { id: 'v8-15', word: 'Single', phonetic: '/ˈsɪŋɡl/', partOfSpeech: 'adjective', meaningUz: 'Bo\'ydoq, turmush qurmagan', definitionEn: 'Unmarried.', exampleSentence: 'He is twenty-one and single.' },
        { id: 'v8-16', word: 'Email address', phonetic: '/ˈiːmeɪl əˌdres/', partOfSpeech: 'noun', meaningUz: 'Elektron pochta manzili', definitionEn: 'A series of characters that identifies an email account.', exampleSentence: 'Please confirm your email address.' },
        { id: 'v8-17', word: 'Postcode / ZIP code', phonetic: '/ˈpəʊstkəʊd/', partOfSpeech: 'noun', meaningUz: 'Pochta indeksi', definitionEn: 'A group of letters and numbers used to assist in the delivery of mail.', exampleSentence: 'Tashkent postcode is 100000.' },
        { id: 'v8-18', word: 'Signature', phonetic: '/ˈsɪɡnətʃər/', partOfSpeech: 'noun', meaningUz: 'Imzo', definitionEn: 'A person\'s name written in a distinctive way as a form of identification.', exampleSentence: 'Put your signature here.' },
        { id: 'v8-19', word: 'Form', phonetic: '/fɔːm/', partOfSpeech: 'noun', meaningUz: 'Anketa, shakl', definitionEn: 'A document with blank spaces for information to be inserted.', exampleSentence: 'Please complete this registration form.' },
        { id: 'v8-20', word: 'Sign', phonetic: '/saɪn/', partOfSpeech: 'verb', meaningUz: 'Imzo qo\'ymoq', definitionEn: 'Write one\'s name on a document to show that one agrees with it.', exampleSentence: 'Sign your name with a blue pen.' }
      ],
      listeningActivity: {
        id: 'list-a1-8',
        title: 'Dialogue: Registering for a Library Card',
        audioScript: [
          { speaker: 'Librarian', text: 'Welcome to the Central Library. Let me fill out your membership form. First name?' },
          { speaker: 'Member', text: 'My first name is Malika, and my surname is Karimova.' },
          { speaker: 'Librarian', text: 'Thank you. What is your home address?' },
          { speaker: 'Member', text: 'It is 25 Amir Temur Street, Samarkand.' },
          { speaker: 'Librarian', text: 'And your email address, please?' },
          { speaker: 'Member', text: 'malika.karimova@example.com.' },
          { speaker: 'Librarian', text: 'Perfect. Your card is ready! Please sign your name on the back.' }
        ],
        translationUz: 'Kutubxonada a\'zolik formasini to\'ldirish jarayoni.',
        questions: [
          { id: 'lq8-1', question: 'What is Malika\'s surname?', options: ['Aliyeva', 'Karimova', 'Rahimova', 'Qodirova'], correctIndex: 1, explanation: 'Malika aytadi: "my surname is Karimova".' },
          { id: 'lq8-2', question: 'What street does she live on?', options: ['Navoiy Street', 'Amir Temur Street', 'Bobur Street', 'Oxford Street'], correctIndex: 1, explanation: '"25 Amir Temur Street, Samarkand".' }
        ]
      },
      readingActivity: {
        id: 'read-a1-8',
        title: 'How to Complete International Application Forms',
        level: 'A1',
        wordCount: 130,
        passage: `When you apply for an international visa, register at a hotel, or enroll in an online academy, you must complete an application form. Most forms are in English, and following the instructions carefully is essential.

Always write in capital letters if the form asks you to "BLOCK LETTERS". In English-speaking countries, dates are often written as Month/Day/Year or Day/Month/Year. For example, 05/12/2001 can mean May 12 or December 5 depending on the country. For "Occupation", write what you currently do: "Student", "Manager", or "Engineer". Lastly, never forget to sign and date the document at the bottom. Accurately filled forms ensure fast and smooth processing.`,
        uzbekTranslation: `Xalqaro viza uchun ariza topshirganingizda, mehmonxonada ro'yxatdan o'tganingizda yoki onlayn akademiyaga a'zo bo'lganingizda siz ariza formasini to'ldirishingiz kerak bo'ladi. Ko'pgina formalar ingliz tilida bo'lib, ko'rsatmalarga diqqat bilan rioya qilish muhimdir.

Agar formada "BLOCK LETTERS" (katta bosma harflar) so'ralsa, doimo katta harflar bilan yozing. Ingliz tilida so'zlashuvchi mamlakatlarda sanalar ko'pincha Oy/Kun/Yil yoki Kun/Oy/Yil shaklida yoziladi. Masalan, 05/12/2001 mamlakatga qarab 12-may yoki 5-dekabrni anglatishi mumkin. "Kasb" (Occupation) maydoniga hozir nima bilan shug'ullanayotganingizni yozing: "Talaba", "Menejer" yoki "Muhandis". Nihoyat, hujjatning pastki qismiga imzo va sana qo'yishni unutmang. To'g'ri to'ldirilgan formalar tez va muammosiz rasmiylashtirishni ta'minlaydi.`,
        footnotes: [
          { term: 'BLOCK LETTERS', definition: 'katta bosma harflar' },
          { term: 'accurately', definition: 'aniq, xatosiz' }
        ],
        questions: [
          { id: 'rq8-1', question: 'What does "BLOCK LETTERS" mean on a form?', options: ['Write in tiny letters', 'Write in capital printed letters', 'Draw pictures', 'Write in red ink'], correctIndex: 1, explanation: 'Katta bosma harflar bilan yozish.' },
          { id: 'rq8-2', question: 'What should you always put at the bottom of the form?', options: ['A photo of your pet', 'Your signature and date', 'A poem', 'Your favorite movie'], correctIndex: 1, explanation: 'Imzo va sana (signature and date).' }
        ],
        trueFalseQuestions: [
          { question: '"Occupation" means your home address.', isTrue: false, explanation: '"Occupation" kasb degani, manzil emas.' },
          { question: 'Writing in capital letters is often requested on official documents.', isTrue: true, explanation: 'Matnda: "write in capital letters if it asks for BLOCK LETTERS".' }
        ]
      },
      speakingTask: {
        id: 'sp-a1-8',
        topic: 'Official Interview: Giving Personal Information',
        prompt: 'Mikrofonni yoqing va intervyuerning 5 ta savoliga aniq inglizcha javob bering:\n1. What is your full name?\n2. Where are you from?\n3. What is your date of birth?\n4. What is your occupation?\n5. What is your contact phone number?',
        prepTimeSeconds: 30,
        speakTimeSeconds: 60,
        criteria: [
          'Rasmiy va ishonchli talaffuz',
          'Savollarga to\'liq va aniq javob berish',
          'Raqamlar va sanalarni to\'g\'ri aytish'
        ],
        sampleAnswerText: 'My full name is Jasur Aliyev. I am from Samarkand, Uzbekistan. My date of birth is 15 May 2002. My occupation is software development student. My phone number is 998-90-123-4567.'
      },
      writingTask: {
        id: 'w-a1-8',
        title: 'Complete Your Personal Information Profile',
        prompt: 'Quyidagi anketani o\'zingizning haqiqiy yoki namunaviy ma\'lumotlaringiz bilan to\'liq inglizcha to\'ldirib topshiring:\n\n1. First Name:\n2. Surname:\n3. Age:\n4. Nationality:\n5. City & Country:\n6. Occupation:\n7. Marital Status:\n8. Email Address:\n9. Short bio (2 sentences about yourself):',
        minWords: 30,
        maxWords: 100,
        sampleAnswer: '1. First Name: Malika\n2. Surname: Karimova\n3. Age: 20\n4. Nationality: Uzbek\n5. City & Country: Samarkand, Uzbekistan\n6. Occupation: University Student\n7. Marital Status: Single\n8. Email Address: malika.karimova@example.com\n9. Short bio: I am a university student in Samarkand. I love reading foreign literature and learning English to study abroad.',
        rubric: {
          taskAchievement: 'Barcha 9 ta band to\'liq to\'ldirilgan',
          coherence: 'Anketa qoidalari va toza format',
          lexicalResource: 'Mavzuga oid inglizcha atamalar',
          grammaticalAccuracy: 'Katta harflar va to\'g\'ri imlo'
        }
      },
      interactiveExercises: [
        { id: 'ex8-1', type: 'multiple_choice', prompt: 'On a form, "Surname" means:', options: ['Your first name', 'Your family name', 'Your pet name', 'Your city'], correctAnswer: 1, explanation: 'Surname — bu familiya.' },
        { id: 'ex8-2', type: 'multiple_choice', prompt: 'Which word means "kasb" or "mashg\'ulot"?', options: ['Nationality', 'Occupation', 'Address', 'Signature'], correctAnswer: 1, explanation: 'Occupation — kasb.' },
        { id: 'ex8-3', type: 'multiple_choice', prompt: 'What is the correct reply to "What do you do?"', options: ['I am eating.', 'I am a software engineer.', 'I am fine, thank you.', 'At 5 PM.'], correctAnswer: 1, explanation: '"What do you do?" kasbni so\'raydi.' },
        { id: 'ex8-4', type: 'fill_blank', prompt: 'Fill in the blank: "My nationality is ___." (Uzbekistan / Uzbek)', correctAnswer: 'Uzbek', explanation: 'Nationality — Uzbek (mamlakat esa Uzbekistan).' },
        { id: 'ex8-5', type: 'fill_blank', prompt: 'Fill in the blank: "I live in the country of ___." (Uzbek / Uzbekistan)', correctAnswer: 'Uzbekistan', explanation: 'Country — Uzbekistan.' },
        { id: 'ex8-6', type: 'true_false', prompt: 'True or False: "DOB" stands for "Date of Birth".', correctAnswer: true, explanation: 'DOB = Date of Birth.' },
        { id: 'ex8-7', type: 'true_false', prompt: 'True or False: Marital status can be "Single" or "Married".', correctAnswer: true, explanation: 'Oilaviy holat: Single yoki Married.' },
        { id: 'ex8-8', type: 'matching', prompt: 'Match question with appropriate answer:', matchingPairs: [{ left: 'What is your address?', right: '14 Navoiy Street' }, { left: 'What is your job?', right: 'I am a nurse' }, { left: 'Where are you from?', right: 'Uzbekistan' }], correctAnswer: true, explanation: 'Anketa savollari va javoblari.' },
        { id: 'ex8-9', type: 'correct_mistake', prompt: 'Fix mistake: "My nationality is Uzbekistan."', options: ['My nationality is Uzbek.', 'My country is Uzbek.', 'My nationality are Uzbek.', 'I am from Uzbek.'], correctAnswer: 0, explanation: '"My nationality is Uzbek" to\'g\'ri.' },
        { id: 'ex8-10', type: 'sentence_building', prompt: 'Order words to form an address inquiry:', words: ['is', 'your', 'What', 'home', 'address?'], correctAnswer: 'What is your home address?', explanation: 'What is your home address?' },
        { id: 'ex8-11', type: 'translation', prompt: '"Iltimos, bu yerga imzo cheking" jumlasining tarjimasi:', options: ['Please sign your name here.', 'Please read your name here.', 'Please speak your name here.', 'Please spell your name here.'], correctAnswer: 0, explanation: '"Sign your name here" to\'g\'ri.' },
        { id: 'ex8-12', type: 'multiple_choice', prompt: 'How do you say "@" in an email address?', options: ['At', 'Dot', 'Dash', 'Slash'], correctAnswer: 0, explanation: '@ belgisi "at" deb talaffuz qilinadi.' },
        { id: 'ex8-13', type: 'multiple_choice', prompt: 'How do you say "." in an email address?', options: ['Dot', 'Point', 'Period', 'Comma'], correctAnswer: 0, explanation: 'Email manzillarida nuqta "dot" deyiladi.' },
        { id: 'ex8-14', type: 'word_ordering', prompt: 'Order the words:', words: ['an', 'I', 'am', 'Uzbek', 'student.'], correctAnswer: 'I am an Uzbek student.', explanation: 'I am an Uzbek student.' },
        { id: 'ex8-15', type: 'complete_dialogue', prompt: 'A: "What is your marital status?" — B: "___"', options: ['I am single.', 'I am 25.', 'I am an engineer.', 'I live in Tashkent.'], correctAnswer: 0, explanation: 'Oilaviy holat: "I am single."' }
      ],
      gamification: {
        xp: 150,
        badgeName: 'Identity Architect',
        badgeIcon: '🪪',
        achievementDescription: 'Shaxsiy anketalar va xalqaro profillarni xatosiz to\'ldirishni egalladi!'
      },
      finalQuiz: {
        id: 'qz-a1-8',
        title: 'Lesson 8 Mastery Quiz: Personal Information',
        passingScore: 80,
        questions: [
          { id: 'q8-1', type: 'single', prompt: 'What does "First name" mean?', options: ['Family name', 'Given personal name', 'Country name', 'School name'], correctAnswer: 1, points: 10, explanation: 'First name — ism.' },
          { id: 'q8-2', type: 'single', prompt: 'Which word means your family name?', options: ['Surname', 'First name', 'Middle name', 'Nickname'], correctAnswer: 0, points: 10, explanation: 'Surname — familiya.' },
          { id: 'q8-3', type: 'single', prompt: 'What is the correct nationality for someone from Uzbekistan?', options: ['Uzbekistanian', 'Uzbek', 'Uzbekic', 'Uzbekistani'], correctAnswer: 1, points: 10, explanation: 'Millat/fuqarolik: Uzbek.' },
          { id: 'q8-4', type: 'single', prompt: 'What does "Occupation" mean on an application form?', options: ['Your address', 'Your job/profession', 'Your hobby', 'Your age'], correctAnswer: 1, points: 10, explanation: 'Occupation — kasb.' },
          { id: 'q8-5', type: 'fill_blank', prompt: 'Complete: "What is your ___? — I am single." (marital status / age)', correctAnswer: 'marital status', points: 10, explanation: 'Marital status — oilaviy holat.' },
          { id: 'q8-6', type: 'single', prompt: 'How is the symbol "@" read in email?', options: ['At', 'Dot', 'And', 'To'], correctAnswer: 0, points: 10, explanation: '@ = at.' },
          { id: 'q8-7', type: 'single', prompt: 'How is "." read in "google.com"?', options: ['Dot', 'Stop', 'Point', 'Full stop'], correctAnswer: 0, points: 10, explanation: '. = dot.' },
          { id: 'q8-8', type: 'single', prompt: 'What does "DOB" stand for?', options: ['Day of Building', 'Date of Birth', 'Document of Business', 'Desk of Books'], correctAnswer: 1, points: 10, explanation: 'DOB = Date of Birth.' },
          { id: 'q8-9', type: 'fill_blank', prompt: 'Complete: "Please ___ your name on the line." (sign / sing)', correctAnswer: 'sign', points: 10, explanation: 'Sign your name — imzo chekmoq.' },
          { id: 'q8-10', type: 'single', prompt: 'Which question asks about your job?', options: ['What do you do?', 'Where are you from?', 'How are you?', 'Who are you?'], correctAnswer: 0, points: 10, explanation: '"What do you do?" kasbni so\'raydi.' }
        ]
      },
      homework: {
        id: 'hw-a1-8',
        title: 'International Student Registration Profile Submission',
        instructions: '1. O\'zingizning xalqaro talabalik guvohnomasi (Student ID card) uchun to\'liq ma\'lumotlar kartochkasini tayyorlang:\n   - Full name, DOB, Nationality, Address, Email, Phone number, Major/Occupation.\n2. 5 jumlali shaxsiy tanishtiruv inshosi yozing.\n3. Modul 2 yakuniy nazorat testini (Module 2 Final Exam) ishlab, 80%+ ball to\'plang.',
        dueDateOffsetDays: 3,
        tasks: [
          'Submit complete personal information card',
          'Write a 5-sentence personal introduction summary',
          'Pass Module 2 Final Exam with 80%+ score'
        ],
        allowFileUpload: true,
        allowAudioUpload: true
      }
    }
  ]
};
