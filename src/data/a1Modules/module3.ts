import { EnglishModule } from '../../types';

// ==========================================
// MODULE 3: MY WORLD (9, 10, 11, 12)
// ==========================================
export const MODULE_3: EnglishModule = {
  id: 'mod-a1-3',
  order: 3,
  title: 'MODUL 3. MY WORLD (Mening olamim)',
  description: 'Artikllar (A, An, The), Otlarning birlik va ko\'pligi (Singular & Plural Nouns), Ko\'rsatish olmoshlari (This, That, These, Those) va Egalik olmoshlari (Possessive Adjectives).',
  finalExam: {
    id: 'exam-mod-3',
    title: 'Modul 3 Yakuniy Nazorat Testi: My World Mastery Exam',
    passingScore: 80,
    questions: [
      { id: 'm3-q1', type: 'single', prompt: 'Which article is used before "apple"?', options: ['A', 'An', 'The (only)', 'No article'], correctAnswer: 1, points: 10, explanation: 'Unli tovush bilan boshlangan sanaladigan birlik ot oldidan "an" ishlatiladi: an apple.' },
      { id: 'm3-q2', type: 'single', prompt: 'What is the plural of "child"?', options: ['Childs', 'Children', 'Childrens', 'Childes'], correctAnswer: 1, points: 10, explanation: '"Child" noto\'g\'ri ko\'plik: "children".' },
      { id: 'm3-q3', type: 'single', prompt: 'Which word points to multiple objects that are CLOSE to you?', options: ['This', 'That', 'These', 'Those'], correctAnswer: 2, points: 10, explanation: '"These" yaqindagi ko\'plik narsalar uchun ("bular").' },
      { id: 'm3-q4', type: 'single', prompt: 'Which possessive adjective corresponds to "She"?', options: ['His', 'Her', 'Their', 'Its'], correctAnswer: 1, points: 10, explanation: 'She -> Her (uning - ayol kishi uchun).' },
      { id: 'm3-q5', type: 'fill_blank', prompt: 'What is the plural form of "city"?', correctAnswer: 'cities', points: 10, explanation: 'Undosh + y bilan tugasa -ies bo\'ladi: cities.' },
      { id: 'm3-q6', type: 'single', prompt: 'Which word points to a single object FAR away?', options: ['This', 'That', 'These', 'Those'], correctAnswer: 1, points: 10, explanation: '"That" uzoqdagi birlik narsa ("anavi").' },
      { id: 'm3-q7', type: 'single', prompt: 'Choose the correct sentence:', options: ['This is my brother car.', 'This is my brother\'s car.', 'This is my brothers car.', 'This are my brother car.'], correctAnswer: 1, points: 10, explanation: 'Egalik qo\'shimchasi: "my brother\'s car".' },
      { id: 'm3-q8', type: 'single', prompt: 'What is the plural of "man"?', options: ['Mans', 'Men', 'Mens', 'Manes'], correctAnswer: 1, points: 10, explanation: 'Man -> Men.' },
      { id: 'm3-q9', type: 'fill_blank', prompt: 'Complete: "The sun is shining in ___ sky." (a / the)', correctAnswer: 'the', points: 10, explanation: 'Dunyoda yagona bo\'lgan narsalar oldidan "the" qo\'yiladi: the sky.' },
      { id: 'm3-q10', type: 'single', prompt: 'Which possessive adjective corresponds to "We"?', options: ['Our', 'Your', 'Their', 'Us'], correctAnswer: 0, points: 10, explanation: 'We -> Our (bizning).' }
    ]
  },
  lessons: [
    // LESSON 9: Articles: A, An, The
    {
      id: 'les-a1-9',
      order: 9,
      moduleId: 'mod-a1-3',
      moduleTitle: 'MODUL 3. MY WORLD',
      level: 'A1',
      title: '9. Articles: A, An, The (Artikllar)',
      description: 'Noaniq artikllar (Indefinite articles: A, An) va aniq artikl (Definite article: The). Tovush qoidasi (Vowel vs Consonant sounds) va dunyoda yagona narsalar.',
      objectives: [
        'A va An artikllarini harfga emas, tovushga qarab to\'g\'ri tanlash (a university vs an umbrella; an hour vs a house)',
        'Noaniq artikl (A/An) va aniq artikl (The) farqini misollar bilan ajratish',
        'Dunyoda yagona narsalar (the sun, the moon, the world) oldidan The qo\'yish',
        'Qaysi holatlarda artikl ISHLATILMASLIGINI (Zero article) bilish'
      ],
      learningOutcomes: [
        '"A" va "An" ni xatosiz qo\'llay olasiz',
        'Birinchi marta tilga olingan narsaga "a", ikkinchi marta aniqlashganda "the" qo\'yishni bilasiz',
        'Shahar, mamlakat va ko\'cha nomlari oldidan noo\'rin artikl qo\'ymaysiz'
      ],
      estimatedMinutes: 50,
      videoLesson: {
        title: 'Mastering English Articles: A, An, and The in 10 Minutes',
        videoUrl: 'https://www.youtube.com/embed/n4NVPg2kHv4',
        durationMinutes: 9,
        explanationUz: 'Ushbu videoda A va AN artikllarining tovush qoidasi va THE aniq artiklining qo\'llanilishi vizual tushuntiriladi.',
        transcriptEn: 'Hello! Use "A" before consonant sounds: a cat, a dog, a university. Use "AN" before vowel sounds: an apple, an umbrella, an hour. Use "THE" when both speaker and listener know which specific thing is meant: the sun, the teacher, the car we bought.',
        subtitlesEn: 'A before consonant sound. An before vowel sound. The for specific things.',
        questions: [
          { id: 'vq9-1', question: 'Why do we say "an hour"?', options: ['Because H is a vowel', 'Because H is silent and it starts with a vowel sound /aʊə/', 'It is irregular', 'Hour is plural'], correctIndex: 1, explanation: '"Hour" so\'zida H o\'qilmaydi, tovush unli /aʊə/ bilan boshlanadi.' },
          { id: 'vq9-2', question: 'Why do we say "a university"?', options: ['University starts with a consonant sound /j/', 'University is plural', 'No reason', 'Because it is a building'], correctIndex: 0, explanation: '"University" harfi U bo\'lsa-da, tovushi undosh /j/ (y) bilan boshlanadi.' }
        ]
      },
      detailedTheory: {
        summaryUz: 'Artikl ingliz tili grammatikasining o\'ziga xos qismidir. U otning ma\'nosi umumiy (noaniq) yoki aniq bir narsaga tegishli ekanligini bildiradi.',
        rules: [
          {
            title: '1. A va AN Qoidasi: Tovushga qarab!',
            rule: 'Harfga emas, so\'zning birinchi TOVUSHIGA qaraladi.',
            formula: 'Consonant sound -> A (a book, a pen, a user, a university) | Vowel sound -> AN (an apple, an elephant, an hour, an honest man)',
            explanationUz: '"University" /juːnɪˈvɜːsəti/ "y" undoshi bilan boshlangani uchun "a university" deyiladi. "Hour" /ˈaʊər/ "h" o\'qilmay unli bilan boshlangani uchun "an hour" deyiladi.',
            commonMistakes: ['Xato: an university -> To\'g\'ri: a university', 'Xato: a hour -> To\'g\'ri: an hour']
          },
          {
            title: '2. THE Artiklining Ishlatilishi',
            rule: 'Suhbatdoshga ma\'lum, aniq narsalar va dunyoda yagona narsalar uchun THE qo\'yiladi.',
            formula: 'The sun, the moon, the Earth, the sky, the internet | "I bought a car. The car is red."',
            explanationUz: 'Birinchi gapda "a car" (har qanday mashina), ikkinchi gapda esa "the car" (aynan o\'sha sotib olingan mashina).'
          }
        ]
      },
      explanation: `Artikllar qoidasi:
1. **A** — undosh tovush bilan boshlanadigan sanaladigan birlik otlar oldidan:
   - a cat, a book, a table, a student, a university (/j/)
2. **An** — unli tovush bilan boshlanadigan sanaladigan birlik otlar oldidan:
   - an apple, an egg, an orange, an umbrella, an hour (/aʊə/)
3. **The** — aniq yoki dunyoda yagona narsalar oldidan:
   - the sun, the moon, the sky, the capital of Uzbekistan

**Zero Article (Artikl ishlatilmaydi):**
- Shaharlar va ko'pchilik mamlakatlar: Tashkent, Uzbekistan, London
- Fanlar va tillar: English, mathematics, history
- O'yinlar va sport turlari: football, tennis, chess`,
      grammarRules: [
        {
          rule: 'First mention vs Second mention',
          formula: '1st mention: a/an | 2nd mention: the',
          explanationUz: 'Birinchi marta eslatilganda a/an, ikkinchi marta eslatilganda the qo\'yiladi.',
          examples: [
            { english: 'I saw a movie yesterday. The movie was fantastic.', uzbek: 'Men kecha bir kino ko\'rdim. Kino ajoyib ekan.' }
          ]
        }
      ],
      examples: [
        { title: 'A bilan oddiy ot', english: 'There is a book on the desk.', uzbek: 'Parta ustida bir kitob bor.', note: 'a book.' },
        { title: 'An bilan unli tovush', english: 'She eats an apple every afternoon.', uzbek: 'U har kuni tushdan keyin olma yeydi.', note: 'an apple.' },
        { title: 'An hour (silent h)', english: 'We waited for an hour at the station.', uzbek: 'Biz vokzalda bir soat kutdik.', note: 'an hour.' },
        { title: 'A university (/j/ tovushi)', english: 'Samarkand State University is a famous university.', uzbek: 'Samarqand Davlat Universiteti mashhur universitetdir.', note: 'a university.' },
        { title: 'The bilan dunyoda yagona', english: 'The sun is bright and warm today.', uzbek: 'Bugun quyosh yorqin va iliq.', note: 'The sun.' },
        { title: 'The bilan aniq narsa', english: 'Please close the door.', uzbek: 'Iltimos, eshikni yoping.', note: 'Xonadagi ma\'lum eshik.' },
        { title: 'A dan The ga o\'tish', english: 'I met a girl yesterday. The girl is an artist.', uzbek: 'Men kecha bir qizni uchratdim. Qiz rassom ekan.', note: 'a girl -> the girl.' },
        { title: 'Kasb oldidan a/an', english: 'He is an architect and she is a doctor.', uzbek: 'U me\'mor, u (ayol) esa shifokor.', note: 'Kasblar oldidan a/an.' },
        { title: 'Shahar oldida artikl yo\'q', english: 'I live in Tashkent, not in the Tashkent.', uzbek: 'Men Toshkentda yashayman.', note: 'Shahar oldida artikl yo\'q.' },
        { title: 'Sport oldida artikl yo\'q', english: 'We play football every Saturday.', uzbek: 'Biz har shanba futbol o\'ynaymiz.', note: 'Sport oldida artikl yo\'q.' }
      ],
      vocabulary: [
        { id: 'v9-1', word: 'Article', phonetic: '/ˈɑːtɪkl/', partOfSpeech: 'noun', meaningUz: 'Artikl', definitionEn: 'A word used with a noun to indicate the type of reference being made.', exampleSentence: 'A, an, and the are articles.' },
        { id: 'v9-2', word: 'Indefinite', phonetic: '/ɪnˈdefɪnət/', partOfSpeech: 'adjective', meaningUz: 'Noaniq', definitionEn: 'Not clearly defined or specific.', exampleSentence: '"A" is an indefinite article.' },
        { id: 'v9-3', word: 'Definite', phonetic: '/ˈdefɪnət/', partOfSpeech: 'adjective', meaningUz: 'Aniq', definitionEn: 'Clearly stated or decided; specific.', exampleSentence: '"The" is a definite article.' },
        { id: 'v9-4', word: 'Sun', phonetic: '/sʌn/', partOfSpeech: 'noun', meaningUz: 'Quyosh', definitionEn: 'The star around which the earth orbits.', exampleSentence: 'The sun rises in the east.' },
        { id: 'v9-5', word: 'Moon', phonetic: '/muːn/', partOfSpeech: 'noun', meaningUz: 'Oy (osmondagi)', definitionEn: 'The natural satellite of the earth.', exampleSentence: 'The moon is full tonight.' },
        { id: 'v9-6', word: 'Sky', phonetic: '/skaɪ/', partOfSpeech: 'noun', meaningUz: 'Osmon', definitionEn: 'The region of the atmosphere seen from earth.', exampleSentence: 'The sky is completely blue.' },
        { id: 'v9-7', word: 'Earth', phonetic: '/ɜːθ/', partOfSpeech: 'noun', meaningUz: 'Yer (sayyora)', definitionEn: 'The planet on which we live.', exampleSentence: 'The Earth moves around the sun.' },
        { id: 'v9-8', word: 'World', phonetic: '/wɜːld/', partOfSpeech: 'noun', meaningUz: 'Dunyo, olam', definitionEn: 'The earth, together with all of its countries and peoples.', exampleSentence: 'English connects people around the world.' },
        { id: 'v9-9', word: 'Apple', phonetic: '/ˈæpl/', partOfSpeech: 'noun', meaningUz: 'Olma', definitionEn: 'A round fruit with red or green skin and firm white flesh.', exampleSentence: 'An apple a day keeps the doctor away.' },
        { id: 'v9-10', word: 'Orange', phonetic: '/ˈɒrɪndʒ/', partOfSpeech: 'noun', meaningUz: 'Apelsin', definitionEn: 'A round juicy citrus fruit with a tough bright orange rind.', exampleSentence: 'Would you like an orange?' },
        { id: 'v9-11', word: 'Umbrella', phonetic: '/ʌmˈbrelə/', partOfSpeech: 'noun', meaningUz: 'Soyabon', definitionEn: 'A device consisting of a circular canopy of cloth on a folding metal frame.', exampleSentence: 'Take an umbrella; it might rain.' },
        { id: 'v9-12', word: 'Hour', phonetic: '/ˈaʊər/', partOfSpeech: 'noun', meaningUz: 'Soat (60 daqiqa)', definitionEn: 'A period of time equal to sixty minutes.', exampleSentence: 'The class lasts an hour.' },
        { id: 'v9-13', word: 'University', phonetic: '/ˌjuːnɪˈvɜːsəti/', partOfSpeech: 'noun', meaningUz: 'Universitet', definitionEn: 'A high-level educational institution.', exampleSentence: 'He studies at a university.' },
        { id: 'v9-14', word: 'Uniform', phonetic: '/ˈjuːnɪfɔːm/', partOfSpeech: 'noun', meaningUz: 'Maxsus kiyim, forma', definitionEn: 'The distinctive clothing worn by members of the same organization.', exampleSentence: 'The pilot wears a uniform.' },
        { id: 'v9-15', word: 'Door', phonetic: '/dɔːr/', partOfSpeech: 'noun', meaningUz: 'Eshik', definitionEn: 'A hinged, sliding, or revolving barrier at the entrance to a building or room.', exampleSentence: 'Please open the door.' },
        { id: 'v9-16', word: 'Window', phonetic: '/ˈwɪndəʊ/', partOfSpeech: 'noun', meaningUz: 'Deraza', definitionEn: 'An opening in the wall or roof of a building fitted with glass.', exampleSentence: 'The window is clean.' },
        { id: 'v9-17', word: 'Desk', phonetic: '/desk/', partOfSpeech: 'noun', meaningUz: 'Parta, yozuv stoli', definitionEn: 'A piece of furniture with a flat top used for writing or working.', exampleSentence: 'Put your books on the desk.' },
        { id: 'v9-18', word: 'Chair', phonetic: '/tʃeər/', partOfSpeech: 'noun', meaningUz: 'Stul, o\'rindiq', definitionEn: 'A separate seat for one person, typically with a back and four legs.', exampleSentence: 'Sit on a comfortable chair.' },
        { id: 'v9-19', word: 'Capital', phonetic: '/ˈkæpɪtl/', partOfSpeech: 'noun', meaningUz: 'Poytaxt', definitionEn: 'The most important city or town of a country.', exampleSentence: 'Tashkent is the capital of Uzbekistan.' },
        { id: 'v9-20', word: 'Internet', phonetic: '/ˈɪntənet/', partOfSpeech: 'noun', meaningUz: 'Internet', definitionEn: 'A global computer network providing information and communication.', exampleSentence: 'We search for information on the internet.' }
      ],
      listeningActivity: {
        id: 'list-a1-9',
        title: 'Dialogue: Asking for Classroom Objects with Articles',
        audioScript: [
          { speaker: 'Student', text: 'Excuse me, teacher. Do you have a pen I can borrow?' },
          { speaker: 'Teacher', text: 'Yes, of course. Here is a blue pen.' },
          { speaker: 'Student', text: 'Thank you! And do you have an eraser as well?' },
          { speaker: 'Teacher', text: 'Yes, the eraser is on the desk right next to the computer.' },
          { speaker: 'Student', text: 'I see it! Thank you so much.' }
        ],
        translationUz: 'Sinfda o\'quv qurollarini A va THE orqali so\'rash dialogi.',
        questions: [
          { id: 'lq9-1', question: 'What does the student ask for first?', options: ['An eraser', 'A pen', 'A notebook', 'An umbrella'], correctIndex: 1, explanation: 'Talaba so\'raydi: "Do you have a pen I can borrow?"' },
          { id: 'lq9-2', question: 'Where is the eraser located?', options: ['On the floor', 'In the bag', 'On the desk next to the computer', 'In the car'], correctIndex: 2, explanation: '"on the desk right next to the computer".' }
        ]
      },
      readingActivity: {
        id: 'read-a1-9',
        title: 'A Glimpse of the Solar System',
        level: 'A1',
        wordCount: 125,
        passage: `We live on a wonderful planet called the Earth. The Earth travels around the sun once every year. The sun gives us light, warmth, and life. At night, we look up at the dark sky and see the moon and millions of stars.

Scientists use an instrument called a telescope to study the universe. A telescope helps them see far away planets. Learning about space is an exciting adventure. Every time you step outside on a sunny afternoon, remember that the sun and the moon are part of a vast, beautiful cosmic family.`,
        uzbekTranslation: `Biz Yer deb ataladigan ajoyib sayyorada yashaymiz. Yer har yili bir marta quyosh atrofida aylanadi. Quyosh bizga yorug'lik, iliqlik va hayot beradi. Kechasi biz qorong'u osmonga qaraymiz va oyni hamda millionlab yulduzlarni ko'ramiz.

Olimlar koinotni o'rganish uchun teleskop deb ataladigan asbobdan foydalanadilar. Teleskop ularga uzoqdagi sayyoralarni ko'rishga yordam beradi. Kosmos haqida o'rganish — hayajonli sarguzashtdir. Har safar quyoshli kunda ko'chaga chiqqaningizda, quyosh va oy ulkan va go'zal koinot oilasining bir qismi ekanligini unutmang.`,
        footnotes: [
          { term: 'telescope', definition: 'teleskop (koinotni kuzatish asbobi)' },
          { term: 'cosmic', definition: 'koinotga oid' }
        ],
        questions: [
          { id: 'rq9-1', question: 'Why does "the sun" take the article "the"?', options: ['Because it is an animal', 'Because it is unique in our world', 'Because it is small', 'Because it is red'], correctIndex: 1, explanation: 'Quyosh dunyoda yagona, shuning uchun "the sun".' },
          { id: 'rq9-2', question: 'What article is used before "telescope" when first introduced?', options: ['The', 'An', 'A', 'Zero article'], correctIndex: 2, explanation: 'Matnda: "called a telescope".' }
        ],
        trueFalseQuestions: [
          { question: 'The text says: "The Earth travels around the sun".', isTrue: true, explanation: 'Matnda shunday yozilgan.' },
          { question: '"A universe" is always written without article.', isTrue: false, explanation: 'Universe oldidan "the universe" ishlatiladi.' }
        ]
      },
      speakingTask: {
        id: 'sp-a1-9',
        topic: 'Describe Objects Around You with A/An/The',
        prompt: 'Mikrofonni yoqing va xonangizdagi 4 ta narsani to\'g\'ri artikllar bilan gapirib bering:\n1. Bitta buyumni "a" bilan ayting (I have a laptop).\n2. Bitta buyumni "an" bilan ayting (I have an umbrella / an apple).\n3. Xonadagi aniq buyumni "the" bilan ayting (The window is open).\n4. Quyosh yoki osmon haqida "the" bilan ayting (The sun is bright).',
        prepTimeSeconds: 30,
        speakTimeSeconds: 60,
        criteria: [
          'A va An tovush qoidasiga to\'liq amal qilish',
          'The artiklini aniq narsalarga qo\'llash',
          'Ravon va tabiiy gapirish'
        ],
        sampleAnswerText: 'In my study room, I have a comfortable desk and an ergonomic chair. The window is wide and clean. Outside, the sun is shining brightly in the sky.'
      },
      writingTask: {
        id: 'w-a1-9',
        title: 'Article Insertion Exercise',
        prompt: 'Qavs ichidagi so\'zlar oldiga "a", "an" yoki "the" artiklini to\'g\'ri qo\'yib, 5 ta gap yozing:\n1. He is ___ experienced doctor.\n2. She studies at ___ modern university.\n3. We waited for ___ hour.\n4. Look at ___ moon tonight!\n5. I bought ___ car. ___ car is white.',
        minWords: 25,
        maxWords: 75,
        sampleAnswer: '1. He is an experienced doctor.\n2. She studies at a modern university.\n3. We waited for an hour.\n4. Look at the moon tonight!\n5. I bought a car. The car is white.',
        rubric: {
          taskAchievement: 'Barcha 5 ta gap to\'g\'ri artikl bilan yozilgan',
          coherence: 'Aniq va toza format',
          lexicalResource: 'an hour, a university to\'g\'ri farqlangan',
          grammaticalAccuracy: '100% grammatik to\'g\'rilik'
        }
      },
      interactiveExercises: [
        { id: 'ex9-1', type: 'multiple_choice', prompt: 'Choose correct article: "She eats ___ orange every morning."', options: ['a', 'an', 'the', 'no article'], correctAnswer: 1, explanation: '"orange" unli tovush /ɒ/ bilan boshlanadi -> an orange.' },
        { id: 'ex9-2', type: 'multiple_choice', prompt: 'Choose correct article: "He is ___ university student."', options: ['a', 'an', 'the', 'no article'], correctAnswer: 0, explanation: '"university" /juː/ undoshi bilan boshlanadi -> a university.' },
        { id: 'ex9-3', type: 'multiple_choice', prompt: 'Choose correct article: "We waited for ___ hour."', options: ['a', 'an', 'the', 'no article'], correctAnswer: 1, explanation: '"hour" /aʊə/ unli bilan boshlanadi (h o\'qilmaydi) -> an hour.' },
        { id: 'ex9-4', type: 'multiple_choice', prompt: 'Choose correct article: "___ sun is shining brightly."', options: ['A', 'An', 'The', 'No article'], correctAnswer: 2, explanation: 'Quyosh dunyoda yagona -> The sun.' },
        { id: 'ex9-5', type: 'fill_blank', prompt: 'Type "a" or "an": "She is ___ architect."', correctAnswer: 'an', explanation: '"architect" unli bilan boshlanadi -> an architect.' },
        { id: 'ex9-6', type: 'fill_blank', prompt: 'Type "a" or "an": "I need ___ umbrella."', correctAnswer: 'an', explanation: '"umbrella" /ʌ/ bilan boshlanadi -> an umbrella.' },
        { id: 'ex9-7', type: 'true_false', prompt: 'True or False: We say "the Tashkent" for the city of Tashkent.', correctAnswer: false, explanation: 'Shahar nomlari oldidan artikl qo\'yilmaydi (Tashkent).' },
        { id: 'ex9-8', type: 'true_false', prompt: 'True or False: "The" is used when both people know what object is being talked about.', correctAnswer: true, explanation: 'Aniq narsalar uchun "the" ishlatiladi.' },
        { id: 'ex9-9', type: 'matching', prompt: 'Match word with article:', matchingPairs: [{ left: 'umbrella', right: 'an' }, { left: 'book', right: 'a' }, { left: 'sky', right: 'the' }], correctAnswer: true, explanation: 'an umbrella, a book, the sky.' },
        { id: 'ex9-10', type: 'correct_mistake', prompt: 'Fix mistake: "He is an European tourist."', options: ['He is a European tourist.', 'He is the European tourist.', 'He is European tourist.', 'He are a European tourist.'], correctAnswer: 0, explanation: '"European" /jʊərəˈpiːən/ "y" tovushi bilan boshlanadi -> a European.' },
        { id: 'ex9-11', type: 'sentence_building', prompt: 'Put words in order:', words: ['an', 'apple', 'eats', 'She', 'day.', 'every'], correctAnswer: 'She eats an apple every day.', explanation: 'She eats an apple every day.' },
        { id: 'ex9-12', type: 'translation', prompt: '"Iltimos, derazani oching" jumlasining tarjimasi:', options: ['Please open the window.', 'Please open a window.', 'Please open an window.', 'Please open window.'], correctAnswer: 0, explanation: 'Xonadagi ma\'lum deraza: "Please open the window."' },
        { id: 'ex9-13', type: 'word_ordering', prompt: 'Order the words:', words: ['is', 'blue.', 'The', 'sky'], correctAnswer: 'The sky is blue.', explanation: 'The sky is blue.' },
        { id: 'ex9-14', type: 'multiple_choice', prompt: 'Do we use an article with sports? "They play ___ tennis."', options: ['a', 'an', 'the', 'no article (zero)'], correctAnswer: 3, explanation: 'Sport turlari oldidan artikl qo\'yilmaydi.' },
        { id: 'ex9-15', type: 'complete_dialogue', prompt: 'A: "What do you do?" — B: "I am ___ pilot."', options: ['a', 'an', 'the', 'zero'], correctAnswer: 0, explanation: 'Pilot undosh bilan boshlanadi -> a pilot.' }
      ],
      gamification: {
        xp: 130,
        badgeName: 'Article Navigator',
        badgeIcon: '🧭',
        achievementDescription: 'A, An va The artikllarini to\'liq o\'zlashtirdi!'
      },
      finalQuiz: {
        id: 'qz-a1-9',
        title: 'Lesson 9 Mastery Quiz: Articles A, An, The',
        passingScore: 80,
        questions: [
          { id: 'q9-1', type: 'single', prompt: 'Which article precedes "honest man"?', options: ['A', 'An', 'The (only)', 'No article'], correctAnswer: 1, points: 10, explanation: '"honest" da h o\'qilmaydi -> an honest man.' },
          { id: 'q9-2', type: 'single', prompt: 'Which article precedes "uniform"?', options: ['A', 'An', 'The (only)', 'No article'], correctAnswer: 0, points: 10, explanation: '"uniform" /juː/ bilan boshlanadi -> a uniform.' },
          { id: 'q9-3', type: 'single', prompt: 'Which article precedes "moon"?', options: ['A', 'An', 'The', 'No article'], correctAnswer: 2, points: 10, explanation: 'Oy yagona -> the moon.' },
          { id: 'q9-4', type: 'single', prompt: 'Choose correct: "I have ___ cat. ___ cat is sleeping."', options: ['a / The', 'the / A', 'an / The', 'a / A'], correctAnswer: 0, points: 10, explanation: '1-marta a cat, 2-marta The cat.' },
          { id: 'q9-5', type: 'fill_blank', prompt: 'Fill in: "She wants to buy ___ orange." (a / an)', correctAnswer: 'an', points: 10, explanation: 'an orange.' },
          { id: 'q9-6', type: 'single', prompt: 'Do we say "the football" or "football"?', options: ['football', 'the football', 'a football (for the game)', 'an football'], correctAnswer: 0, points: 10, explanation: 'O\'yin turi sifatida: football.' },
          { id: 'q9-7', type: 'single', prompt: 'Which sentence has NO article error?', options: ['Tashkent is a capital of Uzbekistan.', 'Tashkent is the capital of Uzbekistan.', 'The Tashkent is capital of Uzbekistan.', 'Tashkent is capital Uzbekistan.'], correctAnswer: 1, points: 10, explanation: 'the capital of Uzbekistan.' },
          { id: 'q9-8', type: 'single', prompt: 'Which phrase is correct?', options: ['a hour', 'an hour', 'the hour (every time)', 'hour a'], correctAnswer: 1, points: 10, explanation: 'an hour.' },
          { id: 'q9-9', type: 'fill_blank', prompt: 'Complete: "He is ___ English teacher." (a / an)', correctAnswer: 'an', points: 10, explanation: 'an English teacher.' },
          { id: 'q9-10', type: 'single', prompt: 'What article is used before "internet"?', options: ['The internet', 'An internet', 'A internet', 'No article'], correctAnswer: 0, points: 10, explanation: 'The internet.' }
        ]
      },
      homework: {
        id: 'hw-a1-9',
        title: 'Articles Mastery & Real-World Object Labelling',
        instructions: '1. Uy yoki ofisingizdagi 5 ta narsani "a" va "an" bilan yozing (masalan: a mirror, an air conditioner).\n2. Dunyoda yagona bo\'lgan 3 ta narsani "the" bilan yozing (the sun, the sky...).\n3. Artikl qo\'yilmaydigan 2 ta so\'z (shahar yoki sport) qatnashgan gap tuzing.',
        dueDateOffsetDays: 3,
        tasks: [
          'Label 5 indoor objects with a/an',
          'Write 3 unique nouns with "the"',
          'Write 2 sentences with zero article nouns'
        ],
        allowFileUpload: true,
        allowAudioUpload: true
      }
    },

    // LESSON 10: Singular and Plural Nouns
    {
      id: 'les-a1-10',
      order: 10,
      moduleId: 'mod-a1-3',
      moduleTitle: 'MODUL 3. MY WORLD',
      level: 'A1',
      title: '10. Singular and Plural Nouns (Birlik va Ko\'plik)',
      description: 'Muntazam ko\'plik qo\'shimchalari (-s, -es, -ies, -ves) va noto\'g\'ri ko\'plik (Irregular Plural: man->men, child->children, foot->feet, tooth->teeth, person->people).',
      objectives: [
        'Otlar oxiriga -s qo\'shishning asosiy qoidalarini o\'rganish',
        '-s, -sh, -ch, -x bilan tugaganda -es qo\'shilishini bilish (bus->buses, box->boxes)',
        'Undosh + y bilan tugaganda -ies bo\'lishini bilish (city->cities)',
        'Eng muhim noto\'g\'ri ko\'plik shakllarini (irregular plurals) yod olish'
      ],
      learningOutcomes: [
        'Har qanday inglizcha otning ko\'plik shaklini xatosiz yasay olasiz',
        '"Mans" yoki "childs" kabi xatolarni qilmay, to\'g\'ri "men" va "children" deysiz',
        'Ko\'plikdagi otlar bilan to\'g\'ri fe\'l uyg\'unligini (These men are...) saqlaysiz'
      ],
      estimatedMinutes: 50,
      videoLesson: {
        title: 'Singular and Plural Nouns: Regular and Irregular Plurals in English',
        videoUrl: 'https://www.youtube.com/embed/HQSt_3_92jE',
        durationMinutes: 9,
        explanationUz: 'Ushbu videoda otlarning ko\'pligi: -s, -es qo\'shimchalari va bolalar, odamlar kabi noto\'g\'ri ko\'plik shakllari jonli animatsiyada ko\'rsatiladi.',
        transcriptEn: 'Hello learners! Usually we add -S to make a plural: one car, two cars. But if a word ends in -ch, -sh, -s, or -x, add -ES: watch becomes watches, box becomes boxes. And remember irregular nouns: one child, two children; one person, two people.',
        subtitlesEn: 'Regular -s/-es. Irregular: child -> children, person -> people, man -> men.',
        questions: [
          { id: 'vq10-1', question: 'What is the plural of "box"?', options: ['Boxs', 'Boxes', 'Boxen', 'Boxies'], correctIndex: 1, explanation: '-x bilan tugagani uchun -es qo\'shiladi: boxes.' },
          { id: 'vq10-2', question: 'What is the plural of "person"?', options: ['Persons', 'Peoples', 'People', 'Persones'], correctIndex: 2, explanation: 'Person ning ko\'pligi "people".' }
        ]
      },
      detailedTheory: {
        summaryUz: 'Ingliz tilida ko\'plik son odatda otga -s qo\'shish orqali yasaladi, lekin so\'z oxiridagi harflarga qarab orfografik o\'zgarishlar va qadimiy noto\'g\'ri shakllar mavjud.',
        rules: [
          {
            title: '1. Muntazam Ko\'plik Qoidalari (Regular Plurals)',
            rule: 'Asosiy qoida: -s qo\'shish (book -> books).',
            formula: '1) -s, -ss, -sh, -ch, -x, -z -> -es (bus -> buses, watch -> watches, box -> boxes)\n2) Undosh + y -> -ies (baby -> babies, city -> cities)\n3) Unli + y -> shunchaki -s (boy -> boys, key -> keys)\n4) -f yoki -fe -> -ves (leaf -> leaves, life -> lives, wife -> wives)',
            explanationUz: 'Unli + y da hech qanday o\'zgarish bo\'lmaydi: "boy" -> "boys", chunki O unli. Lekin "city" da T undosh bo\'lgani uchun "cities" bo\'ladi.'
          },
          {
            title: '2. Noto\'g\'ri Ko\'pliklar (Irregular Plurals - Yodlash shart!)',
            rule: 'Bu otlarga -s qo\'shilmaydi, ularning ildizi o\'zgaradi:',
            formula: 'man -> men | woman -> women (/ˈwɪmɪn/) | child -> children | person -> people | foot -> feet | tooth -> teeth | mouse -> mice',
            explanationUz: 'Qo\'pol xato: "childrens" yoki "peoples" deyish! "Children" va "People" so\'zlarining o\'zi allaqachon ko\'plikdir.',
            commonMistakes: ['Xato: two childs -> To\'g\'ri: two children', 'Xato: two foots -> To\'g\'ri: two feet']
          }
        ]
      },
      explanation: `Birlik va ko'plik otlar (Singular & Plural):
- one car -> two cars
- one watch -> two watches
- one city -> two cities
- one boy -> two boys
- one knife -> two knives

**Noto'g'ri ko'pliklar:**
- child -> **children**
- person -> **people**
- man -> **men**
- woman -> **women** (talaffuzi: /ˈwɪmɪn/)
- foot -> **feet**
- tooth -> **teeth**
- mouse -> **mice**`,
      grammarRules: [
        {
          rule: 'Ko\'plikdagi ot va fe\'l moslashuvi',
          formula: 'Singular noun + IS | Plural noun + ARE',
          explanationUz: 'Birlikdagi ot bilan is, ko\'plikdagi ot bilan are keladi.',
          examples: [
            { english: 'The child is happy.', uzbek: 'Bola xursand.' },
            { english: 'The children are happy.', uzbek: 'Bolalar xursand.' }
          ]
        }
      ],
      examples: [
        { title: 'Oddiy -s', english: 'I have three books on my desk.', uzbek: 'Stolimda uchta kitob bor.', note: 'books.' },
        { title: '-es qo\'shimchasi', english: 'There are four boxes in the room.', uzbek: 'Xonada to\'rtta quti bor.', note: 'box -> boxes.' },
        { title: '-ies o\'zgarishi', english: 'Tashkent and Samarkand are ancient cities.', uzbek: 'Toshkent va Samarqand qadimiy shaharlar.', note: 'city -> cities.' },
        { title: 'Unli + y (-s)', english: 'The boy has five keys.', uzbek: 'Bolada beshta kalit bor.', note: 'keys.' },
        { title: '-ves o\'zgarishi', english: 'The autumn leaves are falling.', uzbek: 'Kuzgi barglar to\'kilmoqda.', note: 'leaf -> leaves.' },
        { title: 'Child -> Children', english: 'The children are playing in the park.', uzbek: 'Bolalar bog\'da o\'ynashmoqda.', note: 'children are.' },
        { title: 'Person -> People', english: 'There are many people at the bazaar.', uzbek: 'Bozorda juda ko\'p odamlar bor.', note: 'people are.' },
        { title: 'Man -> Men', english: 'Three men are talking in the office.', uzbek: 'Uch erkak idorada gaplashmoqda.', note: 'men.' },
        { title: 'Woman -> Women', english: 'Two women are waiting for the doctor.', uzbek: 'Ikki ayol shifokorni kutmoqda.', note: 'women /wɪmɪn/.' },
        { title: 'Tooth -> Teeth', english: 'Brush your teeth twice a day.', uzbek: 'Tishlaringizni kuniga ikki marta tozalang.', note: 'teeth.' }
      ],
      vocabulary: [
        { id: 'v10-1', word: 'Singular', phonetic: '/ˈsɪŋɡjələr/', partOfSpeech: 'noun/adj', meaningUz: 'Birlik son', definitionEn: 'Denoting or referring to just one person or thing.', exampleSentence: 'A singular noun takes "is".' },
        { id: 'v10-2', word: 'Plural', phonetic: '/ˈplʊərəl/', partOfSpeech: 'noun/adj', meaningUz: 'Ko\'plik son', definitionEn: 'Denoting more than one, or (in languages with dual number) more than two.', exampleSentence: 'Most plural nouns end in -s.' },
        { id: 'v10-3', word: 'Child', phonetic: '/tʃaɪld/', partOfSpeech: 'noun', meaningUz: 'Bola (birlik)', definitionEn: 'A young human being below the age of puberty.', exampleSentence: 'The child is laughing.' },
        { id: 'v10-4', word: 'Children', phonetic: '/ˈtʃɪldrən/', partOfSpeech: 'noun', meaningUz: 'Bolalar (ko\'plik)', definitionEn: 'Plural of child.', exampleSentence: 'The children are in the classroom.' },
        { id: 'v10-5', word: 'Person', phonetic: '/ˈpɜːsn/', partOfSpeech: 'noun', meaningUz: 'Shaxs, odam', definitionEn: 'A human being regarded as an individual.', exampleSentence: 'One person is waiting.' },
        { id: 'v10-6', word: 'People', phonetic: '/ˈpiːpl/', partOfSpeech: 'noun', meaningUz: 'Odamlar, xalq', definitionEn: 'Plural of person; human beings in general.', exampleSentence: 'Many people love music.' },
        { id: 'v10-7', word: 'Man', phonetic: '/mæn/', partOfSpeech: 'noun', meaningUz: 'Erkak (birlik)', definitionEn: 'An adult human male.', exampleSentence: 'A tall man walked in.' },
        { id: 'v10-8', word: 'Men', phonetic: '/men/', partOfSpeech: 'noun', meaningUz: 'Erkaklar (ko\'plik)', definitionEn: 'Plural of man.', exampleSentence: 'Five men work on the team.' },
        { id: 'v10-9', word: 'Woman', phonetic: '/ˈwʊmən/', partOfSpeech: 'noun', meaningUz: 'Ayol (birlik)', definitionEn: 'An adult human female.', exampleSentence: 'The woman is reading.' },
        { id: 'v10-10', word: 'Women', phonetic: '/ˈwɪmɪn/', partOfSpeech: 'noun', meaningUz: 'Ayollar (ko\'plik)', definitionEn: 'Plural of woman.', exampleSentence: 'Three women started the company.' },
        { id: 'v10-11', word: 'Foot', phonetic: '/fʊt/', partOfSpeech: 'noun', meaningUz: 'Oyoq (panjasi)', definitionEn: 'The lower extremity of the leg below the ankle.', exampleSentence: 'My left foot hurts.' },
        { id: 'v10-12', word: 'Feet', phonetic: '/fiːt/', partOfSpeech: 'noun', meaningUz: 'Oyoqlar (ko\'plik)', definitionEn: 'Plural of foot.', exampleSentence: 'Stand on both feet.' },
        { id: 'v10-13', word: 'Tooth', phonetic: '/tuːθ/', partOfSpeech: 'noun', meaningUz: 'Tish (birlik)', definitionEn: 'Each of a set of hard, bony enamel-coated structures in the jaws.', exampleSentence: 'A baby gets its first tooth.' },
        { id: 'v10-14', word: 'Teeth', phonetic: '/tiːθ/', partOfSpeech: 'noun', meaningUz: 'Tishlar (ko\'plik)', definitionEn: 'Plural of tooth.', exampleSentence: 'Healthy teeth need daily care.' },
        { id: 'v10-15', word: 'Box', phonetic: '/bɒks/', partOfSpeech: 'noun', meaningUz: 'Quti', definitionEn: 'A container with a flat base and sides, typically square or rectangular.', exampleSentence: 'Open the cardboard box.' },
        { id: 'v10-16', word: 'Boxes', phonetic: '/ˈbɒksɪz/', partOfSpeech: 'noun', meaningUz: 'Qutilar', definitionEn: 'Plural of box.', exampleSentence: 'Pack your books in these boxes.' },
        { id: 'v10-17', word: 'City', phonetic: '/ˈsɪti/', partOfSpeech: 'noun', meaningUz: 'Shahar', definitionEn: 'A large town.', exampleSentence: 'Bukhara is a historic city.' },
        { id: 'v10-18', word: 'Cities', phonetic: '/ˈsɪtiz/', partOfSpeech: 'noun', meaningUz: 'Shaharlar', definitionEn: 'Plural of city.', exampleSentence: 'Uzbekistan has many ancient cities.' },
        { id: 'v10-19', word: 'Watch', phonetic: '/wɒtʃ/', partOfSpeech: 'noun', meaningUz: 'Qo\'l soati', definitionEn: 'A small timepiece worn typically on a strap on one\'s wrist.', exampleSentence: 'My grandfather has an antique watch.' },
        { id: 'v10-20', word: 'Watches', phonetic: '/ˈwɒtʃɪz/', partOfSpeech: 'noun', meaningUz: 'Qo\'l soatlari', definitionEn: 'Plural of watch.', exampleSentence: 'These Swiss watches are precise.' }
      ],
      listeningActivity: {
        id: 'list-a1-10',
        title: 'Dialogue: Shopping for Classroom Supplies',
        audioScript: [
          { speaker: 'Customer', text: 'Hello! I need some supplies for my children.' },
          { speaker: 'Shopkeeper', text: 'Hello! How many notebooks do you need?' },
          { speaker: 'Customer', text: 'I need ten notebooks, five pens, and two boxes of colored pencils.' },
          { speaker: 'Shopkeeper', text: 'Certainly. Here are the notebooks and pens. And here are the two boxes.' },
          { speaker: 'Customer', text: 'Thank you! The children will be very happy.' }
        ],
        translationUz: 'Do\'konda o\'quv qurollarini ko\'plik sonlarda xarid qilish.',
        questions: [
          { id: 'lq10-1', question: 'How many boxes does the customer buy?', options: ['One box', 'Two boxes', 'Five boxes', 'Ten boxes'], correctIndex: 1, explanation: '"two boxes of colored pencils".' },
          { id: 'lq10-2', question: 'What word is used to describe the customer\'s kids?', options: ['Childs', 'Children', 'Persons', 'Boys only'], correctIndex: 1, explanation: 'Dialogda: "supplies for my children".' }
        ]
      },
      readingActivity: {
        id: 'read-a1-10',
        title: 'Life in Big Cities Around the World',
        level: 'A1',
        wordCount: 125,
        passage: `Modern cities are centers of activity and culture. Millions of people live and work in these bustling urban areas. Every morning, men and women travel to their offices by buses, trains, and subways. 

In public parks, you can see happy children playing games while their parents read books on wooden benches. Street markets sell fresh fruits, vegetables, and hot pastries in colorful boxes. Life in big cities moves fast, but the diversity of people and ideas makes each day memorable and full of discovery.`,
        uzbekTranslation: `Zamonaviy shaharlar faoliyat va madaniyat markazlaridir. Millionlab odamlar ushbu gavjum shahar hududlarida yashaydilar va ishlaydilar. Har kuni ertalab erkaklar va ayollar avtobuslar, poyezdlar va metrolar orqali o'z idoralariga yo'l oladilar.

Jamoat bog'larida siz yog'och o'rindiqlarda kitob o'qiyotgan ota-onalari yonida baxtiyor bolalarning o'yin o'ynayotganini ko'rishingiz mumkin. Ko'cha bozorlarida rang-barang qutilarda yangi mevalar, sabzavotlar va issiq pishiriqlar sotiladi. Katta shaharlarda hayot tez o'tadi, ammo odamlar va g'oyalarning xilma-xilligi har bir kunni unutilmas va yangiliklarga boy qiladi.`,
        footnotes: [
          { term: 'bustling', definition: 'gavjum, qaynagan' },
          { term: 'benches', definition: 'o\'rindiqlar (bench so\'zining ko\'pligi)' }
        ],
        questions: [
          { id: 'rq10-1', question: 'What is the plural of "bench" in the text?', options: ['Benchs', 'Benches', 'Benchi', 'Benchoes'], correctIndex: 1, explanation: 'Matnda: "wooden benches".' },
          { id: 'rq10-2', question: 'Which irregular plurals appear in the text?', options: ['Men, women, children, people', 'Mans, womans, childs', 'Citys, boxs', 'Buss, traines'], correctIndex: 0, explanation: 'Men, women, children, people — barchasi matnda bor.' }
        ],
        trueFalseQuestions: [
          { question: '"Buses" is the correct plural of "bus".', isTrue: true, explanation: 'Bus -> buses.' },
          { question: 'The plural of "person" is "persons" in standard everyday English.', isTrue: false, explanation: 'Kundalik tilda "people" deyiladi.' }
        ]
      },
      speakingTask: {
        id: 'sp-a1-10',
        topic: 'Singular to Plural Rapid-Fire Challenge',
        prompt: 'Mikrofonni yoqing va quyidagi 5 ta otning ko\'pligini to\'liq gapda ayting:\n1. One book -> ...\n2. One child -> ...\n3. One person -> ...\n4. One city -> ...\n5. One box -> ...',
        prepTimeSeconds: 20,
        speakTimeSeconds: 60,
        criteria: [
          'Irregular plurals (children, people) ni to\'g\'ri talaffuz qilish',
          '-es qo\'shimchasini /ɪz/ deb talaffuz qilish (boxes /ˈbɒksɪz/)',
          'Raqamlar bilan moslashtirish'
        ],
        sampleAnswerText: 'One book -> two books. One child -> three children. One person -> many people. One city -> five cities. One box -> ten boxes.'
      },
      writingTask: {
        id: 'w-a1-10',
        title: 'Plural Form Transformation Table',
        prompt: 'Berilgan otlarning ko\'plik shaklini yozing va har biriga bittadan qisqa gap tuzing:\n1. baby -> ...\n2. woman -> ...\n3. watch -> ...\n4. tooth -> ...\n5. life -> ...',
        minWords: 25,
        maxWords: 80,
        sampleAnswer: '1. baby -> babies (The babies are sleeping peacefully.)\n2. woman -> women (Three women work in the clinic.)\n3. watch -> watches (These watches are expensive.)\n4. tooth -> teeth (Brush your teeth daily.)\n5. life -> lives (Doctors save human lives.)',
        rubric: {
          taskAchievement: 'Barcha 5 ta ko\'plik to\'g\'ri yozilgan va gap tuzilgan',
          coherence: 'Raqamlangan toza format',
          lexicalResource: '-ies, -es, -ves va irregular qoidalar to\'liq to\'g\'ri',
          grammaticalAccuracy: 'To\'g\'ri gap tuzilishi'
        }
      },
      interactiveExercises: [
        { id: 'ex10-1', type: 'multiple_choice', prompt: 'What is the plural of "city"?', options: ['Citys', 'Cities', 'Cityes', 'Cites'], correctAnswer: 1, explanation: 'Undosh + y -> cities.' },
        { id: 'ex10-2', type: 'multiple_choice', prompt: 'What is the plural of "child"?', options: ['Childs', 'Children', 'Childrens', 'Childes'], correctAnswer: 1, explanation: 'Child -> children.' },
        { id: 'ex10-3', type: 'multiple_choice', prompt: 'What is the plural of "box"?', options: ['Boxs', 'Boxes', 'Boxen', 'Boxies'], correctAnswer: 1, explanation: '-x bilan tugagan otlarga -es qo\'shiladi.' },
        { id: 'ex10-4', type: 'multiple_choice', prompt: 'What is the plural of "man"?', options: ['Mans', 'Men', 'Mens', 'Manes'], correctAnswer: 1, explanation: 'Man -> men.' },
        { id: 'ex10-5', type: 'fill_blank', prompt: 'Type the plural of "bus":', correctAnswer: 'buses', explanation: 'Bus -> buses.' },
        { id: 'ex10-6', type: 'fill_blank', prompt: 'Type the plural of "person":', correctAnswer: 'people', explanation: 'Person -> people.' },
        { id: 'ex10-7', type: 'true_false', prompt: 'True or False: The plural of "foot" is "feets".', correctAnswer: false, explanation: 'Foot ning ko\'pligi "feet" ("s" siz).' },
        { id: 'ex10-8', type: 'true_false', prompt: 'True or False: "Boy" becomes "boys", not "boies".', correctAnswer: true, explanation: 'Unli + y shunchaki -s oladi: boys.' },
        { id: 'ex10-9', type: 'matching', prompt: 'Match singular with plural:', matchingPairs: [{ left: 'tooth', right: 'teeth' }, { left: 'woman', right: 'women' }, { left: 'knife', right: 'knives' }], correctAnswer: true, explanation: 'To\'g\'ri ko\'plik juftliklari.' },
        { id: 'ex10-10', type: 'correct_mistake', prompt: 'Fix mistake: "Three childs are playing."', options: ['Three children are playing.', 'Three children is playing.', 'Three child are playing.', 'Three childrens are playing.'], correctAnswer: 0, explanation: '"Three children are playing" to\'g\'ri.' },
        { id: 'ex10-11', type: 'sentence_building', prompt: 'Order words:', words: ['are', 'happy.', 'The', 'children'], correctAnswer: 'The children are happy.', explanation: 'The children are happy.' },
        { id: 'ex10-12', type: 'translation', prompt: '"Bu qutilar juda og\'ir" jumlasining tarjimasi:', options: ['These boxes are very heavy.', 'This box are very heavy.', 'These boxs are very heavy.', 'These boxes is very heavy.'], correctAnswer: 0, explanation: '"These boxes are very heavy" to\'g\'ri.' },
        { id: 'ex10-13', type: 'word_ordering', prompt: 'Order words:', words: ['Many', 'live', 'in', 'people', 'Tashkent.'], correctAnswer: 'Many people live in Tashkent.', explanation: 'Many people live in Tashkent.' },
        { id: 'ex10-14', type: 'multiple_choice', prompt: 'What is the plural of "leaf"?', options: ['Leafs', 'Leaves', 'Leafes', 'Leave'], correctAnswer: 1, explanation: 'Leaf -> leaves (-ves).' },
        { id: 'ex10-15', type: 'complete_dialogue', prompt: 'A: "How many students are there?" — B: "There are twenty ___ in the hall."', options: ['students', 'student', 'studentes', 'a student'], correctAnswer: 0, explanation: 'Twenty students (ko\'plik).' }
      ],
      gamification: {
        xp: 140,
        badgeName: 'Plural Virtuoso',
        badgeIcon: '📚',
        achievementDescription: 'Muntazam va noto\'g\'ri ko\'plik shakllarini mukammal o\'zlashtirdi!'
      },
      finalQuiz: {
        id: 'qz-a1-10',
        title: 'Lesson 10 Mastery Quiz: Singular & Plural Nouns',
        passingScore: 80,
        questions: [
          { id: 'q10-1', type: 'single', prompt: 'What is the plural of "woman"?', options: ['Womans', 'Women', 'Womens', 'Womanes'], correctAnswer: 1, points: 10, explanation: 'Woman -> women.' },
          { id: 'q10-2', type: 'single', prompt: 'What is the plural of "watch"?', options: ['Watchs', 'Watches', 'Watchies', 'Watchen'], correctAnswer: 1, points: 10, explanation: 'Watch -> watches.' },
          { id: 'q10-3', type: 'single', prompt: 'What is the plural of "tooth"?', options: ['Tooths', 'Teeth', 'Teeths', 'Toothes'], correctAnswer: 1, points: 10, explanation: 'Tooth -> teeth.' },
          { id: 'q10-4', type: 'single', prompt: 'What is the plural of "baby"?', options: ['Babys', 'Babies', 'Babyes', 'Babi'], correctAnswer: 1, points: 10, explanation: 'Baby -> babies.' },
          { id: 'q10-5', type: 'fill_blank', prompt: 'Type the plural of "child":', correctAnswer: 'children', points: 10, explanation: 'Child -> children.' },
          { id: 'q10-6', type: 'single', prompt: 'Which sentence is grammatically correct?', options: ['The people is friendly.', 'The people are friendly.', 'The peoples is friendly.', 'The persons is friendly.'], correctAnswer: 1, points: 10, explanation: 'People ko\'plik -> The people are friendly.' },
          { id: 'q10-7', type: 'single', prompt: 'What is the plural of "key"?', options: ['Keys', 'Keies', 'Keyes', 'Keyz'], correctAnswer: 0, points: 10, explanation: 'Unli + y bo\'lgani uchun: keys.' },
          { id: 'q10-8', type: 'single', prompt: 'What is the plural of "knife"?', options: ['Knifes', 'Knives', 'Knifis', 'Knivs'], correctAnswer: 1, points: 10, explanation: 'Knife -> knives.' },
          { id: 'q10-9', type: 'fill_blank', prompt: 'Complete: "One person, two ___."', correctAnswer: 'people', points: 10, explanation: 'Two people.' },
          { id: 'q10-10', type: 'single', prompt: 'Which word ends in -es in the plural?', options: ['Book', 'Dog', 'Fox', 'Car'], correctAnswer: 2, points: 10, explanation: 'Fox -> foxes.' }
        ]
      },
      homework: {
        id: 'hw-a1-10',
        title: 'Singular to Plural Inventory Homework',
        instructions: '1. Xonangizdagi 5 ta narsani birlik va ko\'plik shaklini yozing (1 pen -> 3 pens, 1 box -> 2 boxes).\n2. 4 ta noto\'g\'ri ko\'plik shakli (men, women, children, people) bilan to\'liq gap tuzing.\n3. Ushbu gaplarni audio qilib yozib tizimga yuklang.',
        dueDateOffsetDays: 3,
        tasks: [
          'Inventory 5 objects in singular and plural',
          'Write 4 sentences with irregular plural nouns',
          'Record and upload audio pronunciation'
        ],
        allowFileUpload: true,
        allowAudioUpload: true
      }
    },

    // LESSON 11: This, That, These, Those
    {
      id: 'les-a1-11',
      order: 11,
      moduleId: 'mod-a1-3',
      moduleTitle: 'MODUL 3. MY WORLD',
      level: 'A1',
      title: '11. This, That, These, Those (Ko\'rsatish Olmoshlari)',
      description: 'Yaqindagi va uzoqdagi narsalarni ko\'rsatish (Demonstrative Pronouns): This (bu) / That (anavi) va These (bular) / Those (anavilar). Fe\'l moslashuvi (is vs are).',
      objectives: [
        'Masofa (yaqin/uzoq) va son (birlik/ko\'plik) kesishuvini to\'liq tushunish',
        'This / That bilan "is", These / Those bilan "are" ishlatilishini bilish',
        'Do\'konda xarid qilayotganda narsalarni ko\'rsatib narxini so\'rash ("How much is this?", "How much are those?")',
        'Telefon orqali gaplashganda "This is Akmal" deb o\'zini tanishtirish'
      ],
      learningOutcomes: [
        'Qo\'lingizdagi narsa bilan uzoqdagi narsani erkin ko\'rsatib ayta olasiz',
        'Do\'kon va restoranlarda xohlagan mahsulotingizni adashmay tanlaysiz',
        '"This" va "These" talaffuz farqini (/ðɪs/ vs /ðiːz/) to\'g\'ri chiqarasiz'
      ],
      estimatedMinutes: 45,
      videoLesson: {
        title: 'Demonstratives: This, That, These, and Those Explained with Real Examples',
        videoUrl: 'https://www.youtube.com/embed/SWp_b_xK5gI',
        durationMinutes: 8,
        explanationUz: 'Ushbu videoda masofa va son: qo\'lda turgan narsa (This), uzoqdagi narsa (That), yaqindagi ko\'plik (These) va uzoqdagi ko\'plik (Those) ko\'rgazmali tushuntiriladi.',
        transcriptEn: 'Hello! Use THIS for one thing near you: "This is my pen." Use THAT for one thing far away: "That is a plane." Use THESE for many things near: "These are my keys." Use THOSE for many things far away: "Those are mountains."',
        subtitlesEn: 'This (near 1), That (far 1), These (near 2+), Those (far 2+).',
        questions: [
          { id: 'vq11-1', question: 'Which word is used for plural items far away?', options: ['This', 'That', 'These', 'Those'], correctIndex: 3, explanation: 'Uzoqdagi ko\'plik narsalar uchun "Those" ishlatiladi.' },
          { id: 'vq11-2', question: 'Which verb pairs with "These"?', options: ['is', 'are', 'am', 'be'], correctIndex: 1, explanation: 'These ko\'plik bo\'lgani uchun "are" bilan keladi.' }
        ]
      },
      detailedTheory: {
        summaryUz: 'Ko\'rsatish olmoshlari (Demonstratives) gapiruvchining narsadan qanchalik uzoqda yoki yaqinda ekanligini, shuningdek narsa bitta yoki ko\'pligini bildiradi.',
        rules: [
          {
            title: '1. To\'rtta Ko\'rsatish Olmoshi Matritsasi',
            rule: 'Yaqin (Near) vs Uzoq (Far) & Birlik (Singular) vs Ko\'plik (Plural)',
            formula: 'Yaqin + Birlik: THIS (bu) + is\nUzoq + Birlik: THAT (anavi) + is\nYaqin + Ko\'plik: THESE (bular) + are\nUzoq + Ko\'plik: THOSE (anavilar) + are',
            explanationUz: 'Talaffuzga diqqat qiling: "This" qisqa /ðɪs/ bilan tugaydi; "These" esa cho\'ziq va jarangli /ðiːz/ bilan yangraydi.'
          },
          {
            title: '2. Do\'konda Xarid Qilishda Ishlatilishi',
            rule: '"How much is this?" vs "How much are those?"',
            formula: 'Birlik narx: How much is this / that? | Ko\'plik narx: How much are these / those?',
            explanationUz: 'Sotuvchiga narsani ko\'rsatishda eng qulay va keng tarqalgan iboradir.'
          }
        ]
      },
      explanation: `Ko'rsatish olmoshlari jadvali:
| | Yaqin (Near) | Uzoq (Far) |
|---|---|---|
| **Birlik (Singular)** | **This** (bu) + is | **That** (anavi) + is |
| **Ko'plik (Plural)** | **These** (bular) + are | **Those** (anavilar) + are |

**Misollar:**
- **This** is my phone. (Mana bu mening telefonim — qo'limda)
- **That** is a high mountain. (Anavi baland tog' — uzoqda)
- **These** are my keys. (Mana bular mening kalitlarim — yaqinda)
- **Those** are birds in the sky. (Anavilar osmondagi qushlar — uzoqda)`,
      grammarRules: [
        {
          rule: 'Ko\'rsatish olmoshlari ot bilan birga',
          formula: 'This/That + Singular noun | These/Those + Plural noun',
          explanationUz: 'Demonstratives bevosita ot oldidan sifat kabi ham kelishi mumkin: "this book", "those shoes".',
          examples: [
            { english: 'This book is very interesting.', uzbek: 'Bu kitob juda qiziqarli.' },
            { english: 'Those shoes are comfortable.', uzbek: 'Anavi poyabzallar qulay.' }
          ]
        }
      ],
      examples: [
        { title: 'This (yaqin birlik)', english: 'This is my new laptop.', uzbek: 'Bu mening yangi noutbukim.', note: 'Yaqinda, birlikda.' },
        { title: 'That (uzoq birlik)', english: 'That is my university building over there.', uzbek: 'Anavi yerdagi mening universitetim binosi.', note: 'Uzoqda, birlikda.' },
        { title: 'These (yaqin ko\'plik)', english: 'These are fresh apples from our garden.', uzbek: 'Bular bog\'imizdan uzilgan yangi olmalar.', note: 'Yaqinda, ko\'plikda.' },
        { title: 'Those (uzoq ko\'plik)', english: 'Those cars across the street are very fast.', uzbek: 'Ko\'chaning narigi tomonidagi anavi mashinalar juda tez.', note: 'Uzoqda, ko\'plikda.' },
        { title: 'Do\'konda birlik narx', english: 'How much is this shirt? — It is twenty dollars.', uzbek: 'Bu ko\'ylak qancha? — Yigirma dollar.', note: 'How much is this?' },
        { title: 'Do\'konda ko\'plik narx', english: 'How much are those shoes? — They are fifty dollars.', uzbek: 'Anavi poyabzallar qancha? — Ellik dollar.', note: 'How much are those?' },
        { title: 'Telefonda o\'zini tanishtirish', english: 'Hello, this is Jasur speaking.', uzbek: 'Salom, bu Jasur (gapiryapman).', note: 'Telefonda "I am Jasur" emas, "This is Jasur" deyiladi.' },
        { title: 'Tanishtirishda', english: 'Dilnoza, this is my friend Karim.', uzbek: 'Dilnoza, bu mening do\'stim Karim.', note: 'Tanishuvda This is.' },
        { title: 'This book vs That book', english: 'This book is in English, but that book is in Uzbek.', uzbek: 'Bu kitob inglizcha, anavi kitob esa o\'zbekcha.', note: 'Yaqin va uzoq qiyosi.' },
        { title: 'Those people', english: 'Who are those people over there? — They are tourists.', uzbek: 'Anavi yerdagi odamlar kim? — Ular sayyohlar.', note: 'Those people.' }
      ],
      vocabulary: [
        { id: 'v11-1', word: 'This', phonetic: '/ðɪs/', partOfSpeech: 'pronoun/determiner', meaningUz: 'Bu (yaqindagi birlik)', definitionEn: 'Used to identify a specific person or thing close at hand.', exampleSentence: 'This is my favorite book.' },
        { id: 'v11-2', word: 'That', phonetic: '/ðæt/', partOfSpeech: 'pronoun/determiner', meaningUz: 'Anavi, u (uzoqdagi birlik)', definitionEn: 'Used to identify a specific person or thing observed or at a distance.', exampleSentence: 'That is a beautiful painting.' },
        { id: 'v11-3', word: 'These', phonetic: '/ðiːz/', partOfSpeech: 'pronoun/determiner', meaningUz: 'Bular (yaqindagi ko\'plik)', definitionEn: 'Plural of this; referring to things close by.', exampleSentence: 'These are my documents.' },
        { id: 'v11-4', word: 'Those', phonetic: '/ðəʊz/', partOfSpeech: 'pronoun/determiner', meaningUz: 'Anavilar (uzoqdagi ko\'plik)', definitionEn: 'Plural of that; referring to things at a distance.', exampleSentence: 'Those are beautiful flowers.' },
        { id: 'v11-5', word: 'Near', phonetic: '/nɪər/', partOfSpeech: 'preposition/adjective', meaningUz: 'Yaqin, yaqinida', definitionEn: 'At or to a short distance away.', exampleSentence: 'The bank is near my house.' },
        { id: 'v11-6', word: 'Far', phonetic: '/fɑːr/', partOfSpeech: 'adverb/adjective', meaningUz: 'Uzoq, yiroq', definitionEn: 'At, to, or by a great distance.', exampleSentence: 'The airport is far from here.' },
        { id: 'v11-7', word: 'Over there', phonetic: '/ˈəʊvə ðeər/', partOfSpeech: 'phrase', meaningUz: 'Anavi yerda, u yerda', definitionEn: 'In or at that place; yonder.', exampleSentence: 'Look at the statue over there.' },
        { id: 'v11-8', word: 'Here', phonetic: '/hɪər/', partOfSpeech: 'adverb', meaningUz: 'Bu yerda, shu yerda', definitionEn: 'In, at, or to this place or position.', exampleSentence: 'Your keys are right here.' },
        { id: 'v11-9', word: 'There', phonetic: '/ðeər/', partOfSpeech: 'adverb', meaningUz: 'U yerda, o\'sha yerda', definitionEn: 'In, at, or to that place or position.', exampleSentence: 'Sit over there.' },
        { id: 'v11-10', word: 'Shirt', phonetic: '/ʃɜːt/', partOfSpeech: 'noun', meaningUz: 'Ko\'ylak (erkaklar/ayollar)', definitionEn: 'A garment for the upper body made of cotton or a similar fabric.', exampleSentence: 'This shirt is very comfortable.' },
        { id: 'v11-11', word: 'Shoes', phonetic: '/ʃuːz/', partOfSpeech: 'noun (plural)', meaningUz: 'Poyabzal, tuflilar', definitionEn: 'A pair of coverings for the foot.', exampleSentence: 'Those shoes are black.' },
        { id: 'v11-12', word: 'Key', phonetic: '/kiː/', partOfSpeech: 'noun', meaningUz: 'Kalit', definitionEn: 'A small piece of shaped metal with incisions cut to fit a lock.', exampleSentence: 'This is my room key.' },
        { id: 'v11-13', word: 'Keys', phonetic: '/kiːz/', partOfSpeech: 'noun (plural)', meaningUz: 'Kalitlar', definitionEn: 'Plural of key.', exampleSentence: 'These are the car keys.' },
        { id: 'v11-14', word: 'Bag', phonetic: '/bæɡ/', partOfSpeech: 'noun', meaningUz: 'Sumka', definitionEn: 'A container of flexible material with an opening at the top.', exampleSentence: 'Whose bag is this?' },
        { id: 'v11-15', word: 'Glasses', phonetic: '/ˈɡlɑːsɪz/', partOfSpeech: 'noun (plural)', meaningUz: 'Ko\'zoynak', definitionEn: 'A pair of lenses set in a frame worn on the face to aid sight.', exampleSentence: 'These glasses are for reading.' },
        { id: 'v11-16', word: 'Watch', phonetic: '/wɒtʃ/', partOfSpeech: 'noun', meaningUz: 'Qo\'l soati', definitionEn: 'A small timepiece worn on the wrist.', exampleSentence: 'Is that watch expensive?' },
        { id: 'v11-17', word: 'Camera', phonetic: '/ˈkæmrə/', partOfSpeech: 'noun', meaningUz: 'Fotoapparat, kamera', definitionEn: 'A device for recording visual images.', exampleSentence: 'This camera takes sharp photos.' },
        { id: 'v11-18', word: 'Picture', phonetic: '/ˈpɪktʃər/', partOfSpeech: 'noun', meaningUz: 'Surat, rasm', definitionEn: 'A painting or drawing.', exampleSentence: 'Look at that picture on the wall.' },
        { id: 'v11-19', word: 'Flower', phonetic: '/ˈflaʊər/', partOfSpeech: 'noun', meaningUz: 'Gul', definitionEn: 'The seed-bearing part of a plant, consisting of reproductive organs.', exampleSentence: 'This flower smells sweet.' },
        { id: 'v11-20', word: 'Flowers', phonetic: '/ˈflaʊəz/', partOfSpeech: 'noun (plural)', meaningUz: 'Gullar', definitionEn: 'Plural of flower.', exampleSentence: 'Those flowers are red roses.' }
      ],
      listeningActivity: {
        id: 'list-a1-11',
        title: 'Dialogue: At a Souvenir Shop in Samarkand',
        audioScript: [
          { speaker: 'Tourist', text: 'Excuse me! How much is this ceramic plate here?' },
          { speaker: 'Shopkeeper', text: 'This plate is fifteen dollars. It is handmade.' },
          { speaker: 'Tourist', text: 'It is beautiful! And what about those silk scarves on the top shelf?' },
          { speaker: 'Shopkeeper', text: 'Those scarves are thirty dollars each.' },
          { speaker: 'Tourist', text: 'Great! I will take this plate and one of those scarves.' }
        ],
        translationUz: 'Esdalik sovg\'alari do\'konida This va Those orqali narxlarni so\'rash.',
        questions: [
          { id: 'lq11-1', question: 'How much is the ceramic plate close to the tourist?', options: ['Fifteen dollars', 'Thirty dollars', 'Fifty dollars', 'Ten dollars'], correctIndex: 0, explanation: '"This plate is fifteen dollars".' },
          { id: 'lq11-2', question: 'Where are the silk scarves located?', options: ['In the bag', 'On the floor', 'On the top shelf far away', 'Outside'], correctIndex: 2, explanation: '"on the top shelf" (those scarves).' }
        ]
      },
      readingActivity: {
        id: 'read-a1-11',
        title: 'A Guided Tour in the National Museum',
        level: 'A1',
        wordCount: 125,
        passage: `Welcome to the National History Museum! Please gather around. 

Look at this display case right in front of us. This is an ancient gold coin from the Great Silk Road. It is more than a thousand years old. Now look over there, on that distant wall. That is a giant map showing the ancient trade routes across Central Asia. 

Down the corridor, you can see several glass cabinets. These are traditional ceramics crafted in Rishtan, and those ancient swords behind the glass belonged to historic warriors. Please feel free to ask questions as we explore these fascinating exhibits together.`,
        uzbekTranslation: `Milliy Tarix Muzeyiga xush kelibsiz! Iltimos, yaqinroq to'planishib oling.

To'g'ri oldimizdagi mana bu vitrinaga qarang. Bu Buyuk Ipak Yo'liga oid qadimiy oltin tangadir. U ming yildan ko'proq yoshga ega. Endi anavi uzoqdagi devorga qarang. Anavi — Markaziy Osiyo bo'ylab qadimiy savdo yo'llarini ko'rsatuvchi ulkan xaritadir.

Yo'lak bo'ylab siz bir nechta shisha shkaflarni ko'rishingiz mumkin. Bular Rishtonda yasalgan an'anaviy kulolchilik buyumlaridir, va shisha ortidagi anavi qadimiy qilichlar tarixiy jangchilarga tegishli bo'lgan. Biz ushbu qiziqarli eksponatlarni birgalikda o'rganar ekanmiz, bemalol savollaringizni berishingiz mumkin.`,
        footnotes: [
          { term: 'display case', definition: 'vitrina, ko\'rgazma qutisi' },
          { term: 'ancient', definition: 'qadimiy' }
        ],
        questions: [
          { id: 'rq11-1', question: 'What is in the display case close to the visitors?', options: ['A gold coin (This)', 'A sword (That)', 'A map', 'A carpet'], correctIndex: 0, explanation: 'Yaqindagi vitrinada: "This is an ancient gold coin".' },
          { id: 'rq11-2', question: 'Where is the giant map?', options: ['In the pocket', 'On that distant wall', 'On the floor', 'Outside'], correctIndex: 1, explanation: 'Uzoqdagi devorda: "on that distant wall. That is a giant map".' }
        ],
        trueFalseQuestions: [
          { question: '"These" is used for the traditional ceramics nearby.', isTrue: true, explanation: 'Matnda: "These are traditional ceramics".' },
          { question: '"Those" is used for items right in the guide\'s hand.', isTrue: false, explanation: 'Uzoqdagi qilichlar uchun "those" ishlatilgan.' }
        ]
      },
      speakingTask: {
        id: 'sp-a1-11',
        topic: 'Demonstratives Distance Presentation',
        prompt: 'Mikrofonni yoqing va xonangizdagi narsalarni ko\'rsatib gapiring:\n1. Qo\'lingizdagi narsa: "This is my..."\n2. Xonaning narigi burchagidagi narsa: "That is a..."\n3. Stolingizdagi bir nechta narsa: "These are my..."\n4. Derazadan tashqaridagi narsalar: "Those are..."',
        prepTimeSeconds: 30,
        speakTimeSeconds: 60,
        criteria: [
          'This va These talaffuzini to\'g\'ri farqlash',
          'That va Those ni uzoq narsalarga to\'g\'ri qo\'llash',
          'Is va Are fe\'llarini to\'g\'ri moslashtirish'
        ],
        sampleAnswerText: 'This is my notebook in my hand. That is the clock on the distant wall. These are my study pens on the desk. Those are green trees outside the window.'
      },
      writingTask: {
        id: 'w-a1-11',
        title: 'Demonstratives Substitution & Dialogue Writing',
        prompt: 'Quyidagi 4 ta vazifani yozma bajaring:\n1. "___ is my phone." (Yaqindagi bitta narsa - This/That)\n2. "___ are my friends over there." (Uzoqdagi ko\'plik - These/Those)\n3. "How much is (this/these) watch?" to\'g\'risini tanlang va to\'liq gap qilib yozing.\n4. Do\'kondagi xarid haqida This va Those qatnashgan 4 qatorli dialog yozing.',
        minWords: 30,
        maxWords: 80,
        sampleAnswer: '1. This is my phone.\n2. Those are my friends over there.\n3. How much is this watch?\n4. Dialogue:\nA: Excuse me, how much is this bag?\nB: This bag is $20.\nA: And how much are those shoes over there?\nB: Those shoes are $45.',
        rubric: {
          taskAchievement: 'Barcha 4 ta savol to\'liq bajarilgan',
          coherence: 'Dialog formati toza',
          lexicalResource: 'This, That, These, Those to\'g\'ri ishlatilgan',
          grammaticalAccuracy: 'is/are fe\'llari xatosiz'
        }
      },
      interactiveExercises: [
        { id: 'ex11-1', type: 'multiple_choice', prompt: 'Choose word for ONE object NEAR you:', options: ['This', 'That', 'These', 'Those'], correctAnswer: 0, explanation: 'This — yaqindagi bitta narsa.' },
        { id: 'ex11-2', type: 'multiple_choice', prompt: 'Choose word for MULTIPLE objects FAR away:', options: ['This', 'That', 'These', 'Those'], correctAnswer: 3, explanation: 'Those — uzoqdagi ko\'p narsalar.' },
        { id: 'ex11-3', type: 'multiple_choice', prompt: 'Choose correct verb: "These ___ my glasses."', options: ['is', 'are', 'am', 'be'], correctAnswer: 1, explanation: 'These ko\'plik -> These are.' },
        { id: 'ex11-4', type: 'multiple_choice', prompt: 'Choose correct verb: "That ___ a high tower."', options: ['is', 'are', 'am', 'be'], correctAnswer: 0, explanation: 'That birlik -> That is.' },
        { id: 'ex11-5', type: 'fill_blank', prompt: 'Type "This" or "These": "___ are my keys in my hand."', correctAnswer: 'These', explanation: 'Keys ko\'plik -> These.' },
        { id: 'ex11-6', type: 'fill_blank', prompt: 'Type "That" or "Those": "Look at ___ bird in the tree far away!"', correctAnswer: 'That', explanation: 'Bitta qush uzoqda -> That.' },
        { id: 'ex11-7', type: 'true_false', prompt: 'True or False: "This" is pronounced with a long /iː/ like "meet".', correctAnswer: false, explanation: '"This" qisqa /ɪ/ bilan aytiladi, "These" esa cho\'ziq /iː/ bilan.' },
        { id: 'ex11-8', type: 'true_false', prompt: 'True or False: On the telephone, you say "This is [Name]".', correctAnswer: true, explanation: 'Telefonda o\'zini tanishtirish: "This is [Name]".' },
        { id: 'ex11-9', type: 'matching', prompt: 'Match pronoun with distance and number:', matchingPairs: [{ left: 'This', right: 'Near + Singular' }, { left: 'That', right: 'Far + Singular' }, { left: 'These', right: 'Near + Plural' }, { left: 'Those', right: 'Far + Plural' }], correctAnswer: true, explanation: 'Demonstratives matritsasi.' },
        { id: 'ex11-10', type: 'correct_mistake', prompt: 'Fix mistake: "These book is very good."', options: ['This book is very good.', 'These books are very good.', 'Those book is very good.', 'That books are very good.'], correctAnswer: 0, explanation: 'Birlikdagi book bilan "This" yoki "That" keladi.' },
        { id: 'ex11-11', type: 'sentence_building', prompt: 'Order words:', words: ['much', 'shoes?', 'are', 'How', 'those'], correctAnswer: 'How much are those shoes?', explanation: 'How much are those shoes?' },
        { id: 'ex11-12', type: 'translation', prompt: '"Anavi mening yangi mashinam" jumlasining tarjimasi:', options: ['That is my new car.', 'This is my new car.', 'Those is my new car.', 'These is my new car.'], correctAnswer: 0, explanation: 'That is my new car.' },
        { id: 'ex11-13', type: 'word_ordering', prompt: 'Order words:', words: ['are', 'my', 'These', 'friends.'], correctAnswer: 'These are my friends.', explanation: 'These are my friends.' },
        { id: 'ex11-14', type: 'multiple_choice', prompt: 'Choose correct: "Who is ___ man standing over there?"', options: ['this', 'that', 'these', 'those'], correctAnswer: 1, explanation: 'Uzoqdagi bitta kishi: "that man".' },
        { id: 'ex11-15', type: 'complete_dialogue', prompt: 'A: "How much is this pen?" — B: "___"', options: ['It is one dollar.', 'They are ten dollars.', 'I am fine.', 'Yes, it is.'], correctAnswer: 0, explanation: 'Birlik narsaning narxi: "It is one dollar."' }
      ],
      gamification: {
        xp: 130,
        badgeName: 'Spatial Pointing Master',
        badgeIcon: '👉',
        achievementDescription: 'Yaqin va uzoq masofadagi narsalarni xatosiz ko\'rsatishni o\'rgandi!'
      },
      finalQuiz: {
        id: 'qz-a1-11',
        title: 'Lesson 11 Mastery Quiz: This, That, These, Those',
        passingScore: 80,
        questions: [
          { id: 'q11-1', type: 'single', prompt: 'Which word refers to multiple things near the speaker?', options: ['This', 'That', 'These', 'Those'], correctAnswer: 2, points: 10, explanation: 'These.' },
          { id: 'q11-2', type: 'single', prompt: 'Which word refers to one thing far from the speaker?', options: ['This', 'That', 'These', 'Those'], correctAnswer: 1, points: 10, explanation: 'That.' },
          { id: 'q11-3', type: 'single', prompt: 'Complete: "___ are my favorite photos in my album here."', options: ['This', 'That', 'These', 'Those'], correctAnswer: 2, points: 10, explanation: 'These photos.' },
          { id: 'q11-4', type: 'single', prompt: 'Complete: "Look at ___ stars in the night sky!"', options: ['this', 'that', 'these', 'those'], correctAnswer: 3, points: 10, explanation: 'Those stars (osmonda uzoqda).' },
          { id: 'q11-5', type: 'fill_blank', prompt: 'Complete: "This ___ my passport." (is / are)', correctAnswer: 'is', points: 10, explanation: 'This is.' },
          { id: 'q11-6', type: 'single', prompt: 'Which sentence is grammatically correct?', options: ['Those car is red.', 'Those cars are red.', 'These car is red.', 'That cars are red.'], correctAnswer: 1, points: 10, explanation: 'Those cars are red.' },
          { id: 'q11-7', type: 'single', prompt: 'How do you identify yourself on the phone?', options: ['I am Jasur.', 'This is Jasur.', 'That is Jasur.', 'These is Jasur.'], correctAnswer: 1, points: 10, explanation: '"This is Jasur" xalqaro telefon odobi.' },
          { id: 'q11-8', type: 'single', prompt: 'Complete: "How much ___ these apples?"', options: ['is', 'are', 'am', 'be'], correctAnswer: 1, points: 10, explanation: 'How much are these apples?' },
          { id: 'q11-9', type: 'fill_blank', prompt: 'Complete: "Is ___ seat free over there?" (this / that)', correctAnswer: 'that', points: 10, explanation: 'Over there (uzoqda) bo\'lgani uchun: that.' },
          { id: 'q11-10', type: 'single', prompt: 'What is the plural of "This"?', options: ['That', 'These', 'Those', 'Them'], correctAnswer: 1, points: 10, explanation: 'This -> These.' }
        ]
      },
      homework: {
        id: 'hw-a1-11',
        title: 'Demonstratives In Situ Room Video/Audio Description',
        instructions: '1. Xonangizdagi 4 ta turli narsani This, That, These, Those orqali yozma tasvirlang.\n2. Do\'kondagi 4 ta xarid savoli va javobini yozing (How much is this...? How much are those...?).\n3. Barchasini talaffuz qilib, audio fayl sifatida yuklang.',
        dueDateOffsetDays: 3,
        tasks: [
          'Describe 4 room items using each demonstrative',
          'Write a 4-line shopping price inquiry dialogue',
          'Record and upload your audio'
        ],
        allowFileUpload: true,
        allowAudioUpload: true
      }
    },

    // LESSON 12: Possessive Adjectives
    {
      id: 'les-a1-12',
      order: 12,
      moduleId: 'mod-a1-3',
      moduleTitle: 'MODUL 3. MY WORLD',
      level: 'A1',
      title: '12. Possessive Adjectives (Egalik Olmoshlari)',
      description: 'Egalik olmoshlari (My, Your, His, Her, Its, Our, Their) va egalik qo\'shimchasi (\'s / apostrophe S). Shaxsiy buyumlar va munosabatlarni ifodalash.',
      objectives: [
        'Har bir kishilik olmoshiga mos egalik shaklini yod olish (I->My, You->Your, He->His, She->Her, It->Its, We->Our, They->Their)',
        'His (uning - erkak) va Her (uning - ayol) farqini to\'g\'ri qo\'llash',
        'Its (egalik) va It\'s (it is qisqartmasi) farqini aniq ajrata bilish',
        'Odam nomlariga \'s qo\'shib egalik yasashni o\'rganish (Akmal\'s car, my sister\'s house)'
      ],
      learningOutcomes: [
        'O\'z va boshqalarning buyumlariga egalikni erkin ifodalay olasiz',
        'His va Her ni hech qachon adashtirmaysiz',
        'Its vs It\'s imlo xatolaridan to\'liq xalos bo\'lasiz'
      ],
      estimatedMinutes: 50,
      videoLesson: {
        title: 'Possessive Adjectives in English: My, Your, His, Her, Its, Our, Their',
        videoUrl: 'https://www.youtube.com/embed/5U_7Kj0bYjA',
        durationMinutes: 9,
        explanationUz: 'Ushbu videoda egalik olmoshlari jadvali va kishilik olmoshlari bilan qiyosi tushunarli misollar bilan ko\'rsatiladi.',
        transcriptEn: 'Hello! Today we learn possessive adjectives. I have a book: it is MY book. You have a car: it is YOUR car. He has a dog: it is HIS dog. She has a cat: it is HER cat. The bird has a nest: it is ITS nest. We have a classroom: it is OUR classroom. They have a house: it is THEIR house.',
        subtitlesEn: 'My, Your, His, Her, Its, Our, Their. Possessive \'s.',
        questions: [
          { id: 'vq12-1', question: 'Which possessive adjective is used for a male owner?', options: ['Her', 'His', 'Its', 'Our'], correctIndex: 1, explanation: 'Erkak egasi uchun "His" ishlatiladi.' },
          { id: 'vq12-2', question: 'What is the difference between "Its" and "It\'s"?', options: ['No difference', '"Its" means belonging to it, "It\'s" means "it is"', '"Its" is plural', '"It\'s" is past tense'], correctIndex: 1, explanation: '"Its" bu egalik (uning), "It\'s" esa "it is" qisqartmasi.' }
        ]
      },
      detailedTheory: {
        summaryUz: 'Egalik olmoshlari (Possessive Adjectives) otning kimga tegishli ekanligini ko\'rsatadi va har doim otdan OLDIN keladi.',
        rules: [
          {
            title: '1. Kishilik va Egalik Olmoshlari Muvofiqligi',
            rule: 'Har bir ega uchun alohida egalik olmoshi mavjud:',
            formula: 'I -> My (mening)\nYou -> Your (sening/sizning)\nHe -> His (uning - erkak)\nShe -> Her (uning - ayol)\nIt -> Its (uning - jonsiz/hayvon)\nWe -> Our (bizning)\nThey -> Their (ularning)',
            explanationUz: 'O\'zbek tilida erkak va ayol uchun bir xil "uning" deyiladi, lekin ingliz tilida "his" (erkakka) va "her" (ayolga) qat\'iy ajratiladi!'
          },
          {
            title: '2. Apostrof S (\'s) Qoidasi',
            rule: 'Shaxs otlariga \'s qo\'shish orqali egalik yasaladi:',
            formula: 'Noun + \'s + Owned object: Akmal\'s phone, my mother\'s bag, the doctor\'s office',
            explanationUz: 'Agar ot ko\'plikda -s bilan tugagan bo\'lsa, faqat apostrof qo\'yiladi: "my parents\' house".'
          }
        ]
      },
      explanation: `Egalik olmoshlari ro'yxati:
- **My** name is Akmal. (Mening ismim Akmal.)
- **Your** English is getting better. (Sizning ingliz tilingiz yaxshilanmoqda.)
- **His** father is an architect. (Uning otasi me'mor.)
- **Her** sister lives in London. (Uning singlisi Londonda yashaydi.)
- The cat loves **its** warm bed. (Mushuk o'zining iliq to'shagini yaxshi ko'radi.)
- **Our** university has a great library. (Bizning universitetimiz katta kutubxonaga ega.)
- **Their** parents are hospitable. (Ularning ota-onalari mehmondo'st.)

**Apostrof \'s (Possessive \'s):**
- Jasur\'s brother (Jasurning akasi)
- The teacher\'s desk (O'qituvchining stoli)`,
      grammarRules: [
        {
          rule: 'Its vs It\'s farqi',
          formula: 'Its = egalik olmoshi (apostrofsiz) | It\'s = It is (apostrofli)',
          explanationUz: '"The dog wagged its tail" (apostrofsiz). "It\'s a sunny day" (apostrof bilan).',
          examples: [
            { english: 'The company changed its logo.', uzbek: 'Kompaniya o\'z logotipini o\'zgartirdi.' },
            { english: 'It\'s cold today.', uzbek: 'Bugun sovuq.' }
          ]
        }
      ],
      examples: [
        { title: 'My olmoshi', english: 'This is my favorite English textbook.', uzbek: 'Bu mening sevimli ingliz tili darsligim.', note: 'my textbook.' },
        { title: 'Your olmoshi', english: 'What is your telephone number?', uzbek: 'Sizning telefon raqamingiz qanday?', note: 'your number.' },
        { title: 'His olmoshi', english: 'Farrukh loves his job as an engineer.', uzbek: 'Farrux muhandislik kasbini yaxshi ko\'radi.', note: 'his job.' },
        { title: 'Her olmoshi', english: 'Malika lost her student identity card.', uzbek: 'Malika o\'z talabalik guvohnomasini yo\'qotib qo\'ydi.', note: 'her card.' },
        { title: 'Its olmoshi', english: 'The bird is in its nest.', uzbek: 'Qush o\'z inida.', note: 'its nest.' },
        { title: 'Our olmoshi', english: 'Our classroom is on the third floor.', uzbek: 'Bizning darsxonamiz uchinchi qavatda.', note: 'our classroom.' },
        { title: 'Their olmoshi', english: 'Their children attend the local school.', uzbek: 'Ularning bolalari mahalliy maktabga borishadi.', note: 'their children.' },
        { title: 'Apostrof \'s birlik', english: 'This is Akmal\'s new car.', uzbek: 'Bu Akmalning yangi mashinasi.', note: 'Akmal\'s.' },
        { title: 'Apostrof \'s kasb', english: 'The doctor\'s advice was very helpful.', uzbek: 'Shifokorning maslahati juda foydali bo\'ldi.', note: 'The doctor\'s.' },
        { title: 'Apostrof ko\'plikda', english: 'This is my parents\' house in Bukhara.', uzbek: 'Bu ota-onamning Buxorodagi uyi.', note: 'parents\' (s dan keyin apostrof).' }
      ],
      vocabulary: [
        { id: 'v12-1', word: 'My', phonetic: '/maɪ/', partOfSpeech: 'determiner', meaningUz: 'Mening', definitionEn: 'Belonging to or associated with the speaker.', exampleSentence: 'This is my family.' },
        { id: 'v12-2', word: 'Your', phonetic: '/jɔːr/', partOfSpeech: 'determiner', meaningUz: 'Sening, sizning', definitionEn: 'Belonging to or associated with the person being addressed.', exampleSentence: 'What is your name?' },
        { id: 'v12-3', word: 'His', phonetic: '/hɪz/', partOfSpeech: 'determiner', meaningUz: 'Uning (erkak)', definitionEn: 'Belonging to or associated with a male person.', exampleSentence: 'His father is a doctor.' },
        { id: 'v12-4', word: 'Her', phonetic: '/hɜːr/', partOfSpeech: 'determiner', meaningUz: 'Uning (ayol)', definitionEn: 'Belonging to or associated with a female person.', exampleSentence: 'Her mother is kind.' },
        { id: 'v12-5', word: 'Its', phonetic: '/ɪts/', partOfSpeech: 'determiner', meaningUz: 'Uning (narsa/hayvon)', definitionEn: 'Belonging to or associated with an object or animal.', exampleSentence: 'The cat licked its paws.' },
        { id: 'v12-6', word: 'Our', phonetic: '/ˈaʊər/', partOfSpeech: 'determiner', meaningUz: 'Bizning', definitionEn: 'Belonging to or associated with the speaker and one or more other people.', exampleSentence: 'Our school is modern.' },
        { id: 'v12-7', word: 'Their', phonetic: '/ðeər/', partOfSpeech: 'determiner', meaningUz: 'Ularning', definitionEn: 'Belonging to or associated with the people or things previously mentioned.', exampleSentence: 'Their house is big.' },
        { id: 'v12-8', word: 'Possessive', phonetic: '/pəˈzesɪv/', partOfSpeech: 'adjective/noun', meaningUz: 'Egalik (shakli)', definitionEn: 'Relating to ownership or possession.', exampleSentence: '"My" is a possessive adjective.' },
        { id: 'v12-9', word: 'Own', phonetic: '/əʊn/', partOfSpeech: 'verb/adjective', meaningUz: 'Ega bo\'lmoq; shaxsiy', definitionEn: 'Have something as one\'s own possession.', exampleSentence: 'I have my own room.' },
        { id: 'v12-10', word: 'Belong to', phonetic: '/bɪˈlɒŋ tuː/', partOfSpeech: 'verb', meaningUz: 'Tegishli bo\'lmoq', definitionEn: 'Be the property of.', exampleSentence: 'This pen belongs to me.' },
        { id: 'v12-11', word: 'Family', phonetic: '/ˈfæməli/', partOfSpeech: 'noun', meaningUz: 'Oila', definitionEn: 'A group consisting of two parents and their children.', exampleSentence: 'My family is very close.' },
        { id: 'v12-12', word: 'Father', phonetic: '/ˈfɑːðər/', partOfSpeech: 'noun', meaningUz: 'Ota', definitionEn: 'A male parent.', exampleSentence: 'His father is fifty years old.' },
        { id: 'v12-13', word: 'Mother', phonetic: '/ˈmʌðər/', partOfSpeech: 'noun', meaningUz: 'Ona', definitionEn: 'A female parent.', exampleSentence: 'Her mother cooks delicious meals.' },
        { id: 'v12-14', word: 'Brother', phonetic: '/ˈbrʌðər/', partOfSpeech: 'noun', meaningUz: 'Aka, uka', definitionEn: 'A man or boy in relation to other sons and daughters of his parents.', exampleSentence: 'My brother plays chess.' },
        { id: 'v12-15', word: 'Sister', phonetic: '/ˈsɪstər/', partOfSpeech: 'noun', meaningUz: 'Opa, singil', definitionEn: 'A woman or girl in relation to other daughters and sons of her parents.', exampleSentence: 'Her sister is a nurse.' },
        { id: 'v12-16', word: 'Car', phonetic: '/kɑːr/', partOfSpeech: 'noun', meaningUz: 'Mashina, avtomobil', definitionEn: 'A four-wheeled road vehicle powered by an engine.', exampleSentence: 'Their car is white.' },
        { id: 'v12-17', word: 'House', phonetic: '/haʊs/', partOfSpeech: 'noun', meaningUz: 'Uy (bino)', definitionEn: 'A building for human habitation.', exampleSentence: 'Our house has a lovely garden.' },
        { id: 'v12-18', word: 'Room', phonetic: '/ruːm/', partOfSpeech: 'noun', meaningUz: 'Xona', definitionEn: 'Part or division of a building enclosed by walls.', exampleSentence: 'His room is clean.' },
        { id: 'v12-19', word: 'Book', phonetic: '/bʊk/', partOfSpeech: 'noun', meaningUz: 'Kitob', definitionEn: 'A written or printed work consisting of pages bound together.', exampleSentence: 'This is my favorite book.' },
        { id: 'v12-20', word: 'Classroom', phonetic: '/ˈklɑːsruːm/', partOfSpeech: 'noun', meaningUz: 'Darsxona, sinf xonasi', definitionEn: 'A room in which a class of pupils or students is taught.', exampleSentence: 'Our classroom is on the second floor.' }
      ],
      listeningActivity: {
        id: 'list-a1-12',
        title: 'Dialogue: Talking About Family Possessions',
        audioScript: [
          { speaker: 'Emma', text: 'Whose car is parked outside in the driveway?' },
          { speaker: 'David', text: 'That is my father\'s car. His car is very economical.' },
          { speaker: 'Emma', text: 'And whose bicycle is next to the door?' },
          { speaker: 'David', text: 'That is my sister\'s bicycle. Her favorite color is green.' },
          { speaker: 'Emma', text: 'You have a wonderful family, David!' },
          { speaker: 'David', text: 'Thank you! We love our home.' }
        ],
        translationUz: 'Oilaviy buyumlar va ularning egalari haqida suhbat.',
        questions: [
          { id: 'lq12-1', question: 'Whose car is parked outside?', options: ['Emma\'s car', 'David\'s father\'s car', 'The teacher\'s car', 'The neighbour\'s car'], correctIndex: 1, explanation: '"That is my father\'s car. His car is economical".' },
          { id: 'lq12-2', question: 'What color is the sister\'s bicycle?', options: ['Blue', 'Red', 'Green', 'Black'], correctIndex: 2, explanation: '"Her favorite color is green".' }
        ]
      },
      readingActivity: {
        id: 'read-a1-12',
        title: 'A Proud Family Heritage',
        level: 'A1',
        wordCount: 130,
        passage: `My name is Shahzod and I want to tell you about my family and our traditions. We live in Samarkand. Our house is near the historic Registan square.

My father is a master woodcarver. His workshop is famous throughout the valley. He crafts intricate doors and tables. My mother is a teacher; her students love her patience and warmth. My sister and I are university students. Our dream is to promote our country's rich culture to visitors from around the world. Every weekend, our family gathers for a traditional dinner. Our parents' advice is the guiding light of our lives.`,
        uzbekTranslation: `Mening ismim Shahzod va men sizga oilam va an'analarimiz haqida aytib bermoqchiman. Biz Samarqandda yashaymiz. Bizning uyimiz tarixiy Registon maydoni yaqinida joylashgan.

Mening otam — yog'och o'ymakorligi ustasi. Uning ustaxonasi butun vodiyda mashhur. U naqshinkor eshiklar va stollar yasaydi. Mening onam — o'qituvchi; uning o'quvchilari uning sabri va mehrini yaxshi ko'rishadi. Singlim va men universitet talabalarimiz. Bizning orzuimiz — mamlakatimizning boy madaniyatini dunyo bo'ylab sayyohlarga tanitish. Har dam olish kunlari oilamiz an'anaviy kechki ovqat uchun yig'iladi. Ota-onamizning maslahati — hayotimizning yo'lchi yulduzidir.`,
        footnotes: [
          { term: 'woodcarver', definition: 'yog\'och o\'ymakori' },
          { term: 'intricate', definition: 'nozik, naqshinkor' }
        ],
        questions: [
          { id: 'rq12-1', question: 'Which possessive adjective describes Shahzod\'s father\'s workshop?', options: ['Her workshop', 'His workshop', 'Their workshop', 'My workshop'], correctIndex: 1, explanation: 'Otasi haqida: "His workshop is famous".' },
          { id: 'rq12-2', question: 'Whose advice is the guiding light of their lives?', options: ['The teacher\'s', 'Their parents\' advice', 'The doctor\'s', 'The neighbour\'s'], correctIndex: 1, explanation: 'Matn oxirida: "Our parents\' advice".' }
        ],
        trueFalseQuestions: [
          { question: '"Our house" refers to Shahzod\'s family home.', isTrue: true, explanation: 'Matnda: "Our house is near Registan".' },
          { question: 'Shahzod\'s mother\'s students are described with "his students".', isTrue: false, explanation: 'Onasi ayol kishi bo\'lgani uchun "her students" deyilgan.' }
        ]
      },
      speakingTask: {
        id: 'sp-a1-12',
        topic: 'Introduce 3 Family Members and Their Jobs with Possessives',
        prompt: 'Mikrofonni yoqing va 3 nafar oila a\'zongizni egalik olmoshlari (my, his, her, their, our) orqali tanishtiring:\n1. O\'zingiz: "My name is..."\n2. Otangiz: "My father is... His job is..."\n3. Onangiz: "My mother is... Her hobby is..."\n4. Oila haqida: "Our home is..."',
        prepTimeSeconds: 30,
        speakTimeSeconds: 60,
        criteria: [
          'His va Her ni to\'g\'ri moslashtirish',
          'Apostrof \'s ni to\'g\'ri talaffuz qilish',
          'Samimiy va ravon nutq'
        ],
        sampleAnswerText: 'Hello teacher! My name is Bekzod. My father is an accountant; his favorite sport is tennis. My mother is a librarian; her hobby is reading classic poetry. Our family is very united and happy.'
      },
      writingTask: {
        id: 'w-a1-12',
        title: 'Possessive Adjectives Substitution Task',
        prompt: 'Qavs ichidagi kishilik olmoshiga mos keluvchi egalik olmoshini (my, your, his, her, its, our, their) qo\'yib, 5 ta gap yozing:\n1. (I) This is ___ computer.\n2. (He) ___ car is parked outside.\n3. (She) ___ sister is a university student.\n4. (We) ___ house is near the park.\n5. (They) ___ children are polite.\n6. "Akmal / phone" iborasini apostrof \'s bilan yozing.',
        minWords: 30,
        maxWords: 80,
        sampleAnswer: '1. This is my computer.\n2. His car is parked outside.\n3. Her sister is a university student.\n4. Our house is near the park.\n5. Their children are polite.\n6. Akmal\'s phone.',
        rubric: {
          taskAchievement: 'Barcha 6 ta savol to\'liq bajarilgan',
          coherence: 'Raqamlangan toza format',
          lexicalResource: 'His, her, our, their to\'liq to\'g\'ri',
          grammaticalAccuracy: 'Apostrof \'s to\'g\'ri qo\'llanilgan'
        }
      },
      interactiveExercises: [
        { id: 'ex12-1', type: 'multiple_choice', prompt: 'Which possessive adjective corresponds to "He"?', options: ['He\'s', 'His', 'Him', 'Her'], correctAnswer: 1, explanation: 'He -> His (uning - erkak).' },
        { id: 'ex12-2', type: 'multiple_choice', prompt: 'Which possessive adjective corresponds to "She"?', options: ['His', 'Her', 'Hers', 'She\'s'], correctAnswer: 1, explanation: 'She -> Her (uning - ayol).' },
        { id: 'ex12-3', type: 'multiple_choice', prompt: 'Which possessive adjective corresponds to "We"?', options: ['Us', 'Our', 'Ours', 'We\'re'], correctAnswer: 1, explanation: 'We -> Our (bizning).' },
        { id: 'ex12-4', type: 'multiple_choice', prompt: 'Which possessive adjective corresponds to "They"?', options: ['Them', 'Their', 'Theirs', 'They\'re'], correctAnswer: 1, explanation: 'They -> Their (ularning).' },
        { id: 'ex12-5', type: 'fill_blank', prompt: 'Fill in: "I love ___ family." (I / my)', correctAnswer: 'my', explanation: 'I -> my family.' },
        { id: 'ex12-6', type: 'fill_blank', prompt: 'Fill in: "Jasur drives ___ father\'s car." (his / her)', correctAnswer: 'his', explanation: 'Jasur erkak kishi -> his.' },
        { id: 'ex12-7', type: 'true_false', prompt: 'True or False: "Its" with NO apostrophe is the possessive adjective.', correctAnswer: true, explanation: '"Its" bu egalik (masalan, its tail).' },
        { id: 'ex12-8', type: 'true_false', prompt: 'True or False: "It\'s" means "it is".', correctAnswer: true, explanation: '"It\'s" = "it is".' },
        { id: 'ex12-9', type: 'matching', prompt: 'Match pronoun with possessive:', matchingPairs: [{ left: 'I', right: 'my' }, { left: 'You', right: 'your' }, { left: 'He', right: 'his' }, { left: 'She', right: 'her' }], correctAnswer: true, explanation: 'Olmoshlar juftligi.' },
        { id: 'ex12-10', type: 'correct_mistake', prompt: 'Fix mistake: "This is he car."', options: ['This is his car.', 'This is him car.', 'This is he\'s car.', 'This is hers car.'], correctAnswer: 0, explanation: 'To\'g\'ri: "This is his car."' },
        { id: 'ex12-11', type: 'sentence_building', prompt: 'Order words:', words: ['is', 'house', 'Our', 'big.', 'very'], correctAnswer: 'Our house is very big.', explanation: 'Our house is very big.' },
        { id: 'ex12-12', type: 'translation', prompt: '"Uning (qizning) kitobi stolda" jumlasining tarjimasi:', options: ['Her book is on the desk.', 'His book is on the desk.', 'Its book is on the desk.', 'Their book is on the desk.'], correctAnswer: 0, explanation: 'Ayol kishi uchun: "Her book".' },
        { id: 'ex12-13', type: 'word_ordering', prompt: 'Order words:', words: ['names', 'What', 'are', 'their', '?'], correctAnswer: 'What are their names ?', explanation: 'What are their names?' },
        { id: 'ex12-14', type: 'multiple_choice', prompt: 'Choose correct apostrophe: "The car of the doctor"', options: ['The doctors car', 'The doctor\'s car', 'The doctors\'s car', 'The doctor car'], correctAnswer: 1, explanation: 'The doctor\'s car.' },
        { id: 'ex12-15', type: 'complete_dialogue', prompt: 'A: "Is this your umbrella?" — B: "No, it is ___ umbrella (Malika).', options: ['her', 'his', 'my', 'their'], correctAnswer: 0, explanation: 'Malika ayol kishi -> her umbrella.' }
      ],
      gamification: {
        xp: 150,
        badgeName: 'World Architect',
        badgeIcon: '🌍',
        achievementDescription: 'Modul 3 ning barcha 4 ta darsini va Modul 3 Nazorat Testini muvaffaqiyatli topshirdi!'
      },
      finalQuiz: {
        id: 'qz-a1-12',
        title: 'Lesson 12 Mastery Quiz: Possessive Adjectives',
        passingScore: 80,
        questions: [
          { id: 'q12-1', type: 'single', prompt: 'Which possessive corresponds to "She"?', options: ['His', 'Her', 'Its', 'Our'], correctAnswer: 1, points: 10, explanation: 'Her.' },
          { id: 'q12-2', type: 'single', prompt: 'Which possessive corresponds to "He"?', options: ['His', 'Her', 'Its', 'Their'], correctAnswer: 0, points: 10, explanation: 'His.' },
          { id: 'q12-3', type: 'single', prompt: 'Complete: "We live in Tashkent. ___ house is near Chorsu."', options: ['Our', 'Your', 'Their', 'My'], correctAnswer: 0, points: 10, explanation: 'Our house.' },
          { id: 'q12-4', type: 'single', prompt: 'Complete: "The dog is eating ___ food."', options: ['it\'s', 'its', 'his', 'her'], correctAnswer: 1, points: 10, explanation: 'its food (apostrofsiz).' },
          { id: 'q12-5', type: 'fill_blank', prompt: 'Complete: "They are engineers. ___ office is in London." (Their / Our)', correctAnswer: 'Their', points: 10, explanation: 'Their office.' },
          { id: 'q12-6', type: 'single', prompt: 'Which is correct for "the phone of Akmal"?', options: ['Akmals phone', 'Akmal\'s phone', 'Akmal phone', 'The Akmal phone'], correctAnswer: 1, points: 10, explanation: 'Akmal\'s phone.' },
          { id: 'q12-7', type: 'single', prompt: 'Which sentence is grammatically correct?', options: ['Her father is an architect.', 'She father is an architect.', 'Hers father is an architect.', 'Him father is an architect.'], correctAnswer: 0, points: 10, explanation: 'Her father.' },
          { id: 'q12-8', type: 'single', prompt: 'What does "Their car is new" mean?', options: ['Bizning mashinamiz yangi', 'Ularning mashinasi yangi', 'Uning mashinasi yangi', 'Mening mashinam yangi'], correctAnswer: 1, points: 10, explanation: 'Ularning mashinasi yangi.' },
          { id: 'q12-9', type: 'fill_blank', prompt: 'Complete: "I am a teacher. ___ name is Akmal." (My / Your)', correctAnswer: 'My', points: 10, explanation: 'My name is Akmal.' },
          { id: 'q12-10', type: 'single', prompt: 'Which word means belonging to you?', options: ['You\'re', 'Your', 'Yours (before noun)', 'You'], correctAnswer: 1, points: 10, explanation: 'Your.' }
        ]
      },
      homework: {
        id: 'hw-a1-12',
        title: 'Possessives & Module 3 Final Mastery Submission',
        instructions: '1. O\'z oilangiz va do\'stlaringizning 5 ta buyumi haqida egalik olmoshlari (my, your, his, her, our, their) bilan 5 ta gap yozing.\n2. 2 ta gapda apostrof \'s qo\'llang (masalan: my sister\'s book, my father\'s phone).\n3. Modul 3 Yakuniy Nazorat Testini topshiring.',
        dueDateOffsetDays: 3,
        tasks: [
          'Write 5 sentences with possessive adjectives',
          'Write 2 sentences with possessive apostrophe \'s',
          'Pass Module 3 Final Exam with 80%+ score'
        ],
        allowFileUpload: true,
        allowAudioUpload: true
      }
    }
  ]
};
