import { EnglishModule } from '../../types';

export const MODULE_10: EnglishModule = {
  id: 'mod-a1-10',
  order: 10,
  title: 'MODUL 10. AROUND THE WORLD (Dunyo bo\'ylab)',
  description: 'Ob-havo va fasllar, kiyimlar va ranglar, mamlakatlar va millatlar hamda ayni damda sodir bo\'layotgan harakatlar — Present Continuous.',
  finalExam: {
    id: 'exam-mod-10',
    title: 'Modul 10 Yakuniy Nazorat Testi: Around the World Mastery',
    passingScore: 80,
    questions: [
      { id: 'm10-q1', type: 'single', prompt: 'How do you ask about current weather?', options: ['How is weather?', 'What is the weather like today?', 'What does weather do?', 'Is weather good?'], correctAnswer: 1, points: 10, explanation: '"What is the weather like today?" standart so\'rash iborasi.' },
      { id: 'm10-q2', type: 'single', prompt: 'What nationality corresponds to "Uzbekistan"?', options: ['Uzbek', 'Uzbekistani', 'Uzbekian', 'Uzbeker'], correctAnswer: 0, points: 10, explanation: 'Uzbekistan -> Uzbek (nationality).' },
      { id: 'm10-q3', type: 'single', prompt: 'Choose the correct Present Continuous sentence happening right now:', options: ['I read a book.', 'I am reading a book.', 'I reading a book.', 'I be read a book.'], correctAnswer: 1, points: 10, explanation: 'Formula: to be + V-ing -> "I am reading a book."' },
      { id: 'm10-q4', type: 'single', prompt: 'Which word means the season between summer and winter?', options: ['Spring', 'Autumn / Fall', 'Summer', 'Winter'], correctAnswer: 1, points: 10, explanation: 'Kuz — Autumn (British) / Fall (American).' },
      { id: 'm10-q5', type: 'fill_blank', prompt: 'It is ___ (rain) outside; take an umbrella.', correctAnswer: 'raining', points: 10, explanation: 'It is raining outside (ayni damda yomg\'ir yog\'yapti).' },
      { id: 'm10-q6', type: 'single', prompt: 'What item of clothing do you wear on your hands when it is freezing?', options: ['Socks', 'Gloves', 'Scarf', 'Belt'], correctAnswer: 1, points: 10, explanation: 'Qo\'lqop — gloves.' },
      { id: 'm10-q7', type: 'single', prompt: 'Choose the correct question in Present Continuous:', options: ['What are you doing?', 'What you are doing?', 'What do you doing?', 'What is you doing?'], correctAnswer: 0, points: 10, explanation: 'What are you doing?' },
      { id: 'm10-q8', type: 'single', prompt: 'Someone from Germany speaks German and is:', options: ['German', 'Germanyer', 'Germanish', 'Germani'], correctAnswer: 0, points: 10, explanation: 'Germany -> German.' },
      { id: 'm10-q9', type: 'fill_blank', prompt: 'The sky is clear and the sun is shining, so it is ___ (sunny / rainy).', correctAnswer: 'sunny', points: 10, explanation: 'Quyoshli — sunny.' },
      { id: 'm10-q10', type: 'single', prompt: 'Which pair of trousers is considered singular or plural in English grammar?', options: ['Always singular (is)', 'Always plural (are)', 'Uncountable', 'Neutral'], correctAnswer: 1, points: 10, explanation: 'Trousers/jeans ikki oyoqqa egaligi uchun doimo ko\'plik (are).' }
    ]
  },
  lessons: [
    // LESSON 37: Weather and Seasons
    {
      id: 'les-a1-37',
      order: 37,
      moduleId: 'mod-a1-10',
      moduleTitle: 'MODUL 10. AROUND THE WORLD',
      level: 'A1',
      title: '37. Weather and Seasons (Ob-havo va Fasllar)',
      description: 'To\'rtta fasl (Spring, Summer, Autumn, Winter), ob-havo holatlari (sunny, rainy, cloudy, windy, snowy) va harorat haqida so\'zlashuv.',
      objectives: [
        'To\'rt fasl va barcha asosiy ob-havo holatlarini sifat va fe\'l shaklida o\'rganish',
        '"What\'s the weather like?" savoliga batafsil javob berishni mashq qilish',
        'Harorat (degrees Celsius) va ob-havo prognozini tushunish'
      ],
      learningOutcomes: [
        'Bugungi va ertangi ob-havo haqida ingliz tilida bemalol suhbatlashasiz',
        'Ob-havo ilovalari va xalqaro prognozlarni xatosiz tushunasiz'
      ],
      estimatedMinutes: 45,
      videoLesson: {
        title: 'Weather and Seasons Vocabulary in English - How to Describe the Weather',
        videoUrl: 'https://www.youtube.com/embed/rD6FRDd9Hew',
        durationMinutes: 8,
        explanationUz: 'Ushbu videoda 4 fasl va ob-havo hodisalari rang-barang suratlar bilan tushuntiriladi.',
        transcriptEn: 'What is the weather like today? Is it sunny? Is it rainy? In spring, it is warm and windy. In summer, it is hot and sunny. In autumn, it is cool and cloudy with leaves falling. In winter, it is cold and snowy. We use "It is + adjective": It is sunny today!',
        subtitlesEn: 'Spring, Summer, Autumn, Winter. Sunny, rainy, cloudy, windy, snowy, foggy.',
        questions: [
          { id: 'vq37-1', question: 'What is the standard structure to describe weather?', options: ['"It is + adjective" (It is sunny)', '"Weather makes sun"', '"He is sunny"', '"Sun is today"'], correctIndex: 0, explanation: '"It is + adjective": It is sunny / It is cold.' },
          { id: 'vq37-2', question: 'What does "foggy" mean?', options: ['Tumanli', 'Quyoshli', 'Yomg\'irli', 'Issiq'], correctIndex: 0, explanation: 'Foggy = tumanli.' }
        ]
      },
      detailedTheory: {
        summaryUz: 'Ingliz tilida ob-havoni tasvirlashda "It" shaxssiz olmoshi bilan boshlanadigan iboralar ishlatiladi.',
        rules: [
          {
            title: '1. To\'rtta fasl (The Four Seasons)',
            rule: '- Spring (bahor): March, April, May\n- Summer (yoz): June, July, August\n- Autumn / Fall (kuz): September, October, November\n- Winter (qish): December, January, February',
            formula: 'IN + season (in spring, in winter)',
            explanationUz: 'Fasllar nomlari odatda kichik harf bilan yoziladi (hafta kunlari va oylardan farqli ravishda).'
          },
          {
            title: '2. Otlardan ob-havo sifatlarini yasash (-y qo\'shimchasi)',
            rule: 'Ot + y = Sifat:\n- Sun (quyosh) -> Sunny (quyoshli)\n- Rain (yomg\'ir) -> Rainy (yomg\'irli)\n- Cloud (bulut) -> Cloudy (bulutli)\n- Wind (shamol) -> Windy (shamolli)\n- Snow (qor) -> Snowy (qorli)\n- Fog (tuman) -> Foggy (tumanli)',
            explanationUz: 'Qisqa unli bilan tugagan sun va fog so\'zlarida oxirgi harf ikkilanadi: sunny, foggy.'
          },
          {
            title: '3. Harorat (Temperature)',
            rule: '- hot (juda issiq: 35°C+)\n- warm (iliq, yoqimli: 22-28°C)\n- cool (salqin: 12-18°C)\n- cold (sovuq: 0-10°C)\n- freezing (muzdek, ayoz: -5°C dan past)',
            explanationUz: '"It is thirty degrees Celsius today." / "It is below zero."'
          }
        ]
      },
      explanation: `Ob-havo lug'ati va iboralari:
- **What's the weather like today?** (Bugun ob-havo qanday?)
- It is sunny and warm. (Quyoshli va iliq)
- It is raining. (Yomg'ir yog'yapti)
- It is snowing. (Qor yog'yapti)
- It is windy. (Shamolli)
- It is cloudy. (Bulutli)
- It is foggy. (Tumanli)
- It is freezing cold. (Muzdek qahraton)
- The temperature is 25 degrees. (Harorat 25 daraja)`,
      grammarRules: [
        {
          rule: 'Shaxssiz "It" bilan ob-havo formulasi',
          formula: 'It is + adjective (It is windy) YOKI It is + V-ing (It is raining)',
          explanationUz: 'Ob-havoda ega bo\'lmaganligi sababli "It" egasi bilan gap tuziladi.',
          examples: [
            { english: 'It is raining outside right now.', uzbek: 'Ayni damda tashqarida yomg\'ir yog\'yapti.' }
          ]
        }
      ],
      examples: [
        { id: 'ex37-1', english: 'What is the weather like in Tashkent today? — It is sunny and warm.', uzbek: 'Bugun Toshkentda ob-havo qanday? — Quyoshli va iliq.', audioText: 'What is the weather like in Tashkent today? It is sunny and warm.' },
        { id: 'ex37-2', english: 'In spring, colorful flowers blossom and the air smells fresh.', uzbek: 'Bahorda rang-barang gullar ochiladi va havo musaffo hid taratadi.', audioText: 'In spring, colorful flowers blossom and the air smells fresh.' },
        { id: 'ex37-3', english: 'Summer temperatures often exceed forty degrees Celsius in Uzbekistan.', uzbek: 'O\'zbekistonda yozgi harorat ko\'pincha qirq darajadan oshadi.', audioText: 'Summer temperatures often exceed forty degrees Celsius in Uzbekistan.' },
        { id: 'ex37-4', english: 'Take a thick jacket; it is freezing cold and windy outside.', uzbek: 'Qalin kurtka oling; tashqarida havo qahraton sovuq va shamolli.', audioText: 'Take a thick jacket; it is freezing cold and windy outside.' },
        { id: 'ex37-5', english: 'Look through the window, it is snowing heavily in the mountains!', uzbek: 'Derazadan qarang, tog\'larda kuchli qor yog\'moqda!', audioText: 'Look through the window, it is snowing heavily in the mountains!' },
        { id: 'ex37-6', english: 'Autumn is my favourite season because the trees turn brilliant yellow and red.', uzbek: 'Kuz mening eng sevimli faslim, chunki daraxtlar chiroyli sariq va qizil rangga kiradi.', audioText: 'Autumn is my favourite season because the trees turn brilliant yellow and red.' },
        { id: 'ex37-7', english: 'Drive carefully; it is very foggy on the highway this morning.', uzbek: 'Ehtiyotkorlik bilan haydang; bugun ertalab trassada kuchli tuman bor.', audioText: 'Drive carefully; it is very foggy on the highway this morning.' },
        { id: 'ex37-8', english: 'The weather forecast says it will rain tomorrow afternoon.', uzbek: 'Ob-havo ma\'lumotida aytilishicha, ertaga tushdan keyin yomg\'ir yog\'adi.', audioText: 'The weather forecast says it will rain tomorrow afternoon.' },
        { id: 'ex37-9', english: 'I love sitting on the balcony listening to thunder and rain.', uzbek: 'Balkonda o\'tirib momaqaldiroq va yomg\'ir tovushini tinglashni yaxshi ko\'raman.', audioText: 'I love sitting on the balcony listening to thunder and rain.' },
        { id: 'ex37-10', english: 'The sky is completely clear without a single cloud.', uzbek: 'Osmon mutlaqo musaffo, bitta ham bulut yo\'q.', audioText: 'The sky is completely clear without a single cloud.' }
      ],
      vocabulary: [
        { id: 'v37-1', word: 'weather', transcription: '/ˈweðə/', partOfSpeech: 'noun', translation: 'ob-havo', example: 'Nice weather.', audioText: 'weather' },
        { id: 'v37-2', word: 'season', transcription: '/ˈsiːzn/', partOfSpeech: 'noun', translation: 'fasl', example: 'Four seasons.', audioText: 'season' },
        { id: 'v37-3', word: 'spring', transcription: '/sprɪŋ/', partOfSpeech: 'noun', translation: 'bahor', example: 'In spring flowers bloom.', audioText: 'spring' },
        { id: 'v37-4', word: 'summer', transcription: '/ˈsʌmə/', partOfSpeech: 'noun', translation: 'yoz', example: 'Hot summer days.', audioText: 'summer' },
        { id: 'v37-5', word: 'autumn', transcription: '/ˈɔːtəm/', partOfSpeech: 'noun', translation: 'kuz (British)', example: 'Golden autumn.', audioText: 'autumn' },
        { id: 'v37-6', word: 'fall', transcription: '/fɔːl/', partOfSpeech: 'noun', translation: 'kuz (American)', example: 'In the fall.', audioText: 'fall' },
        { id: 'v37-7', word: 'winter', transcription: '/ˈwɪntə/', partOfSpeech: 'noun', translation: 'qish', example: 'Cold snowy winter.', audioText: 'winter' },
        { id: 'v37-8', word: 'sunny', transcription: '/ˈsʌni/', partOfSpeech: 'adjective', translation: 'quyoshli', example: 'A sunny day.', audioText: 'sunny' },
        { id: 'v37-9', word: 'rainy', transcription: '/ˈreɪni/', partOfSpeech: 'adjective', translation: 'yomg\'irli', example: 'Rainy afternoon.', audioText: 'rainy' },
        { id: 'v37-10', word: 'cloudy', transcription: '/ˈklaʊdi/', partOfSpeech: 'adjective', translation: 'bulutli', example: 'Cloudy sky.', audioText: 'cloudy' },
        { id: 'v37-11', word: 'windy', transcription: '/ˈwɪndi/', partOfSpeech: 'adjective', translation: 'shamolli', example: 'Windy weather.', audioText: 'windy' },
        { id: 'v37-12', word: 'snowy', transcription: '/ˈsnəʊi/', partOfSpeech: 'adjective', translation: 'qorli', example: 'Snowy peaks.', audioText: 'snowy' },
        { id: 'v37-13', word: 'foggy', transcription: '/ˈfɒɡi/', partOfSpeech: 'adjective', translation: 'tumanli', example: 'Foggy morning.', audioText: 'foggy' },
        { id: 'v37-14', word: 'hot', transcription: '/hɒt/', partOfSpeech: 'adjective', translation: 'issiq', example: 'Very hot tea.', audioText: 'hot' },
        { id: 'v37-15', word: 'warm', transcription: '/wɔːm/', partOfSpeech: 'adjective', translation: 'iliq', example: 'Warm sun.', audioText: 'warm' },
        { id: 'v37-16', word: 'cool', transcription: '/kuːl/', partOfSpeech: 'adjective', translation: 'salqin', example: 'Cool breeze.', audioText: 'cool' },
        { id: 'v37-17', word: 'cold', transcription: '/kəʊld/', partOfSpeech: 'adjective', translation: 'sovuq', example: 'Cold water.', audioText: 'cold' },
        { id: 'v37-18', word: 'freezing', transcription: '/ˈfriːzɪŋ/', partOfSpeech: 'adjective', translation: 'muzdek, qahraton', example: 'Freezing cold.', audioText: 'freezing' },
        { id: 'v37-19', word: 'temperature', transcription: '/ˈtemprətʃə/', partOfSpeech: 'noun', translation: 'harorat', example: 'High temperature.', audioText: 'temperature' },
        { id: 'v37-20', word: 'forecast', transcription: '/ˈfɔːkɑːst/', partOfSpeech: 'noun', translation: 'prognoz, ob-havo ma\'lumoti', example: 'Check the forecast.', audioText: 'forecast' }
      ],
      listening: {
        title: 'Checking the Weekend Forecast',
        audioUrl: '',
        speakers: ['Presenter', 'Co-host'],
        transcript: `Presenter: Good evening! Here is your weekend weather forecast across the country.
Saturday will begin bright and sunny with temperatures reaching twenty-two degrees Celsius in Samarkand and Bukhara.
Co-host: What about Tashkent and the mountain valleys?
Presenter: In Tashkent, Saturday afternoon will turn cloudy with a light rain shower in the evening. Sunday will be cool and windy, around sixteen degrees. If you plan to visit the Chimgan mountains, take warm layers because it will be freezing near the peaks!`,
        translationUz: `Boshlovchi: Xayrli oqshom! Mamlakat bo'ylab dam olish kunlari uchun ob-havo prognozi bilan tanishing.
Shanba kuni Samarqand va Buxoroda havo ochiq va quyoshli bo'ladi, harorat 22 darajagacha ko'tariladi.
Hammuallif: Toshkent va tog' vodiylarida-chi?
Boshlovchi: Toshkentda shanba kuni tushdan keyin bulutli bo'lib, kechqurun yengil yomg'ir yog'adi. Yakshanba kuni salqin va shamolli, 16 daraja atrofida bo'ladi. Agar Chimyon tog'lariga borishni rejalashtirayotgan bo'lsangiz, qalin kiyimlar oling, chunki cho'qqilar yaqinida havo qahraton bo'ladi!`,
        questions: [
          { id: 'lq37-1', question: 'What will the weather be like on Saturday in Samarkand and Bukhara?', options: ['Bright and sunny (22°C)', 'Heavy snowfall', 'Foggy all day', 'Violent storm'], correctIndex: 0, explanation: 'Bright and sunny.' },
          { id: 'lq37-2', question: 'What should visitors to the Chimgan mountains take?', options: ['Swimming suits', 'Warm layers because it will be freezing', 'Sun umbrellas only', 'Sandals'], correctIndex: 1, explanation: 'Qalin kiyimlar (warm layers).' }
        ]
      },
      reading: {
        title: 'Microclimates of Uzbekistan: From Desert to Alpine Peaks',
        content: `Uzbekistan possesses a pronounced sharply continental climate marked by dramatic seasonal contrasts and diverse ecological microclimates.

During peak summer months from June through August, the Kyzylkum desert experiences blistering heat with temperatures exceeding forty-five degrees Celsius under cloudless azure skies. In contrast, the majestic western Tian Shan mountain ranges provide refreshing alpine temperatures, where cool breezes sweep down forested valleys and snow persists on jagged summits throughout the year.

Autumn arrives in September, bringing pleasantly mild temperatures, golden orchards laden with sweet pomegranates, and crystal-clear mountain streams. Winter transforms northern regions like Karakalpakstan into frosty expanses driven by icy Siberian winds, while southern oases like Termez remain comparatively mild. This climatic diversity yields an abundance of sweet fruits and breathtaking vistas across every season.`,
        translationUz: `O'zbekiston keskin kontinental iqlimga ega bo'lib, fasllarning yorqin tafovutlari va turfa xil ekologik mikroiqlimlari bilan ajralib turadi.

Iyun oyidan avgustgacha bo'lgan eng issiq yoz pallasida Qizilqum cho'li bulutsiz moviy osmon ostida 45 darajadan oshadigan jazirama issiqni boshdan kechiradi. Bunga zid ravishda, g'arbiy Tyan-Shan tog' tizmalari yoqimli alp salqinligini taqdim etadi, bu yerda o'rmon vodiylari bo'ylab mayin shabada esadi va cho'qqilarda qor butun yil davomida saqlanib turadi.

Sentyabrda kuz kirib keladi, o'zi bilan yoqimli mo''tadil haroratni, shirin anorlarga to'la oltin bog'larni olib keladi. Qish esa Qoraqalpog'iston kabi shimoliy hududlarni Sibirning sovuq shamollari bilan qahratonga aylantiradi, Termiz kabi janubiy vohalar esa ancha iliq saqlanadi. Ushbu iqlimiy xilma-xillik to'kin shirin mevalar va ajoyib manzaralarni tuhfa etadi.`,
        vocabularyFootnotes: [
          { word: 'continental climate', meaning: 'kontinental iqlim' },
          { word: 'blistering heat', meaning: 'jazirama, qattiq issiq' },
          { word: 'orchard', meaning: 'mevali bog\'' }
        ],
        comprehensionQuestions: [
          { id: 'rq37-1', question: 'How high can summer temperatures reach in the Kyzylkum desert?', options: ['25°C', 'Over 45°C', '15°C', '10°C'], correctIndex: 1, explanation: '45 darajadan yuqori.' },
          { id: 'rq37-2', question: 'Which southern city remains comparatively mild during winter?', options: ['Termez', 'Nukus', 'Muynak', 'Moscow'], correctIndex: 0, explanation: 'Termiz (Termez).' }
        ]
      },
      speaking: {
        dialogues: [
          { speaker: 'A', text: 'What is the weather like outside right now?' },
          { speaker: 'B', text: 'It is a bit cloudy and windy, but it isn\'t raining.' },
          { speaker: 'A', text: 'Should I take an umbrella just in case?' },
          { speaker: 'B', text: 'Yes, that is a good idea. The sky looks quite dark.' }
        ],
        questionsAndAnswers: [
          { question: 'Which season do you like the most and why?', answer: 'I like autumn the most because the weather is pleasantly cool and fruits are delicious.' },
          { question: 'What is the temperature in winter in your hometown?', answer: 'In winter, the temperature is usually around minus five degrees Celsius.' }
        ],
        pronunciationDrills: [
          'Weather /ˈweðə/ ("th" jarangli /ð/)',
          'Autumn /ˈɔːtəm/ (oxirgi N o\'qilmaydi!)',
          'Temperature /ˈtemprətʃə/ (3 bo\'g\'inli)'
        ],
        task: 'Bugungi ob-havoni va o\'zingiz yoqtirgan faslni ingliz tilida 4 ta gapda tasvirlab bering.'
      },
      writing: {
        prompt: 'O\'z shahringizdagi 4 fasl va ulardagi ob-havo haqida 6-8 ta gap yozing ("In spring, it is...", "In summer, it is...").',
        sentenceStarters: [
          'In my city, there are four distinct seasons.',
          'In spring, the weather is ...',
          'In summer, it gets very ...',
          'In autumn, it is ...',
          'In winter, it often ...'
        ],
        modelResponse: 'In my hometown of Tashkent, we enjoy four distinct seasons. In spring, the weather is pleasantly warm, sunny, and sometimes rainy with green trees everywhere. In summer, it is very hot and dry, with temperatures reaching forty degrees. In autumn, the days are delightfully cool and golden. In winter, it is cold, and we sometimes have fluffy snow.'
      },
      interactivePractice: [
        { id: 'p37-1', type: 'multiple_choice', prompt: 'It is ___ outside. (yomg\'irli)', options: ['rainy', 'rain', 'snow', 'sun'], correctAnswer: 'rainy', points: 10 },
        { id: 'p37-2', type: 'fill_blank', prompt: 'The sky is full of clouds; it is ___.', correctAnswer: 'cloudy', points: 10 },
        { id: 'p37-3', type: 'multiple_choice', prompt: 'Which season comes after summer?', options: ['Autumn / Fall', 'Spring', 'Winter', 'Summer'], correctAnswer: 'Autumn / Fall', points: 10 },
        { id: 'p37-4', type: 'matching', prompt: 'Match weather adjectives with definitions:', pairs: [
          { left: 'Sunny', right: 'Bright light from the sun' },
          { left: 'Windy', right: 'Strong blowing air' },
          { left: 'Freezing', right: 'Extremely cold below 0°C' },
          { left: 'Foggy', right: 'Thick mist on ground' }
        ], points: 15 },
        { id: 'p37-5', type: 'sentence_reorder', prompt: 'Put words in order:', words: ['today', 'is', 'It', 'sunny', 'very'], correctSentence: 'It is very sunny today', points: 10 },
        { id: 'p37-6', type: 'true_false', prompt: 'In the word "autumn", the letter "N" is silent.', correctAnswer: 'true', points: 10, explanation: '"Autumn" /ˈɔːtəm/ deb o\'qiladi, N aytilmaydi.' },
        { id: 'p37-7', type: 'translation', prompt: 'Tarjima: "Bugun ob-havo qanday?"', correctAnswer: 'What is the weather like today?', options: ['What is the weather like today?', 'How is the weather today like?', 'What weather is it today?', 'How weather today?'], points: 10 },
        { id: 'p37-8', type: 'error_correction', prompt: 'Fix: "It is sun today."', sentenceWithMistake: 'It is sun today.', correctedSentence: 'It is sunny today.', points: 10 },
        { id: 'p37-9', type: 'multiple_choice', prompt: 'What is 38°C in words?', options: ['Thirty-eight degrees Celsius', 'Thirty-eight weather', 'Thirty-eight hot', 'Thirty-eight suns'], correctAnswer: 'Thirty-eight degrees Celsius', points: 10 },
        { id: 'p37-10', type: 'dialogue_complete', prompt: 'A: "Should I wear a coat?" B: "Yes, it is ___ cold outside."', options: ['freezing', 'warm', 'hot', 'sunny'], correctAnswer: 'freezing', points: 10 },
        { id: 'p37-11', type: 'fill_blank', prompt: 'Strong wind is blowing; it is very ___ today.', correctAnswer: 'windy', points: 10 },
        { id: 'p37-12', type: 'word_order', prompt: 'Order:', words: ['raining', 'is', 'It', 'hard'], correctSentence: 'It is raining hard', points: 10 },
        { id: 'p37-13', type: 'multiple_choice', prompt: 'American English word for "autumn":', options: ['Fall', 'Drop', 'Leaf', 'Winter'], correctAnswer: 'Fall', points: 10 },
        { id: 'p37-14', type: 'fill_blank', prompt: 'Flowers blossom in ___ (bahor).', correctAnswer: 'spring', points: 10 },
        { id: 'p37-15', type: 'multiple_choice', prompt: 'Correct spelling of the adjective from "fog":', options: ['Foggy', 'Fogy', 'Foggie', 'Fogie'], correctAnswer: 'Foggy', points: 10 }
      ],
      gamification: {
        xpReward: 100,
        badgeUnlocked: 'Meteorologist',
        badgeIcon: 'CloudRain',
        streakBonus: true
      },
      finalQuiz: [
        { id: 'fq37-1', question: 'How do you ask about current weather conditions?', options: ['What is the weather like today?', 'How does weather look?', 'What weather today is?', 'Is weather coming?'], correctIndex: 0, explanation: 'What is the weather like today?' },
        { id: 'fq37-2', question: 'How is "autumn" pronounced?', options: ['/ˈɔːtəm/ (silent n)', '/ˈɔːtʊmn/', '/aʊˈtʌmn/', '/ˈɒtəm/'], correctIndex: 0, explanation: '/ˈɔːtəm/.' },
        { id: 'fq37-3', question: 'Which adjective means "shamolli"?', options: ['Windy', 'Cloudy', 'Sunny', 'Snowy'], correctIndex: 0, explanation: 'Windy.' },
        { id: 'fq37-4', question: 'What does "freezing" indicate on a thermometer?', options: ['Below zero degrees Celsius (extremely cold)', 'Very hot 40°C', 'Pleasant warm 25°C', 'Room temperature'], correctIndex: 0, explanation: '0 darajadan past ayoz.' },
        { id: 'fq37-5', question: 'What is the American equivalent of "autumn"?', options: ['Fall', 'Drop', 'Frost', 'Harvest'], correctIndex: 0, explanation: 'Fall.' },
        { id: 'fq37-6', question: 'Complete: "Take an umbrella, it is ___ heavily."', options: ['raining', 'sunny', 'wind', 'cloud'], correctIndex: 0, explanation: 'raining.' },
        { id: 'fq37-7', question: 'Which season has December, January, and February?', options: ['Winter', 'Summer', 'Spring', 'Autumn'], correctIndex: 0, explanation: 'Winter (qish).' },
        { id: 'fq37-8', question: 'What does "cloudless sky" mean?', options: ['Musaffo, bulutsiz osmon', 'Qorong\'u osmon', 'Yomg\'irli osmon', 'Tuman'], correctIndex: 0, explanation: 'Bulutsiz osmon.' },
        { id: 'fq37-9', question: 'Adjective formed from "sun":', options: ['Sunny', 'Suny', 'Sunish', 'Sunly'], correctIndex: 0, explanation: 'Sunny.' },
        { id: 'fq37-10', question: 'Complete: "The temperature is fifteen ___ Celsius."', options: ['degrees', 'grades', 'points', 'steps'], correctIndex: 0, explanation: 'degrees.' }
      ],
      homework: {
        taskTitle: 'Haftalik ob-havo xulosasi',
        instructions: 'O\'tgan bir hafta davomidagi ob-havo qanday bo\'lganini (quyoshli, yomg\'irli, shamolli, harorat) 60-80 so\'zda ingliz tilida yozing.',
        minWords: 60,
        submissionType: 'text'
      },
      teacherReview: {
        criteria: ['Ob-havo sifatlarining to\'g\'ri qo\'llanishi', 'It is + adjective konstruksiyasi', 'Fasllar nomlarining to\'g\'ri yozilishi'],
        aiReviewPrompt: 'Verify weather vocabulary, impersonal "It is" structure, and season names.'
      },
      completion: {
        minPassingScore: 75,
        unlockNextLesson: true
      }
    },

    // LESSON 38: Clothes and Colours
    {
      id: 'les-a1-38',
      order: 38,
      moduleId: 'mod-a1-10',
      moduleTitle: 'MODUL 10. AROUND THE WORLD',
      level: 'A1',
      title: '38. Clothes and Colours (Kiyimlar va Ranglar)',
      description: 'Kiyim-kechaklar (shirt, trousers, dress, shoes, coat), ranglar (red, blue, green, navy) va kiyish fe\'li (wear vs put on).',
      objectives: [
        'Eng ko\'p kiyiladigan 25 dan ortiq kiyim-kechak va aksessuarlar nomlarini o\'rganish',
        'Ranglar va ularning tuslarini (light blue, dark green, bright red) bilish',
        '"Wear" (kiyib yurmoq - holat) va "Put on" (kiymoq - harakat) farqini ajratish'
      ],
      learningOutcomes: [
        'Bugun nima kiyib olganingizni va boshqalarning tashqi kiyimini inglizcha tasvirlaysiz',
        'Kiyim do\'konida o\'zingiz xohlagan rang va uslubdagi kiyimni aniq so\'ray olasiz'
      ],
      estimatedMinutes: 45,
      videoLesson: {
        title: 'Clothes and Colours in English - Vocabulary with Pictures and Real Sentences',
        videoUrl: 'https://www.youtube.com/embed/Q_EwuVHDb5U',
        durationMinutes: 9,
        explanationUz: 'Ushbu videoda kiyimlar, ranglar va ularning uyg\'unligi jonli misollarda ko\'rsatilgan.',
        transcriptEn: 'What are you wearing today? I am wearing a white cotton shirt, dark blue jeans, and comfortable black sneakers. Clothes words that always have two legs—trousers, jeans, glasses—are always plural! Wear is a state, put on is an action.',
        subtitlesEn: 'Shirt, T-shirt, trousers, jeans, jacket, coat, shoes, dress, skirt.',
        questions: [
          { id: 'vq38-1', question: 'Which noun is always plural in English grammar?', options: ['Trousers', 'Shirt', 'Dress', 'Coat'], correctIndex: 0, explanation: 'Trousers (shim) doimo ko\'plik hisoblanadi.' },
          { id: 'vq38-2', question: 'What is the difference between "wear" and "put on"?', options: ['"Wear" is wearing something already (state); "put on" is the action of dressing', 'They are strictly identical', '"Put on" is only for hats', 'None'], correctIndex: 0, explanation: '"Wear" egnida bo\'lish holati, "put on" kiyish harakatidir.' }
        ]
      },
      detailedTheory: {
        summaryUz: 'Kiyimlar va ranglar mavzusida sifatlarning otdan oldin kelishi (a blue shirt) va ko\'plikdagi kiyimlar qoidasi asosiy o\'rinda turadi.',
        rules: [
          {
            title: '1. Asosiy kiyimlar (Clothes vocabulary)',
            rule: '- T-shirt (futbolka), shirt (ko\'ylak/rubashka), blouse (ayollar kofta/bluzkasi)\n- trousers / pants (shim - DOIM ko\'plik: "These trousers are blue")\n- jeans (jinsi - DOIM ko\'plik)\n- shorts (shorti - DOIM ko\'plik)\n- dress (ko\'ylak - ayollar libosi), skirt (yubka)\n- sweater / jumper (sviter), hoodie (kapushonkali sviter)\n- jacket (kurtka), coat (palto)\n- shoes (poyafzal), boots (etiklar), sneakers / trainers (krossovka)\n- scarf (sharf), gloves (qo\'lqop), hat / cap (shlyapa / kepka)',
            commonMistakes: [
              'Xato: "This jeans is nice." -> To\'g\'ri: "These jeans are nice." (Jeans doimo ko\'plik fe\'l oladi!).',
              'Bitta jinsi yoki shim demoqchi bo\'lsangiz: "a pair of jeans" yoki "a pair of trousers" deyiladi.'
            ]
          },
          {
            title: '2. Ranglar (Colours)',
            rule: 'red, blue, green, yellow, black, white, brown, grey, orange, purple, pink.\nTuslari: light blue (och moviy), dark blue / navy (to\'q ko\'k), bright red (yorqin qizil).',
            formula: 'Colour + Noun (a red dress, black shoes)'
          },
          {
            title: '3. "Wear" vs "Put on"',
            rule: '- WEAR: egnida kiyib yurgan holat (He is wearing a suit today).\n- PUT ON: kiyish harakati (Put on your warm coat before going out!).'
          }
        ]
      },
      explanation: `Kiyimlar va Ranglar:
- White = Oq
- Black = Qora
- Red = Qizil
- Blue = Ko'k
- Dark green = To'q yashil
- Light yellow = Och sariq
- Brown = Jigarrang
- Grey = Kulrang

Kiyimlar:
- a suit = kostyum-shim
- a tie = galstuk
- a belt = kamar
- socks = paypoqlar
- sunglasses = quyosh ko'zoynagi
- a pair of shoes = bir juft poyafzal

Iboralar:
- He is wearing a blue shirt. (U ko'k ko'ylak kiyib olgan)
- Put on your shoes. (Poyafzalingizni kiying)
- Take off your jacket. (Kurtkangizni yeching)`,
      grammarRules: [
        {
          rule: 'Sifatlar ingliz tilida ko\'plik qo\'shimchasini olmaydi',
          formula: 'blue jeans (NOT blues jeans)',
          explanationUz: 'Ranglar sifat bo\'lgani uchun ot ko\'plik bo\'lsa ham sifat o\'zgarmaydi.',
          examples: [
            { english: 'She bought three red dresses.', uzbek: 'U uchta qizil ko\'ylak sotib oldi.' }
          ]
        }
      ],
      examples: [
        { id: 'ex38-1', english: 'Today I am wearing a white linen shirt and dark blue jeans.', uzbek: 'Bugun men oq zig\'irpoya ko\'ylak va to\'q ko\'k jinsi kiyib olganman.', audioText: 'Today I am wearing a white linen shirt and dark blue jeans.' },
        { id: 'ex38-2', english: 'Put on your warm woolen scarf and gloves; it is freezing outside.', uzbek: 'Issiq jun sharfingiz va qo\'lqoplaringizni kiying; tashqarida havo juda sovuq.', audioText: 'Put on your warm woolen scarf and gloves; it is freezing outside.' },
        { id: 'ex38-3', english: 'She looks elegant in that emerald green evening dress.', uzbek: 'U o\'sha zumrad yashil oqshom libosida juda nafis ko\'rinadi.', audioText: 'She looks elegant in that emerald green evening dress.' },
        { id: 'ex38-4', english: 'My father wears a formal black suit and silk tie to business meetings.', uzbek: 'Otam ish uchrashuvlariga rasmiy qora kostyum va ipak galstuk kiyadi.', audioText: 'My father wears a formal black suit and silk tie to business meetings.' },
        { id: 'ex38-5', english: 'These leather boots are extremely comfortable for walking in winter.', uzbek: 'Bu charm etiklar qishda piyoda yurish uchun nihoyatda qulay.', audioText: 'These leather boots are extremely comfortable for walking in winter.' },
        { id: 'ex38-6', english: 'Take off your muddy shoes before stepping onto the carpet.', uzbek: 'Gilamga qadam qo\'yishdan oldin loyli poyafzalingizni yeching.', audioText: 'Take off your muddy shoes before stepping onto the carpet.' },
        { id: 'ex38-7', english: 'I need to buy a pair of running sneakers for my morning workouts.', uzbek: 'Ertalabki mashg\'ulotlarim uchun bir juft yugurish krossovkasi sotib olishim kerak.', audioText: 'I need to buy a pair of running sneakers for my morning workouts.' },
        { id: 'ex38-8', english: 'He always wears dark sunglasses on bright sunny summer days.', uzbek: 'U yozning yorqin quyoshli kunlarida doimo qora ko\'zoynak taqadi.', audioText: 'He always wears dark sunglasses on bright sunny summer days.' },
        { id: 'ex38-9', english: 'Which colour do you prefer, light grey or beige?', uzbek: 'Qaysi rangni afzal ko\'rasiz, och kulrangmi yoki sarg\'ish-jigarrang (bej)?', audioText: 'Which colour do you prefer, light grey or beige?' },
        { id: 'ex38-10', english: 'Her cozy oversized hoodie keeps her warm while studying.', uzbek: 'Uning qulay keng xudisi dars qilayotganda uni issiq tutadi.', audioText: 'Her cozy oversized hoodie keeps her warm while studying.' }
      ],
      vocabulary: [
        { id: 'v38-1', word: 'shirt', transcription: '/ʃɜːt/', partOfSpeech: 'noun', translation: 'ko\'ylak (tugmali erkaklar ko\'ylagi)', example: 'A white shirt.', audioText: 'shirt' },
        { id: 'v38-2', word: 'T-shirt', transcription: '/ˈtiː ʃɜːt/', partOfSpeech: 'noun', translation: 'futbolka', example: 'A cotton T-shirt.', audioText: 'T-shirt' },
        { id: 'v38-3', word: 'trousers', transcription: '/ˈtraʊzɪz/', partOfSpeech: 'noun', translation: 'shim (doim ko\'plik)', example: 'Black trousers.', audioText: 'trousers' },
        { id: 'v38-4', word: 'jeans', transcription: '/dʒiːnz/', partOfSpeech: 'noun', translation: 'jinsi shim (doim ko\'plik)', example: 'Blue jeans.', audioText: 'jeans' },
        { id: 'v38-5', word: 'dress', transcription: '/dres/', partOfSpeech: 'noun', translation: 'ko\'ylak (ayollar libosi)', example: 'A summer dress.', audioText: 'dress' },
        { id: 'v38-6', word: 'skirt', transcription: '/skɜːt/', partOfSpeech: 'noun', translation: 'yubka', example: 'A pleated skirt.', audioText: 'skirt' },
        { id: 'v38-7', word: 'jacket', transcription: '/ˈdʒækɪt/', partOfSpeech: 'noun', translation: 'kurtka, kalta palto', example: 'A warm jacket.', audioText: 'jacket' },
        { id: 'v38-8', word: 'coat', transcription: '/kəʊt/', partOfSpeech: 'noun', translation: 'palto', example: 'A winter coat.', audioText: 'coat' },
        { id: 'v38-9', word: 'sweater', transcription: '/ˈswetə/', partOfSpeech: 'noun', translation: 'sviter, jemper', example: 'A wool sweater.', audioText: 'sweater' },
        { id: 'v38-10', word: 'shoes', transcription: '/ʃuːz/', partOfSpeech: 'noun', translation: 'poyafzal, tufli', example: 'Leather shoes.', audioText: 'shoes' },
        { id: 'v38-11', word: 'boots', transcription: '/buːts/', partOfSpeech: 'noun', translation: 'etiklar', example: 'Winter boots.', audioText: 'boots' },
        { id: 'v38-12', word: 'sneakers', transcription: '/ˈsniːkəz/', partOfSpeech: 'noun', translation: 'krossovka', example: 'Running sneakers.', audioText: 'sneakers' },
        { id: 'v38-13', word: 'scarf', transcription: '/skɑːf/', partOfSpeech: 'noun', translation: 'sharf', example: 'Wrap the warm scarf.', audioText: 'scarf' },
        { id: 'v38-14', word: 'gloves', transcription: '/ɡlʌvz/', partOfSpeech: 'noun', translation: 'qo\'lqop', example: 'Leather gloves.', audioText: 'gloves' },
        { id: 'v38-15', word: 'suit', transcription: '/suːt/', partOfSpeech: 'noun', translation: 'kostyum-shim', example: 'A business suit.', audioText: 'suit' },
        { id: 'v38-16', word: 'tie', transcription: '/taɪ/', partOfSpeech: 'noun', translation: 'galstuk', example: 'A silk tie.', audioText: 'tie' },
        { id: 'v38-17', word: 'belt', transcription: '/belt/', partOfSpeech: 'noun', translation: 'kamar', example: 'A brown leather belt.', audioText: 'belt' },
        { id: 'v38-18', word: 'wear', transcription: '/weə/', partOfSpeech: 'verb', translation: 'kiyib yurmoq (holat)', example: 'She wears a hat.', audioText: 'wear' },
        { id: 'v38-19', word: 'put on', transcription: '/pʊt ɒn/', partOfSpeech: 'phrasal verb', translation: 'kiymoq (harakat)', example: 'Put on your shoes.', audioText: 'put on' },
        { id: 'v38-20', word: 'take off', transcription: '/teɪk ɒf/', partOfSpeech: 'phrasal verb', translation: 'yechmoq (kiyim)', example: 'Take off your coat.', audioText: 'take off' }
      ],
      listening: {
        title: 'Dressing for a Job Interview',
        audioUrl: '',
        speakers: ['Madina', 'Shahlo'],
        transcript: `Madina: Shahlo, look at these two outfits. Which one should I wear to my corporate job interview tomorrow?
Shahlo: What options do you have?
Madina: Option one is this navy blue business suit with a crisp white blouse. Option two is a black dress with a light grey jacket.
Shahlo: Both look professional! But the navy blue suit with the white blouse looks very sharp and confident.
Madina: What shoes should I put on?
Shahlo: Wear classic black leather shoes and a modest necklace. You will make a brilliant impression!`,
        translationUz: `Madina: Shahlo, mana bu ikkita kiyimga qara. Ertaga kompaniyadagi ish intervyusiga qaysi birini kiyib borishim kerak?
Shahlo: Qanday variantlaring bor?
Madina: Birinchi variant — to'q ko'k biznes kostyum-shim va oppoq bluzka. Ikkinchi variant — qora ko'ylak va och kulrang kurtka.
Shahlo: Ikkalasi ham professional ko'rinadi! Ammo to'q ko'k kostyum va oq bluzka juda jiddiy va o'ziga ishongan ko'rinish beradi.
Madina: Qaysi poyafzalni kiyay?
Shahlo: Klassik qora charm tufli va sodda marjon taqgin. Ajoyib taassurot qoldirasan!`,
        questions: [
          { id: 'lq38-1', question: 'Which outfit does Shahlo recommend for the interview?', options: ['The navy blue business suit with a white blouse', 'Sportswear', 'A red casual dress', 'Jeans and hoodie'], correctIndex: 0, explanation: 'To\'q ko\'k kostyum va oq bluzka.' },
          { id: 'lq38-2', question: 'What shoes does she suggest wearing?', options: ['Running sneakers', 'Classic black leather shoes', 'Sandals', 'Boots'], correctIndex: 1, explanation: 'Klassik qora charm tufli.' }
        ]
      },
      reading: {
        title: 'The Timeless Elegance of Traditional Uzbek Silk Ikat',
        content: `Traditional garments in Uzbekistan are world-renowned for their vibrant jewel tones, intricate geometric abstractions, and centuries-old handwoven techniques known as Ikat (or Abrbandi, meaning "cloud-tying").

From Margilan silk factories to local artisans in the Fergana Valley, master craftsmen extract natural pigments from pomegranates, walnut shells, and madder roots to produce vivid crimson, saffron yellow, and royal azure dyes. Women traditionally wear flowing silk dresses called "atlas" and "adras", matched with embroidered skullcaps ("doppa") and silver filigree jewelry.

Men wear comfortable quilted robes known as "chapan", cinched at the waist with an intricately folded silk sash ("kars"). In contemporary global fashion, top international designers frequently incorporate Uzbek Ikat patterns into luxury runway collections, celebrating a heritage where every woven thread tells a poetic story of nature.`,
        translationUz: `O'zbekistondagi an'anaviy liboslar o'zining yorqin qimmatbaho ranglari, murakkab geometrik abstraksiyalari va ko'p asrlik qo'lda to'qilgan "Ikat" (yoki Abrbandi — "bulutni bog'lash") uslubi bilan butun dunyoga mashhurdir.

Marg'ilon ipakchilik fabrikalaridan tortib Farg'ona vodiysi hunarmandlarigacha usta to'quvchilar anor po'sti, yong'oq po'chog'i va ro'yan ildizidan tabiiy bo'yoqlar olib, to'q qizil, za'faron sariq va shohona ko'k ranglarni hosil qiladilar. Ayollar an'anaviy tarzda "atlas" va "adras" deb nomlanuvchi keng ipak ko'ylaklar, naqshinkor do'ppilar va kumush taqinchoqlar kiyishadi.

Erkaklar esa beliga ipak belbog' ("kars") bog'langan "chopon" deb ataluvchi qulay paxtali to'nlarni kiyishadi. Bugungi zamonaviy global modada yetakchi jahon dizaynerlari o'zbek ikat naqshlarini yuqori moda podiumlariga kiritib, har bir to'qilgan ipida tabiat madh etilgan qadimiy merosni sharaflaydilar.`,
        vocabularyFootnotes: [
          { word: 'handwoven', meaning: 'qo\'lda to\'qilgan' },
          { word: 'quilted robe', meaning: 'paxtali chopon' },
          { word: 'pigment', meaning: 'tabiiy bo\'yoq moddasi' }
        ],
        comprehensionQuestions: [
          { id: 'rq38-1', question: 'What does "Abrbandi" mean in traditional silk weaving?', options: ['Cloud-tying', 'Gold making', 'Shoe making', 'Wool spinning'], correctIndex: 0, explanation: '"Cloud-tying" (bulutni bog\'lash).' },
          { id: 'rq38-2', question: 'What are traditional quilted robes called?', options: ['Jeans', 'Chapan', 'Hoodie', 'T-shirt'], correctIndex: 1, explanation: 'Chopon (chapan).' }
        ]
      },
      speaking: {
        dialogues: [
          { speaker: 'A', text: 'What is your favourite colour for clothes?' },
          { speaker: 'B', text: 'I love wearing dark blue and beige; they match easily with everything.' },
          { speaker: 'A', text: 'Do you prefer formal suits or casual jeans?' },
          { speaker: 'B', text: 'I definitely prefer casual jeans and comfortable cotton T-shirts.' }
        ],
        questionsAndAnswers: [
          { question: 'What are you wearing today?', answer: 'I am wearing a black sweater, blue jeans, and white sneakers.' },
          { question: 'What do you wear when it is raining?', answer: 'I wear a waterproof raincoat and waterproof boots.' }
        ],
        pronunciationDrills: [
          'Trousers /ˈtraʊzɪz/',
          'Clothes /kləʊðz/ (yoki /kləʊz/, diqqat: "klo-zes" EMAS!)',
          'Suit /suːt/'
        ],
        task: 'O\'zingiz bugun nima kiyib olganingizni va ranglarini ingliz tilida 4 ta gapda aytib bering.'
      },
      writing: {
        prompt: 'Sevimli kiyimlaringiz va ranglaringiz haqida 6-8 ta gap yozing ("My favourite clothes are...", "I love wearing...", "These trousers are...").',
        sentenceStarters: [
          'My favourite clothes are ...',
          'I usually wear ... when I go to ...',
          'My favourite colour to wear is ... because ...',
          'In winter, I always put on ...',
          'I don\'t like wearing ...'
        ],
        modelResponse: 'My favourite everyday clothes are comfortable cotton T-shirts and blue denim jeans. When I go to university, I wear a smart white shirt with dark trousers. My favourite colour to wear is navy blue because it looks clean and modern. In winter, I always put on a thick wool coat, a scarf, and warm gloves. I don\'t like wearing tight shoes.'
      },
      interactivePractice: [
        { id: 'p38-1', type: 'multiple_choice', prompt: 'Which sentence has correct subject-verb agreement?', options: ['These jeans are very comfortable.', 'These jeans is very comfortable.', 'This jeans are comfortable.', 'Jeans is nice.'], correctAnswer: 'These jeans are very comfortable.', points: 10, explanation: 'Jeans ko\'plikda bo\'ladi (are).' },
        { id: 'p38-2', type: 'fill_blank', prompt: 'Put ___ your jacket; it is cold outside. (on / off / in)', correctAnswer: 'on', points: 10 },
        { id: 'p38-3', type: 'multiple_choice', prompt: 'What is the opposite of "put on"?', options: ['Take off', 'Wear up', 'Take down', 'Get in'], correctAnswer: 'Take off', points: 10 },
        { id: 'p38-4', type: 'matching', prompt: 'Match clothing with body parts:', pairs: [
          { left: 'Hat / cap', right: 'Head' },
          { left: 'Scarf', right: 'Neck' },
          { left: 'Gloves', right: 'Hands' },
          { left: 'Boots', right: 'Feet' }
        ], points: 15 },
        { id: 'p38-5', type: 'sentence_reorder', prompt: 'Put words in order:', words: ['wearing', 'a', 'is', 'She', 'red', 'dress'], correctSentence: 'She is wearing a red dress', points: 10 },
        { id: 'p38-6', type: 'true_false', prompt: 'The word "clothes" is pronounced in three syllables: /kləʊ-θe-s/.', correctAnswer: 'false', points: 10, explanation: 'Noto\'g\'ri! "Clothes" bir bo\'g\'inli /kləʊðz/ yoki /kləʊz/ deb aytiladi.' },
        { id: 'p38-7', type: 'translation', prompt: 'Tarjima: "U (o\'g\'il bola) ko\'k ko\'ylak kiyib olgan."', correctAnswer: 'He is wearing a blue shirt', options: ['He is wearing a blue shirt', 'He wear blue shirt', 'He puts blue shirt', 'He is blue shirt'], points: 10 },
        { id: 'p38-8', type: 'error_correction', prompt: 'Fix: "She bought two blues skirts."', sentenceWithMistake: 'She bought two blues skirts.', correctedSentence: 'She bought two blue skirts.', points: 10 },
        { id: 'p38-9', type: 'multiple_choice', prompt: 'Formal men\'s outfit comprising a jacket and trousers:', options: ['Suit', 'Hoodie', 'Shorts', 'T-shirt'], correctAnswer: 'Suit', points: 10 },
        { id: 'p38-10', type: 'dialogue_complete', prompt: 'A: "What are you wearing today?" B: "I am wearing black ___ and a sweater."', options: ['trousers', 'trouser', 'a trousers', 'one trousers'], correctAnswer: 'trousers', points: 10 },
        { id: 'p38-11', type: 'fill_blank', prompt: 'A pair of ___ (krossovka) for jogging.', correctAnswer: 'sneakers', points: 10 },
        { id: 'p38-12', type: 'word_order', prompt: 'Order:', words: ['jacket', 'Take', 'your', 'off'], correctSentence: 'Take off your jacket', points: 10 },
        { id: 'p38-13', type: 'multiple_choice', prompt: 'Which word means very dark blue color?', options: ['Navy', 'Pink', 'Yellow', 'Cyan'], correctAnswer: 'Navy', points: 10 },
        { id: 'p38-14', type: 'fill_blank', prompt: 'She is wearing a beautiful gold ___ (uzuk) on her finger.', correctAnswer: 'ring', points: 10 },
        { id: 'p38-15', type: 'multiple_choice', prompt: 'Correct spelling of the neck warmer:', options: ['Scarf', 'Skarf', 'Skarth', 'Scharf'], correctAnswer: 'Scarf', points: 10 }
      ],
      gamification: {
        xpReward: 100,
        badgeUnlocked: 'Fashion Stylist',
        badgeIcon: 'Sparkles',
        streakBonus: true
      },
      finalQuiz: [
        { id: 'fq38-1', question: 'How is "clothes" pronounced?', options: ['One syllable /kləʊðz/ or /kləʊz/', 'Two syllables /kləʊ-θɪz/', 'Three syllables /kləʊ-ðe-s/', '/klɒts/'], correctIndex: 0, explanation: '/kləʊðz/ (bir bo\'g\'inli).' },
        { id: 'fq38-2', question: 'Choose the correct sentence:', options: ['My trousers are black.', 'My trousers is black.', 'My trouser are black.', 'My trouser is black.'], correctIndex: 0, explanation: 'trousers are.' },
        { id: 'fq38-3', question: 'What is the action of putting clothes on your body called?', options: ['Put on', 'Wear out', 'Take away', 'Hold up'], correctIndex: 0, explanation: 'Put on.' },
        { id: 'fq38-4', question: 'What is the opposite of "put on"?', options: ['Take off', 'Put down', 'Get off', 'Turn off'], correctIndex: 0, explanation: 'Take off.' },
        { id: 'fq38-5', question: 'What color is "navy"?', options: ['Dark blue', 'Light pink', 'Bright red', 'Pale green'], correctIndex: 0, explanation: 'To\'q ko\'k.' },
        { id: 'fq38-6', question: 'Where do you wear a belt?', options: ['Around your waist', 'On your feet', 'On your head', 'On your ears'], correctIndex: 0, explanation: 'Beldan taqiladi.' },
        { id: 'fq38-7', question: 'What is a "tie"?', options: ['Galstuk', 'Kamar', 'Qo\'lqop', 'Etik'], correctIndex: 0, explanation: 'Galstuk.' },
        { id: 'fq38-8', question: 'Complete: "He bought a ___ of brown leather shoes."', options: ['pair', 'pack', 'set', 'couple'], correctIndex: 0, explanation: 'a pair of shoes.' },
        { id: 'fq38-9', question: 'Which item protects hands from cold weather?', options: ['Gloves', 'Socks', 'Ties', 'Belts'], correctIndex: 0, explanation: 'Gloves.' },
        { id: 'fq38-10', question: 'Why don\'t we say "reds dresses"?', options: ['Adjectives in English never take plural -s', 'Red is irregular', 'Dress is uncountable', 'None'], correctIndex: 0, explanation: 'Sifatlarga ko\'plik -s qo\'shilmaydi.' }
      ],
      homework: {
        taskTitle: 'Mening shkafdagi kiyimlarim',
        instructions: 'O\'zingiz eng ko\'p kiyadigan 4 ta kiyimni va ularning ranglarini ingliz tilida "I have a pair of...", "I wear..." iboralari yordamida yozing.',
        minWords: 60,
        submissionType: 'text'
      },
      teacherReview: {
        criteria: ['Kiyimlar va ranglar to\'g\'ri moslashtirilishi', 'Trousers/jeans ko\'plik ekaniga amal qilingani', 'Wear vs Put on farqi'],
        aiReviewPrompt: 'Verify plural agreement with trousers/jeans and correct clothing vocabulary.'
      },
      completion: {
        minPassingScore: 75,
        unlockNextLesson: true
      }
    },

    // LESSON 39: Countries and Nationalities
    {
      id: 'les-a1-39',
      order: 39,
      moduleId: 'mod-a1-10',
      moduleTitle: 'MODUL 10. AROUND THE WORLD',
      level: 'A1',
      title: '39. Countries and Nationalities (Mamlakatlar va Millatlar)',
      description: 'Davlatlar, millatlar va tillar: Uzbekistan -> Uzbek, the UK -> British, the USA -> American, Germany -> German, Japan -> Japanese va katta harf qoidasi.',
      objectives: [
        'Eng yirik 20 dan ortiq davlatlar, ularning millatlari va rasmiy tillarini o\'rganish',
        'Mamlakat, millat va til nomlari ingliz tilida HAR DOIM katta harf bilan yozilishini bilish',
        '"Where are you from?" va "Where do you come from?" savollariga to\'liq javob berish'
      ],
      learningOutcomes: [
        'O\'zingizning fuqaroligingiz, yurtingiz va ona tilingizni chet elliklarga faxr bilan aytasiz',
        'Dunyoning istalgan burchagidan kelgan suhbatdoshdan qayerdan ekanini odob bilan so\'raysiz'
      ],
      estimatedMinutes: 45,
      videoLesson: {
        title: 'Countries, Nationalities and Languages in English with Flags and Correct Pronunciation',
        videoUrl: 'https://www.youtube.com/embed/gU9H4-R1hEg',
        durationMinutes: 9,
        explanationUz: 'Ushbu videoda dunyo xaritasi, bayroqlar va millat qo\'shimchalari (-an, -ish, -ese) tushuntiriladi.',
        transcriptEn: 'Where are you from? I am from Uzbekistan, I am Uzbek. He is from the United Kingdom, he is British. She is from Japan, she is Japanese. Remember the golden rule: ALWAYS capitalize countries, nationalities, and languages in English!',
        subtitlesEn: 'Uzbekistan/Uzbek, UK/British, USA/American, Germany/German, Japan/Japanese.',
        questions: [
          { id: 'vq39-1', question: 'Do countries and nationalities always begin with a capital letter in English?', options: ['Yes, always!', 'No, only at start of sentence', 'Only English', 'Never'], correctIndex: 0, explanation: 'Ingliz tilida davlat, millat va til nomlari DOIMO katta harf bilan yoziladi.' },
          { id: 'vq39-2', question: 'What is the nationality of someone from Japan?', options: ['Japanish', 'Japanese', 'Japanian', 'Japonese'], correctIndex: 1, explanation: 'Japan -> Japanese.' }
        ]
      },
      detailedTheory: {
        summaryUz: 'Mamlakat (Country) — joy nomi bo\'lib "from" bilan keladi (from Uzbekistan). Millat (Nationality) esa sifat bo\'lib to be bilan keladi (I am Uzbek).',
        rules: [
          {
            title: '1. Millat qo\'shimchalari guruhlari (Suffixes)',
            rule: '1) -an / -ian: Uzbekistan -> Uzbek, America -> American, Italy -> Italian, Russia -> Russian, Canada -> Canadian, Germany -> German\n2) -ish: England -> English, Britain -> British, Spain -> Spanish, Turkey -> Turkish, Poland -> Polish\n3) -ese: China -> Chinese, Japan -> Japanese, Portugal -> Portuguese, Vietnam -> Vietnamese\n4) -i: Kazakhstan -> Kazakh, Pakistan -> Pakistani, Tajikistan -> Tajik',
            explanationUz: 'Millat nomlari tilda sifat vazifasini ham bajaradi (Italian pizza, Turkish tea).'
          },
          {
            title: '2. "Where are you from?" vs "Where do you come from?"',
            rule: 'Ikkala savol ham kelib chiqish mamlakatini so\'raydi.',
            formula: '- Where are you from? — I am from Uzbekistan.\n- Where do you come from? — I come from Samarkand.',
            commonMistakes: [
              'Xato: "I am from Uzbek." (Uzbek millat, davlat emas! To\'g\'risi: "I am from Uzbekistan" yoki "I am Uzbek").',
              'Xato: "english language" kichik harf bilan yozish (Tillar doimo bosh harf bilan: English, Uzbek, Spanish).'
            ]
          }
        ]
      },
      explanation: `Mamlakat, Millat va Tillar jadvali:
- **Uzbekistan** -> Uzbek -> Uzbek language
- **United Kingdom (UK)** -> British -> English
- **United States (USA)** -> American -> English
- **Germany** -> German -> German language
- **France** -> French -> French language
- **Italy** -> Italian -> Italian language
- **Spain** -> Spanish -> Spanish language
- **Turkey** -> Turkish -> Turkish language
- **China** -> Chinese -> Chinese / Mandarin
- **Japan** -> Japanese -> Japanese language
- **South Korea** -> Korean -> Korean language
- **Russia** -> Russian -> Russian language`,
      grammarRules: [
        {
          rule: 'Davlat nomlarida "The" artikli',
          formula: 'the UK, the USA, the United Arab Emirates (UAE)',
          explanationUz: 'Birlashgan (United, Kingdom, Republic) davlatlar oldidan "the" artikli qo\'yiladi.',
          examples: [
            { english: 'He lives in the United Kingdom.', uzbek: 'U Buyuk Britaniyada yashaydi.' }
          ]
        }
      ],
      examples: [
        { id: 'ex39-1', english: 'Where are you from? — I am from Uzbekistan, and I am proud of my heritage.', uzbek: 'Qayerdansiz? — Men O\'zbekistondanman va o\'z merosim bilan faxrlanaman.', audioText: 'Where are you from? I am from Uzbekistan, and I am proud of my heritage.' },
        { id: 'ex39-2', english: 'She is French; she comes from a picturesque village near Paris.', uzbek: 'U fransuz; u Parij yaqinidagi go\'zal qishloqdan kelgan.', audioText: 'She is French; she comes from a picturesque village near Paris.' },
        { id: 'ex39-3', english: 'My English teacher is British; he was born in London.', uzbek: 'Ingliz tili o\'qituvchim britaniyalik; u Londonda tug\'ilgan.', audioText: 'My English teacher is British; he was born in London.' },
        { id: 'ex39-4', english: 'They love eating traditional Italian pizza and Turkish sweets.', uzbek: 'Ular an\'anaviy italyancha pitssa va turkcha shirinliklarni yeyishni yaxshi ko\'rishadi.', audioText: 'They love eating traditional Italian pizza and Turkish sweets.' },
        { id: 'ex39-5', english: 'Tokyo is the bustling capital city of Japan.', uzbek: 'Tokio — Yaponiyaning qaynagan poytaxt shahri.', audioText: 'Tokyo is the bustling capital city of Japan.' },
        { id: 'ex39-6', english: 'Do you speak German or Spanish?', uzbek: 'Siz nemischa gapirasizmi yoki ispanchami?', audioText: 'Do you speak German or Spanish?' },
        { id: 'ex39-7', english: 'The United States has fifty individual states.', uzbek: 'Amerika Qo\'shma Shtatlari ellikta alohida shtatdan iborat.', audioText: 'The United States has fifty individual states.' },
        { id: 'ex39-8', english: 'He is learning Chinese because his company trades with Beijing.', uzbek: 'U xitoy tilini o\'rganmoqda, chunki uning kompaniyasi Pekin bilan savdo qiladi.', audioText: 'He is learning Chinese because his company trades with Beijing.' },
        { id: 'ex39-9', english: 'Many international students study at universities in Berlin.', uzbek: 'Ko\'plab xalqaro talabalar Berlindagi universitetlarda tahsil olishadi.', audioText: 'Many international students study at universities in Berlin.' },
        { id: 'ex39-10', english: 'Can you introduce yourself in Uzbek and English?', uzbek: 'O\'zingizni o\'zbek va ingliz tillarida tanishtira olasizmi?', audioText: 'Can you introduce yourself in Uzbek and English?' }
      ],
      vocabulary: [
        { id: 'v39-1', word: 'country', transcription: '/ˈkʌntri/', partOfSpeech: 'noun', translation: 'mamlakat, davlat', example: 'A beautiful country.', audioText: 'country' },
        { id: 'v39-2', word: 'nationality', transcription: '/ˌnæʃəˈnæləti/', partOfSpeech: 'noun', translation: 'millat, fuqarolik', example: 'What is your nationality?', audioText: 'nationality' },
        { id: 'v39-3', word: 'language', transcription: '/ˈlæŋɡwɪdʒ/', partOfSpeech: 'noun', translation: 'til', example: 'Foreign languages.', audioText: 'language' },
        { id: 'v39-4', word: 'capital', transcription: '/ˈkæpɪtl/', partOfSpeech: 'noun', translation: 'poytaxt', example: 'Tashkent is the capital.', audioText: 'capital' },
        { id: 'v39-5', word: 'Uzbekistan', transcription: '/ʊzˌbekɪˈstɑːn/', partOfSpeech: 'noun', translation: 'O\'zbekiston', example: 'Welcome to Uzbekistan.', audioText: 'Uzbekistan' },
        { id: 'v39-6', word: 'Uzbek', transcription: '/ˈʊzbek/', partOfSpeech: 'adjective', translation: 'o\'zbek, o\'zbekcha', example: 'Uzbek hospitality.', audioText: 'Uzbek' },
        { id: 'v39-7', word: 'Britain', transcription: '/ˈbrɪtn/', partOfSpeech: 'noun', translation: 'Britaniya', example: 'Live in Britain.', audioText: 'Britain' },
        { id: 'v39-8', word: 'British', transcription: '/ˈbrɪtɪʃ/', partOfSpeech: 'adjective', translation: 'britaniyalik, inglizcha', example: 'British culture.', audioText: 'British' },
        { id: 'v39-9', word: 'America', transcription: '/əˈmerɪkə/', partOfSpeech: 'noun', translation: 'Amerika', example: 'Travel to America.', audioText: 'America' },
        { id: 'v39-10', word: 'American', transcription: '/əˈmerɪkən/', partOfSpeech: 'adjective', translation: 'amerikalik', example: 'American cars.', audioText: 'American' },
        { id: 'v39-11', word: 'Germany', transcription: '/ˈdʒɜːməni/', partOfSpeech: 'noun', translation: 'Germaniya', example: 'Berlin is in Germany.', audioText: 'Germany' },
        { id: 'v39-12', word: 'German', transcription: '/ˈdʒɜːmən/', partOfSpeech: 'adjective', translation: 'nemis, nemischa', example: 'Speak German.', audioText: 'German' },
        { id: 'v39-13', word: 'France', transcription: '/frɑːns/', partOfSpeech: 'noun', translation: 'Fransiya', example: 'Paris, France.', audioText: 'France' },
        { id: 'v39-14', word: 'French', transcription: '/frentʃ/', partOfSpeech: 'adjective', translation: 'fransuz, fransuzcha', example: 'French perfume.', audioText: 'French' },
        { id: 'v39-15', word: 'Spain', transcription: '/speɪn/', partOfSpeech: 'noun', translation: 'Ispaniya', example: 'Madrid, Spain.', audioText: 'Spain' },
        { id: 'v39-16', word: 'Spanish', transcription: '/ˈspænɪʃ/', partOfSpeech: 'adjective', translation: 'ispan, ispancha', example: 'Spanish music.', audioText: 'Spanish' },
        { id: 'v39-17', word: 'Italy', transcription: '/ˈɪtəli/', partOfSpeech: 'noun', translation: 'Italiya', example: 'Rome is in Italy.', audioText: 'Italy' },
        { id: 'v39-18', word: 'Italian', transcription: '/ɪˈtæliən/', partOfSpeech: 'adjective', translation: 'italyan, italyancha', example: 'Italian cuisine.', audioText: 'Italian' },
        { id: 'v39-19', word: 'Japan', transcription: '/dʒəˈpæn/', partOfSpeech: 'noun', translation: 'Yaponiya', example: 'Fly to Japan.', audioText: 'Japan' },
        { id: 'v39-20', word: 'Japanese', transcription: '/ˌdʒæpəˈniːz/', partOfSpeech: 'adjective', translation: 'yapon, yaponcha', example: 'Japanese technology.', audioText: 'Japanese' }
      ],
      listening: {
        title: 'International Student Gathering',
        audioUrl: '',
        speakers: ['MC', 'Student'],
        transcript: `MC: Welcome to our international student conference! Where are you from, please?
Student: Hello! I am from Uzbekistan. My hometown is Samarkand.
MC: Wonderful! And which languages do you speak?
Student: I speak Uzbek as my native language, Russian fluently, and I study English here.
MC: Fantastic. Meet Marco beside you; he is Italian, from Florence. And Yuki over there is Japanese, from Kyoto. Have a great intercultural evening!`,
        translationUz: `Boshlovchi: Xalqaro talabalar konferensiyamizga xush kelibsiz! Qayerdansiz?
Talaba: Assalomu alaykum! Men O'zbekistondanman. Mening ona shahrim — Samarqand.
Boshlovchi: Ajoyib! Qaysi tillarda gapirasiz?
Talaba: Ona tilim o'zbek tili, rus tilida ravon so'zlashaman va bu yerda ingliz tilini o'rganmoqdaman.
Boshlovchi: Ajoyib. Yoningizdagi Marko bilan tanishing; u italiyalik, Florentsiyadan. Ana u yerdagi Yuki esa yaponiyalik, Kioto shahridan. Madaniyatlararo ajoyib oqshom tilayman!`,
        questions: [
          { id: 'lq39-1', question: 'Where is the student from?', options: ['Uzbekistan', 'Italy', 'Japan', 'France'], correctIndex: 0, explanation: 'O\'zbekistondan (Uzbekistan).' },
          { id: 'lq39-2', question: 'Where does Yuki come from?', options: ['Japan (Kyoto)', 'Italy', 'Uzbekistan', 'Spain'], correctIndex: 0, explanation: 'Yaponiya (Japan).' }
        ]
      },
      reading: {
        title: 'Global Citizens in the Modern Era',
        content: `In our interconnected 21st century, the boundaries separating countries and nationalities are increasingly permeable as cross-border education, remote employment, and tourism expand.

Take the example of Sofia: she was born in Spain, holds German citizenship through her parents, and currently designs user interfaces for an American technology firm in Tokyo. She speaks Spanish at home, German with relatives, English during professional video conferences, and conversational Japanese while shopping.

Individuals like Sofia are known as "global citizens". They demonstrate that possessing deep pride in one\'s ancestral homeland can exist harmoniously with profound curiosity about global traditions. Embracing foreign languages builds bridges of mutual respect, dispelling prejudice and fostering peace.`,
        translationUz: `Bir-biriga chambarchas bog'langan 21-asrda chegaralar orqali ta'lim, masofaviy ish va turizm kengayib borishi bilan mamlakatlar va millatlarni ajratib turuvchi to'siqlar tobora yo'qolib bormoqda.

Sofiya misolini olaylik: u Ispaniyada tug'ilgan, ota-onasi tufayli Germaniya fuqaroligiga ega va hozirda Tokiodagi Amerika texnologiya firmasida foydalanuvchi interfeyslarini loyihalashtiradi. U uyda ispancha, qarindoshlari bilan nemischa, xalqaro videokonferensiyalarda inglizcha va xarid paytida yaponcha so'zlashadi.

Sofiya kabi insonlar "dunyo fuqarolari" (global citizens) deb ataladi. Ular o'z ota-bobolari vatani bilan faxrlanish bilan birga, butun dunyo an'analariga hurmat bilan yashash mumkinligini isbotlaydilar. Xorijiy tillarni o'rganish xalqlar o'rtasida o'zaro hurmat ko'priklari quradi va adovatni yo'qotadi.`,
        vocabularyFootnotes: [
          { word: 'permeable', meaning: 'o\'tkazuvchan, ochiq' },
          { word: 'ancestral', meaning: 'ajdodlarga oid' },
          { word: 'prejudice', meaning: 'noto\'g\'ri tushuncha, xurofot' }
        ],
        comprehensionQuestions: [
          { id: 'rq39-1', question: 'Where was Sofia born?', options: ['In Spain', 'In Germany', 'In Japan', 'In America'], correctIndex: 0, explanation: 'Ispaniyada tug\'ilgan.' },
          { id: 'rq39-2', question: 'What language does she speak during professional meetings?', options: ['English', 'German', 'Spanish', 'Japanese'], correctIndex: 0, explanation: 'Ingliz tili (English).' }
        ]
      },
      speaking: {
        dialogues: [
          { speaker: 'A', text: 'Where are you from?' },
          { speaker: 'B', text: 'I am from Uzbekistan. What about you?' },
          { speaker: 'A', text: 'I am from the UK, from Manchester.' },
          { speaker: 'B', text: 'Nice to meet you! Do you speak any other languages?' },
          { speaker: 'A', text: 'A little bit of Spanish.' }
        ],
        questionsAndAnswers: [
          { question: 'What is your nationality?', answer: 'I am Uzbek.' },
          { question: 'What is the capital city of your country?', answer: 'Tashkent is the capital city of Uzbekistan.' }
        ],
        pronunciationDrills: [
          'Uzbekistan /ʊzˌbekɪˈstɑːn/, Uzbek /ˈʊzbek/',
          'Japan /dʒəˈpæn/ (urg\'u 2-bo\'g\'inda), Japanese /ˌdʒæpəˈniːz/',
          'Germany /ˈdʒɜːməni/, German /ˈdʒɜːmən/'
        ],
        task: 'O\'zingizning yurtingiz, millatingiz va gaplasha oladigan tillaringiz haqida 4 ta gap ayting.'
      },
      writing: {
        prompt: 'O\'zingiz va 2 ta xorijiy do\'stingiz (kelib chiqishi, yurti, tili) haqida 5-7 ta gap yozing ("I am from...", "He is from...", "He speaks..."). Bosh harflar qoidasiga qat\'iy rioya qiling.',
        sentenceStarters: [
          'I come from ... and my nationality is ...',
          'I speak ... and ...',
          'My friend John is from ... and he is ...',
          'He speaks ... fluently.',
          'My friend Yuki comes from ...'
        ],
        modelResponse: 'I come from Uzbekistan and my nationality is Uzbek. I speak Uzbek as my native tongue and English as my foreign language. My friend David is from the United Kingdom; he is British and speaks English. My classmate Marco comes from Italy. He is Italian, and he cooks authentic Italian pasta for us.'
      },
      interactivePractice: [
        { id: 'p39-1', type: 'multiple_choice', prompt: 'Someone from Germany is:', options: ['German', 'Germanyish', 'Germanian', 'Germani'], correctAnswer: 'German', points: 10 },
        { id: 'p39-2', type: 'multiple_choice', prompt: 'Country corresponding to "Spanish":', options: ['Spain', 'Spania', 'Spanland', 'Spano'], correctAnswer: 'Spain', points: 10 },
        { id: 'p39-3', type: 'fill_blank', prompt: 'I am from ___ (O\'zbekiston).', correctAnswer: 'Uzbekistan', points: 10 },
        { id: 'p39-4', type: 'matching', prompt: 'Match country with nationality:', pairs: [
          { left: 'Uzbekistan', right: 'Uzbek' },
          { left: 'The UK', right: 'British' },
          { left: 'France', right: 'French' },
          { left: 'Japan', right: 'Japanese' }
        ], points: 15 },
        { id: 'p39-5', type: 'sentence_reorder', prompt: 'Put words in order:', words: ['from', 'Where', 'are', 'you', '?'], correctSentence: 'Where are you from ?', points: 10 },
        { id: 'p39-6', type: 'true_false', prompt: 'In English, names of languages like "English" and "Uzbek" start with lowercase letters.', correctAnswer: 'false', points: 10, explanation: 'Noto\'g\'ri! Tillar va millatlar DOIMO katta harf bilan yoziladi!' },
        { id: 'p39-7', type: 'translation', prompt: 'Tarjima: "Men O\'zbekistonlikman va men o\'zbekman."', correctAnswer: 'I am from Uzbekistan and I am Uzbek', options: ['I am from Uzbekistan and I am Uzbek', 'I am Uzbekistan and I am Uzbek', 'I from Uzbekistan and Uzbek', 'Me is from Uzbekistan'], points: 10 },
        { id: 'p39-8', type: 'error_correction', prompt: 'Fix: "I speak english and uzbek."', sentenceWithMistake: 'I speak english and uzbek.', correctedSentence: 'I speak English and Uzbek.', points: 10 },
        { id: 'p39-9', type: 'multiple_choice', prompt: 'Which country requires the article "the"?', options: ['The United Kingdom', 'France', 'Uzbekistan', 'Germany'], correctAnswer: 'The United Kingdom', points: 10 },
        { id: 'p39-10', type: 'dialogue_complete', prompt: 'A: "Where does Maria come from?" B: "She comes from ___; she is Italian."', options: ['Italy', 'Italian', 'Italic', 'Italish'], correctAnswer: 'Italy', points: 10 },
        { id: 'p39-11', type: 'fill_blank', prompt: 'He was born in Tokyo, so he is ___ (yapon).', correctAnswer: 'Japanese', points: 10 },
        { id: 'p39-12', type: 'word_order', prompt: 'Order:', words: ['speaks', 'French', 'She', 'fluently'], correctSentence: 'She speaks French fluently', points: 10 },
        { id: 'p39-13', type: 'multiple_choice', prompt: 'Capital of the United Kingdom:', options: ['London', 'Paris', 'Washington', 'Berlin'], correctAnswer: 'London', points: 10 },
        { id: 'p39-14', type: 'fill_blank', prompt: 'Washington D.C. is the capital of the ___.', correctAnswer: 'USA', points: 10 },
        { id: 'p39-15', type: 'multiple_choice', prompt: 'Correct spelling of the European country with Madrid as capital:', options: ['Spain', 'Spane', 'Spein', 'Spayn'], correctAnswer: 'Spain', points: 10 }
      ],
      gamification: {
        xpReward: 100,
        badgeUnlocked: 'World Citizen',
        badgeIcon: 'Globe',
        streakBonus: true
      },
      finalQuiz: [
        { id: 'fq39-1', question: 'Do languages always begin with a capital letter in English?', options: ['Yes, always (English, Uzbek, French)', 'No, only in titles', 'Only at sentence start', 'Never'], correctIndex: 0, explanation: 'Har doim katta harf bilan.' },
        { id: 'fq39-2', question: 'What is the nationality of someone from Turkey?', options: ['Turkish', 'Turkian', 'Turkese', 'Turkishman'], correctIndex: 0, explanation: 'Turkish.' },
        { id: 'fq39-3', question: 'Which question correctly asks for origin?', options: ['Where are you from?', 'Where you are from?', 'From where is you?', 'Which country are you?'], correctIndex: 0, explanation: 'Where are you from?' },
        { id: 'fq39-4', question: 'Someone from China speaks:', options: ['Chinese', 'Chinian', 'Chinish', 'Chineser'], correctIndex: 0, explanation: 'Chinese.' },
        { id: 'fq39-5', question: 'Which country takes the definite article "the"?', options: ['The United States', 'Spain', 'Italy', 'Uzbekistan'], correctIndex: 0, explanation: 'The United States (the USA).' },
        { id: 'fq39-6', question: 'What is the nationality for Germany?', options: ['German', 'Germanyan', 'Germanese', 'Germ'], correctIndex: 0, explanation: 'German.' },
        { id: 'fq39-7', question: 'Complete: "I come from Samarkand, in ___."', options: ['Uzbekistan', 'Uzbek', 'Uzbekistani', 'Uzbeks'], correctIndex: 0, explanation: 'Uzbekistan.' },
        { id: 'fq39-8', question: 'What does "native language" mean?', options: ['Ona tili', 'Chet tili', 'Qiyin til', 'Qadimgi til'], correctIndex: 0, explanation: 'Ona tili.' },
        { id: 'fq39-9', question: 'Choose correct capitalisation:', options: ['He speaks Russian and English.', 'He speaks russian and english.', 'He speaks Russian And English.', 'He speaks russian and English.'], correctIndex: 0, explanation: 'Russian and English.' },
        { id: 'fq39-10', question: 'Nationality of someone from Poland:', options: ['Polish', 'Polander', 'Polian', 'Polese'], correctIndex: 0, explanation: 'Polish.' }
      ],
      homework: {
        taskTitle: 'Dunyo xaritasi bo\'ylab tanishtiruv',
        instructions: 'Dunyoning turli qit\'alaridagi 5 ta davlat, ularning poytaxti, millati va rasmiy tilini ingliz tilida to\'liq gaplar bilan yozing.',
        minWords: 60,
        submissionType: 'text'
      },
      teacherReview: {
        criteria: ['Davlat va millatlar bosh harf bilan yozilgani', 'From predlogining to\'g\'ri qo\'llanishi', 'Davlat va millat so\'zlari adashtirilmagani'],
        aiReviewPrompt: 'Verify capitalization of countries, nationalities, languages, and correct suffix matching.'
      },
      completion: {
        minPassingScore: 75,
        unlockNextLesson: true
      }
    },

    // LESSON 40: Present Continuous
    {
      id: 'les-a1-40',
      order: 40,
      moduleId: 'mod-a1-10',
      moduleTitle: 'MODUL 10. AROUND THE WORLD',
      level: 'A1',
      title: '40. Present Continuous (Hozirgi davomli zamon)',
      description: 'Ayni daqiqada sodir bo\'layotgan ish-harakatlar: "am/is/are + V-ing", darak, inkor va so\'roq shakllari, vaqt ko\'rsatkichlari (now, at the moment) hamda Present Simple bilan taqqoslama.',
      objectives: [
        'Present Continuous formulasini (Subject + am/is/are + V-ing) mukammal o\'rganish',
        'Inkor (am not / isn\'t / aren\'t + V-ing) va so\'roq (Am/Is/Are + Subject + V-ing) tuzish',
        'Ayni daqiqada sodir bo\'layotgan harakat (Continuous) va doimiy odat (Simple) farqini ajratish'
      ],
      learningOutcomes: [
        'Ayni paytda o\'zingiz va atrofingizdagilar nima qilayotganini jonli tasvirlay olasiz',
        '"What are you doing right now?" savoliga ravon javob bera olasiz'
      ],
      estimatedMinutes: 45,
      videoLesson: {
        title: 'Present Continuous Tense - What are you doing right now? Rules and Examples',
        videoUrl: 'https://www.youtube.com/embed/H5h1b5KzS2U',
        durationMinutes: 9,
        explanationUz: 'Ushbu videoda hozirgi davomli zamon formulasi, to be ning roli va ayni damdagi harakatlar jonli tasvirlarda tushuntiriladi.',
        transcriptEn: 'What is happening right now? Present Continuous describes actions happening at the moment of speaking! Formula: Subject + AM/IS/ARE + Verb-ING. I am speaking, you are listening, she is writing. Negative: She isn\'t sleeping. Question: Are you studying English? Yes, I am!',
        subtitlesEn: 'I am reading, he is writing, they are playing. Now, at the moment, right now.',
        questions: [
          { id: 'vq40-1', question: 'What auxiliary verb is required in Present Continuous?', options: ['Do / Does', 'Am / Is / Are (verb to be)', 'Have / Has', 'Will'], correctIndex: 1, explanation: '"To be" (am, is, are) yordamchi fe\'li shart.' },
          { id: 'vq40-2', question: 'Which time expression belongs to Present Continuous?', options: ['Every day', 'Right now / at the moment', 'Yesterday', 'Last year'], correctIndex: 1, explanation: 'Right now / at the moment (ayni damda).' }
        ]
      },
      detailedTheory: {
        summaryUz: 'Present Continuous (Hozirgi davomli zamon) aynan nutq so\'zlanayotgan daqiqada davom etayotgan ish-harakatlarni ifodalaydi.',
        rules: [
          {
            title: '1. Darak shakli formulasi',
            rule: '- I + AM + Verb-ing\n- He / She / It + IS + Verb-ing\n- You / We / They + ARE + Verb-ing',
            formula: 'Subject + am/is/are + Verb-ing',
            explanationUz: 'I am writing an essay. / She is watching a tutorial. / They are playing tennis.',
            commonMistakes: [
              'O\'quvchilar ko\'p qiladigan xato: "to be" fe\'lini unutib qoldirish! Masalan: "I reading." -> Noto\'g\'ri! To\'g\'risi: "I AM reading."',
              'Ikkinchi xato: -ing ni unutib qoldirish! "I am read." -> Noto\'g\'ri! "I am reading."'
            ]
          },
          {
            title: '2. Inkor shakli',
            rule: 'To be dan keyin "not" qo\'yiladi.',
            formula: 'am not / isn\'t / aren\'t + Verb-ing',
            explanationUz: 'He isn\'t sleeping; he is studying. / We aren\'t watching TV.'
          },
          {
            title: '3. So\'roq shakli',
            rule: 'Am / Is / Are egadan oldinga o\'tadi.',
            formula: 'Am/Is/Are + Subject + Verb-ing? -> Yes, I am. / No, she isn\'t.',
            explanationUz: '"Are you listening to me?" — "Yes, I am."'
          },
          {
            title: '4. Present Simple va Present Continuous farqi',
            rule: '- Present Simple = doimiy odat, har kuni takrorlanadigan ish (I usually drink tea).\n- Present Continuous = ayni daqiqada sodir bo\'layotgan vaqtinchalik harakat (Look! I am drinking coffee right now).',
            explanationUz: 'Signal so\'zlari: now, right now, at the moment, currently, Look!, Listen!'
          }
        ]
      },
      explanation: `Present Continuous formulasi:
1. **Darak:**
- I **am studying** English right now.
- He **is cooking** dinner at the moment.
- We **are listening** to the teacher.

2. **Inkor:**
- I **am not playing** games.
- She **isn't working** today.
- They **aren't sleeping**.

3. **So'roq:**
- **Are you doing** your homework? -> Yes, I am. / No, I'm not.
- **Is it raining** outside? -> Yes, it is. / No, it isn't.
- **What are they doing?** -> They are studying.`,
      grammarRules: [
        {
          rule: 'Statik fe\'llar (Stative Verbs) Continuousda ishlatilmaydi',
          formula: 'like, love, hate, know, understand, believe, want, need',
          explanationUz: 'Hissiyot va fikrlash fe\'llari harakat emasligi uchun ularga -ing qo\'shilmaydi (I understand now, NOT I am understanding).',
          examples: [
            { english: 'I know the answer now (NOT I am knowing).', uzbek: 'Javobni hozir bilaman.' }
          ]
        }
      ],
      examples: [
        { id: 'ex40-1', english: 'Look through the window! It is snowing peacefully.', uzbek: 'Derazadan qarang! Osoyishta qor yog\'moqda.', audioText: 'Look through the window! It is snowing peacefully.' },
        { id: 'ex40-2', english: 'I am studying the 40th lesson of my English course right now.', uzbek: 'Ayni damda ingliz tili kursimning qirqinchi darsini o\'rganmoqdaman.', audioText: 'I am studying the 40th lesson of my English course right now.' },
        { id: 'ex40-3', english: 'My mother is preparing traditional tea in the kitchen.', uzbek: 'Onam oshxonada an\'anaviy choy damlayaptilar.', audioText: 'My mother is preparing traditional tea in the kitchen.' },
        { id: 'ex40-4', english: 'Why are you laughing? What is so funny?', uzbek: 'Nega kulyapsiz? Nima bunchalik kulgili?', audioText: 'Why are you laughing? What is so funny?' },
        { id: 'ex40-5', english: 'They aren\'t watching television; they are doing homework.', uzbek: 'Ular televizor ko\'rishmayapti; ular uy vazifasini bajarishmoqda.', audioText: 'They aren\'t watching television; they are doing homework.' },
        { id: 'ex40-6', english: 'Is the baby sleeping in the bedroom right now?', uzbek: 'Chaqaloq ayni paytda yotoqxonada uxlayaptimi?', audioText: 'Is the baby sleeping in the bedroom right now?' },
        { id: 'ex40-7', english: 'Listen! Someone is knocking at the front door.', uzbek: 'Eshiting! Kimdir old eshikni taqillatyapti.', audioText: 'Listen! Someone is knocking at the front door.' },
        { id: 'ex40-8', english: 'He is wearing a blue suit and a silk tie for his interview.', uzbek: 'U suhbat uchun ko\'k kostyum va ipak galstuk kiyib olgan.', audioText: 'He is wearing a blue suit and a silk tie for his interview.' },
        { id: 'ex40-9', english: 'We are travelling by train to Samarkand at the moment.', uzbek: 'Ayni paytda Samarqandga poyezdda ketmoqdamiz.', audioText: 'We are travelling by train to Samarkand at the moment.' },
        { id: 'ex40-10', english: 'What are you thinking about right now?', uzbek: 'Hozir aynan nima haqida o\'ylayapsiz?', audioText: 'What are you thinking about right now?' }
      ],
      vocabulary: [
        { id: 'v40-1', word: 'now', transcription: '/naʊ/', partOfSpeech: 'adverb', translation: 'hozir', example: 'Do it now.', audioText: 'now' },
        { id: 'v40-2', word: 'right now', transcription: '/raɪt naʊ/', partOfSpeech: 'phrase', translation: 'aynan hozir, shu ondayoq', example: 'I am writing right now.', audioText: 'right now' },
        { id: 'v40-3', word: 'at the moment', transcription: '/æt ðə ˈməʊmənt/', partOfSpeech: 'phrase', translation: 'ayni paytda', example: 'He is busy at the moment.', audioText: 'at the moment' },
        { id: 'v40-4', word: 'currently', transcription: '/ˈkʌrəntli/', partOfSpeech: 'adverb', translation: 'hozirgi kunda, ayni paytda', example: 'Currently working.', audioText: 'currently' },
        { id: 'v40-5', word: 'look', transcription: '/lʊk/', partOfSpeech: 'verb', translation: 'qarang! (signal so\'z)', example: 'Look! It is snowing.', audioText: 'look' },
        { id: 'v40-6', word: 'listen', transcription: '/ˈlɪsn/', partOfSpeech: 'verb', translation: 'eshiting! (signal so\'z)', example: 'Listen! Birds are singing.', audioText: 'listen' },
        { id: 'v40-7', word: 'shining', transcription: '/ˈʃaɪnɪŋ/', partOfSpeech: 'participle', translation: 'nur sochayotgan, porlayotgan', example: 'The sun is shining.', audioText: 'shining' },
        { id: 'v40-8', word: 'blowing', transcription: '/ˈbləʊɪŋ/', partOfSpeech: 'participle', translation: 'esayotgan', example: 'Wind is blowing.', audioText: 'blowing' },
        { id: 'v40-9', word: 'studying', transcription: '/ˈstʌdiɪŋ/', partOfSpeech: 'participle', translation: 'o\'qiyotgan', example: 'I am studying.', audioText: 'studying' },
        { id: 'v40-10', word: 'talking', transcription: '/ˈtɔːkɪŋ/', partOfSpeech: 'participle', translation: 'gaplashayotgan', example: 'They are talking.', audioText: 'talking' },
        { id: 'v40-11', word: 'laughing', transcription: '/ˈlɑːfɪŋ/', partOfSpeech: 'participle', translation: 'kulayotgan', example: 'She is laughing.', audioText: 'laughing' },
        { id: 'v40-12', word: 'crying', transcription: '/ˈkraɪɪŋ/', partOfSpeech: 'participle', translation: 'yig\'layotgan', example: 'The baby is crying.', audioText: 'crying' },
        { id: 'v40-13', word: 'knocking', transcription: '/ˈnɒkɪŋ/', partOfSpeech: 'participle', translation: 'taqillatayotgan', example: 'Knocking on the door.', audioText: 'knocking' },
        { id: 'v40-14', word: 'cooking', transcription: '/ˈkʊkɪŋ/', partOfSpeech: 'participle', translation: 'pishirayotgan', example: 'Mum is cooking.', audioText: 'cooking' },
        { id: 'v40-15', word: 'sleeping', transcription: '/ˈsliːpɪŋ/', partOfSpeech: 'participle', translation: 'uxlayotgan', example: 'He is sleeping.', audioText: 'sleeping' },
        { id: 'v40-16', word: 'waiting', transcription: '/ˈweɪtɪŋ/', partOfSpeech: 'participle', translation: 'kutayotgan', example: 'Waiting for the train.', audioText: 'waiting' },
        { id: 'v40-17', word: 'running', transcription: '/ˈrʌnɪŋ/', partOfSpeech: 'participle', translation: 'yugurayotgan', example: 'Athletes are running.', audioText: 'running' },
        { id: 'v40-18', word: 'drinking', transcription: '/ˈdrɪŋkɪŋ/', partOfSpeech: 'participle', translation: 'ichayotgan', example: 'Drinking green tea.', audioText: 'drinking' },
        { id: 'v40-19', word: 'eating', transcription: '/ˈiːtɪŋ/', partOfSpeech: 'participle', translation: 'yeyayotgan', example: 'Eating an apple.', audioText: 'eating' },
        { id: 'v40-20', word: 'driving', transcription: '/ˈdraɪvɪŋ/', partOfSpeech: 'participle', translation: 'haydayotgan', example: 'Dad is driving.', audioText: 'driving' }
      ],
      listening: {
        title: 'Phone Call: What Are You Doing?',
        audioUrl: '',
        speakers: ['Alisher', 'Sanjar'],
        transcript: `Alisher: Hey Sanjar, are you free to meet for a coffee right now?
Sanjar: Hey Alisher! Unfortunately, I am quite busy at the moment.
Alisher: Oh, what are you doing?
Sanjar: I am helping my father in the garden. We are planting new rose bushes and watering the lawn.
Alisher: That sounds like hard work. What is your brother doing?
Sanjar: He is washing my father\'s car in front of the garage. We are finishing in about an hour. Can we meet at four?
Alisher: Sure, call me when you finish!`,
        translationUz: `Alisher: Salom Sanjar, hozir kofe ichgani uchrashishga bo'shmisan?
Sanjar: Salom Alisher! Afsuski, ayni paytda ancha bandman.
Alisher: Ha, nima qilyapsan?
Sanjar: Bog'da dadamga yordam beryapman. Biz yangi atirgul ko'chatlarini ekyapmiz va maysazorni sug'oryapmiz.
Alisher: Qiyin ish ekan. Ukang nima qilyapti?
Sanjar: U garaj oldida dadamning mashinasini yuvyapti. Taxminan bir soatda tugatamiz. Soat to'rtda ko'rishsak bo'ladimi?
Alisher: Mayli, tugatgach qo'ng'iroq qil!`,
        questions: [
          { id: 'lq40-1', question: 'What is Sanjar doing at the moment?', options: ['Helping his father plant rose bushes in the garden', 'Drinking coffee in a cafe', 'Sleeping in his bedroom', 'Driving to university'], correctIndex: 0, explanation: 'Otasi bilan bog\'da atirgullar ekyapti.' },
          { id: 'lq40-2', question: 'What is Sanjar\'s brother doing?', options: ['Washing his father\'s car', 'Playing football', 'Doing homework', 'Cooking'], correctIndex: 0, explanation: 'Mashinani yuvyapti.' }
        ]
      },
      reading: {
        title: 'A Snapshot of a Bustling Airport Terminal',
        content: `At Istanbul International Airport, thousands of human journeys are unfolding simultaneously at this very moment.

Near gate twenty-two, a family from Samarkand is boarding a flight to London. The parents are presenting their boarding passes, while their daughter is clutching a plush teddy bear. Across the bright concourse, business executives are tapping rapidly on their laptops, sipping espresso, and checking financial indices.

Ground staff are loading cargo containers into the belly of an Airbus A350. Air traffic controllers in the panoramic tower are guiding aircraft movements with vigilant precision. Cleaners are polishing the marble floors, and tourists are browsing colourful duty-free perfume displays. The modern airport never sleeps; life is perpetually moving forward in real time.`,
        translationUz: `Istanbul xalqaro aeroportida ayni daqiqada minglab insoniy sayohatlar bir vaqtda davom etmoqda.

22-chi darvoza yaqinida Samarqandlik oila Londonga uchadigan samolyotga chiqmoqda (is boarding). Ota-onalar o'tish talonlarini ko'rsatmoqdalar, qizlari esa yumshoq ayiqchasini mahkam quchoqlab olgan. Yorug' zal bo'ylab esa ishbilarmonlar o'z noutbuklarida tez-tez terishmoqda (are tapping), espresso qultumlashmoqda va moliyaviy ko'rsatkichlarni tekshirishmoqda.

Yer xizmati xodimlari Airbus A350 samolyotining yuk bo'limiga konteynerlarni ortmoqdalar (are loading). Baland minoradagi parvoz boshqaruvchilari esa samolyotlar harakatini hushyorlik bilan yo'naltirmoqdalar. Farroshlar marmar pollarni yaltiratmoqdalar, sayyohlar esa bojsiz do'konlardagi rang-barang atirlar peshtaxtalarini ko'zdan kechirmoqdalar. Zamonaviy aeroport hech qachon uxlamaydi; hayot ayni damda tinimsiz harakatda.`,
        vocabularyFootnotes: [
          { word: 'simultaneously', meaning: 'bir vaqtning o\'zida' },
          { word: 'concourse', meaning: 'aeroportning katta zali' },
          { word: 'vigilant', meaning: 'hushyor, ziyrak' }
        ],
        comprehensionQuestions: [
          { id: 'rq40-1', question: 'Where is the family from Samarkand flying to?', options: ['London', 'New York', 'Paris', 'Tokyo'], correctIndex: 0, explanation: 'Londonga (London).' },
          { id: 'rq40-2', question: 'What are the air traffic controllers doing in the tower?', options: ['Sleeping', 'Guiding aircraft movements with vigilant precision', 'Drinking tea only', 'Reading novels'], correctIndex: 1, explanation: 'Samolyotlar harakatini yo\'naltirmoqdalar.' }
        ]
      },
      speaking: {
        dialogues: [
          { speaker: 'A', text: 'What are you doing right now?' },
          { speaker: 'B', text: 'I am practicing my English speaking and listening to educational audio.' },
          { speaker: 'A', text: 'Is your brother studying too?' },
          { speaker: 'B', text: 'No, he isn\'t studying. He is cooking dinner in the kitchen.' }
        ],
        questionsAndAnswers: [
          { question: 'Is it raining outside right now?', answer: 'No, it isn\'t raining; the sun is shining brightly.' },
          { question: 'What are people doing in the street?', answer: 'People are walking, waiting for buses, and driving cars.' }
        ],
        pronunciationDrills: [
          'I am reading /aɪ əm ˈriːdɪŋ/',
          'He is writing /hiː ɪz ˈraɪtɪŋ/',
          'Are you listening? /ˈɑː juː ˈlɪs.nɪŋ/'
        ],
        task: 'Ayni damda xonangizda va atrofingizda kim nima qilayotgani haqida Present Continuousda 4 ta gap ayting.'
      },
      writing: {
        prompt: 'Ayni daqiqada (right now) siz va oila a\'zolaringiz nima qilayotganini tasvirlovchi 6-8 ta gap yozing ("I am writing...", "My mother is...", "Outside, the wind is...").',
        sentenceStarters: [
          'Right now, at this very moment, I am ...',
          'My father is ...',
          'My mother is ...',
          'Outside, the weather is ... and the sun is ...',
          'We are not ...'
        ],
        modelResponse: 'Right now, at this very moment, I am sitting at my study desk and writing my English assignment. My mother is preparing fresh bread in the kitchen, and it smells wonderful. My brother is listening to music on his headphones. Outside, the sun is shining brightly and birds are singing in the garden. We are enjoying this quiet peaceful afternoon.'
      },
      interactivePractice: [
        { id: 'p40-1', type: 'multiple_choice', prompt: 'I ___ (read) an interesting book right now.', options: ['am reading', 'read', 'is reading', 'reading'], correctAnswer: 'am reading', points: 10 },
        { id: 'p40-2', type: 'multiple_choice', prompt: 'She ___ (not / sleep) at the moment.', options: ['isn\'t sleeping', 'doesn\'t sleeping', 'aren\'t sleeping', 'not sleeping'], correctAnswer: 'isn\'t sleeping', points: 10 },
        { id: 'p40-3', type: 'fill_blank', prompt: '___ you doing your homework now? (Am / Is / Are)', correctAnswer: 'Are', points: 10 },
        { id: 'p40-4', type: 'matching', prompt: 'Match subject with Present Continuous auxiliary:', pairs: [
          { left: 'I', right: 'am reading' },
          { left: 'He / She / It', right: 'is reading' },
          { left: 'You / We / They', right: 'are reading' },
          { left: 'The children', right: 'are playing' }
        ], points: 15 },
        { id: 'p40-5', type: 'sentence_reorder', prompt: 'Put words in order:', words: ['shining', 'The', 'is', 'sun', 'brightly'], correctSentence: 'The sun is shining brightly', points: 10 },
        { id: 'p40-6', type: 'true_false', prompt: 'Sentence "I am understanding the rule right now" is correct.', correctAnswer: 'false', points: 10, explanation: '"Understand" statik fe\'l, Continuousda kelmaydi: "I understand the rule now".' },
        { id: 'p40-7', type: 'translation', prompt: 'Tarjima: "Ular futbol o\'ynashyapti."', correctAnswer: 'They are playing football', options: ['They are playing football', 'They playing football', 'They is playing football', 'They do playing football'], points: 10 },
        { id: 'p40-8', type: 'error_correction', prompt: 'Fix: "She watching TV now."', sentenceWithMistake: 'She watching TV now.', correctedSentence: 'She is watching TV now.', points: 10 },
        { id: 'p40-9', type: 'multiple_choice', prompt: 'Which signal word indicates Present Continuous?', options: ['At the moment', 'Every day', 'Usually', 'Always'], correctAnswer: 'At the moment', points: 10 },
        { id: 'p40-10', type: 'dialogue_complete', prompt: 'A: "Where is dad?" B: "He is ___ dinner in the kitchen."', options: ['cooking', 'cook', 'cooks', 'cooked'], correctAnswer: 'cooking', points: 10 },
        { id: 'p40-11', type: 'fill_blank', prompt: 'Look! It ___ (rain) outside.', correctAnswer: 'is raining', points: 10 },
        { id: 'p40-12', type: 'word_order', prompt: 'Order:', words: ['are', 'doing', 'What', 'you', '?'], correctSentence: 'What are you doing ?', points: 10 },
        { id: 'p40-13', type: 'multiple_choice', prompt: 'Negative of: "He is sleeping" ->', options: ['He isn\'t sleeping.', 'He doesn\'t sleeping.', 'He not sleeping.', 'He aren\'t sleeping.'], correctAnswer: 'He isn\'t sleeping.', points: 10 },
        { id: 'p40-14', type: 'fill_blank', prompt: 'We ___ (not / watch) TV right now.', correctAnswer: "aren't watching", points: 10 },
        { id: 'p40-15', type: 'multiple_choice', prompt: 'Why is "I am knowing you" incorrect?', options: ['"Know" is a stative verb that does not take -ing for continuous actions', '"Know" has no ing form', 'Grammar is wrong', 'None'], correctAnswer: '"Know" is a stative verb that does not take -ing for continuous actions', points: 10 }
      ],
      gamification: {
        xpReward: 100,
        badgeUnlocked: 'Present Continuous Master',
        badgeIcon: 'Play',
        streakBonus: true
      },
      finalQuiz: [
        { id: 'fq40-1', question: 'What is the formula of Present Continuous affirmative?', options: ['Subject + am/is/are + Verb-ing', 'Subject + Verb + -s', 'Subject + did + Verb', 'Subject + have + V3'], correctIndex: 0, explanation: 'Subject + am/is/are + Verb-ing.' },
        { id: 'fq40-2', question: 'Which sentence describes an action happening at the moment of speech?', options: ['She is writing an email right now.', 'She writes emails every Monday.', 'She wrote an email yesterday.', 'She will write an email.'], correctIndex: 0, explanation: 'is writing right now.' },
        { id: 'fq40-3', question: 'What is missing in: "He reading a book"?', options: ['The auxiliary verb "is"', 'The -s ending', 'The word "do"', 'Nothing'], correctIndex: 0, explanation: '"is" tushib qolgan: He is reading.' },
        { id: 'fq40-4', question: 'Choose the correct question:', options: ['What are you doing?', 'What you are doing?', 'What do you doing?', 'What is you doing?'], correctIndex: 0, explanation: 'What are you doing?' },
        { id: 'fq40-5', question: 'Which verb is NOT usually used in the continuous form?', options: ['Know (stative verb)', 'Run', 'Eat', 'Watch'], correctIndex: 0, explanation: 'Know statik fe\'l.' },
        { id: 'fq40-6', question: 'Complete: "Listen! Someone ___ the piano."', options: ['is playing', 'plays', 'playing', 'are playing'], correctIndex: 0, explanation: 'is playing.' },
        { id: 'fq40-7', question: 'Inkor shakl: "We are watching TV" ->', options: ['We aren\'t watching TV.', 'We don\'t watching TV.', 'We isn\'t watching TV.', 'We not watching TV.'], correctIndex: 0, explanation: 'We aren\'t watching TV.' },
        { id: 'fq40-8', question: 'Which time phrase triggers Present Continuous?', options: ['At the moment', 'Usually', 'Every morning', 'On Sundays'], correctIndex: 0, explanation: 'At the moment.' },
        { id: 'fq40-9', question: 'Short answer to "Is it raining?":', options: ['Yes, it is.', 'Yes, it does.', 'Yes, it rains.', 'Yes, it has.'], correctIndex: 0, explanation: 'Yes, it is.' },
        { id: 'fq40-10', question: 'Choose correct spelling:', options: ['Writing', 'Writeing', 'Writting', 'Writteing'], correctIndex: 0, explanation: 'Writing.' }
      ],
      homework: {
        taskTitle: 'Ayni damda uyimda nimalar bo\'lyapti?',
        instructions: 'Ayni daqiqada siz, oilangiz va derazadan ko\'rinayotgan tashqi dunyoda sodir bo\'layotgan harakatlarni Present Continuous zamonida 60-80 so\'zda yozing.',
        minWords: 60,
        submissionType: 'text'
      },
      teacherReview: {
        criteria: ['To be (am/is/are) va -ing to\'g\'ri moslashtirilishi', 'Statik fe\'llarga e\'tibor berilgani', 'Vaqt ko\'rsatkichlari (now, at the moment)'],
        aiReviewPrompt: 'Verify Present Continuous formula (am/is/are + verb-ing) and absence of stative verbs in continuous.'
      },
      completion: {
        minPassingScore: 75,
        unlockNextLesson: true
      }
    }
  ]
};
