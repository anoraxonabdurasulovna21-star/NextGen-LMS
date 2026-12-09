import { EnglishModule } from '../../types';

export const MODULE_4: EnglishModule = {
  id: 'mod-a1-4',
  order: 4,
  title: 'MODUL 4. MY FAMILY AND HOME (Mening oilam va uyim)',
  description: 'Oila a\'zolari, "Have got / Has got" (egalik), "There is / There are" (mavjudlik) konstruksiyasi hamda uy xonalari va mebellar.',
  finalExam: {
    id: 'exam-mod-4',
    title: 'Modul 4 Yakuniy Nazorat Testi: Family and Home Mastery',
    passingScore: 80,
    questions: [
      { id: 'm4-q1', type: 'single', prompt: 'Which sentence correctly uses "have got"?', options: ['He have got a car.', 'They have got a big house.', 'She have got two brothers.', 'My father have got a phone.'], correctAnswer: 1, points: 10, explanation: '"They" ko\'plik olmoshi bo\'lib, "have got" bilan keladi.' },
      { id: 'm4-q2', type: 'single', prompt: 'Choose the correct form: "___ there any chairs in the kitchen?"', options: ['Is', 'Are', 'Have', 'Has'], correctAnswer: 1, points: 10, explanation: '"chairs" ko\'plikda bo\'lgani uchun "Are there" qo\'llaniladi.' },
      { id: 'm4-q3', type: 'single', prompt: 'What is your mother\'s brother called in English?', options: ['Cousin', 'Uncle', 'Nephew', 'Grandfather'], correctAnswer: 1, points: 10, explanation: 'Onaning yoki otaning akasi/ukasi — Uncle (tog\'a / amaki).' },
      { id: 'm4-q4', type: 'single', prompt: 'Choose the negative form of "She has got a laptop":', options: ['She doesn\'t has got a laptop.', 'She hasn\'t got a laptop.', 'She haven\'t got a laptop.', 'She not got a laptop.'], correctAnswer: 1, points: 10, explanation: 'Inkor shakl: has not got -> hasn\'t got.' },
      { id: 'm4-q5', type: 'fill_blank', prompt: 'Complete: "There ___ a beautiful mirror on the wall."', correctAnswer: 'is', points: 10, explanation: '"a beautiful mirror" bitta bo\'lgani uchun "There is" ishlatiladi.' },
      { id: 'm4-q6', type: 'single', prompt: 'Where do you cook food in a house?', options: ['Bedroom', 'Bathroom', 'Kitchen', 'Living room'], correctAnswer: 2, points: 10, explanation: 'Oshxona — Kitchen.' },
      { id: 'm4-q7', type: 'single', prompt: '"Have you got any sisters?" — "No, I ___."', options: ['haven\'t', 'hasn\'t', 'don\'t', 'am not'], correctAnswer: 0, points: 10, explanation: 'Have you got...? savoliga inkor: No, I haven\'t.' },
      { id: 'm4-q8', type: 'single', prompt: 'What is the plural of "child"?', options: ['Childs', 'Children', 'Childrens', 'Childes'], correctAnswer: 1, points: 10, explanation: 'Child so\'zining to\'g\'ri ko\'pligi: Children.' },
      { id: 'm4-q9', type: 'fill_blank', prompt: 'Complete: "There ___ three books on the table."', correctAnswer: 'are', points: 10, explanation: '3 ta kitob ko\'plikda bo\'lgani uchun "are".' },
      { id: 'm4-q10', type: 'single', prompt: 'Which word means the son of your brother or sister?', options: ['Niece', 'Nephew', 'Cousin', 'Grandson'], correctAnswer: 1, points: 10, explanation: 'O\'g\'il jiyan — Nephew (qiz jiyan esa Niece).' }
    ]
  },
  lessons: [
    // LESSON 13: Family Members
    {
      id: 'les-a1-13',
      order: 13,
      moduleId: 'mod-a1-4',
      moduleTitle: 'MODUL 4. MY FAMILY AND HOME',
      level: 'A1',
      title: '13. Family Members (Oila a\'zolari)',
      description: 'Oila a\'zolari, qarindoshlik nomlari, yosh va oila haqida ingliz tilida erkin hikoya qilish va so\'rash.',
      objectives: [
        'Oila a\'zolari (ota-ona, farzandlar, qarindoshlar) so\'zlarini to\'liq o\'rganish',
        'Katta oila va kichik oila haqida gapirishni o\'rganish (nuclear family vs extended family)',
        'Qarindoshlik aloqalarini to\'g\'ri ifodalash'
      ],
      learningOutcomes: [
        'O\'z oilangiz a\'zolarini tanishtirib, ular necha yoshdaligi va nima ish qilishini aytib bera olasiz',
        'Boshqalarning oilasi haqida savollar berib suhbat qura olasiz'
      ],
      estimatedMinutes: 45,
      videoLesson: {
        title: 'Learn English Family Members Vocabulary with Pictures and Sentences',
        videoUrl: 'https://www.youtube.com/embed/FHaObkHEkHQ',
        durationMinutes: 9,
        explanationUz: 'Ushbu videoda oila daraxti (Family Tree) orqali barcha qarindoshlik atamalari talaffuzi va qo\'llanilishi ko\'rsatilgan.',
        transcriptEn: 'Meet the family! Mother, father, sister, brother, grandmother, grandfather, aunt, uncle, and cousins. This is my mother. Her name is Mary.',
        subtitlesEn: 'Family members: parents, grandparents, siblings, relatives.',
        questions: [
          { id: 'vq13-1', question: 'What do we call mother and father together?', options: ['Brothers', 'Parents', 'Grandparents', 'Children'], correctIndex: 1, explanation: 'Ota-ona birgalikda "Parents" deb ataladi.' },
          { id: 'vq13-2', question: 'What is your aunt\'s child called?', options: ['Brother', 'Cousin', 'Nephew', 'Twin'], correctIndex: 1, explanation: 'Xola, amma, tog\'a yoki amakining farzandi — Cousin.' }
        ]
      },
      detailedTheory: {
        summaryUz: 'Ingliz tilida oila a\'zolari bevosita (immediate family) va kengaytirilgan (extended family) turlariga bo\'linadi.',
        rules: [
          {
            title: '1. Oila a\'zolari va juftliklar',
            rule: 'Parents = ota-ona (father + mother). Siblings = aka-uka, opa-singillar (brother + sister).',
            formula: 'Immediate family: father, mother, son, daughter, brother, sister.',
            explanationUz: 'Ingliz tilida "aka" va "uka" uchun bitta umumiy so\'z "brother" ishlatiladi. Katta akaga "older brother" yoki "elder brother", kichik ukaga "younger brother" deyiladi.',
            commonMistakes: [
              'Xato: "I have two parents and two relatives." (Relatives — uzoq qarindoshlar)',
              'Xato: "She is my cousin sister." (Ingliz tilida shunchaki "cousin" deyiladi, sister qo\'shilmaydi!)'
            ]
          },
          {
            title: '2. Quda-andachilik va nikoh orqali qarindoshlik (-in-law)',
            rule: 'Nikoh orqali paydo bo\'lgan qarindoshlik nomlariga "-in-law" qo\'shimchasi qo\'shiladi.',
            formula: 'mother-in-law (qaynona), father-in-law (qaynona), brother-in-law (qaynog\'a/boja/pochcha)',
            explanationUz: 'Qonuniy nikoh orqali oilaga kirib kelgan insonlar uchun qulay tizim.'
          }
        ]
      },
      explanation: `Oila a'zolari (Family Members):
- Father / Dad = Ota / Dada
- Mother / Mum = Ona / Oyi
- Parents = Ota-ona
- Son = O'g'il farzand
- Daughter = Qiz farzand
- Brother = Aka / Uka
- Sister = Opa / Singil
- Grandfather / Grandpa = Bobo
- Grandmother / Grandma = Buvi
- Grandparents = Bobo va buvi
- Uncle = Tog'a / Amaki
- Aunt = Xola / Amma
- Cousin = Amakivachcha / Tog'avachcha / Xolavachcha
- Nephew = O'g'il jiyan
- Niece = Qiz jiyan`,
      grammarRules: [
        {
          rule: 'Egalik qo\'shimchasi: \'s (Apostrophe s)',
          formula: 'Person + \'s + noun (My mother\'s car, John\'s brother)',
          explanationUz: 'Insonlarga tegishli narsalarni aytishda ismga yoki shaxsga \'s qo\'shiladi.',
          examples: [
            { english: 'This is my brother\'s laptop.', uzbek: 'Bu mening akamning noutbuki.' },
            { english: 'My father\'s name is Anvar.', uzbek: 'Otamning ismi Anvar.' }
          ]
        }
      ],
      examples: [
        { id: 'ex13-1', english: 'I have a big and happy family.', uzbek: 'Mening katta va baxtli oilam bor.', audioText: 'I have a big and happy family.' },
        { id: 'ex13-2', english: 'My father is an engineer at a tech company.', uzbek: 'Mening dadam texnologiya kompaniyasida muhandis.', audioText: 'My father is an engineer at a tech company.' },
        { id: 'ex13-3', english: 'My mother is a kind teacher.', uzbek: 'Onam mehribon o\'qituvchi.', audioText: 'My mother is a kind teacher.' },
        { id: 'ex13-4', english: 'I have one older brother and one younger sister.', uzbek: 'Mening bir katta akam va bir singlim bor.', audioText: 'I have one older brother and one younger sister.' },
        { id: 'ex13-5', english: 'My grandfather is seventy years old.', uzbek: 'Bobom yetmish yoshda.', audioText: 'My grandfather is seventy years old.' },
        { id: 'ex13-6', english: 'My grandmother cooks delicious plov.', uzbek: 'Buvim mazali osh pishiradi.', audioText: 'My grandmother cooks delicious plov.' },
        { id: 'ex13-7', english: 'Do you have any brothers or sisters?', uzbek: 'Sizning aka-uka yoki opa-singillaringiz bormi?', audioText: 'Do you have any brothers or sisters?' },
        { id: 'ex13-8', english: 'I am an only child in my family.', uzbek: 'Men oilamda yagona farzandman.', audioText: 'I am an only child in my family.' },
        { id: 'ex13-9', english: 'My uncle lives in London with his wife.', uzbek: 'Tog\'am Londonda o\'z xotini bilan yashaydi.', audioText: 'My uncle lives in London with his wife.' },
        { id: 'ex13-10', english: 'We visit our grandparents every Sunday.', uzbek: 'Biz har yakshanba kuni bobo-buvimizni ziyorat qilamiz.', audioText: 'We visit our grandparents every Sunday.' }
      ],
      vocabulary: [
        { id: 'v13-1', word: 'family', transcription: '/ˈfæməli/', partOfSpeech: 'noun', translation: 'oila', example: 'I love my family.', audioText: 'family' },
        { id: 'v13-2', word: 'father', transcription: '/ˈfɑːðə/', partOfSpeech: 'noun', translation: 'ota, dada', example: 'My father is tall.', audioText: 'father' },
        { id: 'v13-3', word: 'mother', transcription: '/ˈmʌðə/', partOfSpeech: 'noun', translation: 'ona, oyi', example: 'Her mother is at home.', audioText: 'mother' },
        { id: 'v13-4', word: 'brother', transcription: '/ˈbrʌðə/', partOfSpeech: 'noun', translation: 'aka, uka', example: 'He is my little brother.', audioText: 'brother' },
        { id: 'v13-5', word: 'sister', transcription: '/ˈsɪstə/', partOfSpeech: 'noun', translation: 'opa, singil', example: 'She has two sisters.', audioText: 'sister' },
        { id: 'v13-6', word: 'parents', transcription: '/ˈpeərənts/', partOfSpeech: 'noun', translation: 'ota-ona', example: 'My parents are doctors.', audioText: 'parents' },
        { id: 'v13-7', word: 'grandfather', transcription: '/ˈɡrænˌfɑːðə/', partOfSpeech: 'noun', translation: 'bobo', example: 'Grandfather tells good stories.', audioText: 'grandfather' },
        { id: 'v13-8', word: 'grandmother', transcription: '/ˈɡrænˌmʌðə/', partOfSpeech: 'noun', translation: 'buvi', example: 'Grandmother is 68.', audioText: 'grandmother' },
        { id: 'v13-9', word: 'son', transcription: '/sʌn/', partOfSpeech: 'noun', translation: 'o\'g\'il farzand', example: 'They have a newborn son.', audioText: 'son' },
        { id: 'v13-10', word: 'daughter', transcription: '/ˈdɔːtə/', partOfSpeech: 'noun', translation: 'qiz farzand', example: 'Their daughter goes to school.', audioText: 'daughter' },
        { id: 'v13-11', word: 'uncle', transcription: '/ˈʌŋkl/', partOfSpeech: 'noun', translation: 'tog\'a, amaki', example: 'Uncle David is funny.', audioText: 'uncle' },
        { id: 'v13-12', word: 'aunt', transcription: '/ɑːnt/', partOfSpeech: 'noun', translation: 'xola, amma', example: 'Aunt Sarah lives nearby.', audioText: 'aunt' },
        { id: 'v13-13', word: 'cousin', transcription: '/ˈkʌzn/', partOfSpeech: 'noun', translation: 'amakivachcha, xolavachcha', example: 'We play with our cousins.', audioText: 'cousin' },
        { id: 'v13-14', word: 'nephew', transcription: '/ˈnefjuː/', partOfSpeech: 'noun', translation: 'o\'g\'il jiyan', example: 'My nephew is three.', audioText: 'nephew' },
        { id: 'v13-15', word: 'niece', transcription: '/niːs/', partOfSpeech: 'noun', translation: 'qiz jiyan', example: 'My niece loves drawing.', audioText: 'niece' },
        { id: 'v13-16', word: 'husband', transcription: '/ˈhʌzbənd/', partOfSpeech: 'noun', translation: 'er, turmush o\'rtoq (erkak)', example: 'Her husband is an architect.', audioText: 'husband' },
        { id: 'v13-17', word: 'wife', transcription: '/waɪf/', partOfSpeech: 'noun', translation: 'xotin, rafiqa', example: 'His wife is very friendly.', audioText: 'wife' },
        { id: 'v13-18', word: 'baby', transcription: '/ˈbeɪbi/', partOfSpeech: 'noun', translation: 'chaqaloq', example: 'The baby is sleeping peacefully.', audioText: 'baby' },
        { id: 'v13-19', word: 'children', transcription: '/ˈtʃɪldrən/', partOfSpeech: 'noun', translation: 'bolalar', example: 'The children are in the garden.', audioText: 'children' },
        { id: 'v13-20', word: 'relative', transcription: '/ˈrelətɪv/', partOfSpeech: 'noun', translation: 'qarindosh', example: 'All our relatives gathered.', audioText: 'relative' }
      ],
      listening: {
        title: 'Talking about Family',
        audioUrl: '',
        speakers: ['Sarah', 'Bekzod'],
        transcript: `Sarah: Tell me about your family, Bekzod.
Bekzod: Well, I have a big family. There are five people in my house: my father, my mother, two younger brothers, and me.
Sarah: Wow, two brothers! What are their names?
Bekzod: Their names are Sardor and Jasur. Sardor is ten and Jasur is seven.
Sarah: And what do your parents do?
Bekzod: My dad is a doctor and my mom is a teacher. What about you?
Sarah: I have a small family. Just my mom, dad, and me. I am an only child.`,
        translationUz: `Sarah: Bekzod, oilang haqida aytib ber.
Bekzod: Oilam katta. Uyimizda besh kishimiz: dadam, oyim, ikkita ukam va men.
Sarah: Voy, ikkita uka! Ismlari nima?
Bekzod: Ismlari Sardor va Jasur. Sardor o'n yoshda, Jasur yetti yoshda.
Sarah: Ota-onang nima ish qilishadi?
Bekzod: Dadam shifokor, oyim esa o'qituvchi. Senikichi?
Sarah: Mening oilam kichik. Faqat dadam, oyim va men. Men yakka farzandman.`,
        questions: [
          { id: 'lq13-1', question: 'How many people are there in Bekzod\'s family?', options: ['3', '4', '5', '6'], correctIndex: 2, explanation: 'Uning uyida 5 kishi bor.' },
          { id: 'lq13-2', question: 'What is Bekzod\'s father\'s job?', options: ['Teacher', 'Doctor', 'Driver', 'Engineer'], correctIndex: 1, explanation: 'Bekzodning dadasi shifokor (doctor).' },
          { id: 'lq13-3', question: 'How old is Sardor?', options: ['Seven', 'Ten', 'Twelve', 'Five'], correctIndex: 1, explanation: 'Sardor 10 yoshda.' },
          { id: 'lq13-4', question: 'How many brothers does Sarah have?', options: ['Zero (she is an only child)', 'One', 'Two', 'Three'], correctIndex: 0, explanation: 'Sarah yakka farzand, akasi yoki ukasi yo\'q.' },
          { id: 'lq13-5', question: 'What is Bekzod\'s mother\'s profession?', options: ['Nurse', 'Teacher', 'Doctor', 'Architect'], correctIndex: 1, explanation: 'Uning onasi o\'qituvchi (teacher).' }
        ]
      },
      reading: {
        title: 'Akmal\'s Loving Family',
        content: `My name is Akmal. I am 19 years old and I am a university student in Samarkand. I live with my parents and my grandparents in a big house. My grandfather is 72 years old. He is a retired historian and tells fascinating stories about our ancestors. My grandmother is 68. She loves gardening and planting roses.

My father is 45 years old. His name is Farhod and he works as a manager in a construction firm. My mother\'s name is Nigora. She is 43 and she teaches mathematics at a local secondary school. She is very patient and smart.

I have one sister. Her name is Madina and she is 15 years old. She plays the piano very well. We also have a lovely golden cat named Simba. In our free time on weekends, the whole family cooks traditional plov together and sits around the table. I love my family very much.`,
        translationUz: `Mening ismim Akmal. Men 19 yoshdaman va Samarqanddagi universitet talabasiman. Men ota-onam va bobo-buvim bilan birga katta hovlida yashayman. Bobom 72 yoshda. U nafaqadagi tarixchi bo'lib, ajdodlarimiz haqida ajoyib qissalar aytib beradi. Buvim 68 yoshda. U bog'dorchilikni va atirgullar ekishni yaxshi ko'radi.

Dadam 45 yoshda. Uning ismi Farhod va u qurilish firmasiga rahbarlik qiladi. Onamning ismi Nigora. U 43 yoshda va mahalliy maktabda matematika fanidan dars beradi. U juda sabrli va zukko.

Mening bitta singlim bor. Uning ismi Madina va u 15 yoshda. U pianinoni juda mahorat bilan chaladi. Bizning shuningdek Simba ismli yoqimtoy sariq mushugimiz bor. Dam olish kunlari bo'sh vaqtimizda butun oilamiz birgalikda milliy osh tayyorlaydi va dasturxon atrofida jam bo'ladi. Men oilamni juda yaxshi ko'raman.`,
        vocabularyFootnotes: [
          { word: 'retired', meaning: 'nafaqaga chiqqan' },
          { word: 'ancestors', meaning: 'ajdodlar' },
          { word: 'gardening', meaning: 'bog\'dorchilik' },
          { word: 'patient', meaning: 'sabrli, bosiq' }
        ],
        comprehensionQuestions: [
          { id: 'rq13-1', question: 'How old is Akmal\'s grandfather?', options: ['68', '70', '72', '75'], correctIndex: 2, explanation: 'Matnda bobosi 72 yoshda deb yozilgan.' },
          { id: 'rq13-2', question: 'What does Akmal\'s mother teach?', options: ['English', 'Mathematics', 'History', 'Music'], correctIndex: 1, explanation: 'Onasi matematika (mathematics) o\'qituvchisi.' },
          { id: 'rq13-3', question: 'True or False: Akmal has two brothers.', options: ['True', 'False'], correctIndex: 1, explanation: 'Noto\'g\'ri, Akmalning bitta singlisi bor (Madina).' },
          { id: 'rq13-4', question: 'What musical instrument does Madina play?', options: ['Guitar', 'Violin', 'Piano', 'Flute'], correctIndex: 2, explanation: 'Madina pianino chaladi (plays the piano).' }
        ]
      },
      speaking: {
        dialogues: [
          { speaker: 'A', text: 'How many people are there in your family?' },
          { speaker: 'B', text: 'There are four people in my family: my parents, my sister, and me.' },
          { speaker: 'A', text: 'Do you have any pets?' },
          { speaker: 'B', text: 'Yes, we have got a cute dog named Rex.' }
        ],
        questionsAndAnswers: [
          { question: 'What is your father\'s name and job?', answer: 'My father\'s name is Rustam. He is an engineer.' },
          { question: 'How old is your mother?', answer: 'She is forty-two years old.' },
          { question: 'Do you have brothers or sisters?', answer: 'Yes, I have one brother and two sisters.' }
        ],
        pronunciationDrills: [
          'Father, mother, brother, together (e\'tibor bering: "th" tovushi jarangli /ð/)',
          'Daughter, water, quarter (talaffuz: /ˈdɔːtə/)',
          'Cousin, uncle, family'
        ],
        task: 'O\'zingizning oilangiz haqida 4-5 ta gapdan iborat qisqa nutq tayyorlang va mikrofon tugmasi orqali yozib oling.'
      },
      writing: {
        prompt: 'O\'z oilangiz haqida 6-8 ta gapdan iborat qisqa insho yozing. Oila a\'zolaringizning ismlari, yoshi va kasblarini kiriting.',
        sentenceStarters: [
          'My family is ... (big / small).',
          'There are ... people in my family.',
          'My father\'s name is ... and he is ...',
          'My mother\'s name is ... and she works as ...',
          'I have ... brother(s) and ... sister(s).',
          'I love my family because ...'
        ],
        modelResponse: 'My family is not very big. There are four people in our family: my father, my mother, my younger sister, and me. My father is an accountant and my mother is a nurse. My sister is a school pupil. We love spending our weekends together.'
      },
      interactivePractice: [
        { id: 'p13-1', type: 'multiple_choice', prompt: 'Which word means "dada"?', options: ['Mother', 'Father', 'Sister', 'Aunt'], correctAnswer: 'Father', points: 10, explanation: 'Father — ota, dada.' },
        { id: 'p13-2', type: 'fill_blank', prompt: 'My mother and father are my ___.', correctAnswer: 'parents', points: 10, explanation: 'Ota-ona = parents.' },
        { id: 'p13-3', type: 'matching', prompt: 'Match English family words with Uzbek translations:', pairs: [
          { left: 'Son', right: 'O\'g\'il' },
          { left: 'Daughter', right: 'Qiz farzand' },
          { left: 'Uncle', right: 'Tog\'a / Amaki' },
          { left: 'Aunt', right: 'Xola / Amma' }
        ], points: 15 },
        { id: 'p13-4', type: 'true_false', prompt: 'Your cousin is your uncle\'s or aunt\'s child.', correctAnswer: 'true', points: 10, explanation: 'To\'g\'ri, tog\'avachcha yoki xolavachcha — cousin.' },
        { id: 'p13-5', type: 'sentence_reorder', prompt: 'Put words in order:', words: ['is', 'a', 'father', 'My', 'doctor'], correctSentence: 'My father is a doctor', points: 10 },
        { id: 'p13-6', type: 'translation', prompt: 'Tarjima qiling: "Mening bitta singlim bor."', correctAnswer: 'I have one sister', options: ['I have one sister', 'I am one sister', 'My sister is one', 'Sister is me'], points: 10 },
        { id: 'p13-7', type: 'error_correction', prompt: 'Find and fix the error: "He is my cousin brother."', sentenceWithMistake: 'He is my cousin brother.', correctedSentence: 'He is my cousin.', explanation: 'Ingliz tilida faqat "cousin" deb aytiladi.', points: 10 },
        { id: 'p13-8', type: 'fill_blank', prompt: 'This is my ___ (brother) car. (Use possessive \'s)', correctAnswer: "brother's", points: 10, explanation: "brother's car = akamning mashinasi." },
        { id: 'p13-9', type: 'multiple_choice', prompt: 'What is the female form of "husband"?', options: ['Wife', 'Niece', 'Aunt', 'Daughter'], correctAnswer: 'Wife', points: 10, explanation: 'Wife — xotin, rafiqa.' },
        { id: 'p13-10', type: 'dialogue_complete', prompt: 'Complete dialogue: A: "Who is that young girl?" B: "She is my ___."', options: ['sister', 'uncle', 'father', 'grandfather'], correctAnswer: 'sister', points: 10 },
        { id: 'p13-11', type: 'multiple_choice', prompt: 'Plural of "child" is:', options: ['childs', 'children', 'childrens', 'childer'], correctAnswer: 'children', points: 10 },
        { id: 'p13-12', type: 'fill_blank', prompt: 'My father\'s father is my ___.', correctAnswer: 'grandfather', points: 10, explanation: 'Otangizning otasi sizning bobongiz (grandfather).' },
        { id: 'p13-13', type: 'multiple_choice', prompt: 'Which word means "qiz jiyan"?', options: ['Nephew', 'Niece', 'Cousin', 'Granddaughter'], correctAnswer: 'Niece', points: 10 },
        { id: 'p13-14', type: 'word_order', prompt: 'Order words:', words: ['family', 'love', 'I', 'my'], correctSentence: 'I love my family', points: 10 },
        { id: 'p13-15', type: 'multiple_choice', prompt: 'Choose correct spelling:', options: ['Daughter', 'Dauter', 'Dorter', 'Dauther'], correctAnswer: 'Daughter', points: 10 }
      ],
      gamification: {
        xpReward: 100,
        badgeUnlocked: 'Family Tree Architect',
        badgeIcon: 'Users',
        streakBonus: true
      },
      finalQuiz: [
        { id: 'fq13-1', question: 'What is the English word for "xola" or "amma"?', options: ['Aunt', 'Uncle', 'Niece', 'Sister'], correctIndex: 0, explanation: 'Aunt = xola / amma.' },
        { id: 'fq13-2', question: 'Which pair means parents?', options: ['Brother and sister', 'Mother and father', 'Uncle and aunt', 'Son and daughter'], correctIndex: 1, explanation: 'Parents = mother + father.' },
        { id: 'fq13-3', question: 'How do you say "Mening tog\'am shifokor"?', options: ['My uncle is a doctor.', 'My aunt is a doctor.', 'My cousin is doctor.', 'My nephew is a doctor.'], correctIndex: 0, explanation: 'Uncle = tog\'a / amaki.' },
        { id: 'fq13-4', question: 'What is the son of your sister called?', options: ['Cousin', 'Nephew', 'Niece', 'Grandson'], correctIndex: 1, explanation: 'O\'g\'il jiyan — Nephew.' },
        { id: 'fq13-5', question: 'Complete: "Anvar is Lola\'s ___." (er)', options: ['husband', 'wife', 'brother', 'son'], correctIndex: 0, explanation: 'Husband = er.' },
        { id: 'fq13-6', question: 'What is "grandparents"?', options: ['Ota-ona', 'Bobo va buvi', 'Farzandlar', 'Qarindoshlar'], correctIndex: 1, explanation: 'Grandparents — bobo va buvi.' },
        { id: 'fq13-7', question: 'Which word means "yagona farzand"?', options: ['Only child', 'Single boy', 'Lonely baby', 'First kid'], correctIndex: 0, explanation: 'Only child = oiladagi yagona farzand.' },
        { id: 'fq13-8', question: 'Plural of "man" is:', options: ['mans', 'men', 'mens', 'manes'], correctIndex: 1, explanation: 'Man -> Men.' },
        { id: 'fq13-9', question: 'Plural of "woman" is:', options: ['womans', 'women', 'womens', 'females'], correctIndex: 1, explanation: 'Woman -> Women.' },
        { id: 'fq13-10', question: 'Choose correct sentence:', options: ['My sister name is Nilufar.', 'My sister\'s name is Nilufar.', 'My sister her name Nilufar.', 'My sister\'s is Nilufar name.'], correctIndex: 1, explanation: 'Egalik shakli: My sister\'s name.' }
      ],
      homework: {
        taskTitle: 'Oila daraxtini tuzish va audio hikoya qilish',
        instructions: '1) Oila daraxtingizni (kamida 5 ta a\'zo) yozma ravishda tuzing.\n2) Har bir a\'zo haqida 2 tadan gap yozing (ism, yosh, kasb).\n3) Ovozli xabar tarzida o\'qib bering.',
        minWords: 60,
        submissionType: 'both'
      },
      teacherReview: {
        criteria: ['Lug\'at boyligi (family words)', '\'s egalik qo\'shimchasining to\'g\'ri qo\'llanishi', 'Talaffuz va ravonlik'],
        aiReviewPrompt: 'Evaluate student\'s family introduction essay in terms of A1 grammar and family vocabulary accuracy.'
      },
      completion: {
        minPassingScore: 75,
        unlockNextLesson: true
      }
    },

    // LESSON 14: Have Got / Has Got
    {
      id: 'les-a1-14',
      order: 14,
      moduleId: 'mod-a1-4',
      moduleTitle: 'MODUL 4. MY FAMILY AND HOME',
      level: 'A1',
      title: '14. Have Got / Has Got (Egalik ifodasi)',
      description: 'Egalikni bildirish: kimda nima borligini aytish, savol berish va inkor qilish (Have got / Has got).',
      objectives: [
        'Have got va Has got farqini shaxslarga qarab aniq ajratish',
        'Darak, inkor (haven\'t got / hasn\'t got) va so\'roq shakllarini yasash',
        'Qisqa javoblarni to\'g\'ri qo\'llash (Yes, I have. / No, she hasn\'t.)'
      ],
      learningOutcomes: [
        'O\'zingizda va do\'stlaringizda qanday buyumlar yoki xususiyatlar borligini erkin aytasiz',
        'Do\'konda yoki do\'stlar bilan "Sendayam bormi?" deb savol bera olasiz'
      ],
      estimatedMinutes: 45,
      videoLesson: {
        title: 'Have Got vs Has Got - Easy English Grammar for Beginners',
        videoUrl: 'https://www.youtube.com/embed/Pj15x9F0vL0',
        durationMinutes: 8,
        explanationUz: 'Ushbu darsda egalik fe\'lining qoidasi va qisqartmalari o\'rgatiladi.',
        transcriptEn: 'Have got or has got? Use have got with I, you, we, they. Use has got with he, she, it. For questions, put have or has in front. "Have you got a pen?" "Yes, I have."',
        subtitlesEn: 'I have got a car. He has got a bicycle.',
        questions: [
          { id: 'vq14-1', question: 'Which subject takes "has got"?', options: ['I', 'You', 'He', 'They'], correctIndex: 2, explanation: 'He, She, It bilan "has got" ishlatiladi.' },
          { id: 'vq14-2', question: 'What is the short form of "I have got"?', options: ['I\'ve got', 'I\'s got', 'I\'m got', 'I\'d got'], correctIndex: 0, explanation: 'I have got -> I\'ve got.' }
        ]
      },
      detailedTheory: {
        summaryUz: '"Have got / Has got" ingliz tilida (ayniqsa British Englishda) egalikni, qarindoshlik aloqalarini va tashqi ko\'rinish xususiyatlarini ifodalashda keng qo\'llaniladi.',
        rules: [
          {
            title: '1. Darak shakli (Affirmative)',
            rule: 'I, You, We, They + HAVE GOT (\'ve got)\nHe, She, It + HAS GOT (\'s got)',
            formula: 'Subject + have/has got + object',
            explanationUz: 'Misol: I have got a smartphone. / She has got green eyes.',
            commonMistakes: [
              'Xato: He have got a bicycle. -> To\'g\'ri: He has got a bicycle.',
              'Xato: She\'s got 20 years old. (Yoshni aytishda to be ishlatiladi, have got EMAS!)'
            ]
          },
          {
            title: '2. Inkor shakli (Negative)',
            rule: 'Have not got = haven\'t got\nHas not got = hasn\'t got',
            formula: 'Subject + haven\'t / hasn\'t got + object',
            explanationUz: 'Misol: We haven\'t got a car. / He hasn\'t got time.'
          },
          {
            title: '3. So\'roq va qisqa javob (Questions & Short Answers)',
            rule: 'Have / Has egadan oldinga o\'tadi.',
            formula: 'Have/Has + Subject + got + object?',
            explanationUz: 'Misol: "Have you got a pet?" — "Yes, I have." / "No, I haven\'t."',
            commonMistakes: [
              'Xato: Do you have got? (Yo "Do you have...", yo "Have you got..." ishlatiladi, aralashtirib bo\'lmaydi!)'
            ]
          }
        ]
      },
      explanation: `Have got / Has got qoidasi:
1. **Darak:**
- I / You / We / They + have got (qisqartmasi: 've got)
- He / She / It + has got (qisqartmasi: 's got)

2. **Inkor:**
- haven't got
- hasn't got

3. **So'roq:**
- Have you got a pen? -> Yes, I have. / No, I haven't.
- Has he got a car? -> Yes, he has. / No, he hasn't.`,
      grammarRules: [
        {
          rule: 'Tashqi ko\'rinishni ifodalashda Have got',
          formula: 'Subject + have/has got + (hair / eyes / feature)',
          explanationUz: 'Soch rangi, ko\'z rangi va tashqi belgilarni have got bilan ifodalaymiz.',
          examples: [
            { english: 'She has got curly brown hair and blue eyes.', uzbek: 'Uning jingalak jigarrang sochi va moviy ko\'zlari bor.' },
            { english: 'He has got a friendly smile.', uzbek: 'Uning samimiy tabassumi bor.' }
          ]
        }
      ],
      examples: [
        { id: 'ex14-1', english: 'I have got a new smartphone.', uzbek: 'Mening yangi smartfonim bor.', audioText: 'I have got a new smartphone.' },
        { id: 'ex14-2', english: 'She has got two brothers and a sister.', uzbek: 'Uning ikkita akasi va bitta singlisi bor.', audioText: 'She has got two brothers and a sister.' },
        { id: 'ex14-3', english: 'We haven\'t got a car, but we have got bicycles.', uzbek: 'Bizning mashinamiz yo\'q, lekin velosipedlarimiz bor.', audioText: 'We haven\'t got a car, but we have got bicycles.' },
        { id: 'ex14-4', english: 'He hasn\'t got a laptop for his studies.', uzbek: 'Uning o\'qishi uchun noutbuki yo\'q.', audioText: 'He hasn\'t got a laptop for his studies.' },
        { id: 'ex14-5', english: 'Have you got any questions about the lesson?', uzbek: 'Dars bo\'yicha biror savolingiz bormi?', audioText: 'Have you got any questions about the lesson?' },
        { id: 'ex14-6', english: 'Has your house got a garden?', uzbek: 'Uyingizning bog\'i bormi?', audioText: 'Has your house got a garden?' },
        { id: 'ex14-7', english: 'They\'ve got a lovely puppy.', uzbek: 'Ularning yoqimtoy kuchukchasi bor.', audioText: 'They have got a lovely puppy.' },
        { id: 'ex14-8', english: 'I\'ve got a headache today.', uzbek: 'Bugun boshim og\'riyapti.', audioText: 'I have got a headache today.' },
        { id: 'ex14-9', english: 'My brother hasn\'t got much free time.', uzbek: 'Akamning ko\'p bo\'sh vaqti yo\'q.', audioText: 'My brother hasn\'t got much free time.' },
        { id: 'ex14-10', english: 'Have they got tickets for the concert?', uzbek: 'Ularning konsertga chiptalari bormi?', audioText: 'Have they got tickets for the concert?' }
      ],
      vocabulary: [
        { id: 'v14-1', word: 'have got', transcription: '/hæv ɡɒt/', partOfSpeech: 'verb', translation: 'bor bo\'lmoq, ega bo\'lmoq', example: 'I have got a book.', audioText: 'have got' },
        { id: 'v14-2', word: 'has got', transcription: '/hæz ɡɒt/', partOfSpeech: 'verb', translation: 'bor bo\'lmoq (3-shaxsda)', example: 'She has got a cat.', audioText: 'has got' },
        { id: 'v14-3', word: 'smartphone', transcription: '/ˈsmɑːtfəʊn/', partOfSpeech: 'noun', translation: 'smartfon', example: 'I\'ve got an iPhone.', audioText: 'smartphone' },
        { id: 'v14-4', word: 'laptop', transcription: '/ˈlæptɒp/', partOfSpeech: 'noun', translation: 'noutbuk', example: 'My laptop is fast.', audioText: 'laptop' },
        { id: 'v14-5', word: 'bicycle', transcription: '/ˈbaɪsɪkl/', partOfSpeech: 'noun', translation: 'velosiped', example: 'He rides his bicycle.', audioText: 'bicycle' },
        { id: 'v14-6', word: 'pet', transcription: '/pet/', partOfSpeech: 'noun', translation: 'uy hayvoni', example: 'Have you got a pet?', audioText: 'pet' },
        { id: 'v14-7', word: 'puppy', transcription: '/ˈpʌpi/', partOfSpeech: 'noun', translation: 'kuchukcha', example: 'The puppy is cute.', audioText: 'puppy' },
        { id: 'v14-8', word: 'kitten', transcription: '/ˈkɪtn/', partOfSpeech: 'noun', translation: 'mushukcha', example: 'She has got a white kitten.', audioText: 'kitten' },
        { id: 'v14-9', word: 'garden', transcription: '/ˈɡɑːdn/', partOfSpeech: 'noun', translation: 'bog\'', example: 'Our garden has flowers.', audioText: 'garden' },
        { id: 'v14-10', word: 'car', transcription: '/kɑː/', partOfSpeech: 'noun', translation: 'mashina', example: 'They\'ve got a black car.', audioText: 'car' },
        { id: 'v14-11', word: 'guitar', transcription: '/ɡɪˈtɑː/', partOfSpeech: 'noun', translation: 'gitara', example: 'He has got an acoustic guitar.', audioText: 'guitar' },
        { id: 'v14-12', word: 'watch', transcription: '/wɒtʃ/', partOfSpeech: 'noun', translation: 'qo\'l soati', example: 'I have got a gold watch.', audioText: 'watch' },
        { id: 'v14-13', word: 'glasses', transcription: '/ˈɡlɑːsɪz/', partOfSpeech: 'noun', translation: 'ko\'zoynak', example: 'She has got glasses.', audioText: 'glasses' },
        { id: 'v14-14', word: 'camera', transcription: '/ˈkæmrə/', partOfSpeech: 'noun', translation: 'fotoapparat, kamera', example: 'We\'ve got a good camera.', audioText: 'camera' },
        { id: 'v14-15', word: 'headache', transcription: '/ˈhedeɪk/', partOfSpeech: 'noun', translation: 'bosh og\'rig\'i', example: 'I\'ve got a headache.', audioText: 'headache' },
        { id: 'v14-16', word: 'free time', transcription: '/friː taɪm/', partOfSpeech: 'noun', translation: 'bo\'sh vaqt', example: 'Have you got free time?', audioText: 'free time' },
        { id: 'v14-17', word: 'idea', transcription: '/aɪˈdɪə/', partOfSpeech: 'noun', translation: 'g\'oya, fikr', example: 'I\'ve got a great idea!', audioText: 'idea' },
        { id: 'v14-18', word: 'money', transcription: '/ˈmʌni/', partOfSpeech: 'noun', translation: 'pul', example: 'He hasn\'t got much money.', audioText: 'money' },
        { id: 'v14-19', word: 'problem', transcription: '/ˈprɒbləm/', partOfSpeech: 'noun', translation: 'muammo', example: 'We haven\'t got any problems.', audioText: 'problem' },
        { id: 'v14-20', word: 'ticket', transcription: '/ˈtɪkɪt/', partOfSpeech: 'noun', translation: 'chipta', example: 'Have you got your ticket?', audioText: 'ticket' }
      ],
      listening: {
        title: 'Lost and Found at School',
        audioUrl: '',
        speakers: ['Tom', 'Emma'],
        transcript: `Tom: Excuse me, Emma. Have you got a red pen?
Emma: No, I haven\'t. I\'ve only got a blue pencil.
Tom: Oh, no. I haven\'t got a pen for the English test.
Emma: Don\'t worry, ask David. He has got three pens in his pencil case!
Tom: Great idea. David, have you got an extra pen?
David: Yes, I have! Here you are.`,
        translationUz: `Tom: Kechirasiz, Emma. Sendan qizil ruchka bormi?
Emma: Yo'q. Menda faqat ko'k qalam bor.
Tom: Ey, yo'q. Ingliz tili testi uchun ruchkam yo'q edi.
Emma: Xavotir olma, Daviddan so'ra. Uning qalamdonida uchta ruchka bor!
Tom: Ajoyib fikr. David, senda ortiqcha ruchka bormi?
David: Ha, bor! Mana, ol.`,
        questions: [
          { id: 'lq14-1', question: 'What does Tom need?', options: ['A book', 'A pen', 'A ruler', 'An eraser'], correctIndex: 1, explanation: 'Tomga test uchun ruchka kerak.' },
          { id: 'lq14-2', question: 'Has Emma got a red pen?', options: ['Yes, she has.', 'No, she hasn\'t.', 'She has two.', 'She has a marker.'], correctIndex: 1, explanation: 'Emma: "No, I haven\'t."' },
          { id: 'lq14-3', question: 'How many pens has David got?', options: ['One', 'Two', 'Three', 'Four'], correctIndex: 2, explanation: 'Davidda 3 ta ruchka bor.' }
        ]
      },
      reading: {
        title: 'Our New Apartment',
        content: `My family and I have got a new apartment in the city center. It has got three bedrooms, a large living room, a modern kitchen, and two bathrooms. My parents have got the biggest bedroom. My brother and I have got our own rooms.

I have got a new wooden desk, a comfortable bed, and many bookshelves in my room. On my desk, I have got a modern laptop and headphones for my online English lessons. We haven\'t got a balcony, but we have got a wonderful view of the central park from our big windows. My brother has got a lot of lego sets in his room. We are very happy with our new home.`,
        translationUz: `Oila a'zolarim va mening shahar markazida yangi xonadonimiz bor. Unda uchta yotoqxona, katta mehmonxona, zamonaviy oshxona va ikkita hammom bor. Ota-onam eng katta yotoqxonaga ega. Akam va men esa o'z xonalarimizga egamiz.

Mening xonamda yangi yog'och yozuv stoli, qulay krovat va ko'plab kitob javonlari bor. Stolimda onlayn ingliz tili darslarim uchun zamonaviy noutbuk va naushniklarim bor. Bizning balkonimiz yo'q, lekin katta derazalarimizdan markaziy bog'ning ajoyib manzarasi ko'rinib turadi. Akamning xonasida ko'plab lego to'plamlari bor. Biz yangi uyimizdan juda mamnunmiz.`,
        vocabularyFootnotes: [
          { word: 'apartment', meaning: 'xonadon, kvartira' },
          { word: 'bookshelves', meaning: 'kitob javonlari' },
          { word: 'wonderful view', meaning: 'ajoyib manzara' }
        ],
        comprehensionQuestions: [
          { id: 'rq14-1', question: 'How many bedrooms has the apartment got?', options: ['Two', 'Three', 'Four', 'Five'], correctIndex: 1, explanation: 'It has got three bedrooms.' },
          { id: 'rq14-2', question: 'Has the apartment got a balcony?', options: ['Yes, a large one', 'No, it hasn\'t got a balcony', 'It has two balconies', 'Unknown'], correctIndex: 1, explanation: 'We haven\'t got a balcony.' }
        ]
      },
      speaking: {
        dialogues: [
          { speaker: 'A', text: 'Have you got a car?' },
          { speaker: 'B', text: 'No, I haven\'t, but I\'ve got an electric scooter.' },
          { speaker: 'A', text: 'Has your brother got a job?' },
          { speaker: 'B', text: 'Yes, he has. He is a web developer.' }
        ],
        questionsAndAnswers: [
          { question: 'Have you got any pets at home?', answer: 'Yes, I have got a fluffy white cat.' },
          { question: 'Has your best friend got a car?', answer: 'No, he hasn\'t. He travels by bus.' }
        ],
        pronunciationDrills: [
          'I\'ve got /aɪv ɡɒt/, He\'s got /hiːz ɡɒt/',
          'Haven\'t got /ˈhævnt ɡɒt/, Hasn\'t got /ˈhæznt ɡɒt/'
        ],
        task: 'Do\'stingizdan sumkasida nimalar borligini so\'rab (kamida 3 ta narsa) dialog tuzing.'
      },
      writing: {
        prompt: 'Xonangizda va sumkangizda nimalar borligi haqida "have got / has got" yordamida 5-7 ta gap yozing.',
        sentenceStarters: [
          'In my room, I have got ...',
          'I haven\'t got ...',
          'In my backpack, I\'ve got ...',
          'My brother has got ...'
        ],
        modelResponse: 'In my room, I have got a computer, a desk, and a comfortable chair. I haven\'t got a TV because I watch videos on my laptop. In my backpack, I have got my textbooks, a notebook, and two pens.'
      },
      interactivePractice: [
        { id: 'p14-1', type: 'multiple_choice', prompt: 'She ___ got two dogs.', options: ['has', 'have', 'is', 'are'], correctAnswer: 'has', points: 10, explanation: 'She bilan has got ishlatiladi.' },
        { id: 'p14-2', type: 'fill_blank', prompt: 'I ___ got a bicycle. (have / has)', correctAnswer: 'have', points: 10 },
        { id: 'p14-3', type: 'multiple_choice', prompt: 'Negative form: "He has got a phone" ->', options: ['He hasn\'t got a phone.', 'He haven\'t got a phone.', 'He doesn\'t got a phone.', 'He not has phone.'], correctAnswer: 'He hasn\'t got a phone.', points: 10 },
        { id: 'p14-4', type: 'matching', prompt: 'Match questions and short answers:', pairs: [
          { left: 'Have you got a pen?', right: 'Yes, I have.' },
          { left: 'Has she got a sister?', right: 'No, she hasn\'t.' },
          { left: 'Have they got a car?', right: 'No, they haven\'t.' },
          { left: 'Has he got a laptop?', right: 'Yes, he has.' }
        ], points: 15 },
        { id: 'p14-5', type: 'sentence_reorder', prompt: 'Put words in order:', words: ['got', 'a', 'We', 'new', 'have', 'teacher'], correctSentence: 'We have got a new teacher', points: 10 },
        { id: 'p14-6', type: 'fill_blank', prompt: '___ you got any brothers? (Have / Has)', correctAnswer: 'Have', points: 10 },
        { id: 'p14-7', type: 'multiple_choice', prompt: '"Have they got a cat?" — "No, they ___."', options: ['haven\'t', 'hasn\'t', 'aren\'t', 'don\'t'], correctAnswer: 'haven\'t', points: 10 },
        { id: 'p14-8', type: 'translation', prompt: 'Tarjima qiling: "Uning (qiz bola) ko\'k ko\'zlari bor."', correctAnswer: 'She has got blue eyes', options: ['She has got blue eyes', 'She is blue eyes', 'She have got blue eyes', 'Her got blue eyes'], points: 10 },
        { id: 'p14-9', type: 'true_false', prompt: '"I\'s got a car" is correct English.', correctAnswer: 'false', points: 10, explanation: 'Noto\'g\'ri! "I\'ve got" bo\'ladi.' },
        { id: 'p14-10', type: 'multiple_choice', prompt: 'Choose correct contraction for "We have got":', options: ['We\'ve got', 'We\'s got', 'We\'re got', 'We\'d got'], correctAnswer: 'We\'ve got', points: 10 },
        { id: 'p14-11', type: 'error_correction', prompt: 'Fix mistake: "Do you have got a ruler?"', sentenceWithMistake: 'Do you have got a ruler?', correctedSentence: 'Have you got a ruler?', points: 10 },
        { id: 'p14-12', type: 'fill_blank', prompt: 'My friend hasn\'t ___ a passport yet.', correctAnswer: 'got', points: 10 },
        { id: 'p14-13', type: 'multiple_choice', prompt: 'Which sentence is grammatically correct?', options: ['My parents have got a garden.', 'My parents has got a garden.', 'My parents is got a garden.', 'My parents got have a garden.'], correctAnswer: 'My parents have got a garden.', points: 10 },
        { id: 'p14-14', type: 'word_order', prompt: 'Make a question:', words: ['she', 'got', 'Has', 'watch', 'a'], correctSentence: 'Has she got a watch', points: 10 },
        { id: 'p14-15', type: 'multiple_choice', prompt: 'Contraction of "He has got":', options: ['He\'s got', 'He\'ve got', 'He\'ll got', 'He got'], correctAnswer: 'He\'s got', points: 10 }
      ],
      gamification: {
        xpReward: 100,
        badgeUnlocked: 'Possession Master',
        badgeIcon: 'Key',
        streakBonus: true
      },
      finalQuiz: [
        { id: 'fq14-1', question: 'Which is correct for "You"?', options: ['You have got', 'You has got', 'You is got', 'You am got'], correctIndex: 0, explanation: 'You have got.' },
        { id: 'fq14-2', question: 'Which is correct for "My mother"?', options: ['have got', 'has got', 'are got', 'be got'], correctIndex: 1, explanation: 'My mother (she) -> has got.' },
        { id: 'fq14-3', question: '"Has he got a brother?" — "Yes, he ___."', options: ['has', 'have', 'is', 'does'], correctIndex: 0, explanation: 'Yes, he has.' },
        { id: 'fq14-4', question: 'How do you say "Bizning vaqtimiz yo\'q"?', options: ['We haven\'t got time.', 'We hasn\'t got time.', 'We not got time.', 'We aren\'t time.'], correctIndex: 0, explanation: 'We haven\'t got time.' },
        { id: 'fq14-5', question: 'Complete: "Bobur and Ali ___ got laptops."', options: ['have', 'has', 'is', 'are'], correctIndex: 0, explanation: 'Ikki kishi (ko\'plik) -> have got.' },
        { id: 'fq14-6', question: 'Short form of "has not got":', options: ['hasn\'t got', 'haven\'t got', 'amn\'t got', 'doesn\'t got'], correctIndex: 0, explanation: 'hasn\'t got.' },
        { id: 'fq14-7', question: 'Which sentence talks about physical appearance?', options: ['I have got a bicycle.', 'She has got blonde hair.', 'We have got tickets.', 'They have got homework.'], correctIndex: 1, explanation: 'Blonde hair (sariq soch) — tashqi ko\'rinish.' },
        { id: 'fq14-8', question: 'What does "I haven\'t got a clue" mean colloquially?', options: ['Menda ruchka yo\'q', 'Mutlaqo bilmayman / tushunmayman', 'Menda chipta yo\'q', 'Menda vaqt yo\'q'], correctIndex: 1, explanation: '"I haven\'t got a clue" iborasi "mutlaqo bilmayman" degan ma\'noda keladi.' },
        { id: 'fq14-9', question: 'Choose correct question:', options: ['Have you got a camera?', 'Has you got a camera?', 'You have got camera?', 'Are you got camera?'], correctIndex: 0, explanation: 'Have you got a camera?' },
        { id: 'fq14-10', question: 'Complete: "The dog ___ got a long tail."', options: ['has', 'have', 'are', 'were'], correctIndex: 0, explanation: 'The dog (it) -> has got.' }
      ],
      homework: {
        taskTitle: 'O\'zingiz va do\'stingizning buyumlari taqqoslashi',
        instructions: 'O\'zingizda bor va yo\'q 3 ta narsani ("I have got ... / I haven\'t got ...") hamda do\'stingizda bor va yo\'q 3 ta narsani ("He/She has got ... / hasn\'t got ...") yozing.',
        minWords: 50,
        submissionType: 'text'
      },
      teacherReview: {
        criteria: ['Have got vs Has got to\'g\'ri ajratilgani', 'Inkor shakllar aniqligi', 'Lug\'at boyligi'],
        aiReviewPrompt: 'Check proper subject-verb agreement for have got and has got in student text.'
      },
      completion: {
        minPassingScore: 75,
        unlockNextLesson: true
      }
    },

    // LESSON 15: There Is / There Are
    {
      id: 'les-a1-15',
      order: 15,
      moduleId: 'mod-a1-4',
      moduleTitle: 'MODUL 4. MY FAMILY AND HOME',
      level: 'A1',
      title: '15. There Is / There Are (Mavjudlik ifodasi)',
      description: 'Biror joyda biror narsa yoki shaxs borligini (mavjudligini) aytish: There is (birlik) va There are (ko\'plik).',
      objectives: [
        'There is va There are qoidasini mustahkam egallash',
        'Inkor shakli (There isn\'t / There aren\'t) va so\'roq shakllarini yasash',
        '"Is there...?" va "Are there...?" savollariga qisqa javob berish'
      ],
      learningOutcomes: [
        'Xonangiz, sinfingiz yoki shahringizda nimalar borligini aniq tasvirlay olasiz',
        'Mehmonxonada yoki sayohatda "Bu yerda Wi-Fi bormi?" kabi zarur savollarni bera olasiz'
      ],
      estimatedMinutes: 45,
      videoLesson: {
        title: 'There is and There are - English Grammar for Beginners with Examples',
        videoUrl: 'https://www.youtube.com/embed/j_NfUv-G0eE',
        durationMinutes: 7,
        explanationUz: 'Ushbu videoda "There is" birlik otlar uchun, "There are" ko\'plik otlar uchun qanday ishlatilishi yoritilgan.',
        transcriptEn: 'When we say something exists in a place, we use "There is" for one thing, and "There are" for two or more things. There is a book on the desk. There are three pens in the bag.',
        subtitlesEn: 'There is a cat. There are three cats.',
        questions: [
          { id: 'vq15-1', question: 'Which form is used for plural nouns?', options: ['There is', 'There are', 'There be', 'There am'], correctIndex: 1, explanation: 'Ko\'plik uchun "There are" ishlatiladi.' },
          { id: 'vq15-2', question: 'Is "There\'s" a valid contraction?', options: ['Yes, for "There is"', 'No, it does not exist', 'It means "There are"', 'None'], correctIndex: 0, explanation: '"There\'s" = "There is".' }
        ]
      },
      detailedTheory: {
        summaryUz: '"There is / There are" konstruksiyasi o\'zbek tiliga odatda "...da ... bor" deb tarjima qilinadi. Gap tuzilishi: joy odatda gap oxirida keladi.',
        rules: [
          {
            title: '1. Darak shakli',
            rule: 'There is + birlikdagi ot (yoki sanalmaydigan ot)\nThere are + ko\'plikdagi ot',
            formula: 'There is a/an + singular noun + place\nThere are + plural noun + place',
            explanationUz: 'There is an apple on the table. (Stol ustida olma bor.)\nThere are ten students in the classroom. (Sinfda o\'nta o\'quvchi bor.)',
            commonMistakes: [
              'Xato: There is two chairs. -> To\'g\'ri: There are two chairs.',
              'Xato: Have a book on table. (Ingliz tilida borligini aytish uchun "have" bilan gap boshlanmaydi!)'
            ]
          },
          {
            title: '2. Inkor shakli',
            rule: 'There is not = There isn\'t\nThere are not = There aren\'t',
            formula: 'There isn\'t a ... / There aren\'t any ...',
            explanationUz: 'There isn\'t a TV in this room. (Bu xonada televizor yo\'q.)\nThere aren\'t any chairs here. (Bu yerda hech qanday stul yo\'q.)'
          },
          {
            title: '3. So\'roq shakli',
            rule: '"Is" yoki "Are" so\'zi "there"dan oldinga o\'tadi.',
            formula: 'Is there a ...? -> Yes, there is. / No, there isn\'t.\nAre there any ...? -> Yes, there are. / No, there aren\'t.',
            explanationUz: 'Is there Wi-Fi here? — Yes, there is.'
          }
        ]
      },
      explanation: `There is va There are qoidalari:
- **There is** + Birlik otlar (a book, a pen, a computer)
- **There are** + Ko'plik otlar (two chairs, five books, people)

Inkor:
- There isn't a mirror. (Ko'zgu yo'q)
- There aren't any pencils. (Hech qanday qalamlar yo'q)

So'roq:
- Is there a car in the garage? — Yes, there is. / No, there isn't.
- Are there any questions? — Yes, there are. / No, there aren't.`,
      grammarRules: [
        {
          rule: 'Aralash sanashda birinchi kelgan otga qarab fe\'l tanlanadi',
          formula: 'There is a pen and two notebooks. (pen birlik bo\'lgani uchun is)',
          explanationUz: 'Bir nechta narsani ketma-ket sanaganda birinchi so\'z birlik bo\'lsa "there is" olinadi.',
          examples: [
            { english: 'There is a lamp and two chairs in the room.', uzbek: 'Xonada bitta chiroq va ikkita stul bor.' }
          ]
        }
      ],
      examples: [
        { id: 'ex15-1', english: 'There is a big sofa in the living room.', uzbek: 'Mehmonxonada katta divan bor.', audioText: 'There is a big sofa in the living room.' },
        { id: 'ex15-2', english: 'There are four chairs around the dining table.', uzbek: 'Ovqat stoli atrofida to\'rtta stul bor.', audioText: 'There are four chairs around the dining table.' },
        { id: 'ex15-3', english: 'There isn\'t a television in my bedroom.', uzbek: 'Mening yotoqxonamda televizor yo\'q.', audioText: 'There isn\'t a television in my bedroom.' },
        { id: 'ex15-4', english: 'There aren\'t any plates on the counter.', uzbek: 'Peshxta ustida hech qanday likopcha yo\'q.', audioText: 'There aren\'t any plates on the counter.' },
        { id: 'ex15-5', english: 'Is there a supermarket near your home?', uzbek: 'Uyingiz yaqinida supermarket bormi?', audioText: 'Is there a supermarket near your home?' },
        { id: 'ex15-6', english: 'Yes, there is a convenient store just across the street.', uzbek: 'Ha, ko\'chaning narigi tomonida do\'kon bor.', audioText: 'Yes, there is a convenient store just across the street.' },
        { id: 'ex15-7', english: 'Are there many parks in your city?', uzbek: 'Shahringizda ko\'p bog\'lar bormi?', audioText: 'Are there many parks in your city?' },
        { id: 'ex15-8', english: 'Yes, there are lots of green parks in Tashkent.', uzbek: 'Ha, Toshkentda ko\'plab yashil bog\'lar bor.', audioText: 'Yes, there are lots of green parks in Tashkent.' },
        { id: 'ex15-9', english: 'There is some milk in the fridge.', uzbek: 'Muzlatgichda ozroq sut bor.', audioText: 'There is some milk in the fridge.' },
        { id: 'ex15-10', english: 'There are twenty students in this English group.', uzbek: 'Bu ingliz tili guruhida yigirmata o\'quvchi bor.', audioText: 'There are twenty students in this English group.' }
      ],
      vocabulary: [
        { id: 'v15-1', word: 'there is', transcription: '/ðeər ɪz/', partOfSpeech: 'phrase', translation: 'bor (birlikda)', example: 'There is a dog outside.', audioText: 'there is' },
        { id: 'v15-2', word: 'there are', transcription: '/ðeər ɑː/', partOfSpeech: 'phrase', translation: 'bor (ko\'plikda)', example: 'There are two dogs.', audioText: 'there are' },
        { id: 'v15-3', word: 'sofa', transcription: '/ˈsəʊfə/', partOfSpeech: 'noun', translation: 'divan', example: 'Sit on the soft sofa.', audioText: 'sofa' },
        { id: 'v15-4', word: 'table', transcription: '/ˈteɪbl/', partOfSpeech: 'noun', translation: 'stol', example: 'Put books on the table.', audioText: 'table' },
        { id: 'v15-5', word: 'chair', transcription: '/tʃeə/', partOfSpeech: 'noun', translation: 'stul', example: 'Pull up a chair.', audioText: 'chair' },
        { id: 'v15-6', word: 'fridge', transcription: '/frɪdʒ/', partOfSpeech: 'noun', translation: 'muzlatgich', example: 'The fridge is full.', audioText: 'fridge' },
        { id: 'v15-7', word: 'cupboard', transcription: '/ˈkʌbəd/', partOfSpeech: 'noun', translation: 'idish shkafi', example: 'Cups are in the cupboard.', audioText: 'cupboard' },
        { id: 'v15-8', word: 'mirror', transcription: '/ˈmɪrə/', partOfSpeech: 'noun', translation: 'ko\'zgu', example: 'Look in the mirror.', audioText: 'mirror' },
        { id: 'v15-9', word: 'window', transcription: '/ˈwɪndəʊ/', partOfSpeech: 'noun', translation: 'deraza', example: 'Open the window, please.', audioText: 'window' },
        { id: 'v15-10', word: 'door', transcription: '/dɔː/', partOfSpeech: 'noun', translation: 'eshik', example: 'Lock the front door.', audioText: 'door' },
        { id: 'v15-11', word: 'floor', transcription: '/flɔː/', partOfSpeech: 'noun', translation: 'pol, qavat', example: 'The wooden floor is clean.', audioText: 'floor' },
        { id: 'v15-12', word: 'wall', transcription: '/wɔːl/', partOfSpeech: 'noun', translation: 'devor', example: 'There is a picture on the wall.', audioText: 'wall' },
        { id: 'v15-13', word: 'carpet', transcription: '/ˈkɑːpɪt/', partOfSpeech: 'noun', translation: 'gilam', example: 'We bought a Persian carpet.', audioText: 'carpet' },
        { id: 'v15-14', word: 'lamp', transcription: '/læmp/', partOfSpeech: 'noun', translation: 'chiroq, lampochka', example: 'Turn on the desk lamp.', audioText: 'lamp' },
        { id: 'v15-15', word: 'shelf', transcription: '/ʃelf/', partOfSpeech: 'noun', translation: 'javon', example: 'Books are on the shelf.', audioText: 'shelf' },
        { id: 'v15-16', word: 'picture', transcription: '/ˈpɪktʃə/', partOfSpeech: 'noun', translation: 'rasm', example: 'This is a nice picture.', audioText: 'picture' },
        { id: 'v15-17', word: 'clock', transcription: '/klɒk/', partOfSpeech: 'noun', translation: 'soat (devor soati)', example: 'The clock shows 3 PM.', audioText: 'clock' },
        { id: 'v15-18', word: 'plant', transcription: '/plɑːnt/', partOfSpeech: 'noun', translation: 'o\'simlik, xona guli', example: 'Water the green plant.', audioText: 'plant' },
        { id: 'v15-19', word: 'curtain', transcription: '/ˈkɜːtn/', partOfSpeech: 'noun', translation: 'parda', example: 'Draw the curtains.', audioText: 'curtain' },
        { id: 'v15-20', word: 'balcony', transcription: '/ˈbælkəni/', partOfSpeech: 'noun', translation: 'balkon', example: 'Step out onto the balcony.', audioText: 'balcony' }
      ],
      listening: {
        title: 'Booking a Hotel Room',
        audioUrl: '',
        speakers: ['Receptionist', 'Guest'],
        transcript: `Guest: Good afternoon. Is there a free single room for two nights?
Receptionist: Good afternoon. Yes, there is room 204 on the second floor.
Guest: Wonderful. Is there free Wi-Fi in the room?
Receptionist: Yes, of course. There is high-speed Wi-Fi in every room.
Guest: And are there any tea-making facilities?
Receptionist: Yes, there is an electric kettle, cups, and complimentary tea and coffee.`,
        translationUz: `Mehmon: Xayrli kun. Ikki kechaga bo'sh bir kishilik xona bormi?
Administrator: Xayrli kun. Ha, ikkinchi qavatda 204-xona bor.
Mehmon: Ajoyib. Xonada bepul Wi-Fi bormi?
Administrator: Ha, albatta. Har bir xonada tezyurar Wi-Fi mavjud.
Mehmon: Choy damlash imkoniyatlari bormi?
Administrator: Ha, elektr choynak, finjonlar hamda bepul choy va kofe bor.`,
        questions: [
          { id: 'lq15-1', question: 'Which room is available?', options: ['104', '204', '304', '404'], correctIndex: 1, explanation: '204-xona bo\'sh.' },
          { id: 'lq15-2', question: 'Is there Wi-Fi in the room?', options: ['No, only in the lobby', 'Yes, there is high-speed Wi-Fi', 'It costs extra money', 'No'], correctIndex: 1, explanation: 'Yes, there is high-speed Wi-Fi.' }
        ]
      },
      reading: {
        title: 'My Ideal Classroom',
        content: `In my dream school, the classroom is very modern and spacious. There is an interactive smart board on the front wall. There are twenty comfortable ergonomic chairs and desks for students. Beside the window, there are several green indoor plants that purify the air.

At the back of the classroom, there is a mini library. There are many interesting English storybooks, magazines, and dictionaries on the wooden shelves. There is also a water cooler in the corner. There aren\'t any old noisy blackboards or dusty chalks. Everything is clean and inspiring.`,
        translationUz: `Mening orzuyimdagi maktabda sinfxona juda zamonaviy va keng. Oldingi devorda interaktiv aqlli doska bor. O'quvchilar uchun yigirmata qulay ergonomik stul va partalar bor. Deraza yonida havoni tozalovchi bir nechta yashil xona gullari bor.

Sinfxonaning orqa tomonida kichik kutubxona bor. Yog'och javonlarda ko'plab qiziqarli ingliz tilidagi hikoya kitoblari, jurnallar va lug'atlar bor. Shuningdek burchakda suv sovutgichi (kuler) bor. Hech qanday eski shovqinli doskalar yoki changli bo'rlar yo'q. Hamma narsa toza va ilhomlantiruvchi.`,
        vocabularyFootnotes: [
          { word: 'spacious', meaning: 'keng, bepoyon' },
          { word: 'purify', meaning: 'tozalamoq' },
          { word: 'chalk', meaning: 'bo\'r' }
        ],
        comprehensionQuestions: [
          { id: 'rq15-1', question: 'What is on the front wall of the classroom?', options: ['A clock', 'An interactive smart board', 'A map', 'A mirror'], correctIndex: 1, explanation: 'Devorda aqlli doska bor.' },
          { id: 'rq15-2', question: 'How many desks and chairs are there?', options: ['10', '15', '20', '30'], correctIndex: 2, explanation: '20 ta stul va parta.' }
        ]
      },
      speaking: {
        dialogues: [
          { speaker: 'A', text: 'Is there an air conditioner in this room?' },
          { speaker: 'B', text: 'Yes, there is. Here is the remote control.' },
          { speaker: 'A', text: 'Are there any restaurants nearby?' },
          { speaker: 'B', text: 'Yes, there are two nice cafes on the corner.' }
        ],
        questionsAndAnswers: [
          { question: 'What is there on your study desk?', answer: 'There is a computer, a lamp, and some pens.' },
          { question: 'Are there any posters on your bedroom wall?', answer: 'Yes, there are two posters of my favourite football team.' }
        ],
        pronunciationDrills: [
          'There is /ðeər ɪz/ -> There\'s /ðeəz/',
          'There are /ðeər ɑː/',
          'Are there any...? /ˈɑː ðeər ˈeni/'
        ],
        task: 'Xonangizda nimalar borligi haqida "There is / There are" ishlatib 4 ta gap ayting.'
      },
      writing: {
        prompt: 'Yashab turgan xonangizni tasvirlang. Kamida 3 ta "There is" va 3 ta "There are" ishlating.',
        sentenceStarters: [
          'In my bedroom, there is ...',
          'There is also ...',
          'There are ...',
          'There isn\'t any ...'
        ],
        modelResponse: 'In my bedroom, there is a comfortable bed and a study desk. There is also a big window with white curtains. There are two bookshelves with lots of novels. There are three warm lamps on the ceiling. There isn\'t a TV because I prefer quiet study.'
      },
      interactivePractice: [
        { id: 'p15-1', type: 'multiple_choice', prompt: '___ a book on the table.', options: ['There is', 'There are', 'There be', 'Are there'], correctAnswer: 'There is', points: 10 },
        { id: 'p15-2', type: 'multiple_choice', prompt: '___ ten students in the hall.', options: ['There is', 'There are', 'Is there', 'It is'], correctAnswer: 'There are', points: 10 },
        { id: 'p15-3', type: 'fill_blank', prompt: 'There ___ not any milk in the bottle.', correctAnswer: 'is', points: 10 },
        { id: 'p15-4', type: 'fill_blank', prompt: '___ there any clean glasses in the kitchen? (Is / Are)', correctAnswer: 'Are', points: 10 },
        { id: 'p15-5', type: 'sentence_reorder', prompt: 'Put words in order:', words: ['a', 'park', 'is', 'There', 'nearby'], correctSentence: 'There is a park nearby', points: 10 },
        { id: 'p15-6', type: 'multiple_choice', prompt: 'Short form of "There is":', options: ['There\'s', 'There\'re', 'They\'re', 'Their\'s'], correctAnswer: 'There\'s', points: 10 },
        { id: 'p15-7', type: 'matching', prompt: 'Match questions with answers:', pairs: [
          { left: 'Is there a cinema here?', right: 'Yes, there is.' },
          { left: 'Are there any banks?', right: 'No, there aren\'t.' },
          { left: 'Is there a garden?', right: 'No, there isn\'t.' },
          { left: 'Are there three chairs?', right: 'Yes, there are.' }
        ], points: 15 },
        { id: 'p15-8', type: 'true_false', prompt: '"There are a cat in the box" is correct.', correctAnswer: 'false', points: 10, explanation: 'Bitta mushuk uchun "There is" bo\'ladi.' },
        { id: 'p15-9', type: 'translation', prompt: 'Tarjima qiling: "Devorda soat bor."', correctAnswer: 'There is a clock on the wall', options: ['There is a clock on the wall', 'Clock is on wall', 'There are clock on wall', 'Have clock on wall'], points: 10 },
        { id: 'p15-10', type: 'error_correction', prompt: 'Correct mistake: "There are a big TV in the room."', sentenceWithMistake: 'There are a big TV in the room.', correctedSentence: 'There is a big TV in the room.', points: 10 },
        { id: 'p15-11', type: 'multiple_choice', prompt: '___ there any bread left?', options: ['Is', 'Are', 'Do', 'Have'], correctAnswer: 'Is', points: 10, explanation: 'Bread sanalmaydigan ot, shuning uchun "Is there".' },
        { id: 'p15-12', type: 'fill_blank', prompt: 'There ___ two pencils on my notebook.', correctAnswer: 'are', points: 10 },
        { id: 'p15-13', type: 'dialogue_complete', prompt: 'A: "Is there an airport in your city?" B: "Yes, ___."', options: ['there is', 'there are', 'it has', 'there has'], correctAnswer: 'there is', points: 10 },
        { id: 'p15-14', type: 'word_order', prompt: 'Build question:', words: ['any', 'Are', 'apples', 'there', '?'], correctSentence: 'Are there any apples ?', points: 10 },
        { id: 'p15-15', type: 'multiple_choice', prompt: 'Negative form: There are three cups ->', options: ['There aren\'t three cups.', 'There isn\'t three cups.', 'There not three cups.', 'There don\'t three cups.'], correctAnswer: 'There aren\'t three cups.', points: 10 }
      ],
      gamification: {
        xpReward: 100,
        badgeUnlocked: 'Space Explorer',
        badgeIcon: 'MapPin',
        streakBonus: true
      },
      finalQuiz: [
        { id: 'fq15-1', question: 'Choose correct option: "___ a red apple in the basket."', options: ['There is', 'There are', 'They are', 'There be'], correctIndex: 0, explanation: 'Bitta olma -> There is.' },
        { id: 'fq15-2', question: '"___ five cars in the parking lot."', options: ['There is', 'There are', 'It is', 'Are there'], correctIndex: 1, explanation: '5 ta mashina -> There are.' },
        { id: 'fq15-3', question: 'Question form: "There is a hospital near here" ->', options: ['Is there a hospital near here?', 'Are there a hospital near here?', 'Does there a hospital near here?', 'There is hospital?'], correctIndex: 0, explanation: 'Is there...?' },
        { id: 'fq15-4', question: 'How do you say "Bu yerda hech kim yo\'q"?', options: ['There isn\'t anybody here.', 'There aren\'t body here.', 'Not body here.', 'There doesn\'t body here.'], correctIndex: 0, explanation: 'There isn\'t anybody here.' },
        { id: 'fq15-5', question: 'Complete: "___ there any good movies tonight?"', options: ['Are', 'Is', 'Do', 'Have'], correctIndex: 0, explanation: 'movies (ko\'plik) -> Are there.' },
        { id: 'fq15-6', question: 'Is "There\'re" a standard written contraction?', options: ['No, "there are" is usually written in full', 'Yes, always', 'It means "they were"', 'None'], correctIndex: 0, explanation: 'There\'re yozma nutqda ishlatilmaydi, to\'liq "There are" yoziladi.' },
        { id: 'fq15-7', question: 'Choose the correct sentence:', options: ['There is a table and four chairs.', 'There are a table and four chairs.', 'There be a table.', 'Have a table and four chairs.'], correctIndex: 0, explanation: 'Birinchi ot birlikda bo\'lsa (a table), "There is" olinadi.' },
        { id: 'fq15-8', question: 'Inkor shakl: There is a cat ->', options: ['There isn\'t a cat.', 'There aren\'t a cat.', 'There don\'t a cat.', 'No cat there.'], correctIndex: 0, explanation: 'There isn\'t a cat.' },
        { id: 'fq15-9', question: 'What does "There are no tickets" mean?', options: ['Chiptalar ko\'p', 'Hech qanday chipta qolmagan', 'Chiptalar arzon', 'Chipta kerak emas'], correctIndex: 1, explanation: 'Biletlar qolmagan.' },
        { id: 'fq15-10', question: '"Are there any questions?" — "No, ___."', options: ['there aren\'t', 'there isn\'t', 'it isn\'t', 'they aren\'t'], correctIndex: 0, explanation: 'No, there aren\'t.' }
      ],
      homework: {
        taskTitle: 'Xona yoki ofis maketini tasvirlash',
        instructions: 'O\'zingiz ishlaydigan yoki o\'qiydigan xonani tasavvur qiling. Unda nimalar bor va nimalar yo\'qligini 6-8 ta gapda yozib bering.',
        minWords: 60,
        submissionType: 'text'
      },
      teacherReview: {
        criteria: ['There is vs There are to\'g\'ri moslashtirilishi', 'Inkor va so\'roq shakllar', 'Otlar ko\'pligi'],
        aiReviewPrompt: 'Verify singular/plural matching with there is and there are.'
      },
      completion: {
        minPassingScore: 75,
        unlockNextLesson: true
      }
    },

    // LESSON 16: Rooms and Furniture
    {
      id: 'les-a1-16',
      order: 16,
      moduleId: 'mod-a1-4',
      moduleTitle: 'MODUL 4. MY FAMILY AND HOME',
      level: 'A1',
      title: '16. Rooms and Furniture (Xonalar va Mebellar)',
      description: 'Uy xonalari, mebel jihozlari, maishiy texnika va uy-joyni batafsil tasvirlash.',
      objectives: [
        'Uyning barcha xonalari nomlarini ingliz tilida mukammal o\'rganish',
        'Asosiy mebellar va maishiy texnika so\'zlarini o\'zlashtirish',
        'Uy va xona haqida to\'liq tavsif berishni mashq qilish'
      ],
      learningOutcomes: [
        'Kvartira yoki hovli uyni ingliz tilida erkin tasvirlab bera olasiz',
        'Ijara uylar e\'lonlarini tushunib, o\'zingizga mos variantlarni so\'rab surishtira olasiz'
      ],
      estimatedMinutes: 45,
      videoLesson: {
        title: 'Rooms of the House and Furniture Vocabulary in English',
        videoUrl: 'https://www.youtube.com/embed/aOSJZbGdeY8',
        durationMinutes: 9,
        explanationUz: 'Ushbu videoda xonalar bo\'ylab sayohat qilinadi va har bir xonadagi mebel nomlari aytiladi.',
        transcriptEn: 'Welcome to our house tour! This is the living room with a comfortable sofa and TV. Next is the kitchen with an oven and fridge. Upstairs, we have the bedroom and bathroom.',
        subtitlesEn: 'Living room, bedroom, kitchen, bathroom, hall, garden.',
        questions: [
          { id: 'vq16-1', question: 'Where do you sleep?', options: ['In the kitchen', 'In the bedroom', 'In the bathroom', 'In the hall'], correctIndex: 1, explanation: 'Yotoqxona — bedroom.' },
          { id: 'vq16-2', question: 'Where is the refrigerator normally located?', options: ['Bathroom', 'Kitchen', 'Garage', 'Balcony'], correctIndex: 1, explanation: 'Muzlatgich oshxonada bo\'ladi.' }
        ]
      },
      detailedTheory: {
        summaryUz: 'Uy mavzusi kundalik hayotdagi eng muhim muloqot mavzularidan biridir. Xonalar va mebellar nomlari prefikslar bilan yasaladi (bed + room = bedroom, bath + room = bathroom).',
        rules: [
          {
            title: '1. Asosiy xonalar (Rooms of the house)',
            rule: 'living room (mehmonxona), bedroom (yotoqxona), kitchen (oshxona), bathroom (hammom/hojatxona), hall (dahliz), dining room (oshxona ovqatlanish xonasi), study (ish xonasi).',
            explanationUz: 'Ingliz tilida "-room" qo\'shimchasi ko\'plab xona nomlarini hosil qiladi.'
          },
          {
            title: '2. Mebellar va Jihozlar (Furniture & Appliances)',
            rule: '"Furniture" so\'zi ingliz tilida SANALMAYDIGAN (uncountable) ot hisoblanadi!',
            formula: 'Furniture (birlik shaklda ishlatiladi, furnitures deyilmaydi)',
            explanationUz: 'Bitta mebel demoqchi bo\'lsangiz "a piece of furniture" deyiladi.',
            commonMistakes: [
              'Qo\'pol xato: "We bought new furnitures." -> To\'g\'ri: "We bought new furniture."',
              'Xato: "I am in the bath." (Agar xonani nazarda tutsangiz "bathroom" deng, bath esa vannaning o\'zi).'
            ]
          }
        ]
      },
      explanation: `Uy xonalari (Rooms):
- Living room = Mehmonxona
- Bedroom = Yotoqxona
- Kitchen = Oshxona
- Bathroom = Hammom
- Hall / Corridor = Dahliz / Yo'lak
- Balcony = Balkon
- Garage = Garaj
- Yard / Garden = Hovli / Bog'

Mebellar (Furniture):
- Bed = Krovat
- Wardrobe / Closet = Kiyim javoni
- Desk = Yozuv stoli
- Armchair = Yumshoq kreslo
- Bookshelf = Kitob javoni
- Nightstand = Tumba`,
      grammarRules: [
        {
          rule: 'Prepositions of place bilan mebellarni joylashtirish',
          formula: 'on (ustida), in (ichida), under (ostida), next to (yonida)',
          explanationUz: 'Mebellarni tasvirlashda o\'rin-joy predloglari muhim rol o\'ynaydi.',
          examples: [
            { english: 'The lamp is on the bedside table.', uzbek: 'Chiroq tumba ustida.' },
            { english: 'The slippers are under the bed.', uzbek: 'Shippaklar krovat tagida.' }
          ]
        }
      ],
      examples: [
        { id: 'ex16-1', english: 'Our apartment has three spacious rooms.', uzbek: 'Kvartiramizda uchta keng xona bor.', audioText: 'Our apartment has three spacious rooms.' },
        { id: 'ex16-2', english: 'There is a comfortable armchair next to the window.', uzbek: 'Deraza yonida qulay kreslo bor.', audioText: 'There is a comfortable armchair next to the window.' },
        { id: 'ex16-3', english: 'The kitchen has a modern gas stove and an electric oven.', uzbek: 'Oshxonada zamonaviy gaz plitasi va elektr duxovka bor.', audioText: 'The kitchen has a modern gas stove and an electric oven.' },
        { id: 'ex16-4', english: 'My wardrobe is full of warm winter clothes.', uzbek: 'Mening kiyim shkafim issiq qishki kiyimlar bilan to\'la.', audioText: 'My wardrobe is full of warm winter clothes.' },
        { id: 'ex16-5', english: 'We usually watch movies together in the living room.', uzbek: 'Biz odatda mehmonxonada birgalikda kino tomosha qilamiz.', audioText: 'We usually watch movies together in the living room.' },
        { id: 'ex16-6', english: 'Is there a mirror in the bathroom?', uzbek: 'Hammomda ko\'zgu bormi?', audioText: 'Is there a mirror in the bathroom?' },
        { id: 'ex16-7', english: 'Yes, there is a large mirror above the sink.', uzbek: 'Ha, rakovina tepasida katta ko\'zgu bor.', audioText: 'Yes, there is a large mirror above the sink.' },
        { id: 'ex16-8', english: 'Please put your shoes in the hall.', uzbek: 'Iltimos, oyoq kiyimlaringizni dahlizga qo\'ying.', audioText: 'Please put your shoes in the hall.' },
        { id: 'ex16-9', english: 'My cat loves sleeping under the sofa.', uzbek: 'Mushugim divan tagida uxlashni yaxshi ko\'radi.', audioText: 'My cat loves sleeping under the sofa.' },
        { id: 'ex16-10', english: 'The house has a quiet study room for working remotely.', uzbek: 'Uyda masofadan ishlash uchun sokin ish xonasi bor.', audioText: 'The house has a quiet study room for working remotely.' }
      ],
      vocabulary: [
        { id: 'v16-1', word: 'bedroom', transcription: '/ˈbedruːm/', partOfSpeech: 'noun', translation: 'yotoqxona', example: 'Go to your bedroom.', audioText: 'bedroom' },
        { id: 'v16-2', word: 'living room', transcription: '/ˈlɪvɪŋ ruːm/', partOfSpeech: 'noun', translation: 'mehmonxona', example: 'We sit in the living room.', audioText: 'living room' },
        { id: 'v16-3', word: 'kitchen', transcription: '/ˈkɪtʃɪn/', partOfSpeech: 'noun', translation: 'oshxona', example: 'Breakfast is in the kitchen.', audioText: 'kitchen' },
        { id: 'v16-4', word: 'bathroom', transcription: '/ˈbɑːθruːm/', partOfSpeech: 'noun', translation: 'hammom, yuvinish xonasi', example: 'Wash hands in the bathroom.', audioText: 'bathroom' },
        { id: 'v16-5', word: 'hall', transcription: '/hɔːl/', partOfSpeech: 'noun', translation: 'dahliz, yo\'lak', example: 'Hang coats in the hall.', audioText: 'hall' },
        { id: 'v16-6', word: 'wardrobe', transcription: '/ˈwɔːdrəʊb/', partOfSpeech: 'noun', translation: 'kiyim shkafi', example: 'My clothes are in the wardrobe.', audioText: 'wardrobe' },
        { id: 'v16-7', word: 'armchair', transcription: '/ˈɑːmtʃeə/', partOfSpeech: 'noun', translation: 'kreslo', example: 'Grandpa sits in his armchair.', audioText: 'armchair' },
        { id: 'v16-8', word: 'desk', transcription: '/desk/', partOfSpeech: 'noun', translation: 'yozuv stoli', example: 'Do homework at your desk.', audioText: 'desk' },
        { id: 'v16-9', word: 'bed', transcription: '/bed/', partOfSpeech: 'noun', translation: 'krovat, o\'rin', example: 'Make your bed in the morning.', audioText: 'bed' },
        { id: 'v16-10', word: 'sink', transcription: '/sɪŋk/', partOfSpeech: 'noun', translation: 'rakovina, yuvgich', example: 'Wash dishes in the sink.', audioText: 'sink' },
        { id: 'v16-11', word: 'shower', transcription: '/ˈʃaʊə/', partOfSpeech: 'noun', translation: 'dush', example: 'Take a hot shower.', audioText: 'shower' },
        { id: 'v16-12', word: 'bath', transcription: '/bɑːθ/', partOfSpeech: 'noun', translation: 'vanna', example: 'Relax in the warm bath.', audioText: 'bath' },
        { id: 'v16-13', word: 'oven', transcription: '/ˈʌvn/', partOfSpeech: 'noun', translation: 'duxovka, pech', example: 'Bake a cake in the oven.', audioText: 'oven' },
        { id: 'v16-14', word: 'stove', transcription: '/stəʊv/', partOfSpeech: 'noun', translation: 'plita (gaz yoki elektr)', example: 'The soup is on the stove.', audioText: 'stove' },
        { id: 'v16-15', word: 'bookshelf', transcription: '/ˈbʊkʃelf/', partOfSpeech: 'noun', translation: 'kitob javoni', example: 'Put the encyclopedia on the bookshelf.', audioText: 'bookshelf' },
        { id: 'v16-16', word: 'microwave', transcription: '/ˈmaɪkrəweɪv/', partOfSpeech: 'noun', translation: 'mikroto\'lqinli pech', example: 'Heat food in the microwave.', audioText: 'microwave' },
        { id: 'v16-17', word: 'curtain', transcription: '/ˈkɜːtn/', partOfSpeech: 'noun', translation: 'parda', example: 'White curtains look lovely.', audioText: 'curtain' },
        { id: 'v16-18', word: 'mirror', transcription: '/ˈmɪrə/', partOfSpeech: 'noun', translation: 'ko\'zgu', example: 'Check your hair in the mirror.', audioText: 'mirror' },
        { id: 'v16-19', word: 'pillow', transcription: '/ˈpɪləʊ/', partOfSpeech: 'noun', translation: 'yostiq', example: 'I need two soft pillows.', audioText: 'pillow' },
        { id: 'v16-20', word: 'blanket', transcription: '/ˈblæŋkɪt/', partOfSpeech: 'noun', translation: 'adyol', example: 'It is cold, take this blanket.', audioText: 'blanket' }
      ],
      listening: {
        title: 'Renting a Flat',
        audioUrl: '',
        speakers: ['Landlord', 'Tenant'],
        transcript: `Tenant: Hello, I am calling about the flat in Navoi street. How many rooms does it have?
Landlord: Hello! It has two rooms: a master bedroom and a bright living room. It also has a modern kitchen and a balcony.
Tenant: Is it fully furnished?
Landlord: Yes, absolutely. There is a double bed, a sofa, a big wardrobe, and all kitchen appliances including a washing machine.
Tenant: That sounds perfect. Can I visit it tomorrow at 5 PM?
Landlord: Yes, see you tomorrow!`,
        translationUz: `Ijarachi: Assalomu alaykum, Navoiy ko'chasidagi kvartira bo'yicha qo'ng'iroq qilayotgandim. Unda nechta xona bor?
Uy egasi: Assalomu alaykum! Unda ikkita xona bor: katta yotoqxona va yorug' mehmonxona. Shuningdek zamonaviy oshxona va balkoni bor.
Ijarachi: U to'liq jihozlanganmi (mebellari bormi)?
Uy egasi: Ha, mutlaqo. Unda ikki kishilik krovat, divan, katta shkaf va barcha oshxona jihozlari, jumladan kir yuvish mashinasi bor.
Ijarachi: Juda zo'r eshitilyapti. Ertaga soat 17:00 da ko'rsam bo'ladimi?
Uy egasi: Ha, ertagacha!`,
        questions: [
          { id: 'lq16-1', question: 'How many rooms does the flat have?', options: ['One', 'Two', 'Three', 'Four'], correctIndex: 1, explanation: 'Kvartirada ikkita xona bor.' },
          { id: 'lq16-2', question: 'Is there a washing machine in the flat?', options: ['No', 'Yes, it is included', 'Only in the basement', 'Need to buy'], correctIndex: 1, explanation: 'Kir yuvish mashinasi bor.' }
        ]
      },
      reading: {
        title: 'My Dream House',
        content: `If I have my dream house, it will be located near green hills. Inside, there is a sunlit living room with high ceilings and huge glass windows. In the middle of the room, there is a cozy grey sofa with colourful pillows. On the oak wooden floor, there is a thick wool carpet.

The kitchen is equipped with state-of-the-art appliances: a double-door refrigerator, an induction stove, and an espresso coffee maker. My bedroom has a king-size bed and French doors leading to a private balcony. From the balcony, you can hear birds singing every morning. It is a peaceful sanctuary where my mind rests completely.`,
        translationUz: `Agar mening orzuyimdagi uyim bo'lsa, u yashil adirlar yaqinida joylashadi. Ichkarida baland shiftli va ulkan shisha derazali quyoshli mehmonxona bor. Xonaning o'rtasida rang-barang yostiqlari bor qulay kulrang divan bor. Eman yog'och polida qalin jun gilam to'shalgan.

Oshxona eng zamonaviy texnikalar bilan jihozlangan: ikki eshikli muzlatgich, induksion plita va espresso kofe mashinasi. Yotoqxonamda shohona krovat va shaxsiy balkonga ochiladigan fransuz eshiklari bor. Balkondan har kuni ertalab qushlarning xonishini eshitish mumkin. Bu mening xotirjamlik maskanimdir.`,
        vocabularyFootnotes: [
          { word: 'spacious', meaning: 'keng' },
          { word: 'sanctuary', meaning: 'xilvatgoh, maskan' },
          { word: 'state-of-the-art', meaning: 'eng zamonaviy' }
        ],
        comprehensionQuestions: [
          { id: 'rq16-1', question: 'What kind of sofa is in the living room?', options: ['Leather black sofa', 'Cozy grey sofa with colourful pillows', 'Old wooden bench', 'Red armchair'], correctIndex: 1, explanation: 'Cozy grey sofa with colourful pillows.' },
          { id: 'rq16-2', question: 'What can you hear from the bedroom balcony?', options: ['City cars', 'Birds singing', 'Trains', 'Ocean waves'], correctIndex: 1, explanation: 'Qushlarning sayrashi (birds singing).' }
        ]
      },
      speaking: {
        dialogues: [
          { speaker: 'A', text: 'Which room is your favourite in your house?' },
          { speaker: 'B', text: 'My bedroom, because it is quiet and I have all my books there.' },
          { speaker: 'A', text: 'What furniture do you have in your bedroom?' },
          { speaker: 'B', text: 'A bed, a big desk, an ergonomic chair, and a wardrobe.' }
        ],
        questionsAndAnswers: [
          { question: 'What is there in your kitchen?', answer: 'There is a fridge, an oven, a stove, a table, and four chairs.' },
          { question: 'Do you share your bedroom with anyone?', answer: 'No, I have my own bedroom.' }
        ],
        pronunciationDrills: [
          'Wardrobe /ˈwɔːdrəʊb/',
          'Furniture /ˈfɜːnɪtʃə/',
          'Refrigerator /rɪˈfrɪdʒəreɪtə/'
        ],
        task: 'O\'z uyingizdagi eng sevimli xonangiz va undagi mebellar haqida 1 daqiqalik nutq tayyorlang.'
      },
      writing: {
        prompt: 'O\'zingiz yashayotgan xonadon yoki hovli uy haqida 6-8 ta gap yozing. Xonalar soni va mebellarni sanang.',
        sentenceStarters: [
          'I live in a ... (house / flat).',
          'It has got ... rooms.',
          'In the living room, there is ...',
          'My bedroom has got ...',
          'My favourite spot in the house is ...'
        ],
        modelResponse: 'I live in an apartment in Tashkent. It has got three rooms: a living room, two bedrooms, a kitchen, and a bathroom. In the living room, there is a soft sofa, a flat-screen TV, and an indoor palm tree. My bedroom has a study desk where I learn English. I love my cozy home.'
      },
      interactivePractice: [
        { id: 'p16-1', type: 'multiple_choice', prompt: 'Where do you cook food?', options: ['Kitchen', 'Bedroom', 'Bathroom', 'Hall'], correctAnswer: 'Kitchen', points: 10 },
        { id: 'p16-2', type: 'fill_blank', prompt: 'You sleep on a comfortable ___.', correctAnswer: 'bed', points: 10 },
        { id: 'p16-3', type: 'matching', prompt: 'Match room with furniture/item:', pairs: [
          { left: 'Kitchen', right: 'Fridge and stove' },
          { left: 'Living room', right: 'Sofa and TV' },
          { left: 'Bedroom', right: 'Bed and wardrobe' },
          { left: 'Bathroom', right: 'Shower and sink' }
        ], points: 15 },
        { id: 'p16-4', type: 'true_false', prompt: '"Furnitures" is a correct English word.', correctAnswer: 'false', points: 10, explanation: 'Furniture sanalmaydi, s qo\'shilmaydi!' },
        { id: 'p16-5', type: 'sentence_reorder', prompt: 'Order words:', words: ['is', 'big', 'There', 'mirror', 'a', 'bathroom', 'in', 'the'], correctSentence: 'There is a big mirror in the bathroom', points: 10 },
        { id: 'p16-6', type: 'translation', prompt: 'Tarjima: "Kiyimlar shkaf ichida."', correctAnswer: 'The clothes are in the wardrobe', options: ['The clothes are in the wardrobe', 'Clothes is wardrobe', 'Wardrobe clothes are in', 'Clothes on the desk'], points: 10 },
        { id: 'p16-7', type: 'multiple_choice', prompt: 'Which item keeps food cold?', options: ['Oven', 'Stove', 'Fridge', 'Sink'], correctAnswer: 'Fridge', points: 10 },
        { id: 'p16-8', type: 'fill_blank', prompt: 'Wash your hands in the bathroom ___.', correctAnswer: 'sink', points: 10 },
        { id: 'p16-9', type: 'multiple_choice', prompt: 'A chair with arms and soft back is called an:', options: ['Armchair', 'Stool', 'Bench', 'Table'], correctAnswer: 'Armchair', points: 10 },
        { id: 'p16-10', type: 'dialogue_complete', prompt: 'A: "Where is my coat?" B: "It is hanging in the ___."', options: ['hall', 'fridge', 'oven', 'shower'], correctAnswer: 'hall', points: 10 },
        { id: 'p16-11', type: 'word_order', prompt: 'Arrange words:', words: ['carpet', 'There', 'is', 'a', 'floor', 'the', 'on'], correctSentence: 'There is a carpet on the floor', points: 10 },
        { id: 'p16-12', type: 'error_correction', prompt: 'Fix mistake: "We bought three new furnitures."', sentenceWithMistake: 'We bought three new furnitures.', correctedSentence: 'We bought three pieces of new furniture.', points: 10 },
        { id: 'p16-13', type: 'multiple_choice', prompt: 'Soft thing on your bed for your head:', options: ['Blanket', 'Pillow', 'Curtain', 'Rug'], correctAnswer: 'Pillow', points: 10 },
        { id: 'p16-14', type: 'fill_blank', prompt: 'Cover yourself with a warm ___ when it is cold.', correctAnswer: 'blanket', points: 10 },
        { id: 'p16-15', type: 'multiple_choice', prompt: 'Which room is for receiving guests?', options: ['Living room', 'Attic', 'Cellar', 'Garage'], correctAnswer: 'Living room', points: 10 }
      ],
      gamification: {
        xpReward: 100,
        badgeUnlocked: 'Interior Stylist',
        badgeIcon: 'Home',
        streakBonus: true
      },
      finalQuiz: [
        { id: 'fq16-1', question: 'Where do people usually eat breakfast?', options: ['In the kitchen or dining room', 'In the garage', 'In the bathroom', 'In the attic'], correctIndex: 0, explanation: 'Oshxonada yoki dining roomda.' },
        { id: 'fq16-2', question: 'Which noun is uncountable?', options: ['Chair', 'Table', 'Furniture', 'Desk'], correctIndex: 2, explanation: 'Furniture sanalmaydi.' },
        { id: 'fq16-3', question: 'What is a "wardrobe"?', options: ['Kitob javoni', 'Kiyim shkafi', 'Oshxona stoli', 'Muzlatgich'], correctIndex: 1, explanation: 'Wardrobe = kiyim shkafi.' },
        { id: 'fq16-4', question: 'Where is the sofa usually placed?', options: ['In the living room', 'In the bathroom', 'In the pantry', 'On the roof'], correctIndex: 0, explanation: 'Mehmonxonada.' },
        { id: 'fq16-5', question: 'What appliance heats food very quickly with electromagnetic waves?', options: ['Microwave', 'Fridge', 'Sink', 'Wardrobe'], correctIndex: 0, explanation: 'Microwave = mikroto\'lqinli pech.' },
        { id: 'fq16-6', question: 'Complete: "Take off your shoes in the ___."', options: ['hall', 'sink', 'desk', 'oven'], correctIndex: 0, explanation: 'Dahlizda poyafzal yechiladi.' },
        { id: 'fq16-7', question: 'What do you put on a pillow?', options: ['Your head', 'Your shoes', 'Hot coffee', 'Plates'], correctIndex: 0, explanation: 'Bosh qo\'yiladi.' },
        { id: 'fq16-8', question: 'What do you use to cover a window for privacy?', options: ['Curtains', 'Carpets', 'Blankets', 'Desks'], correctIndex: 0, explanation: 'Pardalar (curtains).' },
        { id: 'fq16-9', question: 'What is a "study"?', options: ['Yuvinish xonasi', 'Ish / dars qilish xonasi', 'Mehmonxona', 'Garaj'], correctIndex: 1, explanation: 'Study = ish xonasi.' },
        { id: 'fq16-10', question: 'Choose correct spelling:', options: ['Refrigerator', 'Refrigerater', 'Refridgerator', 'Refrigorator'], correctIndex: 0, explanation: 'Refrigerator.' }
      ],
      homework: {
        taskTitle: 'Orzuyingizdagi xona loyihasi',
        instructions: 'O\'zingiz uchun ideal xonani tasavvur qilib yozing. Unda qanday devorlar, derazalar va mebellar bo\'lishini 60-80 so\'zda tushuntiring.',
        minWords: 60,
        submissionType: 'text'
      },
      teacherReview: {
        criteria: ['Xona va mebel so\'zlari to\'g\'ri ishlatilishi', 'There is / There are dan to\'g\'ri foydalanish', 'Imlo va punktuatsiya'],
        aiReviewPrompt: 'Evaluate furniture and home vocabulary in descriptive paragraph.'
      },
      completion: {
        minPassingScore: 75,
        unlockNextLesson: true
      }
    }
  ]
};
