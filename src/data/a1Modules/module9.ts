import { EnglishModule } from '../../types';

export const MODULE_9: EnglishModule = {
  id: 'mod-a1-9',
  order: 9,
  title: 'MODUL 9. FREE TIME (Bo\'sh vaqt va Qiziqishlar)',
  description: 'Xobbilar va qiziqishlar, hissiyot fe\'llari (Like, love, hate + -ing), qobiliyat modali (Can / Can\'t) hamda muloyim iltimos va takliflar (Requests and Offers).',
  finalExam: {
    id: 'exam-mod-9',
    title: 'Modul 9 Yakuniy Nazorat Testi: Free Time & Abilities Mastery',
    passingScore: 80,
    questions: [
      { id: 'm9-q1', type: 'single', prompt: 'Which verb form follows "enjoy, like, love, hate" when describing an activity?', options: ['Base verb (V1)', '-ing form (Gerund)', 'Past tense (V2)', 'to + V1 only'], correctAnswer: 1, points: 10, explanation: 'Hissiyot fe\'llaridan keyin harakat fe\'liga -ing qo\'shiladi (I like swimming).' },
      { id: 'm9-q2', type: 'single', prompt: 'How do you say "Men suzishni bilaman" using "can"?', options: ['I can to swim.', 'I can swimming.', 'I can swim.', 'I am can swim.'], correctAnswer: 2, points: 10, explanation: '"Can" modal fe\'lidan keyin fe\'l to\'g\'ridan-to\'g\'ri "to"siz va -ingsiz keladi: I can swim.' },
      { id: 'm9-q3', type: 'single', prompt: 'Choose the correct negative form of "can":', options: ['cann\'t', 'can not / cannot / can\'t', 'don\'t can', 'doesn\'t can'], correctAnswer: 1, points: 10, explanation: 'cannot yoki qisqartmasi can\'t (/kɑːnt/).' },
      { id: 'm9-q4', type: 'single', prompt: 'Which sentence is a polite request asking someone for help?', options: ['Could you help me, please?', 'Help me now!', 'You must help me.', 'Why don\'t you help?'], correctAnswer: 0, points: 10, explanation: '"Could you help me, please?" muloyim iltimos.' },
      { id: 'm9-q5', type: 'fill_blank', prompt: 'I love ___ (read) books before sleeping.', correctAnswer: 'reading', points: 10, explanation: 'love + -ing: reading.' },
      { id: 'm9-q6', type: 'single', prompt: 'What is the correct question with "can"?', options: ['Can you speak English?', 'Do you can speak English?', 'Can you to speak English?', 'Are you can speak English?'], correctAnswer: 0, points: 10, explanation: 'Can you speak English?' },
      { id: 'm9-q7', type: 'single', prompt: 'Which hobby involves taking pictures with a camera?', options: ['Painting', 'Photography', 'Gardening', 'Fishing'], correctAnswer: 1, points: 10, explanation: 'Photography (fotosuratkashlik).' },
      { id: 'm9-q8', type: 'single', prompt: 'Choose the correct sentence:', options: ['He hates washing the dishes.', 'He hate washing the dishes.', 'He hates wash the dishes.', 'He is hate dishes.'], correctAnswer: 0, points: 10, explanation: 'He hates + -ing (washing).' },
      { id: 'm9-q9', type: 'fill_blank', prompt: 'Can I ___ (have) a glass of water, please?', correctAnswer: 'have', points: 10, explanation: 'Can I have...?' },
      { id: 'm9-q10', type: 'single', prompt: 'How do you politely offer help to a guest?', options: ['Can I help you?', 'Would you like some help?', 'Both are very polite and correct', 'What do you want?'], correctAnswer: 2, points: 10, explanation: 'Ikkalasi ham xushmuomala taklif.' }
    ]
  },
  lessons: [
    // LESSON 33: Hobbies and Interests
    {
      id: 'les-a1-33',
      order: 33,
      moduleId: 'mod-a1-9',
      moduleTitle: 'MODUL 9. FREE TIME',
      level: 'A1',
      title: '33. Hobbies and Interests (Xobbilar va Qiziqishlar)',
      description: 'Bo\'sh vaqtdagi mashg\'ulotlar: reading, photography, sports, cooking, gardening, travelling, playing video games va musiqiy asboblar.',
      objectives: [
        'Eng ommabop 20 dan ortiq xobbi va sport turlari nomlarini o\'rganish',
        '"What do you do in your free time?" savoliga batafsil javob berishni mashq qilish',
        'Play, Go va Do fe\'llarining sport va mashg\'ulotlar bilan to\'g\'ri birikish qoidasini o\'zlashtirish'
      ],
      learningOutcomes: [
        'O\'z qiziqishlaringiz va bo\'sh vaqtingizni qanday o\'tkazishingizni ingliz tilida erkin aytasiz',
        'Yangi do\'stlar bilan umumiy qiziqishlar topib suhbat qura olasiz'
      ],
      estimatedMinutes: 45,
      videoLesson: {
        title: 'Hobbies and Free Time Activities in English with Fun Real Examples',
        videoUrl: 'https://www.youtube.com/embed/a7lZ4C3bTjM',
        durationMinutes: 8,
        explanationUz: 'Ushbu videoda insonlar o\'z bo\'sh vaqtlarida nimalar qilishi va xobbilar nomlari tushuntiriladi.',
        transcriptEn: 'What are your hobbies? In my free time, I love playing football, reading interesting books, cooking traditional meals, and taking photos. Remember: Play games and instruments, Go with -ing sports, and Do for martial arts!',
        subtitlesEn: 'Play tennis, go swimming, do karate, read books, paint pictures.',
        questions: [
          { id: 'vq33-1', question: 'Which verb is used with swimming and running?', options: ['Play', 'Go', 'Do', 'Make'], correctIndex: 1, explanation: '-ing bilan tugagan sportlar bilan "Go" ishlatiladi (go swimming).' },
          { id: 'vq33-2', question: 'Which verb is used with team ball games like football or chess?', options: ['Play', 'Go', 'Do', 'Have'], correctIndex: 0, explanation: 'To\'p o\'yinlari va doska o\'yinlari bilan "Play" ishlatiladi.' }
        ]
      },
      detailedTheory: {
        summaryUz: 'Bo\'sh vaqt mashg\'ulotlarini aytganda Play, Go va Do fe\'llarining taqsimoti eng muhim grammatik qoidadir.',
        rules: [
          {
            title: '1. Play, Go va Do qoidasi',
            rule: '- PLAY: To\'p yoki jamoaviy o\'yinlar, shaxmat va musiqa asboblari uchun (play football, play chess, play the piano, play video games)\n- GO: -ing bilan tugaydigan ochiq havo sportlari uchun (go swimming, go running, go fishing, go cycling, go hiking)\n- DO: Yakkakurash sportlari va zal mashqlari uchun (do karate, do yoga, do gymnastics, do aerobics)',
            commonMistakes: [
              'Xato: "I play swimming." -> To\'g\'ri: "I go swimming."',
              'Xato: "I go football." -> To\'g\'ri: "I play football."',
              'Musiqa asboblari oldidan "the" artikli qo\'yiladi: "play THE guitar", lekin sportda artikl yo\'q: "play football".'
            ]
          },
          {
            title: '2. "In my free time..." iborasi',
            rule: 'Bo\'sh vaqt haqida gap boshlashda "In my free time, I..." yoki "In my spare time, I..." ishlatiladi.',
            explanationUz: 'Misol: In my free time, I like listening to classical music.'
          }
        ]
      },
      explanation: `Xobbilar lug'ati va birikmalari:
- **PLAY:**
  - play football / basketball / tennis
  - play chess / video games
  - play the guitar / the piano / the violin
- **GO:**
  - go swimming
  - go running / jogging
  - go cycling
  - go hiking / camping
  - go fishing
- **DO:**
  - do karate / judo / taekwondo
  - do yoga / gymnastics
  - do puzzles / crosswords
- **Boshqa xobbilar:**
  - reading books (kitob o'qish)
  - photography (suratga olish)
  - cooking / baking (pazandachilik)
  - gardening (bog'dorchilik)
  - painting / drawing (rasm chizish)`,
      grammarRules: [
        {
          rule: 'Musiqiy asboblar bilan "the" artikli',
          formula: 'play + THE + musical instrument',
          explanationUz: 'Musiqa asbobini chalishni aytganda "the" artikli shart.',
          examples: [
            { english: 'She plays the flute beautifully.', uzbek: 'U fleytani ajoyib chaladi.' }
          ]
        }
      ],
      examples: [
        { id: 'ex33-1', english: 'In my free time, I love reading English historical fiction.', uzbek: 'Bo\'sh vaqtimda inglizcha tarixiy badiiy asarlarni o\'qishni yaxshi ko\'raman.', audioText: 'In my free time, I love reading English historical fiction.' },
        { id: 'ex33-2', english: 'My brother plays the guitar in an amateur college band.', uzbek: 'Akam kollej havaskorlar guruhida gitara chaladi.', audioText: 'My brother plays the guitar in an amateur college band.' },
        { id: 'ex33-3', english: 'We go cycling in the central park every Saturday morning.', uzbek: 'Har shanba ertalab markaziy bog\'da velosiped uchamiz.', audioText: 'We go cycling in the central park every Saturday morning.' },
        { id: 'ex33-4', english: 'My sister does yoga every day to relieve study stress.', uzbek: 'Singlim o\'qishdagi charchoqni chiqarish uchun har kuni yoga bilan shug\'ullanadi.', audioText: 'My sister does yoga every day to relieve study stress.' },
        { id: 'ex33-5', english: 'He is passionate about photography and capturing nature scenes.', uzbek: 'U fotosuratkashlikka va tabiat manzaralarini suratga olishga juda qiziqadi.', audioText: 'He is passionate about photography and capturing nature scenes.' },
        { id: 'ex33-6', english: 'My grandfather enjoys gardening and caring for his grapevines.', uzbek: 'Bobom bog\'dorchilikni va uzumzorlarini parvarish qilishni yaxshi ko\'radi.', audioText: 'My grandfather enjoys gardening and caring for his grapevines.' },
        { id: 'ex33-7', english: 'Do you play chess with your friends on weekends?', uzbek: 'Dam olish kunlari do\'stlaringiz bilan shaxmat o\'ynaysizmi?', audioText: 'Do you play chess with your friends on weekends?' },
        { id: 'ex33-8', english: 'They go hiking in the Chimgan mountains every summer.', uzbek: 'Ular har yozda Chimyon tog\'lariga piyoda sayohatga (hiking) chiqishadi.', audioText: 'They go hiking in the Chimgan mountains every summer.' },
        { id: 'ex33-9', english: 'Cooking Italian pasta is my favourite way to relax on Sundays.', uzbek: 'Yakshanba kunlari italyancha pasta pishirish men uchun eng yaxshi dam olish usulidir.', audioText: 'Cooking Italian pasta is my favourite way to relax on Sundays.' },
        { id: 'ex33-10', english: 'I usually play online video games with my classmates after finishing homework.', uzbek: 'Uy vazifasini tugatgach, sinfdoshlarim bilan onlayn video o\'yinlar o\'ynayman.', audioText: 'I usually play online video games with my classmates after finishing homework.' }
      ],
      vocabulary: [
        { id: 'v33-1', word: 'hobby', transcription: '/ˈhɒbi/', partOfSpeech: 'noun', translation: 'xobbi, sevimli mashg\'ulot', example: 'What is your hobby?', audioText: 'hobby' },
        { id: 'v33-2', word: 'free time', transcription: '/friː taɪm/', partOfSpeech: 'noun', translation: 'bo\'sh vaqt', example: 'In my free time.', audioText: 'free time' },
        { id: 'v33-3', word: 'spare time', transcription: '/speə taɪm/', partOfSpeech: 'noun', translation: 'bo\'sh vaqt', example: 'In his spare time.', audioText: 'spare time' },
        { id: 'v33-4', word: 'reading', transcription: '/ˈriːdɪŋ/', partOfSpeech: 'noun', translation: 'kitobxonlik, mutolaa', example: 'Reading expands minds.', audioText: 'reading' },
        { id: 'v33-5', word: 'photography', transcription: '/fəˈtɒɡrəfi/', partOfSpeech: 'noun', translation: 'fotosuratkashlik', example: 'He studies photography.', audioText: 'photography' },
        { id: 'v33-6', word: 'painting', transcription: '/ˈpeɪntɪŋ/', partOfSpeech: 'noun', translation: 'rassomlik, rasm chizish', example: 'Oil painting on canvas.', audioText: 'painting' },
        { id: 'v33-7', word: 'gardening', transcription: '/ˈɡɑːdnɪŋ/', partOfSpeech: 'noun', translation: 'bog\'dorchilik', example: 'Gardening is therapeutic.', audioText: 'gardening' },
        { id: 'v33-8', word: 'cooking', transcription: '/ˈkʊkɪŋ/', partOfSpeech: 'noun', translation: 'pazandachilik', example: 'She loves Asian cooking.', audioText: 'cooking' },
        { id: 'v33-9', word: 'swimming', transcription: '/ˈswɪmɪŋ/', partOfSpeech: 'noun', translation: 'suzish', example: 'Go swimming at the pool.', audioText: 'swimming' },
        { id: 'v33-10', word: 'cycling', transcription: '/ˈsaɪklɪŋ/', partOfSpeech: 'noun', translation: 'velosiped minish', example: 'Go cycling along the river.', audioText: 'cycling' },
        { id: 'v33-11', word: 'hiking', transcription: '/ˈhaɪkɪŋ/', partOfSpeech: 'noun', translation: 'tog\'da piyoda sayr qilish', example: 'Hiking in the mountains.', audioText: 'hiking' },
        { id: 'v33-12', word: 'fishing', transcription: '/ˈfɪʃɪŋ/', partOfSpeech: 'noun', translation: 'baliq ovi', example: 'Go fishing by the lake.', audioText: 'fishing' },
        { id: 'v33-13', word: 'chess', transcription: '/tʃes/', partOfSpeech: 'noun', translation: 'shaxmat', example: 'Play a game of chess.', audioText: 'chess' },
        { id: 'v33-14', word: 'guitar', transcription: '/ɡɪˈtɑː/', partOfSpeech: 'noun', translation: 'gitara', example: 'Play the acoustic guitar.', audioText: 'guitar' },
        { id: 'v33-15', word: 'piano', transcription: '/piˈænəʊ/', partOfSpeech: 'noun', translation: 'pianino', example: 'Practise the piano.', audioText: 'piano' },
        { id: 'v33-16', word: 'yoga', transcription: '/ˈjəʊɡə/', partOfSpeech: 'noun', translation: 'yoga', example: 'Do morning yoga.', audioText: 'yoga' },
        { id: 'v33-17', word: 'travelling', transcription: '/ˈtrævlɪŋ/', partOfSpeech: 'noun', translation: 'sayohat qilish', example: 'Travelling broadens horizons.', audioText: 'travelling' },
        { id: 'v33-18', word: 'videogames', transcription: '/ˈvɪdiəʊˌɡeɪmz/', partOfSpeech: 'noun', translation: 'video o\'yinlar', example: 'Play videogames on console.', audioText: 'videogames' },
        { id: 'v33-19', word: 'interest', transcription: '/ˈɪntrəst/', partOfSpeech: 'noun', translation: 'qiziqish', example: 'My main interest is coding.', audioText: 'interest' },
        { id: 'v33-20', word: 'relax', transcription: '/rɪˈlæks/', partOfSpeech: 'verb', translation: 'dam olmoq', example: 'Music helps me relax.', audioText: 'relax' }
      ],
      listening: {
        title: 'Interview: Finding Balance after Work',
        audioUrl: '',
        speakers: ['Host', 'Kamola'],
        transcript: `Host: Welcome, Kamola! You have an intense job as an accountant. How do you spend your free time?
Kamola: In my spare time, I love doing sports. I go swimming three mornings a week before work.
Host: That is impressive! Do you have any creative hobbies?
Kamola: Yes! On Sundays, I paint watercolors and play the violin. Music completely refreshes my mind.
Host: Do you ever play video games?
Kamola: No, I never play video games. I prefer outdoor activities and fresh air.`,
        translationUz: `Boshlovchi: Xush kelibsiz, Kamola! Sizning buxgalter sifatida mashaqqatli ishingiz bor. Bo'sh vaqtingizni qanday o'tkazasiz?
Kamola: Bo'sh vaqtimda sport bilan shug'ullanishni yaxshi ko'raman. Ishdan oldin haftada uch kun ertalab suzishga boraman.
Boshlovchi: Juda qoyilmaqom! Biror ijodiy xobbingiz bormi?
Kamola: Ha! Yakshanba kunlari akvarelda rasm chizaman va skripka chalman. Musiqa miyamni butkul yangilaydi.
Boshlovchi: Video o'yinlar o'ynab turasizmi?
Kamola: Yo'q, hech qachon video o'yin o'ynamayman. Men ochiq havodagi mashg'ulotlarni afzal bilaman.`,
        questions: [
          { id: 'lq33-1', question: 'How often does Kamola go swimming?', options: ['Every day', 'Three mornings a week', 'Once a month', 'Never'], correctIndex: 1, explanation: 'Haftada uch kun ertalab.' },
          { id: 'lq33-2', question: 'Which musical instrument does Kamola play?', options: ['Guitar', 'Violin', 'Piano', 'Drums'], correctIndex: 1, explanation: 'Skripka (violin).' }
        ]
      },
      reading: {
        title: 'Why Having a Creative Hobby Matters',
        content: `In our modern high-velocity world dominated by digital screens and relentless deadlines, cultivating an offline hobby is not merely leisure; it is essential mental hygiene.

Psychological studies demonstrate that engaging in hands-on activities—such as pottery, oil painting, or playing an acoustic instrument—activates neuroplasticity and induces a state of "flow". During flow, people lose track of anxious thoughts and experience profound tranquility.

Physical pastimes like cycling or swimming release endorphins that alleviate stress and enhance cardiovascular vitality. Furthermore, hobbies like chess or language learning strengthen memory retention. Choosing an engaging hobby enriches life with passion, purpose, and enduring delight.`,
        translationUz: `Raqamli ekranlar va tinimsiz muddatlar (deadline) hukmronlik qilayotgan zamonaviy shiddatli dunyomizda offlayn xobbini rivojlantirish shunchaki ermak emas, balki ruhiy gigiyenaning zaruriy shartidir.

Psixologik tadqiqotlar shuni ko'rsatadiki, kulolchilik, moybo'yoq rassomligi yoki musiqiy asbob chalish kabi amaliy mashg'ulotlar neyroplastiklikni faollashtiradi va insonni "oqim" (flow) holatiga olib kiradi. Ushbu holatda inson barcha xavotirli o'y-xayollarni unutadi va chuqur xotirjamlikni his qiladi.

Velosport yoki suzish kabi jismoniy mashg'ulotlar esa stressni yenguvchi va yurak salomatligini mustahkamlovchi endorfin gormonlarini ajratadi. Shaxmat yoki xorijiy tillarni o'rganish kabi intellektual xobbilar xotirani charxlaydi. Qiziqarli xobbi hayotni mazmun, ishtiyoq va cheksiz quvonch bilan boyitadi.`,
        vocabularyFootnotes: [
          { word: 'high-velocity', meaning: 'o\'ta tezkor' },
          { word: 'relentless', meaning: 'to\'xtovsiz, shafqatsiz' },
          { word: 'neuroplasticity', meaning: 'miyaning yangi bilimlarga moslashuvchanligi' }
        ],
        comprehensionQuestions: [
          { id: 'rq33-1', question: 'What state do creative hobbies like pottery induce?', options: ['Boredom', 'A state of "flow" and profound tranquility', 'Anger', 'Fatigue'], correctIndex: 1, explanation: '"Flow" holati va xotirjamlik.' },
          { id: 'rq33-2', question: 'What hormones do sports like cycling release to alleviate stress?', options: ['Adrenaline only', 'Endorphins', 'Melatonin', 'Cortisol'], correctIndex: 1, explanation: 'Endorfinlar (endorphins).' }
        ]
      },
      speaking: {
        dialogues: [
          { speaker: 'A', text: 'What are your hobbies?' },
          { speaker: 'B', text: 'I love playing the guitar and going hiking in the mountains.' },
          { speaker: 'A', text: 'How often do you go hiking?' },
          { speaker: 'B', text: 'Usually twice a month during spring and autumn.' }
        ],
        questionsAndAnswers: [
          { question: 'Do you play any musical instruments?', answer: 'Yes, I play the piano and I sing in a choir.' },
          { question: 'What do you do on rainy days?', answer: 'I usually stay indoors, read novels, and bake cookies.' }
        ],
        pronunciationDrills: [
          'Photography /fəˈtɒɡrəfi/ (urg\'u 2-bo\'g\'inda!)',
          'Play the guitar /pleɪ ðə ɡɪˈtɑː/',
          'Go cycling /ɡəʊ ˈsaɪklɪŋ/'
        ],
        task: 'O\'zingizning sevimli xobbingiz, nima uchun uni yoqtirishingiz va qanchalik tez-tez shug\'ullanishingiz haqida 4 ta gap ayting.'
      },
      writing: {
        prompt: 'O\'zingizning 2 ta asosiy xobbingiz haqida 6-8 ta gap yozing ("In my free time, I play/go/do...").',
        sentenceStarters: [
          'In my free time, I enjoy ...',
          'My first hobby is ..., and I ...',
          'I usually practice it ... times a week.',
          'My second hobby is ...',
          'These hobbies help me ...'
        ],
        modelResponse: 'In my free time, I enjoy being active and creative. My primary hobby is cycling; I go cycling with my brother in the park three times a week. It keeps my body fit and energetic. My second hobby is photography. I love taking pictures of old city architecture and sunsets on my smartphone. These hobbies help me relax and inspire my daily studies.'
      },
      interactivePractice: [
        { id: 'p33-1', type: 'multiple_choice', prompt: 'Which verb collocates with "swimming"?', options: ['Go', 'Play', 'Do', 'Make'], correctAnswer: 'Go', points: 10, explanation: 'Go swimming.' },
        { id: 'p33-2', type: 'multiple_choice', prompt: 'Which verb collocates with "football"?', options: ['Play', 'Go', 'Do', 'Run'], correctAnswer: 'Play', points: 10, explanation: 'Play football.' },
        { id: 'p33-3', type: 'multiple_choice', prompt: 'Which verb collocates with "yoga"?', options: ['Do', 'Play', 'Go', 'Make'], correctAnswer: 'Do', points: 10, explanation: 'Do yoga.' },
        { id: 'p33-4', type: 'matching', prompt: 'Match activities with verbs:', pairs: [
          { left: 'Tennis', right: 'Play' },
          { left: 'Running', right: 'Go' },
          { left: 'Karate', right: 'Do' },
          { left: 'The piano', right: 'Play' }
        ], points: 15 },
        { id: 'p33-5', type: 'sentence_reorder', prompt: 'Put words in order:', words: ['plays', 'the', 'He', 'guitar', 'well'], correctSentence: 'He plays the guitar well', points: 10 },
        { id: 'p33-6', type: 'true_false', prompt: 'We say "I play swimming every morning".', correctAnswer: 'false', points: 10, explanation: '"Go swimming" to\'g\'ri, play swimming xato!' },
        { id: 'p33-7', type: 'translation', prompt: 'Tarjima: "Bo\'sh vaqtimda kitob o\'qiyman."', correctAnswer: 'In my free time, I read books', options: ['In my free time, I read books', 'At my free time I read', 'I read books free time', 'In my empty time I read'], points: 10 },
        { id: 'p33-8', type: 'error_correction', prompt: 'Fix: "She plays guitar."', sentenceWithMistake: 'She plays guitar.', correctedSentence: 'She plays the guitar.', points: 10 },
        { id: 'p33-9', type: 'multiple_choice', prompt: 'Where does the stress fall in "photography"?', options: ['Second syllable (pho-TO-gra-phy)', 'First syllable (PHO-to-gra-phy)', 'Third syllable', 'Last syllable'], correctAnswer: 'Second syllable (pho-TO-gra-phy)', points: 10 },
        { id: 'p33-10', type: 'dialogue_complete', prompt: 'A: "What are your hobbies?" B: "I like ___ books and playing chess."', options: ['reading', 'read', 'reads', 'to reading'], correctAnswer: 'reading', points: 10 },
        { id: 'p33-11', type: 'fill_blank', prompt: 'We go ___ (baliq ovi) by the river on Sundays.', correctAnswer: 'fishing', points: 10 },
        { id: 'p33-12', type: 'word_order', prompt: 'Order words:', words: ['chess', 'love', 'playing', 'I'], correctSentence: 'I love playing chess', points: 10 },
        { id: 'p33-13', type: 'multiple_choice', prompt: 'Which activity involves planting flowers and trees?', options: ['Gardening', 'Cooking', 'Hiking', 'Cycling'], correctAnswer: 'Gardening', points: 10 },
        { id: 'p33-14', type: 'fill_blank', prompt: 'My friend does ___ (karate / yoga) at the gym.', correctAnswer: 'yoga', points: 10 },
        { id: 'p33-15', type: 'multiple_choice', prompt: 'Choose correct phrase:', options: ['Go hiking', 'Play hiking', 'Do hiking', 'Make hiking'], correctAnswer: 'Go hiking', points: 10 }
      ],
      gamification: {
        xpReward: 100,
        badgeUnlocked: 'Hobby Enthusiast',
        badgeIcon: 'Smile',
        streakBonus: true
      },
      finalQuiz: [
        { id: 'fq33-1', question: 'Which verb is used with board games like chess?', options: ['Play', 'Go', 'Do', 'Make'], correctIndex: 0, explanation: 'Play chess.' },
        { id: 'fq33-2', question: 'Which verb is used with martial arts like karate or judo?', options: ['Do', 'Play', 'Go', 'Take'], correctIndex: 0, explanation: 'Do karate.' },
        { id: 'fq33-3', question: 'Which verb is used with -ing outdoor sports like swimming, running, skiing?', options: ['Go', 'Play', 'Do', 'Have'], correctIndex: 0, explanation: 'Go swimming.' },
        { id: 'fq33-4', question: 'Why do we say "play the piano" with "the"?', options: ['Musical instruments take "the" after "play"', 'It is a mistake', 'Only piano takes "the"', 'None'], correctIndex: 0, explanation: 'Musiqa asboblari oldidan "the" qo\'yiladi.' },
        { id: 'fq33-5', question: 'How is "photography" pronounced?', options: ['/fəˈtɒɡrəfi/', '/ˈfoʊtəɡræf/', '/fɒtəˈɡrɑːfi/', '/foʊtəˈɡræfi/'], correctIndex: 0, explanation: '/fəˈtɒɡrəfi/.' },
        { id: 'fq33-6', question: 'What does "hiking" mean?', options: ['Tog\'da yoki tabiatda piyoda sayr qilish', 'Velosport', 'Suzish', 'Kitob o\'qish'], correctIndex: 0, explanation: 'Piyoda tog\' sayri.' },
        { id: 'fq33-7', question: 'Complete: "In my ___ time, I relax and paint."', options: ['free', 'open', 'loose', 'unoccupied'], correctIndex: 0, explanation: 'free time / spare time.' },
        { id: 'fq33-8', question: 'Which hobby involves taking photos?', options: ['Photography', 'Gardening', 'Cooking', 'Sewing'], correctIndex: 0, explanation: 'Photography.' },
        { id: 'fq33-9', question: 'Choose the correct sentence:', options: ['He plays the violin.', 'He plays violin.', 'He goes violin.', 'He does violin.'], correctIndex: 0, explanation: 'He plays the violin.' },
        { id: 'fq33-10', question: 'What is a "choir"?', options: ['Xor (qo\'shiq kuylash jamoasi)', 'Kitob javoni', 'Sport zali', 'Oshpaz'], correctIndex: 0, explanation: 'Xor.' }
      ],
      homework: {
        taskTitle: 'Mening xobbi kundaligim',
        instructions: 'O\'zingiz shug\'ullanadigan kamida 2 ta xobbini tasvirlang. Play, Go, Do fe\'llaridan to\'g\'ri foydalanib 60-80 so\'z yozing.',
        minWords: 60,
        submissionType: 'text'
      },
      teacherReview: {
        criteria: ['Play, Go va Do fe\'llarining to\'g\'ri birikishi', 'Musiqa asboblarida the artikli', 'Lug\'at boyligi'],
        aiReviewPrompt: 'Verify correct collocations of play, go, and do with hobby and sports nouns.'
      },
      completion: {
        minPassingScore: 75,
        unlockNextLesson: true
      }
    },

    // LESSON 34: Like, Love, Hate + Noun / -ing
    {
      id: 'les-a1-34',
      order: 34,
      moduleId: 'mod-a1-9',
      moduleTitle: 'MODUL 9. FREE TIME',
      level: 'A1',
      title: '34. Like, Love, Hate + Noun / -ing (Hissiyot fe\'llari)',
      description: 'Hissiyot va munosabatni bildirish: love, like, don\'t mind, dislike, hate fe\'llari va ulardan keyin -ing (Gerund) kelish qoidalari.',
      objectives: [
        'Hissiyot darajalari shkalasini (love -> like -> don\'t mind -> dislike -> hate) o\'rganish',
        'Bu fe\'llardan keyin ot (noun) yoki fe\'lning -ing shakli (gerund) kelishini o\'zlashtirish',
        '-ing qo\'shilishidagi imlo qoidalarini (swim -> swimming, write -> writing) to\'g\'ri qo\'llash'
      ],
      learningOutcomes: [
        'Nimani yaxshi ko\'rishingiz va nimani yomon ko\'rishingizni ingliz tilida ravon ifodalaysiz',
        'Gerund (-ing) shaklini grammatik jihatdan xatosiz yozasiz va talaffuz qilasiz'
      ],
      estimatedMinutes: 45,
      videoLesson: {
        title: 'Verbs of Preference: Love, Like, Don\'t Mind, Hate + ING Form Explained',
        videoUrl: 'https://www.youtube.com/embed/5A0Lp2iZfWc',
        durationMinutes: 8,
        explanationUz: 'Ushbu videoda hissiyot darajalari smayliklar bilan ko\'rsatilib, harakat fe\'liga -ing qo\'shish qoidalari tushuntiriladi.',
        transcriptEn: 'Express what you enjoy! Love is the strongest positive: "I love swimming". Like is positive: "I like reading". Don\'t mind is neutral: "I don\'t mind waiting". Dislike or don\'t like is negative. Hate is strong negative: "I hate doing dishes!". Remember the spelling: write becomes writing, run becomes running!',
        subtitlesEn: 'Love (+3), Like (+2), Don\'t mind (0), Don\'t like (-1), Hate (-3).',
        questions: [
          { id: 'vq34-1', question: 'What form of the verb follows "like" when describing an activity?', options: ['The -ing form (Gerund)', 'Past tense', 'Base verb only', 'Future form'], correctIndex: 0, explanation: 'Hissiyot fe\'llaridan keyin harakatga -ing qo\'shiladi (I like swimming).' },
          { id: 'vq34-2', question: 'What is the correct spelling of "dance" + ing?', options: ['danceing', 'dancing', 'dancies', 'dancein'], correctIndex: 1, explanation: 'Oxirgi -e tushib qoladi: dancing.' }
        ]
      },
      detailedTheory: {
        summaryUz: 'Ingliz tilida zavq yoki nafrat bildiruvchi fe\'llar (verbs of preference) dan keyin yo to\'g\'ridan-to\'g\'ri ot, yoki fe\'lning -ing shakli keladi.',
        rules: [
          {
            title: '1. Hissiyot darajalari shkalasi',
            rule: '1) LOVE (sevmoq, juda yaxshi ko\'rmoq): I love cooking.\n2) LIKE / ENJOY (yoqtirmoq): I like reading.\n3) DON\'T MIND (e\'tirozim yo\'q, mayli): I don\'t mind cleaning.\n4) DON\'T LIKE / DISLIKE (yoqtirmayman): I don\'t like waiting.\n5) HATE (yomon ko\'raman, nafratlanaman): I hate getting up early.',
            formula: 'Subject + love/like/hate + (noun OR verb-ing)'
          },
          {
            title: '2. -ing qo\'shilish imlo qoidalari (Spelling Rules)',
            rule: '1) Oddiy holatda: -ing (read -> reading, play -> playing)\n2) So\'nggi soqov "e" tushib qoladi: (write -> writing, dance -> dancing, drive -> driving)\n3) Qisqa unli + undosh bilan tugasa, oxirgi undosh ikkilanadi: (swim -> swimming, run -> running, sit -> sitting, stop -> stopping)\n4) -ie bilan tugasa: y + ing (lie -> lying, die -> dying)',
            commonMistakes: [
              'Xato: "I like to swimming." (Yo "I like to swim", yo "I like swimming" deng, aralashtirib yubormang!).',
              'Xato: "writeing" -> To\'g\'ri: "writing".'
            ]
          }
        ]
      },
      explanation: `Hissiyot fe'llari formulasi:
- I **love** travelling. (Sayohat qilishni judayam sevaman)
- She **likes** Italian food. (U italyan taomini yoqtiradi)
- We **enjoy** listening to podcasts. (Podkast tinglashdan zavqlanamiz)
- I **don't mind** doing homework. (Uy vazifasi bajarishga e'tirozim yo'q)
- He **doesn't like** crowded places. (U gavjum joylarni yoqtirmaydi)
- They **hate** washing dishes. (Ular idish yuvishni yomon ko'rishadi)

3-shaxs birlikda:
- She **loves** reading.
- He **likes** cycling.
- My father **hates** traffic jams.`,
      grammarRules: [
        {
          rule: 'Enjoy fe\'li faqat -ing qabul qiladi',
          formula: 'enjoy + verb-ing (NOT enjoy to do)',
          explanationUz: '"Enjoy" fe\'lidan keyin hech qachon "to" kelmaydi, faqat -ing keladi.',
          examples: [
            { english: 'I enjoy studying English.', uzbek: 'Ingliz tilini o\'rganishdan rohatlanaman.' }
          ]
        }
      ],
      examples: [
        { id: 'ex34-1', english: 'I love learning new English idioms every single day.', uzbek: 'Har kuni yangi inglizcha iboralarni o\'rganishni judayam sevaman.', audioText: 'I love learning new English idioms every single day.' },
        { id: 'ex34-2', english: 'She likes cooking delicious traditional meals for her family.', uzbek: 'U oilasi uchun mazali an\'anaviy taomlar pishirishni yoqtiradi.', audioText: 'She likes cooking delicious traditional meals for her family.' },
        { id: 'ex34-3', english: 'We enjoy walking in the park when the weather is warm.', uzbek: 'Havo iliq bo\'lganda bog\'da sayr qilishdan zavqlanamiz.', audioText: 'We enjoy walking in the park when the weather is warm.' },
        { id: 'ex34-4', english: 'I don\'t mind waiting for a few minutes.', uzbek: 'Bir necha daqiqa kutishga hech qanday e\'tirozim yo\'q.', audioText: 'I don\'t mind waiting for a few minutes.' },
        { id: 'ex34-5', english: 'My brother hates washing the greasy dishes after dinner.', uzbek: 'Akam kechki ovqatdan keyin yog\'li idishlarni yuvishni yomon ko\'radi.', audioText: 'My brother hates washing the greasy dishes after dinner.' },
        { id: 'ex34-6', english: 'Do you like swimming in the deep sea?', uzbek: 'Chuqur dengizda suzishni yoqtirasizmi?', audioText: 'Do you like swimming in the deep sea?' },
        { id: 'ex34-7', english: 'He dislikes waking up early on cold winter mornings.', uzbek: 'U sovuq qish tonglarida erta uyg\'onishni xush ko\'rmaydi.', audioText: 'He dislikes waking up early on cold winter mornings.' },
        { id: 'ex34-8', english: 'She loves chocolate ice cream and fresh strawberries.', uzbek: 'U shokoladli muzqaymoq va yangi qulupnayni juda yaxshi ko\'radi.', audioText: 'She loves chocolate ice cream and fresh strawberries.' },
        { id: 'ex34-9', english: 'They hate travelling in noisy crowded buses.', uzbek: 'Ular shovqinli tiqilinch avtobuslarda yurishdan nafratlanishadi.', audioText: 'They hate travelling in noisy crowded buses.' },
        { id: 'ex34-10', english: 'Does your sister enjoy playing chess?', uzbek: 'Opangiz shaxmat o\'ynashdan zavqlanadimi?', audioText: 'Does your sister enjoy playing chess?' }
      ],
      vocabulary: [
        { id: 'v34-1', word: 'love', transcription: '/lʌv/', partOfSpeech: 'verb', translation: 'sevmoq, juda yoqtirmoq', example: 'I love singing.', audioText: 'love' },
        { id: 'v34-2', word: 'like', transcription: '/laɪk/', partOfSpeech: 'verb', translation: 'yoqtirmoq', example: 'She likes tennis.', audioText: 'like' },
        { id: 'v34-3', word: 'enjoy', transcription: '/ɪnˈdʒɔɪ/', partOfSpeech: 'verb', translation: 'zavqlanmoq, rohatlanmoq', example: 'Enjoy reading.', audioText: 'enjoy' },
        { id: 'v34-4', word: 'don\'t mind', transcription: '/dəʊnt maɪnd/', partOfSpeech: 'phrase', translation: 'e\'tirozi bo\'lmaslik', example: 'I don\'t mind helping.', audioText: 'don\'t mind' },
        { id: 'v34-5', word: 'dislike', transcription: '/dɪsˈlaɪk/', partOfSpeech: 'verb', translation: 'yoqtirmaslik', example: 'He dislikes noise.', audioText: 'dislike' },
        { id: 'v34-6', word: 'hate', transcription: '/heɪt/', partOfSpeech: 'verb', translation: 'yomon ko\'rmoq, nafratlanmoq', example: 'I hate being late.', audioText: 'hate' },
        { id: 'v34-7', word: 'prefer', transcription: '/prɪˈfɜː/', partOfSpeech: 'verb', translation: 'afzal ko\'rmoq', example: 'I prefer tea to coffee.', audioText: 'prefer' },
        { id: 'v34-8', word: 'keen on', transcription: '/kiːn ɒn/', partOfSpeech: 'phrase', translation: 'qiziqmoq, ishqiboz bo\'lmoq', example: 'Keen on football.', audioText: 'keen on' },
        { id: 'v34-9', word: 'fond of', transcription: '/fɒnd əv/', partOfSpeech: 'phrase', translation: 'ishqivoz bo\'lmoq', example: 'Fond of animals.', audioText: 'fond of' },
        { id: 'v34-10', word: 'crazy about', transcription: '/ˈkreɪzi əˈbaʊt/', partOfSpeech: 'phrase', translation: 'telbalarcha sevmoq/qiziqmoq', example: 'Crazy about music.', audioText: 'crazy about' },
        { id: 'v34-11', word: 'swimming', transcription: '/ˈswɪmɪŋ/', partOfSpeech: 'noun', translation: 'suzish', example: 'He loves swimming.', audioText: 'swimming' },
        { id: 'v34-12', word: 'running', transcription: '/ˈrʌnɪŋ/', partOfSpeech: 'noun', translation: 'yugurish', example: 'Running in the morning.', audioText: 'running' },
        { id: 'v34-13', word: 'dancing', transcription: '/ˈdɑːnsɪŋ/', partOfSpeech: 'noun', translation: 'raqsga tushish', example: 'Dancing salsa.', audioText: 'dancing' },
        { id: 'v34-14', word: 'writing', transcription: '/ˈraɪtɪŋ/', partOfSpeech: 'noun', translation: 'yozish', example: 'Writing essays.', audioText: 'writing' },
        { id: 'v34-15', word: 'shopping', transcription: '/ˈʃɒpɪŋ/', partOfSpeech: 'noun', translation: 'xarid qilish', example: 'Go shopping on Friday.', audioText: 'shopping' },
        { id: 'v34-16', word: 'travelling', transcription: '/ˈtrævlɪŋ/', partOfSpeech: 'noun', translation: 'sayohat', example: 'Travelling worldwide.', audioText: 'travelling' },
        { id: 'v34-17', word: 'cleaning', transcription: '/ˈkliːnɪŋ/', partOfSpeech: 'noun', translation: 'tozalash', example: 'Cleaning the room.', audioText: 'cleaning' },
        { id: 'v34-18', word: 'cooking', transcription: '/ˈkʊkɪŋ/', partOfSpeech: 'noun', translation: 'ovqat pishirish', example: 'Cooking dinner.', audioText: 'cooking' },
        { id: 'v34-19', word: 'waiting', transcription: '/ˈweɪtɪŋ/', partOfSpeech: 'noun', translation: 'kutish', example: 'Waiting in line.', audioText: 'waiting' },
        { id: 'v34-20', word: 'activity', transcription: '/ækˈtɪvəti/', partOfSpeech: 'noun', translation: 'mashg\'ulot, faoliyat', example: 'Pleasant activity.', audioText: 'activity' }
      ],
      listening: {
        title: 'Roommates Discussing Chores',
        audioUrl: '',
        speakers: ['Bobur', 'Davron'],
        transcript: `Bobur: Davron, let\'s divide the household chores for this weekend.
Davron: Sure! What do you like doing?
Bobur: I love cooking, so I can prepare our lunches and dinners. But I really hate washing the greasy pots.
Davron: That\'s fine! I don\'t mind doing the dishes if you cook.
Bobur: Deal! And what about cleaning the floor?
Davron: I like vacuuming, but I dislike cleaning the bathroom.
Bobur: Okay, I will clean the bathroom, and you vacuum the rooms. Perfect teamwork!`,
        translationUz: `Bobur: Davron, kel bu dam olish kunidagi uy yumushlarini bo'lib olamiz.
Davron: Albatta! Sen nima qilishni yoqtirasan?
Bobur: Men ovqat pishirishni juda yaxshi ko'raman, shuning uchun tushlik va kechki ovqatni tayyorlayman. Lekin yog'li qozonlarni yuvishni yomon ko'raman.
Davron: Bo'ldi, gap yo'q! Agar sen ovqat pishirsang, men idish yuvishga e'tiroz bildirmayman (don't mind).
Bobur: Kelishdik! Polni tozalash-chi?
Davron: Changyutgichda tozalashni yoqtiraman, ammo hammomni yuvishni xush ko'rmayman.
Bobur: Xo'p, men hammomni tozalayman, sen esa xonalarni changyutgichda tozalaysan. Zo'r jamoaviy ish!`,
        questions: [
          { id: 'lq34-1', question: 'What does Bobur love doing?', options: ['Cooking', 'Washing pots', 'Cleaning bathroom', 'Vacuuming'], correctIndex: 0, explanation: 'Ovqat pishirishni yaxshi ko\'radi (loves cooking).' },
          { id: 'lq34-2', question: 'Does Davron mind washing the dishes?', options: ['Yes, he hates it', 'No, he doesn\'t mind doing the dishes', 'He refuses', 'He broke them'], correctIndex: 1, explanation: 'He doesn\'t mind doing the dishes.' }
        ]
      },
      reading: {
        title: 'Personality and Preferences: What Makes Us Tick?',
        content: `Psychologists frequently investigate how personal leisure preferences reflect deeper personality traits.

Extroverts typically love socializing in large lively gatherings. They enjoy attending concerts, dancing at festivals, and meeting new acquaintances. Quiet alone time quickly bores them.

Conversely, introverts usually prefer solitary or quiet pursuits. They like reading philosophical literature in cozy corners, going solo walking in tranquil forests, and writing personal journals. They do not mind spending entire weekends without uttering a single spoken word.

Acknowledging and respecting these natural inclinations allows individuals to build harmonious partnerships, prevent emotional burnout, and live authentic lives aligned with their innate nature.`,
        translationUz: `Psixologlar insonning bo'sh vaqtdagi shaxsiy qiziqishlari uning chuqur shaxsiyat xususiyatlarini qanday aks ettirishini tez-tez o'rganadilar.

Ekstrovertlar (ochiqko'ngil insonlar) odatda gavjum va jo'shqin davralarda muloqot qilishni yaxshi ko'radilar (love socializing). Ular konsertlarga borishdan, festivallarda raqsga tushishdan (dancing) va yangi tanishlar orttirishdan zavqlanadilar. Yolg'izlikdagi jimjitlik ularni tezda zeriktiradi.

Aksincha, introvertlar (ichimdagini top insonlar) odatda sokin mashg'ulotlarni afzal ko'radilar. Ular shinam burchaklarda falsafiy kitoblarni o'qishni (reading), osoyishta o'rmonlarda yakka sayr qilishni va shaxsiy kundaliklar yozishni (writing) yoqtiradilar. Ular birorta so'z aytmasdan butun dam olish kunini o'tkazishga ham e'tiroz bildirmaydilar (don't mind spending).

Ushbu tabiiy moyilliklarni tushunish va hurmat qilish uyg'un munosabatlar o'rnatishga va hissiy toliqishning oldini olishga yordam beradi.`,
        vocabularyFootnotes: [
          { word: 'extrovert', meaning: 'ochiq, muloqotga moyil inson' },
          { word: 'introvert', meaning: 'vazmin, yolg\'izlikni yoqtiruvchi inson' },
          { word: 'inclination', meaning: 'moyillik' }
        ],
        comprehensionQuestions: [
          { id: 'rq34-1', question: 'What do extroverts typically enjoy doing?', options: ['Socializing in lively gatherings and dancing', 'Sitting alone silently', 'Hating music', 'Sleeping all day'], correctIndex: 0, explanation: 'Gavjum davralarda muloqot va raqs.' },
          { id: 'rq34-2', question: 'Do introverts mind spending quiet weekends alone?', options: ['Yes, they hate it', 'No, they don\'t mind spending quiet weekends', 'They get angry', 'Unknown'], correctIndex: 1, explanation: 'They don\'t mind.' }
        ]
      },
      speaking: {
        dialogues: [
          { speaker: 'A', text: 'Do you like waking up early?' },
          { speaker: 'B', text: 'No, I hate waking up early! I love sleeping until 9 AM on weekends.' },
          { speaker: 'A', text: 'What about doing sports?' },
          { speaker: 'B', text: 'I really enjoy swimming, but I don\'t like running.' }
        ],
        questionsAndAnswers: [
          { question: 'What household chore do you hate the most?', answer: 'I hate ironing clothes, but I don\'t mind doing the dishes.' },
          { question: 'What kind of music do you like listening to?', answer: 'I love listening to instrumental acoustic music.' }
        ],
        pronunciationDrills: [
          'Swimming /ˈswɪmɪŋ/ (oxirgi -ing burundan /ŋ/ chiqadi)',
          'Reading /ˈriːdɪŋ/',
          'Writing /ˈraɪtɪŋ/'
        ],
        task: 'O\'zingiz yaxshi ko\'radigan 2 ta narsa (love/like) va yoqtirmaydigan 2 ta narsa (hate/dislike) haqida ovozli xabar ayting.'
      },
      writing: {
        prompt: 'O\'zingizning yoqtirgan va yoqtirmagan mashg\'ulotlaringiz haqida 6 ta gap yozing ("I love ...ing", "I like ...ing", "I don\'t mind ...ing", "I hate ...ing").',
        sentenceStarters: [
          'I love ...ing because ...',
          'I like ...ing on weekends.',
          'I don\'t mind ...ing at home.',
          'I don\'t like ...ing when ...',
          'I hate ...ing because ...'
        ],
        modelResponse: 'I love travelling to new historic cities because it broadens my horizons. I like reading English articles every evening with a warm cup of tea. I don\'t mind cooking dinner for my family on Sundays. However, I dislike cleaning dusty windows. I hate waking up early when it is freezing outside.'
      },
      interactivePractice: [
        { id: 'p34-1', type: 'multiple_choice', prompt: 'She loves ___ (dance).', options: ['dancing', 'dance', 'danced', 'to dancing'], correctAnswer: 'dancing', points: 10 },
        { id: 'p34-2', type: 'fill_blank', prompt: 'I like ___ (swim) in the swimming pool. (Correct spelling)', correctAnswer: 'swimming', points: 10, explanation: 'swim -> swimming (m ikkilanadi).' },
        { id: 'p34-3', type: 'multiple_choice', prompt: 'Which spelling is correct for "write" + ing?', options: ['writing', 'writeing', 'writting', 'writteing'], correctAnswer: 'writing', points: 10 },
        { id: 'p34-4', type: 'matching', prompt: 'Match feelings with verbs:', pairs: [
          { left: 'Love', right: 'Juda yaxshi ko\'rmoq (+3)' },
          { left: 'Like', right: 'Yoqtirmoq (+2)' },
          { left: 'Don\'t mind', right: 'E\'tiroz yo\'q (0)' },
          { left: 'Hate', right: 'Yomon ko\'rmoq (-3)' }
        ], points: 15 },
        { id: 'p34-5', type: 'sentence_reorder', prompt: 'Put words in order:', words: ['cooking', 'enjoys', 'He', 'dinner'], correctSentence: 'He enjoys cooking dinner', points: 10 },
        { id: 'p34-6', type: 'true_false', prompt: 'Sentence "I hate do homework" is correct.', correctAnswer: 'false', points: 10, explanation: 'Noto\'g\'ri! "I hate doing homework" bo\'ladi.' },
        { id: 'p34-7', type: 'translation', prompt: 'Tarjima: "U (qiz bola) kutishni yomon ko\'radi."', correctAnswer: 'She hates waiting', options: ['She hates waiting', 'She hate waiting', 'She is hate wait', 'She hates wait'], points: 10 },
        { id: 'p34-8', type: 'error_correction', prompt: 'Fix: "I enjoy to read books."', sentenceWithMistake: 'I enjoy to read books.', correctedSentence: 'I enjoy reading books.', points: 10 },
        { id: 'p34-9', type: 'multiple_choice', prompt: 'What does "I don\'t mind" mean?', options: ['Menda e\'tiroz yo\'q / Mayli', 'Men eslay olmayman', 'Men aqlli emasman', 'Men nafratlanaman'], correctAnswer: 'Menda e\'tiroz yo\'q / Mayli', points: 10 },
        { id: 'p34-10', type: 'dialogue_complete', prompt: 'A: "Do you like cleaning?" B: "No, I ___ it!"', options: ['hate', 'love', 'enjoy', 'like'], correctAnswer: 'hate', points: 10 },
        { id: 'p34-11', type: 'fill_blank', prompt: 'He doesn\'t like ___ (run) in cold weather.', correctAnswer: 'running', points: 10 },
        { id: 'p34-12', type: 'word_order', prompt: 'Order:', words: ['playing', 'loves', 'She', 'chess'], correctSentence: 'She loves playing chess', points: 10 },
        { id: 'p34-13', type: 'multiple_choice', prompt: 'Correct spelling of "run" + ing:', options: ['running', 'runing', 'runneing', 'runnying'], correctAnswer: 'running', points: 10 },
        { id: 'p34-14', type: 'fill_blank', prompt: 'My father likes ___ (read) newspapers.', correctAnswer: 'reading', points: 10 },
        { id: 'p34-15', type: 'multiple_choice', prompt: 'Which sentence is grammatically correct?', options: ['They like watching films.', 'They like watch films.', 'They likes watching films.', 'They are like watching films.'], correctAnswer: 'They like watching films.', points: 10 }
      ],
      gamification: {
        xpReward: 100,
        badgeUnlocked: 'Gerund Expert',
        badgeIcon: 'Heart',
        streakBonus: true
      },
      finalQuiz: [
        { id: 'fq34-1', question: 'Which verb form follows "love, like, hate" for actions?', options: ['Gerund (-ing form)', 'Past participle', 'Bare infinitive only', 'Future will'], correctIndex: 0, explanation: 'Gerund (-ing).' },
        { id: 'fq34-2', question: 'What is the correct spelling of "make" + ing?', options: ['making', 'makeing', 'makking', 'maken'], correctIndex: 0, explanation: 'making (soqov e tushadi).' },
        { id: 'fq34-3', question: 'What is the correct spelling of "swim" + ing?', options: ['swimming', 'swiming', 'swimeing', 'swimmying'], correctIndex: 0, explanation: 'swimming (m ikkilanadi).' },
        { id: 'fq34-4', question: 'Complete: "He enjoys ___ English videos."', options: ['watching', 'to watch', 'watch', 'watched'], correctIndex: 0, explanation: 'enjoy + -ing: watching.' },
        { id: 'fq34-5', question: 'What does "I don\'t mind waiting" mean?', options: ['Kutishga e\'tirozim yo\'q', 'Kutishni yomon ko\'raman', 'Kuta olmayman', 'Kutishni unutdim'], correctIndex: 0, explanation: 'E\'tirozim yo\'q.' },
        { id: 'fq34-6', question: 'Which sentence has correct 3rd person singular?', options: ['She hates waking up early.', 'She hate waking up early.', 'She hates wake up early.', 'She is hate waking up.'], correctIndex: 0, explanation: 'She hates waking up.' },
        { id: 'fq34-7', question: 'Which word means strong dislike or hostility?', options: ['Hate', 'Like', 'Love', 'Prefer'], correctIndex: 0, explanation: 'Hate.' },
        { id: 'fq34-8', question: 'Complete: "I ___ mind helping you with homework."', options: ['don\'t', 'doesn\'t', 'am not', 'not'], correctIndex: 0, explanation: 'I don\'t mind.' },
        { id: 'fq34-9', question: 'Choose correct spelling of "get" + ing:', options: ['getting', 'geting', 'getteing', 'gettying'], correctIndex: 0, explanation: 'getting.' },
        { id: 'fq34-10', question: 'Choose the correct sentence:', options: ['I like cycling in the mountains.', 'I like to cycling.', 'I like cycle in mountains.', 'I am like cycling.'], correctIndex: 0, explanation: 'I like cycling in the mountains.' }
      ],
      homework: {
        taskTitle: 'Mening hissiyotlarim va odatlarim',
        instructions: 'O\'zingiz juda sevadigan (love), yoqtiradigan (like), e\'tirozingiz yo\'q (don\'t mind) va nafratlanadigan (hate) 4 ta turli harakatni -ing shaklida yozib, sababini tushuntiring.',
        minWords: 60,
        submissionType: 'text'
      },
      teacherReview: {
        criteria: ['Love/like/hate dan keyin -ing to\'g\'ri qo\'llanishi', 'Imlo qoidalariga rioya qilinishi (swimming, writing)', 'Fikrlar ravonligi'],
        aiReviewPrompt: 'Verify gerund spelling and correct use after verbs of preference.'
      },
      completion: {
        minPassingScore: 75,
        unlockNextLesson: true
      }
    },

    // LESSON 35: Can and Can't
    {
      id: 'les-a1-35',
      order: 35,
      moduleId: 'mod-a1-9',
      moduleTitle: 'MODUL 9. FREE TIME',
      level: 'A1',
      title: '35. Can and Can\'t (Qobiliyat va Imkoniyat)',
      description: 'Qobiliyatlarni ifodalash: "Can" va "Can\'t", barcha shaxslar uchun bir xil shakl, talaffuz farqlari (/kæn/ vs /kɑːnt/) va so\'roq tuzish.',
      objectives: [
        'Can modal fe\'lining barcha shaxslar uchun o\'zgarmasligini (He can, NOT He cans) o\'rganish',
        'Can fe\'lidan keyin sof fe\'l (to siz va s siz) kelish qoidasini mustahkamlash',
        'Tasdiq "can" (/kən/) va inkor "can\'t" (/kɑːnt/ yoki /kænt/) talaffuz farqlarini ajratish'
      ],
      learningOutcomes: [
        'O\'zingiz bajara oladigan va bajara olmaydigan ko\'nikmalarni bemalol aytasiz',
        'Ish suhbatida yoki do\'stlar bilan o\'z iqtidorlaringiz haqida xatosiz gapirasiz'
      ],
      estimatedMinutes: 45,
      videoLesson: {
        title: 'Modal Verb CAN and CAN\'T - Rules, Abilities and Pronunciation Secrets',
        videoUrl: 'https://www.youtube.com/embed/Pj15x9F0vL0',
        durationMinutes: 8,
        explanationUz: 'Ushbu videoda "can" va "can\'t" modal fe\'llarining qoidalari va talaffuz sirlari ko\'rsatilgan.',
        transcriptEn: 'CAN expresses ability: "I can swim", "She can speak English". The best thing about CAN is that it NEVER changes! I can, you can, he can, they can. No -s ending! In the negative, say "can\'t" or "cannot". In questions, put CAN first: "Can you play the piano?" "Yes, I can."',
        subtitlesEn: 'I can swim. He can\'t drive. Can you cook?',
        questions: [
          { id: 'vq35-1', question: 'Does "can" add an -s ending with "He" or "She"?', options: ['Yes, "He cans"', 'No, never! "He can"', 'Only in past tense', 'Sometimes'], correctIndex: 1, explanation: 'Modal fe\'llarga hech qachon -s qo\'shilmaydi (He can).' },
          { id: 'vq35-2', question: 'What form of the verb follows "can"?', options: ['Base form without "to"', 'to + verb', '-ing form', 'Past verb'], correctIndex: 0, explanation: 'Asosiy fe\'l to\'g\'ridan-to\'g\'ri "to"siz keladi (I can swim).' }
        ]
      },
      detailedTheory: {
        summaryUz: '"Can" ingliz tilidagi eng ommabop modal fe\'l bo\'lib, jismoniy yoki aqliy qobiliyatni (bajara olishni) bildiradi.',
        rules: [
          {
            title: '1. Darak shakli (Affirmative)',
            rule: 'Barcha olmoshlar (I, you, he, she, it, we, they) bilan bir xil "CAN" ishlatiladi. Fe\'lga hech qanday qo\'shimcha qo\'shilmaydi.',
            formula: 'Subject + CAN + Verb(base) + Object',
            explanationUz: 'I can speak English. / He can drive a car.',
            commonMistakes: [
              'Qo\'pol xato: "He cans speak." -> To\'g\'ri: "He can speak."',
              'Xato: "I can to swim." -> To\'g\'ri: "I can swim." ("to" zarrachasi ishlatilmaydi!).'
            ]
          },
          {
            title: '2. Inkor shakli (Negative: cannot / can\'t)',
            rule: 'Cannot (bitta so\'z qilib yoziladi) yoki qisqartmasi CAN\'T.',
            formula: 'Subject + CAN\'T + Verb(base)',
            explanationUz: 'I can\'t play the violin. / She can\'t come today.'
          },
          {
            title: '3. So\'roq va qisqa javob (Questions)',
            rule: 'CAN egadan oldinga o\'tadi.',
            formula: 'Can + Subject + Verb(base)? -> Yes, I can. / No, I can\'t.',
            explanationUz: '"Can you swim?" — "Yes, I can." / "No, I can\'t."'
          },
          {
            title: '4. Talaffuz siri (Pronunciation)',
            rule: '- Tasdiq "can" tez nutqda kuchsiz aytiladi: /kən/ ("I can swim" /aɪ kən swɪm/)\n- Inkor "can\'t" urg\'u bilan cho\'zib aytiladi: /kɑːnt/ (British) yoki /kænt/ (American)',
            explanationUz: 'Inglizlar inkor va tasdiqni urg\'u va unli tovush cho\'ziqligidan darhol ajratib oladilar.'
          }
        ]
      },
      explanation: `Can va Can't qoidalari:
1. **Darak:**
- I can code in Python.
- She can sing beautifully.
- We can speak three languages.

2. **Inkor:**
- I can't swim in deep water.
- He can't drive a manual car.
- They can't come to the party.

3. **So'roq:**
- Can you play chess? -> Yes, I can. / No, I can't.
- Can she cook plov? -> Yes, she can. / No, she can't.`,
      grammarRules: [
        {
          rule: 'Ruxsat so\'rashda Can',
          formula: 'Can I + verb?',
          explanationUz: 'Qobiliyatdan tashqari ruxsat so\'rashda ham "can" keng qo\'llaniladi.',
          examples: [
            { english: 'Can I open the window, please?', uzbek: 'Derazani ochsam bo\'ladimi, iltimos?' }
          ]
        }
      ],
      examples: [
        { id: 'ex35-1', english: 'I can speak English, Uzbek, and Russian fluently.', uzbek: 'Men ingliz, o\'zbek va rus tillarida ravon so\'zlasha olaman.', audioText: 'I can speak English, Uzbek, and Russian fluently.' },
        { id: 'ex35-2', english: 'She can play the acoustic guitar and sing wonderfully.', uzbek: 'U akustik gitarani chala oladi va ajoyib kuylay oladi.', audioText: 'She can play the acoustic guitar and sing wonderfully.' },
        { id: 'ex35-3', english: 'My younger brother can\'t swim, so he wears a life jacket.', uzbek: 'Kichik ukam suzishni bilmaydi, shuning uchun qutqaruv nimchasini kiyadi.', audioText: 'My younger brother can\'t swim, so he wears a life jacket.' },
        { id: 'ex35-4', english: 'Can you type quickly on a computer keyboard?', uzbek: 'Kompyuter klaviaturasida tez yoza olasizmi?', audioText: 'Can you type quickly on a computer keyboard?' },
        { id: 'ex35-5', english: 'Yes, I can type about seventy words per minute.', uzbek: 'Ha, men daqiqasiga taxminan yetmish so\'z yoza olaman.', audioText: 'Yes, I can type about seventy words per minute.' },
        { id: 'ex35-6', english: 'He can solve complex mathematical equations in his head.', uzbek: 'U miyasida murakkab matematik tenglamalarni yecha oladi.', audioText: 'He can solve complex mathematical equations in his head.' },
        { id: 'ex35-7', english: 'We can\'t hear you clearly; please speak louder.', uzbek: 'Sizni aniq eshita olmayapmiz; iltimos, balandroq gapiring.', audioText: 'We can\'t hear you clearly; please speak louder.' },
        { id: 'ex35-8', english: 'Can she drive a car with a manual gearbox?', uzbek: 'U mexanik uzatmalar qutisi bor mashinani hayday oladimi?', audioText: 'Can she drive a car with a manual gearbox?' },
        { id: 'ex35-9', english: 'I can understand written technical texts easily.', uzbek: 'Men yozma texnik matnlarni osonlik bilan tushuna olaman.', audioText: 'I can understand written technical texts easily.' },
        { id: 'ex35-10', english: 'Cats can see remarkably well in the dark.', uzbek: 'Mushuklar qorong\'uda ajoyib darajada yaxshi ko\'ra oladilar.', audioText: 'Cats can see remarkably well in the dark.' }
      ],
      vocabulary: [
        { id: 'v35-1', word: 'can', transcription: '/kæn/', partOfSpeech: 'modal verb', translation: 'qila olmoq, bilmoq', example: 'I can swim.', audioText: 'can' },
        { id: 'v35-2', word: 'can\'t', transcription: '/kɑːnt/', partOfSpeech: 'modal verb', translation: 'qila olmaslik', example: 'He can\'t drive.', audioText: 'can\'t' },
        { id: 'v35-3', word: 'cannot', transcription: '/ˈkænɒt/', partOfSpeech: 'modal verb', translation: 'qila olmaslik (to\'liq shakl)', example: 'They cannot enter.', audioText: 'cannot' },
        { id: 'v35-4', word: 'ability', transcription: '/əˈbɪləti/', partOfSpeech: 'noun', translation: 'qobiliyat, layoqat', example: 'Natural ability.', audioText: 'ability' },
        { id: 'v35-5', word: 'skill', transcription: '/skɪl/', partOfSpeech: 'noun', translation: 'ko\'nikma, mahorat', example: 'Language skills.', audioText: 'skill' },
        { id: 'v35-6', word: 'swim', transcription: '/swɪm/', partOfSpeech: 'verb', translation: 'suzmoq', example: 'Can you swim?', audioText: 'swim' },
        { id: 'v35-7', word: 'drive', transcription: '/draɪv/', partOfSpeech: 'verb', translation: 'mashina haydamoq', example: 'I can drive.', audioText: 'drive' },
        { id: 'v35-8', word: 'cook', transcription: '/kʊk/', partOfSpeech: 'verb', translation: 'ovqat pishirmoq', example: 'She can cook well.', audioText: 'cook' },
        { id: 'v35-9', word: 'sing', transcription: '/sɪŋ/', partOfSpeech: 'verb', translation: 'kuylamoq', example: 'He can sing.', audioText: 'sing' },
        { id: 'v35-10', word: 'dance', transcription: '/dɑːns/', partOfSpeech: 'verb', translation: 'raqsga tushmoq', example: 'They can dance.', audioText: 'dance' },
        { id: 'v35-11', word: 'speak', transcription: '/spiːk/', partOfSpeech: 'verb', translation: 'gapirmoq', example: 'Speak English.', audioText: 'speak' },
        { id: 'v35-12', word: 'type', transcription: '/taɪp/', partOfSpeech: 'verb', translation: 'klaviaturada termoq', example: 'Type fast.', audioText: 'type' },
        { id: 'v35-13', word: 'draw', transcription: '/drɔː/', partOfSpeech: 'verb', translation: 'chizmoq', example: 'Can you draw?', audioText: 'draw' },
        { id: 'v35-14', word: 'ride', transcription: '/raɪd/', partOfSpeech: 'verb', translation: 'minmoq (velosiped/ot)', example: 'Ride a horse.', audioText: 'ride' },
        { id: 'v35-15', word: 'skate', transcription: '/skeɪt/', partOfSpeech: 'verb', translation: 'konki uchmoq', example: 'Skate on ice.', audioText: 'skate' },
        { id: 'v35-16', word: 'ski', transcription: '/skiː/', partOfSpeech: 'verb', translation: 'chang\'i uchmoq', example: 'Ski in Chimgan.', audioText: 'ski' },
        { id: 'v35-17', word: 'solve', transcription: '/sɒlv/', partOfSpeech: 'verb', translation: 'yechmoq (masala)', example: 'Solve the problem.', audioText: 'solve' },
        { id: 'v35-18', word: 'remember', transcription: '/rɪˈmembə/', partOfSpeech: 'verb', translation: 'eslab qolmoq', example: 'I can remember numbers.', audioText: 'remember' },
        { id: 'v35-19', word: 'hear', transcription: '/hɪə/', partOfSpeech: 'verb', translation: 'eshitmoq', example: 'Can you hear me?', audioText: 'hear' },
        { id: 'v35-20', word: 'see', transcription: '/siː/', partOfSpeech: 'verb', translation: 'ko\'rmoq', example: 'I can see the mountains.', audioText: 'see' }
      ],
      listening: {
        title: 'Job Skills Assessment',
        audioUrl: '',
        speakers: ['Recruiter', 'Candidate'],
        transcript: `Recruiter: Welcome, Sardor. Let\'s discuss your technical skills. Can you code in JavaScript?
Candidate: Yes, I can. I have built three web applications with React.
Recruiter: Excellent. Can you work with databases?
Candidate: Yes, I can design relational SQL databases and use Firebase.
Recruiter: Great. And can you speak English with international clients?
Candidate: Yes, I can communicate confidently in spoken and written English.
Recruiter: Can you start next Monday?
Candidate: Yes, I certainly can!`,
        translationUz: `Ish beruvchi: Xush kelibsiz, Sardor. Keling, texnik ko'nikmalaringizni muhokama qilamiz. JavaScript dasturlash tilida kod yoza olasizmi?
Nomzod: Ha, qila olaman. Men React yordamida 3 ta veb-ilova yaratganman.
Ish beruvchi: Ajoyib. Ma'lumotlar bazalari bilan ishlay olasizmi?
Nomzod: Ha, relyatsion SQL bazalarini loyihalashtira olaman va Firebase bilan ishlayman.
Ish beruvchi: Juda yaxshi. Xalqaro mijozlar bilan ingliz tilida so'zlasha olasizmi?
Nomzod: Ha, og'zaki va yozma ingliz tilida ishonch bilan muloqot qila olaman.
Ish beruvchi: Keyingi dushanbadan ish boshlay olasizmi?
Nomzod: Ha, albatta boshlay olaman!`,
        questions: [
          { id: 'lq35-1', question: 'What framework has Sardor built applications with?', options: ['React', 'Angular', 'Vue only', 'None'], correctIndex: 0, explanation: 'React yordamida.' },
          { id: 'lq35-2', question: 'Can Sardor speak English with clients?', options: ['No, he can\'t', 'Yes, he can communicate confidently', 'Only read', 'Only basic words'], correctIndex: 1, explanation: 'Yes, he can communicate confidently.' }
        ]
      },
      reading: {
        title: 'Superhuman Abilities in the Animal Kingdom',
        content: `While human beings rely on tools, computers, and engineering, the animal kingdom exhibits astonishing natural abilities that leave scientists in awe.

Did you know that eagles can spot a tiny field rabbit from a distance of over three kilometers? Their vision is nearly eight times sharper than human eyes. In the ocean, dolphins can communicate through high-frequency echolocation clicks that travel vast underwater distances. They can "see" through murky waters using sound reflection alone.

Cheetahs can accelerate from zero to ninety-six kilometers per hour in under three seconds, running faster than modern sports cars. Meanwhile, tiny arctic tern birds can fly over seventy thousand kilometers during their annual polar migration. Nature demonstrates that living organisms can accomplish extraordinary physical feats without any artificial machinery.`,
        translationUz: `Insonlar asbob-uskunalar, kompyuterlar va muhandislikka tayansalar-da, hayvonot olami olimlarni hayratda qoldiradigan ajoyib tabiiy qobiliyatlarni namoyon etadi.

Burgutlar uch kilometrdan ortiq masofadan turib kichik dala quyonini payqay olishlarini (can spot) bilasizmi? Ularning ko'rish qobiliyati inson ko'zidan deyarli sakkiz baravar o'tkirroqdir. Okeanda delfinlar suv ostida ulkan masofalarni bosib o'tuvchi yuqori chastotali exolokatsiya signallari orqali muloqot qila oladilar. Ular faqat tovush qaytishi orqali loyqa suv tubini ham "ko'ra" oladilar.

Gepardlar uch soniyadan kam vaqt ichida soatiga 0 dan 96 kilometrgacha tezlasha oladilar (can accelerate). Mitti qutb baliqchi qushlari esa har yili 70 000 kilometrdan ko'proq masofaga ucha oladilar. Tabiat shuni ko'rsatadiki, tirik organizmlar hech qanday sun'iy texnikasiz aqlbovar qilmas natijalarga erisha oladilar.`,
        vocabularyFootnotes: [
          { word: 'in awe', meaning: 'hayratda' },
          { word: 'echolocation', meaning: 'tovush aks-sadosi orqali joy aniqlash' },
          { word: 'feats', meaning: 'jasoratlar, ulkan yutuqlar' }
        ],
        comprehensionQuestions: [
          { id: 'rq35-1', question: 'From what distance can eagles spot a rabbit?', options: ['10 meters', 'Over three kilometers', '100 meters', '500 meters'], correctIndex: 1, explanation: '3 kilometrdan ortiq masofadan.' },
          { id: 'rq35-2', question: 'How fast can cheetahs accelerate?', options: ['From 0 to 96 km/h in under three seconds', '50 km/h in an hour', '20 km/h', '10 km/h'], correctIndex: 0, explanation: '0 dan 96 km/soatgacha 3 soniyada.' }
        ]
      },
      speaking: {
        dialogues: [
          { speaker: 'A', text: 'Can you speak any other foreign languages?' },
          { speaker: 'B', text: 'Yes, I can speak Russian fluently and I can read simple German texts.' },
          { speaker: 'A', text: 'Can you play any musical instruments?' },
          { speaker: 'B', text: 'No, I can\'t, but I can sing traditional folk songs.' }
        ],
        questionsAndAnswers: [
          { question: 'Can you swim well?', answer: 'Yes, I can swim very well; I learned when I was eight.' },
          { question: 'Can you cook traditional plov?', answer: 'Yes, I can cook delicious plov for ten people.' }
        ],
        pronunciationDrills: [
          'I can swim /aɪ kən swɪm/ (kuchsiz: /kən/)',
          'I can\'t swim /aɪ kɑːnt swɪm/ (urg\'uli va cho\'ziq: /kɑːnt/)',
          'Can you...? /kən juː/'
        ],
        task: 'O\'zingiz qila oladigan 3 ta ko\'nikma (can) va qila olmaydigan 2 ta narsa (can\'t) haqida gapiring.'
      },
      writing: {
        prompt: 'O\'zingizning iqtidor va ko\'nikmalaringiz (CV / rezyume uslubida) haqida "I can..." va "I can\'t..." yordamida 5-7 ta gap yozing.',
        sentenceStarters: [
          'Regarding my skills, I can ...',
          'I can also ...',
          'I can communicate in ...',
          'However, I can\'t ... yet.',
          'In the future, I want to learn how I can ...'
        ],
        modelResponse: 'Regarding my professional skills, I can build responsive websites using React and TypeScript. I can design clean user interfaces in Figma. I can communicate fluently in English and Russian with team members. However, I can\'t develop native iOS apps yet. I can also play chess and swim very well.'
      },
      interactivePractice: [
        { id: 'p35-1', type: 'multiple_choice', prompt: 'He ___ (can) speak French.', options: ['can', 'cans', 'is can', 'can to'], correctAnswer: 'can', points: 10, explanation: 'Modal fe\'llar o\'zgarmaydi: He can.' },
        { id: 'p35-2', type: 'multiple_choice', prompt: 'I can ___ fast.', options: ['swim', 'to swim', 'swimming', 'swims'], correctAnswer: 'swim', points: 10, explanation: 'Can dan keyin to siz asosiy fe\'l keladi.' },
        { id: 'p35-3', type: 'fill_blank', prompt: 'I ___ (qila olmayman) drive a car yet.', correctAnswer: "can't", points: 10 },
        { id: 'p35-4', type: 'matching', prompt: 'Match questions with short answers:', pairs: [
          { left: 'Can you swim?', right: 'Yes, I can.' },
          { left: 'Can she drive?', right: 'No, she can\'t.' },
          { left: 'Can they sing?', right: 'Yes, they can.' },
          { left: 'Can he cook?', right: 'No, he can\'t.' }
        ], points: 15 },
        { id: 'p35-5', type: 'sentence_reorder', prompt: 'Put words in order:', words: ['can', 'languages', 'She', 'three', 'speak'], correctSentence: 'She can speak three languages', points: 10 },
        { id: 'p35-6', type: 'true_false', prompt: '"He cans play tennis" is correct English.', correctAnswer: 'false', points: 10, explanation: 'Noto\'g\'ri! Cans degan so\'z yo\'q, "He can" bo\'ladi.' },
        { id: 'p35-7', type: 'translation', prompt: 'Tarjima: "Siz shaxmat o\'ynay olasizmi?"', correctAnswer: 'Can you play chess?', options: ['Can you play chess?', 'Do you can play chess?', 'Are you can play chess?', 'Can you to play chess?'], points: 10 },
        { id: 'p35-8', type: 'error_correction', prompt: 'Fix: "I can to drive."', sentenceWithMistake: 'I can to drive.', correctedSentence: 'I can drive.', points: 10 },
        { id: 'p35-9', type: 'multiple_choice', prompt: 'How is British "can\'t" pronounced?', options: ['/kɑːnt/ with long "ah"', '/kænt/ with short "a"', '/keɪnt/', '/kɒnt/'], correctAnswer: '/kɑːnt/ with long "ah"', points: 10 },
        { id: 'p35-10', type: 'dialogue_complete', prompt: 'A: "Can you hear me?" B: "Yes, I ___."', options: ['can', 'do', 'am', 'hear'], correctAnswer: 'can', points: 10 },
        { id: 'p35-11', type: 'fill_blank', prompt: 'Cats ___ see well in the dark. (can / cans)', correctAnswer: 'can', points: 10 },
        { id: 'p35-12', type: 'word_order', prompt: 'Make question:', words: ['swim', 'Can', 'you', '?'], correctSentence: 'Can you swim ?', points: 10 },
        { id: 'p35-13', type: 'multiple_choice', prompt: 'Negative full form of can\'t:', options: ['cannot (one word)', 'can not (always separated)', 'cann\'t', 'don\'t can'], correctAnswer: 'cannot (one word)', points: 10 },
        { id: 'p35-14', type: 'fill_blank', prompt: 'Can I ___ (ask) a question, teacher?', correctAnswer: 'ask', points: 10 },
        { id: 'p35-15', type: 'multiple_choice', prompt: 'Which sentence is grammatically correct?', options: ['My sister can draw beautiful portraits.', 'My sister can draws portraits.', 'My sister cans draw portraits.', 'My sister can to draw.'], correctAnswer: 'My sister can draw beautiful portraits.', points: 10 }
      ],
      gamification: {
        xpReward: 100,
        badgeUnlocked: 'Capability Hero',
        badgeIcon: 'Zap',
        streakBonus: true
      },
      finalQuiz: [
        { id: 'fq35-1', question: 'Does "can" change with "he/she/it"?', options: ['No, it stays "can" for all subjects', 'Yes, it becomes "cans"', 'It becomes "is can"', 'It becomes "canning"'], correctIndex: 0, explanation: 'Doimo "can" bo\'lib qoladi.' },
        { id: 'fq35-2', question: 'What form follows "can"?', options: ['Base verb without "to"', 'to + verb', '-ing form', 'Past tense'], correctIndex: 0, explanation: 'Asosiy fe\'l to\'g\'ridan-to\'g\'ri keladi.' },
        { id: 'fq35-3', question: 'Choose the correct question:', options: ['Can you speak English?', 'Do you can speak English?', 'Are you can speak English?', 'Can you to speak English?'], correctIndex: 0, explanation: 'Can you speak English?' },
        { id: 'fq35-4', question: 'How is "can" pronounced in natural affirmative speech?', options: ['Weak /kən/', 'Strong /kæn/ always', '/kɑːn/', '/keɪn/'], correctIndex: 0, explanation: '/kən/ (kuchsiz shakl).' },
        { id: 'fq35-5', question: 'How is British "can\'t" pronounced?', options: ['/kɑːnt/', '/kænt/', '/keɪnt/', '/kɒnt/'], correctIndex: 0, explanation: '/kɑːnt/.' },
        { id: 'fq35-6', question: 'What does "cannot" mean?', options: ['qila olmaslik', 'qila olish', 'xohlamaslik', 'borish'], correctIndex: 0, explanation: 'qila olmaslik.' },
        { id: 'fq35-7', question: 'Complete: "She ___ come to the lesson because she is ill."', options: ['can\'t', 'doesn\'t can', 'isn\'t can', 'cans not'], correctIndex: 0, explanation: 'can\'t.' },
        { id: 'fq35-8', question: 'Which sentence asks for permission?', options: ['Can I open the window, please?', 'I can swim fast.', 'He can run.', 'They can\'t dance.'], correctIndex: 0, explanation: 'Can I open the window, please?' },
        { id: 'fq35-9', question: 'Short answer to "Can you cook?":', options: ['Yes, I can.', 'Yes, I do.', 'Yes, I am.', 'Yes, I cook.'], correctIndex: 0, explanation: 'Yes, I can.' },
        { id: 'fq35-10', question: 'Choose correct spelling:', options: ['Cannot', 'Cannott', 'Can nott', 'Canot'], correctIndex: 0, explanation: 'Cannot.' }
      ],
      homework: {
        taskTitle: 'Mening ko\'nikmalarim ro\'yxati',
        instructions: 'O\'zingiz qila oladigan 4 ta qobiliyatni ("I can...") va o\'rganmoqchi bo\'lgan, hozircha bilmaydigan 2 ta narsani ("I can\'t ... yet") yozib bering.',
        minWords: 60,
        submissionType: 'text'
      },
      teacherReview: {
        criteria: ['Can va Can\'t dan keyin fe\'lning to\'g\'ri shakli', 'He cans kabi xatoga yo\'l qo\'yilmagani', 'Fikrlar aniqligi'],
        aiReviewPrompt: 'Verify lack of -s on can with third-person singular and bare infinitive usage.'
      },
      completion: {
        minPassingScore: 75,
        unlockNextLesson: true
      }
    },

    // LESSON 36: Making Requests and Offers
    {
      id: 'les-a1-36',
      order: 36,
      moduleId: 'mod-a1-9',
      moduleTitle: 'MODUL 9. FREE TIME',
      level: 'A1',
      title: '36. Making Requests and Offers (Iltimos va Takliflar)',
      description: 'Muloyim muloqot: "Can you...?", "Could you...?", "Would you like...?", "Shall I...?" va xushmuomala rozilik hamda rad javoblari.',
      objectives: [
        'Iltimos (Requests: Can you...? / Could you...?) va Taklif (Offers: Would you like...? / Shall I...?) farqini o\'rganish',
        'Could fe\'lining Can ga qaraganda ancha muloyimroq va rasmiyroq ekanini bilish',
        'Rozilik berish ("Of course", "Sure", "With pleasure") va xushmuomala rad etish usullari'
      ],
      learningOutcomes: [
        'Har qanday vaziyatda odob bilan iltimos qila olasiz va boshqalarga yordam taklif qilasiz',
        'Xalqaro muloqotda inglizcha xushmuomalalik madaniyatini namoyish etasiz'
      ],
      estimatedMinutes: 45,
      videoLesson: {
        title: 'Polite Requests and Offers in English: Can, Could, Would You Like, Shall I',
        videoUrl: 'https://www.youtube.com/embed/5a4dD6-sK9g',
        durationMinutes: 8,
        explanationUz: 'Ushbu videoda ingliz tilida qanday qilib o\'ta muloyim iltimos qilish va taklif bildirish formulalari o\'rgatiladi.',
        transcriptEn: 'Politeness is essential in English! When making a request, say "Could you help me, please?" (very polite) or "Can you help me?". When offering something, say "Would you like a cup of tea?" or "Shall I carry your bag?". To accept, say "Yes, please!" or "I\'d love to!". To decline politely, say "No, thank you, I\'m fine."',
        subtitlesEn: 'Could you...? Would you like...? Shall I...? Yes, please! No, thank you.',
        questions: [
          { id: 'vq36-1', question: 'Which is more polite: "Can you help me?" or "Could you help me?"', options: ['"Could you help me?" is more polite', 'They are strictly identical', '"Can" is much more polite', 'Neither is polite'], correctIndex: 0, explanation: '"Could you...?" ko\'proq muloyimlik va hurmatni ifodalaydi.' },
          { id: 'vq36-2', question: 'How do you politely decline an offer of food or drink?', options: ['"No, thank you, I am full."', '"Go away"', '"I don\'t want it"', '"Never"'], correctIndex: 0, explanation: '"No, thank you, I\'m full / I\'m fine" xushmuomala rad javobidir.' }
        ]
      },
      detailedTheory: {
        summaryUz: 'Ingliz muloqot madaniyatida to\'g\'ridan-to\'g\'ri buyruq berish o\'rniga (Give me water), har doim so\'roq shaklidagi muloyim iltimoslar ishlatiladi.',
        rules: [
          {
            title: '1. Muloyim iltimoslar (Requests)',
            rule: '- Can you + V1, please? (Do\'stona va kundalik: Can you pass the salt?)\n- Could you + V1, please? (Rasmiy va o\'ta muloyim: Could you open the window, please?)\n- May I / Could I + V1? (O\'zingiz uchun ruxsat so\'rash: May I sit here?)',
            explanationUz: '"Could" bu yerda o\'tgan zamon emas, hozirgi zamondagi eng yuksak xushmuomalalik shaklidir!'
          },
          {
            title: '2. Muloyim takliflar (Offers)',
            rule: '- Would you like + noun / to + verb? (Would you like a coffee? / Would you like to sit down?)\n- Shall I + V1? (Yordam taklif qilish: Shall I carry your bag? / Shall I close the door?)',
            commonMistakes: [
              'Xato: "Do you like a coffee?" (Bu umumiy qiziqish: Qahvani yoqtirasizmi? Taklif qilish uchun "Would you like a coffee?" deyiladi!).'
            ]
          },
          {
            title: '3. Javob berish etiketi',
            rule: '- Tasdiqlash: "Yes, please!", "Of course!", "Sure!", "I\'d love to!"\n- Rad etish: "No, thank you.", "I\'d love to, but I can\'t right now."',
            explanationUz: 'Shunchaki "No" deb qo\'yish juda qo\'pol eshitiladi, albatta "thank you" qo\'shish lozim.'
          }
        ]
      },
      explanation: `Iltimos va Takliflar formulalari:
1. **Requests (Iltimoslar):**
- Could you speak a bit slower, please?
- Can you lend me a pen?
- May I ask a question?

2. **Offers (Takliflar):**
- Would you like some tea?
- Would you like to join us for lunch?
- Shall I call a taxi for you?
- Can I help you with your luggage?

3. **Javoblar:**
- "Would you like a biscuit?" -> "Yes, please! Thank you." / "No, thank you, I'm okay."`,
      grammarRules: [
        {
          rule: '"Would you like" bilan fe\'l "to" bilan keladi',
          formula: 'Would you like + TO + verb',
          explanationUz: '"Would you like" dan keyin harakat fe\'li kelsa "to" qo\'yiladi.',
          examples: [
            { english: 'Would you like to watch a movie?', uzbek: 'Kino tomosha qilishni xohlaysizmi?' }
          ]
        }
      ],
      examples: [
        { id: 'ex36-1', english: 'Could you please repeat that word one more time?', uzbek: 'Iltimos, o\'sha so\'zni yana bir bor qaytarib yubora olasizmi?', audioText: 'Could you please repeat that word one more time?' },
        { id: 'ex36-2', english: 'Would you like a cup of freshly brewed coffee or tea?', uzbek: 'Yangi damlangan kofe yoki choy ichishni xohlaysizmi?', audioText: 'Would you like a cup of freshly brewed coffee or tea?' },
        { id: 'ex36-3', english: 'Shall I carry this heavy suitcase upstairs for you?', uzbek: 'Bu og\'ir chamadonni siz uchun yuqoriga ko\'tarib beraymi?', audioText: 'Shall I carry this heavy suitcase upstairs for you?' },
        { id: 'ex36-4', english: 'Can you hold the door for a second, please?', uzbek: 'Iltimos, eshikni bir soniya ushlab tura olasizmi?', audioText: 'Can you hold the door for a second, please?' },
        { id: 'ex36-5', english: 'Could I have the bill, please?', uzbek: 'Hisob-kitobni (chekni) olib kelsangiz, iltimos?', audioText: 'Could I have the bill, please?' },
        { id: 'ex36-6', english: 'Would you like to come to our dinner party on Saturday?', uzbek: 'Shanba kungi kechki ovqat ziyofatimizga kelishni istaysizmi?', audioText: 'Would you like to come to our dinner party on Saturday?' },
        { id: 'ex36-7', english: 'Yes, I would love to! Thank you so much for the invitation.', uzbek: 'Ha, bajonidil! Taklif uchun katta rahmat.', audioText: 'Yes, I would love to! Thank you so much for the invitation.' },
        { id: 'ex36-8', english: 'Shall we take a taxi or walk to the restaurant?', uzbek: 'Restoranga taksida boramizmi yoki piyodami?', audioText: 'Shall we take a taxi or walk to the restaurant?' },
        { id: 'ex36-9', english: 'Can you tell me the Wi-Fi password, please?', uzbek: 'Wi-Fi parolini aytib yubora olasizmi, iltimos?', audioText: 'Can you tell me the Wi-Fi password, please?' },
        { id: 'ex36-10', english: 'No, thank you, I have just had lunch and I am completely full.', uzbek: 'Yo\'q, rahmat, hozirgina tushlik qildim va qornim to\'q.', audioText: 'No, thank you, I have just had lunch and I am completely full.' }
      ],
      vocabulary: [
        { id: 'v36-1', word: 'request', transcription: '/rɪˈkwest/', partOfSpeech: 'noun', translation: 'iltimos, so\'rov', example: 'A polite request.', audioText: 'request' },
        { id: 'v36-2', word: 'offer', transcription: '/ˈɒfə/', partOfSpeech: 'noun', translation: 'taklif', example: 'Accept the offer.', audioText: 'offer' },
        { id: 'v36-3', word: 'could', transcription: '/kʊd/', partOfSpeech: 'modal verb', translation: 'qila olardingizmi (muloyim)', example: 'Could you help?', audioText: 'could' },
        { id: 'v36-4', word: 'would like', transcription: '/wʊd laɪk/', partOfSpeech: 'phrase', translation: 'xohlardim / xohlarmidingiz', example: 'Would you like tea?', audioText: 'would like' },
        { id: 'v36-5', word: 'shall', transcription: '/ʃæl/', partOfSpeech: 'modal verb', translation: '...aymi? (taklifda)', example: 'Shall I open it?', audioText: 'shall' },
        { id: 'v36-6', word: 'please', transcription: '/pliːz/', partOfSpeech: 'adverb', translation: 'iltimos', example: 'Help me, please.', audioText: 'please' },
        { id: 'v36-7', word: 'certainly', transcription: '/ˈsɜːtnli/', partOfSpeech: 'adverb', translation: 'albatta', example: 'Certainly, sir.', audioText: 'certainly' },
        { id: 'v36-8', word: 'of course', transcription: '/əv kɔːs/', partOfSpeech: 'phrase', translation: 'albatta', example: 'Of course you can.', audioText: 'of course' },
        { id: 'v36-9', word: 'with pleasure', transcription: '/wɪð ˈpleʒə/', partOfSpeech: 'phrase', translation: 'jon deb, mamnuniyat bilan', example: 'With pleasure!', audioText: 'with pleasure' },
        { id: 'v36-10', word: 'repeat', transcription: '/rɪˈpiːt/', partOfSpeech: 'verb', translation: 'qaytamoq', example: 'Could you repeat?', audioText: 'repeat' },
        { id: 'v36-11', word: 'lend', transcription: '/lend/', partOfSpeech: 'verb', translation: 'qarzga/foydalanishga berib turmoq', example: 'Lend me a pen.', audioText: 'lend' },
        { id: 'v36-12', word: 'borrow', transcription: '/ˈbɒrəʊ/', partOfSpeech: 'verb', translation: 'qarzga/foydalanishga olmoq', example: 'May I borrow this?', audioText: 'borrow' },
        { id: 'v36-13', word: 'carry', transcription: '/ˈkæri/', partOfSpeech: 'verb', translation: 'ko\'tarib bormoq', example: 'Shall I carry it?', audioText: 'carry' },
        { id: 'v36-14', word: 'pass', transcription: '/pɑːs/', partOfSpeech: 'verb', translation: 'uzatib yubormoq', example: 'Pass the salt.', audioText: 'pass' },
        { id: 'v36-15', word: 'bill', transcription: '/bɪl/', partOfSpeech: 'noun', translation: 'hisob (restoranda)', example: 'The bill, please.', audioText: 'bill' },
        { id: 'v36-16', word: 'invitation', transcription: '/ˌɪnvɪˈteɪʃn/', partOfSpeech: 'noun', translation: 'taklifnoma', example: 'Thanks for the invitation.', audioText: 'invitation' },
        { id: 'v36-17', word: 'join', transcription: '/dʒɔɪn/', partOfSpeech: 'verb', translation: 'qo\'shilmoq', example: 'Join us for lunch.', audioText: 'join' },
        { id: 'v36-18', word: 'polite', transcription: '/pəˈlaɪt/', partOfSpeech: 'adjective', translation: 'muloyim, odobli', example: 'Be polite.', audioText: 'polite' },
        { id: 'v36-19', word: 'rude', transcription: '/ruːd/', partOfSpeech: 'adjective', translation: 'qo\'pol', example: 'Don\'t be rude.', audioText: 'rude' },
        { id: 'v36-20', word: 'welcome', transcription: '/ˈwelkəm/', partOfSpeech: 'adjective', translation: 'marhamat, arzimaydi', example: 'You are welcome.', audioText: 'welcome' }
      ],
      listening: {
        title: 'Polite Requests on a Flight',
        audioUrl: '',
        speakers: ['Flight Attendant', 'Passenger'],
        transcript: `Attendant: Good evening, sir. Would you like chicken or beef for your dinner?
Passenger: I would like chicken with rice, please.
Attendant: Certainly. And what would you like to drink?
Passenger: Could I have a cup of warm green tea, please?
Attendant: Of course. Here is your tea and meal.
Passenger: Thank you. And could you also lend me a pen to fill out the immigration card?
Attendant: Sure, here is a pen. Keep it as a gift.`,
        translationUz: `Styuardessa: Xayrli oqshom, janob. Kechki ovqatga tovuq go'shti xohlaysizmi yoki mol go'shti?
Yo'lovchi: Guruch bilan tovuq go'shtini xohlardim, iltimos.
Styuardessa: Albatta. Ichishga nima xohlaysiz?
Yo'lovchi: Bir finjon iliq ko'k choy olsam bo'ladimi, iltimos?
Styuardessa: Albatta. Mana choyingiz va taomingiz.
Yo'lovchi: Rahmat. Migratsiya kartochkasini to'ldirish uchun bitta ruchka berib tura olasizmi?
Styuardessa: Albatta, mana ruchka. O'zingizda sovg'a sifatida qolaversin.`,
        questions: [
          { id: 'lq36-1', question: 'What meal does the passenger choose?', options: ['Chicken with rice', 'Beef with pasta', 'Fish', 'Vegetarian salad'], correctIndex: 0, explanation: 'Chicken with rice.' },
          { id: 'lq36-2', question: 'What does the passenger request to fill out the immigration card?', options: ['A pen', 'A passport', 'A pillow', 'Water'], correctIndex: 0, explanation: 'Ruchka (a pen).' }
        ]
      },
      reading: {
        title: 'The Art of British Courtesy and Social Etiquette',
        content: `In the English-speaking world, linguistic courtesy is deeply ingrained in daily interpersonal communication. Making direct demands without modal softening is often perceived as aggressive or uneducated.

Rather than saying "Close that door!", native speakers almost invariably phrase it as a question: "Could you close the door, please?" or "Would you mind closing the door?". The word "please" is sprinkled liberally across social exchanges, and "thank you" is uttered even for minuscule services, such as a bus driver opening the doors.

When hosting visitors, asking "Would you like another slice of cake?" displays attentive hospitality. If the guest is satisfied, responding "No, thank you, that was utterly delicious, but I couldn\'t possibly eat more" gracefully combines gratitude, praise, and refusal without causing offense.`,
        translationUz: `Ingliz tilida so'zlashuvchi dunyoda lisoniy xushmuomalalik kundalik insonlararo muloqotga chuqur singib ketgan. Modal yumshatishlarsiz to'g'ridan-to'g'ri talab qo'yish ko'pincha tajovuzkor yoki madaniyatsizdek qabul qilinadi.

"Eshikni yop!" deyish o'rniga, ona tilida so'zlashuvchilar deyarli har doim buni savol tarzida aytadilar: "Eshikni yopib yubora olmaysizmi, iltimos?" (Could you close the door, please?). "Please" (iltimos) so'zi muloqotda juda saxovat bilan ishlatiladi, "thank you" (rahmat) esa hatto avtobus haydovchisi eshikni ochgani kabi kichik xizmatlar uchun ham aytiladi.

Mehmon kutayotganda "Yana bir bo'lak tort xohlaysizmi?" (Would you like...?) deb so'rash mehmondo'stlik belgisidir. Agar mehmon to'ygan bo'lsa, "Yo'q, rahmat, nihoyatda mazali bo'libdi, lekin ortiq yeya olmayman" deb javob berish hech kimning ko'ngliga tegmasdan minnatdorchilik, maqtov va rad etishni uyg'unlashtiradi.`,
        vocabularyFootnotes: [
          { word: 'interpersonal', meaning: 'shaxslararo' },
          { word: 'minuscule', meaning: 'juda kichik, arzimagan' },
          { word: 'utterly', meaning: 'mutlaqo, butunlay' }
        ],
        comprehensionQuestions: [
          { id: 'rq36-1', question: 'How do native English speakers prefer to phrase requests?', options: ['As direct shouting orders', 'As softened questions with "Could you... please?"', 'With silence', 'By writing letters only'], correctIndex: 1, explanation: '"Could you... please?" ko\'rinishidagi yumshoq savol.' },
          { id: 'rq36-2', question: 'When is "thank you" typically uttered in Britain?', options: ['Only once a year', 'Even for minuscule everyday services', 'Never to bus drivers', 'Only in banks'], correctIndex: 1, explanation: 'Hatto kichik kundalik xizmatlar uchun ham.' }
        ]
      },
      speaking: {
        dialogues: [
          { speaker: 'A', text: 'Could you please pass the water bottle?' },
          { speaker: 'B', text: 'Sure, here you are.' },
          { speaker: 'A', text: 'Thank you! Would you like some more juice?' },
          { speaker: 'B', text: 'Yes, please, a little bit.' }
        ],
        questionsAndAnswers: [
          { question: 'How do you politely ask someone to speak slower?', answer: 'You say: "Could you speak a little slower, please?"' },
          { question: 'How do you offer a guest a hot beverage?', answer: 'You ask: "Would you like some tea or coffee?"' }
        ],
        pronunciationDrills: [
          'Could you...? /ˈkʊd juː/ (tez nutqda: /ˈkʊdʒuː/)',
          'Would you like...? /ˈwʊd juː laɪk/ (tez nutqda: /ˈwʊdʒuː laɪk/)',
          'Shall I...? /ˈʃæl aɪ/'
        ],
        task: 'Sherigingizdan qalam berib turishini (Could you...?) va unga kofe taklif qilishni (Would you like...?) ovoz chiqarib ayting.'
      },
      writing: {
        prompt: 'Ofisda yoki auditoriyada ishlatiladigan 3 ta muloyim iltimos (Requests) va 3 ta yordam taklifi (Offers) yozing.',
        sentenceStarters: [
          'Request 1: Could you please ...?',
          'Request 2: Can you lend me ...?',
          'Request 3: Could I borrow ...?',
          'Offer 1: Would you like ...?',
          'Offer 2: Shall I ...?',
          'Offer 3: Can I help you with ...?'
        ],
        modelResponse: '1. Could you please send me the presentation slides by email? 2. Can you turn down the air conditioner slightly, please? 3. Could I borrow your charger for thirty minutes? 4. Would you like a cup of green tea while you work? 5. Shall I print out the report for the meeting? 6. Can I help you carry those files to the conference room?'
      },
      interactivePractice: [
        { id: 'p36-1', type: 'multiple_choice', prompt: 'Which sentence is a polite request?', options: ['Could you open the door, please?', 'Open the door now!', 'You will open the door.', 'Why door is closed?'], correctAnswer: 'Could you open the door, please?', points: 10 },
        { id: 'p36-2', type: 'multiple_choice', prompt: 'Which sentence is an offer of food/drink?', options: ['Would you like some tea?', 'Do you have tea?', 'Where is tea?', 'Tea is hot.'], correctAnswer: 'Would you like some tea?', points: 10 },
        { id: 'p36-3', type: 'fill_blank', prompt: '___ (Could / Do) you repeat that, please?', correctAnswer: 'Could', points: 10 },
        { id: 'p36-4', type: 'matching', prompt: 'Match starters with phrases:', pairs: [
          { left: 'Could you', right: 'help me with this?' },
          { left: 'Would you like', right: 'a cup of coffee?' },
          { left: 'Shall I', right: 'carry your bag?' },
          { left: 'May I', right: 'sit here, please?' }
        ], points: 15 },
        { id: 'p36-5', type: 'sentence_reorder', prompt: 'Put words in order:', words: ['you', 'Could', 'me', 'pass', 'salt', 'the', '?'], correctSentence: 'Could you pass me the salt ?', points: 10 },
        { id: 'p36-6', type: 'true_false', prompt: '"Do you like some coffee?" is the standard polite offer.', correctAnswer: 'false', points: 10, explanation: 'Taklif uchun "Would you like some coffee?" deyiladi.' },
        { id: 'p36-7', type: 'translation', prompt: 'Tarjima: "Sizga yordam beraymi?"', correctAnswer: 'Shall I help you?', options: ['Shall I help you?', 'Must I help you?', 'Will I help you?', 'Did I help you?'], points: 10 },
        { id: 'p36-8', type: 'error_correction', prompt: 'Fix: "Give me the menu, please."', sentenceWithMistake: 'Give me the menu, please.', correctedSentence: 'Could I have the menu, please?', points: 10 },
        { id: 'p36-9', type: 'multiple_choice', prompt: 'Polite answer accepting an offer of tea:', options: ['Yes, please! Thank you.', 'Give it.', 'Sure, why not now.', 'Okay whatever.'], correctAnswer: 'Yes, please! Thank you.', points: 10 },
        { id: 'p36-10', type: 'dialogue_complete', prompt: 'A: "Would you like some cake?" B: "No, ___, I am full."', options: ['thank you', 'please', 'pardon', 'never'], correctAnswer: 'thank you', points: 10 },
        { id: 'p36-11', type: 'fill_blank', prompt: 'Shall ___ open the window for you? (I / you / he)', correctAnswer: 'I', points: 10 },
        { id: 'p36-12', type: 'word_order', prompt: 'Order:', words: ['like', 'to', 'Would', 'join', 'you', 'us', '?'], correctSentence: 'Would you like to join us ?', points: 10 },
        { id: 'p36-13', type: 'multiple_choice', prompt: 'Which word means "arzimaydi / marhamat"?', options: ['You are welcome', 'Never mind', 'Excuse me', 'Please'], correctAnswer: 'You are welcome', points: 10 },
        { id: 'p36-14', type: 'fill_blank', prompt: 'Could I ___ (have) a glass of water, please?', correctAnswer: 'have', points: 10 },
        { id: 'p36-15', type: 'multiple_choice', prompt: 'Difference between "Can you...?" and "Could you...?":', options: ['"Could you...?" is more polite and formal', '"Can you...?" is past tense', 'No difference at all', '"Could" is rude'], correctAnswer: '"Could you...?" is more polite and formal', points: 10 }
      ],
      gamification: {
        xpReward: 100,
        badgeUnlocked: 'Diplomacy Master',
        badgeIcon: 'ShieldCheck',
        streakBonus: true
      },
      finalQuiz: [
        { id: 'fq36-1', question: 'Which modal is most polite for requests?', options: ['Could', 'Can', 'Must', 'Should'], correctIndex: 0, explanation: 'Could.' },
        { id: 'fq36-2', question: 'How do you politely offer someone a hot drink?', options: ['Would you like some coffee?', 'Do you want coffee now?', 'Take coffee.', 'Drink coffee!'], correctIndex: 0, explanation: 'Would you like some coffee?' },
        { id: 'fq36-3', question: 'What does "Shall I carry your bag?" express?', options: ['An offer to help', 'A command', 'A question about ownership', 'A past action'], correctIndex: 0, explanation: 'Yordam taklifi.' },
        { id: 'fq36-4', question: 'How do you politely say "Yes" to an offer?', options: ['Yes, please!', 'Yes, I do.', 'Yes, give me.', 'Yes, sure now.'], correctIndex: 0, explanation: 'Yes, please!' },
        { id: 'fq36-5', question: 'How do you politely say "No" to an offer?', options: ['No, thank you.', 'No, never.', 'I hate it.', 'Don\'t give.'], correctIndex: 0, explanation: 'No, thank you.' },
        { id: 'fq36-6', question: 'What does "Could I have the bill, please?" mean?', options: ['Iltimos, hisob-kitobni (chekni) olib kelsangiz', 'Menga pul bering', 'Hisobni to\'lamayman', 'Men ketdim'], correctIndex: 0, explanation: 'Hisobni so\'rash.' },
        { id: 'fq36-7', question: 'Complete: "Would you like ___ to dinner on Friday?"', options: ['to come', 'come', 'coming', 'came'], correctIndex: 0, explanation: 'to come.' },
        { id: 'fq36-8', question: 'What is the response "You are welcome" used for?', options: ['After someone says "Thank you"', 'When someone says "Hello"', 'When someone leaves', 'In an apology'], correctIndex: 0, explanation: '"Thank you"ga javoban (arzimaydi).' },
        { id: 'fq36-9', question: 'Choose the most courteous sentence:', options: ['Could you please lend me your charger?', 'Give me charger.', 'Lend me charger now.', 'I want charger.'], correctIndex: 0, explanation: 'Could you please...' },
        { id: 'fq36-10', question: 'What does "Shall we dance?" mean?', options: ['Raqsga tushamizmi?', 'Raqsga tushma', 'Ular raqsga tushdi', 'Raqs nima?'], correctIndex: 0, explanation: 'Raqsga tushamizmi?' }
      ],
      homework: {
        taskTitle: 'Restoran va ofis etiketi',
        instructions: 'Restoranda ofitsiantga 3 ta muloyim iltimos (Could you...?) va mehmonga 3 ta mehmondo\'stlik taklifi (Would you like...?) yozing.',
        minWords: 60,
        submissionType: 'text'
      },
      teacherReview: {
        criteria: ['Could you va Would you like to\'g\'ri qo\'llanishi', 'Xushmuomalalik qoidalariga rioya qilinishi', 'Lug\'at aniqligi'],
        aiReviewPrompt: 'Verify polite phrasing with modals (Could, Would like, Shall) and polite responses.'
      },
      completion: {
        minPassingScore: 75,
        unlockNextLesson: true
      }
    }
  ]
};
