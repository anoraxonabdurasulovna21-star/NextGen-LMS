import { EnglishModule } from '../../types';

export const MODULE_7: EnglishModule = {
  id: 'mod-a1-7',
  order: 7,
  title: 'MODUL 7. FOOD AND SHOPPING (Oziq-ovqat va Xaridlar)',
  description: 'Oziq-ovqat mahsulotlari va ichimliklar, sanaladigan va sanalmaydigan otlar, "Some, Any, Much, Many, A lot of", va do\'konda xarid qilish so\'zlashuvi.',
  finalExam: {
    id: 'exam-mod-7',
    title: 'Modul 7 Yakuniy Nazorat Testi: Food and Shopping Mastery',
    passingScore: 80,
    questions: [
      { id: 'm7-q1', type: 'single', prompt: 'Which of the following nouns is UNCOUNTABLE in English?', options: ['Apple', 'Water', 'Egg', 'Banana'], correctAnswer: 1, points: 10, explanation: 'Water (suv) suyuqlik bo\'lib, sanalmaydigan ot hisoblanadi.' },
      { id: 'm7-q2', type: 'single', prompt: 'Choose the correct sentence for affirmative statements with uncountable nouns:', options: ['There is some milk in the fridge.', 'There are some milk in the fridge.', 'There is any milk in the fridge.', 'There are many milk in the fridge.'], correctAnswer: 0, points: 10, explanation: 'Sanalmaydigan otlar bilan birlikda "There is some..." ishlatiladi.' },
      { id: 'm7-q3', type: 'single', prompt: 'How do you ask for price in a shop?', options: ['How many is this?', 'How much is this?', 'How long is this?', 'How far is this?'], correctAnswer: 1, points: 10, explanation: 'Narx so\'raganda "How much is this?" deyiladi.' },
      { id: 'm7-q4', type: 'single', prompt: 'Which determiner is used in negative sentences and questions?', options: ['Some', 'Any', 'Much of', 'Every'], correctAnswer: 1, points: 10, explanation: 'Inkor va so\'roq gaplarda "Any" ishlatiladi.' },
      { id: 'm7-q5', type: 'fill_blank', prompt: 'Do you have ___ questions? (some / any)', correctAnswer: 'any', points: 10, explanation: 'So\'roq gapda "any" qo\'llaniladi.' },
      { id: 'm7-q6', type: 'single', prompt: 'Which phrase is polite when ordering food?', options: ['Give me coffee.', 'I want coffee now.', 'Can I have a cup of coffee, please?', 'Bring coffee.'], correctAnswer: 2, points: 10, explanation: '"Can I have a cup of coffee, please?" juda xushmuomala usul.' },
      { id: 'm7-q7', type: 'single', prompt: 'Which of the following is countable?', options: ['Bread', 'Rice', 'Tomato', 'Sugar'], correctAnswer: 2, points: 10, explanation: 'Tomato (pomidor) sanaladi (one tomato, two tomatoes).' },
      { id: 'm7-q8', type: 'single', prompt: 'We use "many" with:', options: ['Uncountable nouns', 'Plural countable nouns', 'Singular nouns only', 'Adjectives'], correctAnswer: 1, points: 10, explanation: '"Many" ko\'plikdagi sanaladigan otlar bilan ishlatiladi.' },
      { id: 'm7-q9', type: 'fill_blank', prompt: 'How ___ apples do you need? (much / many)', correctAnswer: 'many', points: 10, explanation: 'Apples sanaladigan ko\'plik ot -> How many.' },
      { id: 'm7-q10', type: 'single', prompt: 'What do we call a container for jam or honey?', options: ['A bottle', 'A jar', 'A packet', 'A can'], correctAnswer: 1, points: 10, explanation: 'Murabbo yoki asal idishi — A jar (banka).' }
    ]
  },
  lessons: [
    // LESSON 25: Food and Drinks
    {
      id: 'les-a1-25',
      order: 25,
      moduleId: 'mod-a1-7',
      moduleTitle: 'MODUL 7. FOOD AND SHOPPING',
      level: 'A1',
      title: '25. Food and Drinks (Yeguliklar va Ichimliklar)',
      description: 'Meva va sabzavotlar, go\'sht va sut mahsulotlari, non va shirinliklar hamda sevimli taomlar haqida suhbat.',
      objectives: [
        'Eng keng tarqalgan 25 dan ortiq oziq-ovqat va ichimlik nomlarini o\'rganish',
        'Ta\'mlarni ifodalovchi sifatlar (sweet, salty, spicy, sour, fresh)ni bilish',
        'O\'zining taomlanish odatlari va sevimli milliy taomlarini ingliz tilida tasvirlash'
      ],
      learningOutcomes: [
        'Kafeda yoki restoranda o\'zingiz xohlagan yegulik va ichimliklarni osongina aytasiz',
        'Mahsulotlarning ta\'mi va yangiligini to\'g\'ri baholay olasiz'
      ],
      estimatedMinutes: 45,
      videoLesson: {
        title: 'Food and Drinks Vocabulary in English - Fruits, Vegetables and Meals',
        videoUrl: 'https://www.youtube.com/embed/1vR_sO0kE04',
        durationMinutes: 9,
        explanationUz: 'Ushbu videoda mevalar, sabzavotlar, sut va go\'sht mahsulotlari jonli tasvirlar bilan o\'rgatiladi.',
        transcriptEn: 'Welcome! Today we explore food and drinks. Fruits: apple, banana, orange, grapes. Vegetables: tomato, cucumber, potato, onion. Dairy: milk, cheese, butter, yogurt. Meat: chicken, beef, lamb. And drinks: water, tea, coffee, juice.',
        subtitlesEn: 'Fruits, vegetables, meat, dairy, drinks and bakery.',
        questions: [
          { id: 'vq25-1', question: 'Which of the following is a dairy product?', options: ['Apple', 'Cheese', 'Beef', 'Cucumber'], correctIndex: 1, explanation: 'Cheese (pishloq) sut mahsuloti.' },
          { id: 'vq25-2', question: 'What does "sour" taste like?', options: ['Like honey', 'Like a lemon', 'Like sea water', 'Like chili pepper'], correctIndex: 1, explanation: 'Sour = nordon (limon kabi).' }
        ]
      },
      detailedTheory: {
        summaryUz: 'Oziq-ovqat mavzusida mahsulot guruhlari (mevalar, sabzavotlar, go\'sht, sut, pishiriqlar) va ta\'m sifatlari asosiy o\'rin tutadi.',
        rules: [
          {
            title: '1. Mahsulot guruhlari',
            rule: '- Fruits (mevalar): apple, banana, grape, orange, strawberry, peach\n- Vegetables (sabzavotlar): potato, carrot, onion, cucumber, tomato\n- Meat & Poultry (go\'sht): beef (mol go\'shti), lamb (qo\'y go\'shti), chicken (tovuq)\n- Dairy (sut mahsulotlari): milk, butter, cheese, yogurt\n- Bakery & Grains (non va don): bread, rice, pasta, flour',
            explanationUz: 'Ingliz tilida hayvon nomi bilan uning go\'shti har xil bo\'ladi: cow (sigir) -> beef (mol go\'shti), sheep (qo\'y) -> lamb/mutton.'
          },
          {
            title: '2. Ta\'m bildiruvchi sifatlar (Taste Adjectives)',
            rule: 'sweet (shirin), salty (sho\'r), sour (nordon), bitter (achchiq qahva kabi), spicy / hot (qalampirli achchiq), fresh (yangi), delicious (mazali).',
            explanationUz: '"This soup is too salty." / "These strawberries are very sweet."'
          }
        ]
      },
      explanation: `Oziq-ovqat va ichimliklar lug'ati:
- Apple = Olma
- Banana = Banan
- Tomato = Pomidor
- Cucumber = Bodring
- Potato = Kartoshka
- Onion = Piyoz
- Bread = Non
- Rice = Guruch
- Beef = Mol go'shti
- Chicken = Tovuq go'shti
- Milk = Sut
- Water = Suv
- Tea = Choy
- Coffee = Kofe
- Juice = Sharbat`,
      grammarRules: [
        {
          rule: 'Taste fe\'li bilan sifat qo\'llanilishi',
          formula: 'Subject + tastes + adjective (It tastes delicious)',
          explanationUz: 'Taom ta\'mini aytishda ravish emas, sifat ishlatiladi (It tastes good, NOT well).',
          examples: [
            { english: 'The plov tastes incredible.', uzbek: 'Osh nihoyatda mazali ekan.' }
          ]
        }
      ],
      examples: [
        { id: 'ex25-1', english: 'I eat an apple and a banana every morning.', uzbek: 'Men har kuni ertalab olma va banan yeyman.', audioText: 'I eat an apple and a banana every morning.' },
        { id: 'ex25-2', english: 'We need fresh tomatoes and cucumbers for the salad.', uzbek: 'Bizga salat uchun yangi pomidor va bodringlar kerak.', audioText: 'We need fresh tomatoes and cucumbers for the salad.' },
        { id: 'ex25-3', english: 'Uzbek plov is cooked with tender beef, carrots, and rice.', uzbek: 'O\'zbek oshi mayin mol go\'shti, sabzi va guruch bilan pishiriladi.', audioText: 'Uzbek plov is cooked with tender beef, carrots, and rice.' },
        { id: 'ex25-4', english: 'Do you prefer hot green tea or cold mineral water?', uzbek: 'Issiq ko\'k choyni yoqtirasizmi yoki sovuq mineral suvnimi?', audioText: 'Do you prefer hot green tea or cold mineral water?' },
        { id: 'ex25-5', english: 'She spreads yellow butter and strawberry jam on toast.', uzbek: 'U tost ustiga sariq saryog\' va qulupnay murabbosi surtadi.', audioText: 'She spreads yellow butter and strawberry jam on toast.' },
        { id: 'ex25-6', english: 'This lemon is too sour for me.', uzbek: 'Bu limon men uchun haddan ortiq nordon.', audioText: 'This lemon is too sour for me.' },
        { id: 'ex25-7', english: 'My father likes drinking freshly squeezed orange juice.', uzbek: 'Otam yangi siqilgan apelsin sharbatini ichishni yaxshi ko\'radi.', audioText: 'My father likes drinking freshly squeezed orange juice.' },
        { id: 'ex25-8', english: 'Cheese and yogurt are rich in calcium.', uzbek: 'Pishloq va qatiq kalsiyga boy mahsulotlardir.', audioText: 'Cheese and yogurt are rich in calcium.' },
        { id: 'ex25-9', english: 'Traditional hot tandir bread smells wonderful.', uzbek: 'An\'anaviy qaynoq tandir noni ajoyib hid taratadi.', audioText: 'Traditional hot tandir bread smells wonderful.' },
        { id: 'ex25-10', english: 'I avoid sugary desserts in the evening.', uzbek: 'Kechqurunlari shirin desertlardan tiyilaman.', audioText: 'I avoid sugary desserts in the evening.' }
      ],
      vocabulary: [
        { id: 'v25-1', word: 'apple', transcription: '/ˈæpl/', partOfSpeech: 'noun', translation: 'olma', example: 'A sweet red apple.', audioText: 'apple' },
        { id: 'v25-2', word: 'banana', transcription: '/bəˈnɑːnə/', partOfSpeech: 'noun', translation: 'banan', example: 'Peel the banana.', audioText: 'banana' },
        { id: 'v25-3', word: 'orange', transcription: '/ˈɒrɪndʒ/', partOfSpeech: 'noun', translation: 'apelsin', example: 'Drink orange juice.', audioText: 'orange' },
        { id: 'v25-4', word: 'tomato', transcription: '/təˈmɑːtəʊ/', partOfSpeech: 'noun', translation: 'pomidor', example: 'Red ripe tomatoes.', audioText: 'tomato' },
        { id: 'v25-5', word: 'cucumber', transcription: '/ˈkjuːkʌmbə/', partOfSpeech: 'noun', translation: 'bodring', example: 'Crisp green cucumber.', audioText: 'cucumber' },
        { id: 'v25-6', word: 'potato', transcription: '/pəˈteɪtəʊ/', partOfSpeech: 'noun', translation: 'kartoshka', example: 'Boiled potatoes.', audioText: 'potato' },
        { id: 'v25-7', word: 'onion', transcription: '/ˈʌnjən/', partOfSpeech: 'noun', translation: 'piyoz', example: 'Chop the onion.', audioText: 'onion' },
        { id: 'v25-8', word: 'beef', transcription: '/biːf/', partOfSpeech: 'noun', translation: 'mol go\'shti', example: 'Cook beef soup.', audioText: 'beef' },
        { id: 'v25-9', word: 'chicken', transcription: '/ˈtʃɪkɪn/', partOfSpeech: 'noun', translation: 'tovuq go\'shti', example: 'Roast chicken.', audioText: 'chicken' },
        { id: 'v25-10', word: 'lamb', transcription: '/læm/', partOfSpeech: 'noun', translation: 'qo\'y go\'shti', example: 'Tender lamb chops.', audioText: 'lamb' },
        { id: 'v25-11', word: 'bread', transcription: '/bred/', partOfSpeech: 'noun', translation: 'non', example: 'Fresh white bread.', audioText: 'bread' },
        { id: 'v25-12', word: 'rice', transcription: '/raɪs/', partOfSpeech: 'noun', translation: 'guruch', example: 'Steamed rice.', audioText: 'rice' },
        { id: 'v25-13', word: 'milk', transcription: '/mɪlk/', partOfSpeech: 'noun', translation: 'sut', example: 'A glass of warm milk.', audioText: 'milk' },
        { id: 'v25-14', word: 'cheese', transcription: '/tʃiːz/', partOfSpeech: 'noun', translation: 'pishloq', example: 'Melted cheese.', audioText: 'cheese' },
        { id: 'v25-15', word: 'butter', transcription: '/ˈbʌtə/', partOfSpeech: 'noun', translation: 'saryog\'', example: 'Butter on bread.', audioText: 'butter' },
        { id: 'v25-16', word: 'water', transcription: '/ˈwɔːtə/', partOfSpeech: 'noun', translation: 'suv', example: 'Drink pure water.', audioText: 'water' },
        { id: 'v25-17', word: 'tea', transcription: '/tiː/', partOfSpeech: 'noun', translation: 'choy', example: 'Cup of hot tea.', audioText: 'tea' },
        { id: 'v25-18', word: 'coffee', transcription: '/ˈkɒfi/', partOfSpeech: 'noun', translation: 'kofe', example: 'Strong black coffee.', audioText: 'coffee' },
        { id: 'v25-19', word: 'sugar', transcription: '/ˈʃʊɡə/', partOfSpeech: 'noun', translation: 'shakar', example: 'No sugar, please.', audioText: 'sugar' },
        { id: 'v25-20', word: 'delicious', transcription: '/dɪˈlɪʃəs/', partOfSpeech: 'adjective', translation: 'juda mazali', example: 'This cake is delicious.', audioText: 'delicious' }
      ],
      listening: {
        title: 'At the Breakfast Buffet',
        audioUrl: '',
        speakers: ['Hotel Guest', 'Chef'],
        transcript: `Guest: Good morning! What kind of breakfast dishes do you have today?
Chef: Good morning! We have scrambled eggs, beef sausages, fresh bakery bread, and pancakes.
Guest: Wonderful. Are there any fresh fruits?
Chef: Yes, there are sweet melons, sliced watermelons, and fresh oranges over there.
Guest: Can I also have a cup of green tea without sugar?
Chef: Of course! Here is your hot tea. Enjoy your meal!`,
        translationUz: `Mehmon: Xayrli tong! Bugun nonushtaga qanday taomlaringiz bor?
Oshpaz: Xayrli tong! Bizda qovurilgan tuxum, mol go'shti sosiskalari, yangi pishirilgan non va blinchiklar bor.
Mehmon: Ajoyib. Yangi mevalar bormi?
Chef: Ha, ana u yerda shirin qovun, tilimlangan tarvuz va yangi apelsinlar bor.
Mehmon: Shakarsiz bir piyola ko'k choy ham olsam bo'ladimi?
Oshpaz: Albatta! Mana qaynoq choyingiz. Yoqimli ishtaha!`,
        questions: [
          { id: 'lq25-1', question: 'What fruits are available at the buffet?', options: ['Melons, watermelons, and oranges', 'Apples and bananas only', 'Pineapples', 'Strawberries'], correctIndex: 0, explanation: 'Qovun, tarvuz va apelsinlar.' },
          { id: 'lq25-2', question: 'Does the guest want sugar in his green tea?', options: ['Yes, two spoons', 'No, without sugar', 'With honey', 'With milk'], correctIndex: 1, explanation: 'Without sugar.' }
        ]
      },
      reading: {
        title: 'The Wealth of the Uzbek Dastarkhan',
        content: `Hospitality in Central Asia is deeply connected to food culture. When a guest arrives at an Uzbek home, the host immediately lays out the dastarkhan, a tablecloth filled with diverse treats.

First, the host breaks hot, fragrant non (flatbread) with both hands as a sacred gesture of greeting. Bowls of green tea (kok choy) are poured three times to wash the tea bowl and blend the aroma, a ritual known as "kaytar". Small ceramic plates contain dried fruits: raisins, apricots, almonds, and walnuts.

The main feast usually features national delicacies such as plov, somsa baked in a clay oven, and juicy shashlik skewers. Meals are never rushed; people converse warmly for hours, sharing jokes, stories, and blessings before concluding the feast.`,
        translationUz: `O'rta Osiyoda mehmondo'stlik taom madaniyati bilan chambarchas bog'liqdir. O'zbek xonadoniga mehmon kelganda, mezbon darhol turli xil noz-ne'matlar bilan to'ldirilgan dasturxon yozadi.

Avvalo, mezbon muqaddas salomlashish belgisi sifatida qaynoq va xushbo'y nonni ikki qo'li bilan sindiradi. Choy idishini yuvish va xushbo'ylikni uyg'unlashtirish uchun ko'k choy piyolaga uch marta qaytariladi — bu marosim "qaytarish" deb nomlanadi. Kichik sopol idishlarda quritilgan mevalar: mayiz, turshak, bodom va yong'oqlar tortiladi.

Asosiy dasturxondan milliy tansiq taomlar — osh (palov), tandirda pishirilgan somsalar va sersuv shashliklar joy oladi. Ovqatlanish hech qachon shoshilinch bo'lmaydi; odamlar dasturxon atrofida soatlab suhbatlashib, duo va yaxshi tilaklar bilan taomni yakunlaydilar.`,
        vocabularyFootnotes: [
          { word: 'hospitality', meaning: 'mehmondo\'stlik' },
          { word: 'sacred gesture', meaning: 'muqaddas harakat' },
          { word: 'delicacy', meaning: 'tansiq taom' }
        ],
        comprehensionQuestions: [
          { id: 'rq25-1', question: 'What is the ritual of pouring tea three times called?', options: ['Choyxona', 'Kaytar', 'Dastarkhan', 'Somsa'], correctIndex: 1, explanation: 'Choyni qaytarish (kaytar).' },
          { id: 'rq25-2', question: 'What dried fruits are commonly served?', options: ['Raisins, apricots, almonds, walnuts', 'Mangoes and papayas', 'Coconuts', 'Apples only'], correctIndex: 0, explanation: 'Mayiz, turshak, bodom va yong\'oq.' }
        ]
      },
      speaking: {
        dialogues: [
          { speaker: 'A', text: 'What is your favourite national dish?' },
          { speaker: 'B', text: 'My favourite dish is Uzbek plov. It is so flavorful and hearty.' },
          { speaker: 'A', text: 'Do you drink tea or coffee during meals?' },
          { speaker: 'B', text: 'I always drink green tea with lemon.' }
        ],
        questionsAndAnswers: [
          { question: 'What do you usually eat for lunch?', answer: 'I usually have chicken soup or pasta with fresh vegetable salad.' },
          { question: 'Do you like spicy dishes?', answer: 'No, I don\'t like spicy food; I prefer mild flavours.' }
        ],
        pronunciationDrills: [
          'Delicious /dɪˈlɪʃəs/',
          'Vegetable /ˈvedʒtəbl/ (diqqat: 3 bo\'g\'inli, "ve-ji-te-bl" emas!)',
          'Fruit /fruːt/ (I harfi o\'qilmaydi)'
        ],
        task: 'Sevimli taomingiz va uning tarkibidagi masalliqlar haqida 4 ta gap ayting.'
      },
      writing: {
        prompt: 'O\'zingiz yoqtirgan taom va uning masalliqlari haqida 5-7 ta gap yozing.',
        sentenceStarters: [
          'My favourite food is ...',
          'It is made of ...',
          'It tastes ...',
          'I usually eat it with ...',
          'I like to drink ... with it.'
        ],
        modelResponse: 'My favourite dish is traditional Uzbek plov. It is prepared with tender beef, yellow carrots, onions, and round rice. It smells amazing and tastes incredibly rich and delicious. I usually eat it with fresh Achichuk salad made of tomatoes and onions. I drink hot green tea after the meal.'
      },
      interactivePractice: [
        { id: 'p25-1', type: 'multiple_choice', prompt: 'Which of these is a fruit?', options: ['Potato', 'Apple', 'Onion', 'Carrot'], correctAnswer: 'Apple', points: 10 },
        { id: 'p25-2', type: 'fill_blank', prompt: 'Cow\'s meat is called ___ in English.', correctAnswer: 'beef', points: 10 },
        { id: 'p25-3', type: 'matching', prompt: 'Match taste adjectives with definitions:', pairs: [
          { left: 'Sweet', right: 'Sugar / honey taste' },
          { left: 'Sour', right: 'Lemon taste' },
          { left: 'Salty', right: 'Contains lot of salt' },
          { left: 'Spicy', right: 'Chili / hot taste' }
        ], points: 15 },
        { id: 'p25-4', type: 'true_false', prompt: 'The word "fruit" is pronounced with an audible "I" sound.', correctAnswer: 'false', points: 10, explanation: '"Fruit" /fruːt/ deb aytiladi, I o\'qilmaydi.' },
        { id: 'p25-5', type: 'sentence_reorder', prompt: 'Put words in order:', words: ['delicious', 'is', 'The', 'soup', 'very'], correctSentence: 'The soup is very delicious', points: 10 },
        { id: 'p25-6', type: 'translation', prompt: 'Tarjima: "Men ertalab kofe ichaman."', correctAnswer: 'I drink coffee in the morning', options: ['I drink coffee in the morning', 'I coffee drink morning', 'I am drink coffee morning', 'Coffee I drink morning'], points: 10 },
        { id: 'p25-7', type: 'multiple_choice', prompt: 'Which is a vegetable?', options: ['Cucumber', 'Banana', 'Peach', 'Grape'], correctAnswer: 'Cucumber', points: 10 },
        { id: 'p25-8', type: 'fill_blank', prompt: 'Sheep\'s meat is called ___ in English.', correctAnswer: 'lamb', points: 10 },
        { id: 'p25-9', type: 'dialogue_complete', prompt: 'A: "Would you like some tea?" B: "Yes, ___, please."', options: ['green tea', 'bread', 'potato', 'beef'], correctAnswer: 'green tea', points: 10 },
        { id: 'p25-10', type: 'error_correction', prompt: 'Fix: "This apple tastes sweetly."', sentenceWithMistake: 'This apple tastes sweetly.', correctedSentence: 'This apple tastes sweet.', points: 10 },
        { id: 'p25-11', type: 'multiple_choice', prompt: 'Correct spelling of the green salad vegetable:', options: ['Cucumber', 'Cucamber', 'Cukumber', 'Cucomber'], correctAnswer: 'Cucumber', points: 10 },
        { id: 'p25-12', type: 'word_order', prompt: 'Order:', words: ['tea', 'hot', 'prefer', 'I'], correctSentence: 'I prefer hot tea', points: 10 },
        { id: 'p25-13', type: 'fill_blank', prompt: 'Bread and butter is a classic ___ combination.', correctAnswer: 'breakfast', points: 10 },
        { id: 'p25-14', type: 'multiple_choice', prompt: 'How many syllables does "vegetable" have in natural English?', options: ['Three (/vedʒ-tə-bl/)', 'Four', 'Five', 'Two'], correctAnswer: 'Three (/vedʒ-tə-bl/)', points: 10 },
        { id: 'p25-15', type: 'multiple_choice', prompt: 'Which drink contains caffeine?', options: ['Coffee', 'Water', 'Apple juice', 'Milk'], correctAnswer: 'Coffee', points: 10 }
      ],
      gamification: {
        xpReward: 100,
        badgeUnlocked: 'Gastronomy Guru',
        badgeIcon: 'Utensils',
        streakBonus: true
      },
      finalQuiz: [
        { id: 'fq25-1', question: 'What is the English word for "mol go\'shti"?', options: ['Beef', 'Pork', 'Lamb', 'Chicken'], correctIndex: 0, explanation: 'Beef.' },
        { id: 'fq25-2', question: 'Which vegetable is orange and good for eyesight?', options: ['Carrot', 'Cucumber', 'Onion', 'Potato'], correctIndex: 0, explanation: 'Carrot (sabzi).' },
        { id: 'fq25-3', question: 'What taste is a ripe mango?', options: ['Sweet', 'Salty', 'Bitter', 'Sour'], correctIndex: 0, explanation: 'Sweet.' },
        { id: 'fq25-4', question: 'How is "vegetable" pronounced?', options: ['/ˈvedʒtəbl/', '/vedʒɪˈteɪbl/', '/vɪˈɡetəbl/', '/veɡeˈteɪbl/'], correctIndex: 0, explanation: '/ˈvedʒtəbl/ (3 bo\'g\'in).' },
        { id: 'fq25-5', question: 'Complete: "I\'d like a glass of ___ water, please."', options: ['mineral', 'soup', 'meat', 'potato'], correctIndex: 0, explanation: 'mineral water.' },
        { id: 'fq25-6', question: 'What is "lamb"?', options: ['Qo\'y go\'shti', 'Mol go\'shti', 'Baliq', 'Tuxum'], correctIndex: 0, explanation: 'Qo\'y go\'shti.' },
        { id: 'fq25-7', question: 'Which is NOT a dairy product?', options: ['Rice', 'Cheese', 'Butter', 'Yogurt'], correctIndex: 0, explanation: 'Rice (guruch) don mahsuloti.' },
        { id: 'fq25-8', question: 'What does "delicious" mean?', options: ['Juda mazali', 'Sho\'r', 'Achchiq', 'Eski'], correctIndex: 0, explanation: 'Mazali.' },
        { id: 'fq25-9', question: 'Which word means "qatiq"?', options: ['Yogurt', 'Butter', 'Bread', 'Soup'], correctIndex: 0, explanation: 'Yogurt.' },
        { id: 'fq25-10', question: 'Choose the correct sentence:', options: ['The plov tastes delicious.', 'The plov tastes deliciously.', 'The plov taste delicious.', 'The plov is taste delicious.'], correctIndex: 0, explanation: 'The plov tastes delicious.' }
      ],
      homework: {
        taskTitle: 'Kechki ovqat menyusi tavsifi',
        instructions: 'Bugungi kechki ovqatingizda nimalar borligini (taom, salat, ichimlik) ingliz tilida 50-70 so\'zda yozing va ta\'mini baholang.',
        minWords: 50,
        submissionType: 'text'
      },
      teacherReview: {
        criteria: ['Oziq-ovqat so\'zlarining to\'g\'riligi', 'Taste fe\'lining to\'g\'ri ishlatilishi', 'Sifatlar boyligi'],
        aiReviewPrompt: 'Evaluate food vocabulary and use of taste adjectives.'
      },
      completion: {
        minPassingScore: 75,
        unlockNextLesson: true
      }
    },

    // LESSON 26: Countable and Uncountable Nouns
    {
      id: 'les-a1-26',
      order: 26,
      moduleId: 'mod-a1-7',
      moduleTitle: 'MODUL 7. FOOD AND SHOPPING',
      level: 'A1',
      title: '26. Countable and Uncountable Nouns (Sanaladigan va sanalmaydigan otlar)',
      description: 'Sanaladigan (Countable) va sanalmaydigan (Uncountable) otlar farqi, ko\'plik yasash qoidalari va o\'lchov birliklari (a cup of, a bottle of).',
      objectives: [
        'Countable (dona-dona sanaladigan) va Uncountable (suyuqlik, kukun, massa) otlarni ajratish',
        'Sanalmaydigan otlar oldidan "a/an" ishlatilmasligini va ular doim birlik fe\'l olishini bilish',
        'O\'lchov birliklari (partitives: a glass of water, a slice of bread) orqali sanashni o\'rganish'
      ],
      learningOutcomes: [
        'Sanaladigan va sanalmaydigan otlarni hech qachon adashtirmasdan to\'g\'ri gap tuzasiz',
        'Restoran va do\'konda buyurtma berishda aniq o\'lchov so\'zlarini qo\'llay olasiz'
      ],
      estimatedMinutes: 45,
      videoLesson: {
        title: 'Countable vs Uncountable Nouns in English - Clear Explanation with Examples',
        videoUrl: 'https://www.youtube.com/embed/5aLhU_m_q80',
        durationMinutes: 8,
        explanationUz: 'Ushbu videoda qaysi otlar sanalishi, qaysilari sanalmasligi va ularni o\'lchov idishlari bilan qanday ifodalash ko\'rsatilgan.',
        transcriptEn: 'Nouns can be countable or uncountable. Countable nouns have singular and plural: an apple, two apples. Uncountable nouns have NO plural: water, milk, rice, money. We never say "two waters" or "a milk". To count them, use containers: a cup of coffee, a bottle of water, a piece of advice.',
        subtitlesEn: 'Countable: books, apples. Uncountable: water, information, sugar, bread.',
        questions: [
          { id: 'vq26-1', question: 'Can uncountable nouns have a plural -s ending?', options: ['Yes, always', 'No, never', 'Only in past tense', 'Sometimes in questions'], correctIndex: 1, explanation: 'Sanalmaydigan otlarga -s qo\'shilmaydi (milks, rices deyilmaydi).' },
          { id: 'vq26-2', question: 'How do we count water?', options: ['One water', 'A bottle / glass of water', 'Water one', 'Waters'], correctIndex: 1, explanation: 'Idish orqali: a bottle of water / a glass of water.' }
        ]
      },
      detailedTheory: {
        summaryUz: 'Ingliz tilida otlar sanalish xususiyatiga ko\'ra ikki guruhga bo\'linadi: Countable (sanaladigan) va Uncountable (sanalmaydigan).',
        rules: [
          {
            title: '1. Sanaladigan otlar (Countable nouns)',
            rule: 'Dona-dona qilib sanash mumkin bo\'lgan narsalar. Birlikda "a/an" oladi, ko\'plikda -s/-es qo\'shimchasi oladi.',
            formula: 'one apple -> two apples, a book -> ten books',
            explanationUz: 'There is an apple on the table. / There are three apples.'
          },
          {
            title: '2. Sanalmaydigan otlar (Uncountable nouns)',
            rule: 'Suyuqliklar (water, tea, milk), kukun/mayda donalar (sugar, salt, rice), moddalar (gold, iron), tushunchalar (information, advice, music, time) va umumiy tushunchalar (bread, money, furniture).',
            formula: 'Uncountable noun + singular verb (is / has / works)',
            explanationUz: 'Water is clean. / Money is important.',
            commonMistakes: [
              'O\'zbek tilidan farqli xatolar: Ingliz tilida "BREAD" (non) va "MONEY" (pul) SANALMAYDI! Hech qachon "a bread" yoki "two breads" demang, "a piece of bread" yoki "a loaf of bread" deng!',
              'Xato: "Informations" -> To\'g\'ri: "Information" (hech qachon -s olmaydi).'
            ]
          },
          {
            title: '3. O\'lchov so\'zlari (Partitives)',
            rule: 'Sanalmaydigan narsalarni sanash uchun maxsus idish yoki o\'lchov birligi ishlatiladi.',
            formula: 'a bottle of (shisha), a cup of (finjon), a glass of (stakan), a loaf of (buxanka), a slice of (tilim), a piece of (bo\'lak)',
            explanationUz: 'a slice of cheese (bir tilim pishloq), a cup of coffee (bir finjon kofe).'
          }
        ]
      },
      explanation: `Countable vs Uncountable qoidalari:
1. **Countable:**
- a car, two cars
- an egg, six eggs
- a student, twenty students

2. **Uncountable:**
- Water (suv)
- Milk (sut)
- Tea (choy)
- Coffee (qahva)
- Sugar (shakar)
- Salt (tuz)
- Rice (guruch)
- Bread (non)
- Meat (go'sht)
- Money (pul)
- Information (ma'lumot)

O'lchovlar:
- a cup of tea (bir chashka choy)
- a glass of water (bir stakan suv)
- a bottle of juice (bir shisha sharbat)
- a loaf of bread (bitta buxanka non)
- a slice of pizza (bir bo'lak pitssa)`,
      grammarRules: [
        {
          rule: 'Sanalmaydigan otlar fe\'li birlikda keladi',
          formula: 'Uncountable noun + is / was / does',
          explanationUz: 'Sanalmaydigan otlar birlikdagi ega sifatida qabul qilinadi.',
          examples: [
            { english: 'The milk is in the fridge.', uzbek: 'Sut muzlatgichda.' },
            { english: 'Time flies so quickly.', uzbek: 'Vaqt shunchalik tez uchadi.' }
          ]
        }
      ],
      examples: [
        { id: 'ex26-1', english: 'There is some water in the glass.', uzbek: 'Stakanda ozroq suv bor.', audioText: 'There is some water in the glass.' },
        { id: 'ex26-2', english: 'She buys two loaves of fresh bread every morning.', uzbek: 'U har kuni ertalab ikkita yangi non (buxanka) sotib oladi.', audioText: 'She buys two loaves of fresh bread every morning.' },
        { id: 'ex26-3', english: 'We need five eggs and a bottle of milk for this cake.', uzbek: 'Bu pirog uchun bizga beshta tuxum va bir shisha sut kerak.', audioText: 'We need five eggs and a bottle of milk for this cake.' },
        { id: 'ex26-4', english: 'Money doesn\'t grow on trees.', uzbek: 'Pul daraxtda o\'smaydi.', audioText: 'Money doesn\'t grow on trees.' },
        { id: 'ex26-5', english: 'Could you give me a piece of useful advice?', uzbek: 'Menga bir foydali maslahat bera olasizmi?', audioText: 'Could you give me a piece of useful advice?' },
        { id: 'ex26-6', english: 'There are ten students in the English laboratory.', uzbek: 'Ingliz tili laboratoriyasida o\'nta talaba bor.', audioText: 'There are ten students in the English laboratory.' },
        { id: 'ex26-7', english: 'Rice is the primary food for billions of people.', uzbek: 'Guruch milliardlab insonlar uchun asosiy ozuqa hisoblanadi.', audioText: 'Rice is the primary food for billions of people.' },
        { id: 'ex26-8', english: 'He drinks three cups of black coffee a day.', uzbek: 'U kuniga uch finjon qora kofe ichadi.', audioText: 'He drinks three cups of black coffee a day.' },
        { id: 'ex26-9', english: 'Can I have a slice of chocolate cake, please?', uzbek: 'Bir bo\'lak shokoladli tort olsam bo\'ladimi, iltimos?', audioText: 'Can I have a slice of chocolate cake, please?' },
        { id: 'ex26-10', english: 'The information on this website is very accurate.', uzbek: 'Bu veb-saytdagi ma\'lumot juda aniq.', audioText: 'The information on this website is very accurate.' }
      ],
      vocabulary: [
        { id: 'v26-1', word: 'countable', transcription: '/ˈkaʊntəbl/', partOfSpeech: 'adjective', translation: 'sanaladigan', example: 'Countable nouns.', audioText: 'countable' },
        { id: 'v26-2', word: 'uncountable', transcription: '/ʌnˈkaʊntəbl/', partOfSpeech: 'adjective', translation: 'sanalmaydigan', example: 'Uncountable nouns.', audioText: 'uncountable' },
        { id: 'v26-3', word: 'bottle', transcription: '/ˈbɒtl/', partOfSpeech: 'noun', translation: 'shisha idish, butilka', example: 'A bottle of water.', audioText: 'bottle' },
        { id: 'v26-4', word: 'glass', transcription: '/ɡlɑːs/', partOfSpeech: 'noun', translation: 'stakan, shisha', example: 'A glass of juice.', audioText: 'glass' },
        { id: 'v26-5', word: 'cup', transcription: '/kʌp/', partOfSpeech: 'noun', translation: 'finjon, chashka', example: 'A cup of tea.', audioText: 'cup' },
        { id: 'v26-6', word: 'bowl', transcription: '/bəʊl/', partOfSpeech: 'noun', translation: 'kosa, chuqur idish', example: 'A bowl of soup.', audioText: 'bowl' },
        { id: 'v26-7', word: 'plate', transcription: '/pleɪt/', partOfSpeech: 'noun', translation: 'likopcha, tarelka', example: 'A plate of rice.', audioText: 'plate' },
        { id: 'v26-8', word: 'slice', transcription: '/slaɪs/', partOfSpeech: 'noun', translation: 'tilim, yupqa bo\'lak', example: 'A slice of cheese.', audioText: 'slice' },
        { id: 'v26-9', word: 'piece', transcription: '/piːs/', partOfSpeech: 'noun', translation: 'bo\'lak, parcha', example: 'A piece of advice.', audioText: 'piece' },
        { id: 'v26-10', word: 'loaf', transcription: '/ləʊf/', partOfSpeech: 'noun', translation: 'buxanka (non)', example: 'A loaf of bread.', audioText: 'loaf' },
        { id: 'v26-11', word: 'packet', transcription: '/ˈpækɪt/', partOfSpeech: 'noun', translation: 'paket, quti', example: 'A packet of biscuits.', audioText: 'packet' },
        { id: 'v26-12', word: 'can', transcription: '/kæn/', partOfSpeech: 'noun', translation: 'konserva qutisi, temir idish', example: 'A can of cola.', audioText: 'can' },
        { id: 'v26-13', word: 'carton', transcription: '/ˈkɑːtn/', partOfSpeech: 'noun', translation: 'karton quti (sut/sharbat)', example: 'A carton of milk.', audioText: 'carton' },
        { id: 'v26-14', word: 'kilo', transcription: '/ˈkiːləʊ/', partOfSpeech: 'noun', translation: 'kilogramm', example: 'Two kilos of apples.', audioText: 'kilo' },
        { id: 'v26-15', word: 'litre', transcription: '/ˈliːtə/', partOfSpeech: 'noun', translation: 'litr', example: 'One litre of oil.', audioText: 'litre' },
        { id: 'v26-16', word: 'bread', transcription: '/bred/', partOfSpeech: 'noun', translation: 'non (sanalmaydi!)', example: 'Eat some bread.', audioText: 'bread' },
        { id: 'v26-17', word: 'money', transcription: '/ˈmʌni/', partOfSpeech: 'noun', translation: 'pul (sanalmaydi!)', example: 'Save your money.', audioText: 'money' },
        { id: 'v26-18', word: 'information', transcription: '/ˌɪnfəˈmeɪʃn/', partOfSpeech: 'noun', translation: 'ma\'lumot (sanalmaydi!)', example: 'Useful information.', audioText: 'information' },
        { id: 'v26-19', word: 'advice', transcription: '/ədˈvaɪs/', partOfSpeech: 'noun', translation: 'maslahat (sanalmaydi!)', example: 'Good advice.', audioText: 'advice' },
        { id: 'v26-20', word: 'furniture', transcription: '/ˈfɜːnɪtʃə/', partOfSpeech: 'noun', translation: 'mebel (sanalmaydi!)', example: 'Modern furniture.', audioText: 'furniture' }
      ],
      listening: {
        title: 'Making a Shopping List',
        audioUrl: '',
        speakers: ['Husband', 'Wife'],
        transcript: `Wife: Honey, what do we need from the supermarket?
Husband: Let me check the fridge. We have three eggs, but we need six more.
Wife: Okay, eggs are countable. What about dairy products?
Husband: We have no milk. Please buy two cartons of milk and a packet of butter.
Wife: Do we need any bread?
Husband: Yes, buy a loaf of brown bread and a kilo of sugar.
Wife: Perfect, I have written down everything.`,
        translationUz: `Xotin: Azizim, supermarketdan bizga nimalar kerak?
Er: Muzlatgichni tekshirib ko'ray. Bizda 3 ta tuxum bor, lekin yana 6 ta kerak.
Xotin: Xo'p, tuxum sanaladigan. Sut mahsulotlaridan-chi?
Er: Sutimiz tugabdi. Ikkita quti sut va bir pachka saryog' olgin.
Xotin: Non kerakmi?
Er: Ha, bitta qora non va bir kilo shakar ol.
Xotin: Ajoyib, hammasini yozib oldim.`,
        questions: [
          { id: 'lq26-1', question: 'How many cartons of milk does the husband ask for?', options: ['One', 'Two', 'Three', 'Four'], correctIndex: 1, explanation: 'Two cartons of milk.' },
          { id: 'lq26-2', question: 'What kind of bread do they need?', options: ['A loaf of brown bread', 'White baguette', 'Pita bread', 'No bread'], correctIndex: 0, explanation: 'A loaf of brown bread.' }
        ]
      },
      reading: {
        title: 'The Chemistry of Water and Cooking',
        content: `In the kitchen, the distinction between countable objects and uncountable substances is vital for culinary chemistry.

When baking bread, recipes do not call for "three flours" or "two waters". Instead, precise measurements are employed: five hundred grams of flour, three hundred milliliters of warm water, and a pinch of salt. Yeast feeds on sugar, producing tiny pockets of air that make the dough rise.

While apples, eggs, and nuts are countable individuals that you can pick up one by one, liquids like olive oil and honey require measuring spoons and weighing scales. Understanding these properties ensures balanced flavour, perfect texture, and delicious culinary results every single time.`,
        translationUz: `Oshxonada sanaladigan narsalar va sanalmaydigan moddalar o'rtasidagi farq pazandalik kimyosi uchun juda muhimdir.

Non pishirganda retseptlar "uchta un" yoki "ikkita suv" talab qilmaydi. Aksincha, aniq o'lchovlar qo'llaniladi: 500 gramm un, 300 millilitr iliq suv va bir chimdim tuz. Xamirturush shakar bilan oziqlanib, xamirning ko'tarilishiga yordam beruvchi mayda havo pufakchalarini hosil qiladi.

Olma, tuxum va yong'oqlarni bittalab qo'lga olib sanash mumkin bo'lsa-da, zaytun moyi va asal kabi suyuqliklar o'lchov qoshiqlari va tarozilarni talab qiladi. Ushbu xususiyatlarni tushunish har doim mukammal ta'm va natijalarni kafolatlaydi.`,
        vocabularyFootnotes: [
          { word: 'distinction', meaning: 'farq, tafovut' },
          { word: 'culinary', meaning: 'pazandachilikka oid' },
          { word: 'yeast', meaning: 'xamirturush' }
        ],
        comprehensionQuestions: [
          { id: 'rq26-1', question: 'Why don\'t recipes say "two waters"?', options: ['Because water is uncountable and measured in volume', 'Water cannot be cooked', 'Recipes don\'t use water', 'It is a slang'], correctIndex: 0, explanation: 'Suv sanalmaydi, hajmda o\'lchanadi.' },
          { id: 'rq26-2', question: 'What do apples and eggs have in common in grammar?', options: ['They are uncountable', 'They are countable nouns', 'They are drinks', 'They are spices'], correctIndex: 1, explanation: 'Ular sanaladigan otlar (countable).' }
        ]
      },
      speaking: {
        dialogues: [
          { speaker: 'A', text: 'Could I get a glass of sparkling water, please?' },
          { speaker: 'B', text: 'Sure! With ice or lemon?' },
          { speaker: 'A', text: 'With a slice of lemon, thank you.' }
        ],
        questionsAndAnswers: [
          { question: 'Is "bread" countable in English?', answer: 'No, bread is uncountable. We say "a piece of bread" or "a loaf of bread".' },
          { question: 'What container is used for tea and coffee?', answer: 'We usually use "a cup of tea" or "a mug of coffee".' }
        ],
        pronunciationDrills: [
          'A bottle of water /ə ˈbɒtl əv ˈwɔːtə/',
          'A cup of coffee /ə kʌp əv ˈkɒfi/',
          'A slice of bread /ə slaɪs əv bred/'
        ],
        task: 'Do\'konda 3 xil sanalmaydigan mahsulotni o\'lchovi bilan so\'rab buyurtma berish mashqini qiling.'
      },
      writing: {
        prompt: 'Oshxonangizda bor bo\'lgan 3 ta sanaladigan va 3 ta sanalmaydigan narsalarni o\'lchov so\'zlari ("a bottle of...", "two cups of...") bilan yozing.',
        sentenceStarters: [
          'In my kitchen, there are countable items such as ...',
          'There are also uncountable items such as ...',
          'We have a bottle of ...',
          'There is a loaf of ...'
        ],
        modelResponse: 'In my kitchen, we have countable items like four red apples, two cucumbers, and six eggs. We also have uncountable ingredients: there is a bottle of sunflower oil, a carton of milk, and a kilo of sugar. In the breadbasket, there is a loaf of fresh traditional bread.'
      },
      interactivePractice: [
        { id: 'p26-1', type: 'multiple_choice', prompt: 'Which noun is UNCOUNTABLE?', options: ['Apple', 'Water', 'Book', 'Chair'], correctAnswer: 'Water', points: 10 },
        { id: 'p26-2', type: 'multiple_choice', prompt: 'Which noun is COUNTABLE?', options: ['Rice', 'Milk', 'Tomato', 'Sugar'], correctAnswer: 'Tomato', points: 10 },
        { id: 'p26-3', type: 'fill_blank', prompt: 'A ___ of tea. (cup / loaf / can)', correctAnswer: 'cup', points: 10 },
        { id: 'p26-4', type: 'matching', prompt: 'Match noun with container:', pairs: [
          { left: 'Water', right: 'A bottle of' },
          { left: 'Coffee', right: 'A cup of' },
          { left: 'Bread', right: 'A loaf of' },
          { left: 'Pizza', right: 'A slice of' }
        ], points: 15 },
        { id: 'p26-5', type: 'true_false', prompt: '"Money" is a countable noun in English.', correctAnswer: 'false', points: 10, explanation: 'Noto\'g\'ri! "Money" ingliz tilida sanalmaydi.' },
        { id: 'p26-6', type: 'sentence_reorder', prompt: 'Put words in order:', words: ['milk', 'of', 'glass', 'a', 'drink', 'I'], correctSentence: 'I drink a glass of milk', points: 10 },
        { id: 'p26-7', type: 'error_correction', prompt: 'Fix: "She gave me two advices."', sentenceWithMistake: 'She gave me two advices.', correctedSentence: 'She gave me two pieces of advice.', points: 10 },
        { id: 'p26-8', type: 'translation', prompt: 'Tarjima: "Muzlatgichda ozgina sut bor."', correctAnswer: 'There is some milk in the fridge', options: ['There is some milk in the fridge', 'There are some milks in fridge', 'Milk is there in fridge', 'Have some milk in fridge'], points: 10 },
        { id: 'p26-9', type: 'multiple_choice', prompt: 'Can we say "an information"?', options: ['No, say "a piece of information"', 'Yes, always', 'Only in formal English', 'Yes, an informations'], correctAnswer: 'No, say "a piece of information"', points: 10 },
        { id: 'p26-10', type: 'fill_blank', prompt: 'I want a ___ (bo\'lak) of chocolate cake.', correctAnswer: 'slice', points: 10 },
        { id: 'p26-11', type: 'multiple_choice', prompt: 'Plural of "loaf":', options: ['loaves', 'loafs', 'loaveses', 'loafies'], correctAnswer: 'loaves', points: 10 },
        { id: 'p26-12', type: 'word_order', prompt: 'Order words:', words: ['bread', 'We', 'need', 'fresh'], correctSentence: 'We need fresh bread', points: 10 },
        { id: 'p26-13', type: 'fill_blank', prompt: 'Can I have a ___ (shisha) of mineral water?', correctAnswer: 'bottle', points: 10 },
        { id: 'p26-14', type: 'multiple_choice', prompt: 'Which sentence is grammatically correct?', options: ['The advice was very helpful.', 'The advices were very helpful.', 'An advice was helpful.', 'Many advices were helpful.'], correctAnswer: 'The advice was very helpful.', points: 10 },
        { id: 'p26-15', type: 'multiple_choice', prompt: 'A container for soda is usually called a:', options: ['Can', 'Loaf', 'Slice', 'Bar'], correctAnswer: 'Can', points: 10 }
      ],
      gamification: {
        xpReward: 100,
        badgeUnlocked: 'Noun Sorter',
        badgeIcon: 'Layers',
        streakBonus: true
      },
      finalQuiz: [
        { id: 'fq26-1', question: 'Which noun is countable?', options: ['Banana', 'Sugar', 'Butter', 'Salt'], correctIndex: 0, explanation: 'Banana sanaladi.' },
        { id: 'fq26-2', question: 'Is "bread" countable or uncountable?', options: ['Uncountable', 'Countable', 'Both equally', 'Neither'], correctIndex: 0, explanation: 'Uncountable.' },
        { id: 'fq26-3', question: 'How do you say "ikkita non"?', options: ['Two loaves of bread', 'Two breads', 'Two bread', 'A pair of breads'], correctIndex: 0, explanation: 'Two loaves of bread.' },
        { id: 'fq26-4', question: 'Which verb form goes with "The news"?', options: ['is', 'are', 'were', 'have'], correctIndex: 0, explanation: 'News sanalmaydi -> is (The news is good).' },
        { id: 'fq26-5', question: 'What is a "bar of chocolate"?', options: ['Shokolad plitkasi', 'Bir finjon shokolad', 'Shokolad do\'koni', 'Shokoladli non'], correctIndex: 0, explanation: 'Shokolad plitkasi.' },
        { id: 'fq26-6', question: 'Which word cannot have plural -s?', options: ['Furniture', 'Table', 'Chair', 'Desk'], correctIndex: 0, explanation: 'Furniture sanalmaydi.' },
        { id: 'fq26-7', question: 'Complete: "There ___ some water on the floor."', options: ['is', 'are', 'were', 'be'], correctIndex: 0, explanation: 'Water sanalmaydi -> is.' },
        { id: 'fq26-8', question: 'What is a container for honey or jam?', options: ['Jar', 'Packet', 'Can', 'Bar'], correctIndex: 0, explanation: 'Jar (banka).' },
        { id: 'fq26-9', question: 'Choose correct phrase:', options: ['A cup of coffee', 'A loaf of coffee', 'A slice of coffee', 'A can of rice'], correctIndex: 0, explanation: 'A cup of coffee.' },
        { id: 'fq26-10', question: 'What is "slice"?', options: ['Yupqa bo\'lak, tilim', 'Shisha idish', 'Katta qop', 'Temir banka'], correctIndex: 0, explanation: 'Tilim.' }
      ],
      homework: {
        taskTitle: 'Muzlatgich auditi',
        instructions: 'O\'z uyingizdagi muzlatgichda bor 5 ta mahsulotni sanab, qaysi biri sanaladigan (countable) va qaysi biri sanalmaydigan (uncountable) ekanini o\'lchov birliklari bilan yozib bering.',
        minWords: 60,
        submissionType: 'text'
      },
      teacherReview: {
        criteria: ['Countable vs uncountable to\'g\'ri ajratilishi', 'Partitives (a bottle of, a slice of) to\'g\'ri qo\'llanishi', 'Fe\'l moslashuvi (is/are)'],
        aiReviewPrompt: 'Verify correct categorization of countable and uncountable nouns with proper quantifiers.'
      },
      completion: {
        minPassingScore: 75,
        unlockNextLesson: true
      }
    },

    // LESSON 27: Some, Any, Much, Many
    {
      id: 'les-a1-27',
      order: 27,
      moduleId: 'mod-a1-7',
      moduleTitle: 'MODUL 7. FOOD AND SHOPPING',
      level: 'A1',
      title: '27. Some, Any, Much, Many (Miqdor so\'zlari)',
      description: 'Miqdor ifodalash: Some va Any qoidalari, Much va Many farqi, "A lot of / Lots of" hamda taklif savollarida "Some" qo\'llanilishi.',
      objectives: [
        'Some (darak gaplarda) va Any (inkor va so\'roq gaplarda) qoidasini mustahkamlash',
        'Xushmuomala taklif va iltimoslarda ("Would you like some tea?") Some ishlatilishini bilish',
        'Much (sanalmaydigan) va Many (sanaladigan) hamda "A lot of" farqini amalda qo\'llash'
      ],
      learningOutcomes: [
        'Do\'konda yoki oshxonada narsalar oz yoki ko\'pligini xatosiz aytasiz',
        'Mehmonlarga biror narsa taklif qilganda to\'g\'ri inglizcha iboralarni ishlatasiz'
      ],
      estimatedMinutes: 45,
      videoLesson: {
        title: 'Some, Any, Much, Many and A lot of - English Grammar Lesson for Beginners',
        videoUrl: 'https://www.youtube.com/embed/Z52j9cI1sHk',
        durationMinutes: 9,
        explanationUz: 'Ushbu videoda Some va Any, Much va Many o\'rtasidagi farqlar jadvallar bilan ko\'rsatilgan.',
        transcriptEn: 'Learn quantifiers! Use SOME in positive sentences: I have some apples, I have some milk. Use ANY in negatives and questions: I don\'t have any apples, Do you have any milk? Exception: In polite offers, use SOME: Would you like some tea? For large amounts, use MANY with countable and MUCH with uncountable.',
        subtitlesEn: 'Some (+), Any (- / ?), Many (countable), Much (uncountable), A lot of (both).',
        questions: [
          { id: 'vq27-1', question: 'Which word is used in negative sentences like "I don\'t have ___ money"?', options: ['some', 'any', 'many', 'much of'], correctIndex: 1, explanation: 'Inkor gapda "any" ishlatiladi.' },
          { id: 'vq27-2', question: 'What do we say in a polite offer: "Would you like ___ coffee?"', options: ['some', 'any', 'many', 'no'], correctIndex: 0, explanation: 'Muloyim taklifda "some" ishlatiladi.' }
        ]
      },
      detailedTheory: {
        summaryUz: 'Ingliz tilida miqdor so\'zlari (Quantifiers) gapning turiga (darak, inkor, so\'roq) va otning sanalishiga qarab tanlanadi.',
        rules: [
          {
            title: '1. SOME va ANY',
            rule: '- SOME = bir nechta / bir oz. Darak gaplarda sanaladigan ko\'plik va sanalmaydigan otlar bilan ishlatiladi: "I have some apples / some milk."\n- ANY = hech qanday / biror. Inkor va so\'roq gaplarda: "I don\'t have any water." / "Do you have any pens?"',
            formula: 'Positive -> SOME | Negative & Questions -> ANY',
            explanationUz: 'Muhim istisno: Muloyim taklif yoki iltimosda savol bo\'lsa ham SOME ishlatiladi: "Would you like some tea?" / "Can I have some water?"'
          },
          {
            title: '2. MUCH va MANY',
            rule: '- MANY = ko\'p (faqat sanaladigan ko\'plik otlar bilan: many books, many cars)\n- MUCH = ko\'p (faqat sanalmaydigan otlar bilan: much time, much money)',
            formula: 'How many + plural countable? / How much + uncountable?',
            explanationUz: 'Much va Many ko\'proq inkor va so\'roq gaplarda ishlatiladi.'
          },
          {
            title: '3. A LOT OF / LOTS OF',
            rule: 'Darak gaplarda "ko\'p" demoqchi bo\'lsak, ham sanaladigan, ham sanalmaydigan otlar uchun "A lot of" ishlatiladi.',
            formula: 'a lot of friends (ko\'p do\'stlar) / a lot of money (ko\'p pul)',
            explanationUz: 'Misol: I have a lot of free time.'
          }
        ]
      },
      explanation: `Miqdor so'zlari jadvali:
1. **Darak (+):**
- I have **some** apples. (bir nechta olma)
- I have **some** water. (bir oz suv)
- We have **a lot of** friends. (ko'p do'stlar)

2. **Inkor (-):**
- I don't have **any** apples. (hech qanday olma yo'q)
- He doesn't have **much** time. (ko'p vaqti yo'q)
- We don't have **many** books. (ko'p kitoblarimiz yo'q)

3. **So'roq (?):**
- Do you have **any** brothers?
- How **many** pens do you have?
- How **much** sugar is there?
- Would you like **some** tea? (muloyim taklif!)`,
      grammarRules: [
        {
          rule: 'How much narx so\'rashda ishlatiladi',
          formula: 'How much is / are + noun?',
          explanationUz: 'Narx sanalmaydigan pul tushunchasi bo\'lgani uchun doim "How much" deyiladi.',
          examples: [
            { english: 'How much is this shirt?', uzbek: 'Bu ko\'ylak qancha turadi?' },
            { english: 'How much are these shoes?', uzbek: 'Bu poyafzal qancha turadi?' }
          ]
        }
      ],
      examples: [
        { id: 'ex27-1', english: 'There are some fresh oranges on the kitchen table.', uzbek: 'Oshxona stolida bir nechta yangi apelsinlar bor.', audioText: 'There are some fresh oranges on the kitchen table.' },
        { id: 'ex27-2', english: 'We haven\'t got any milk left for breakfast.', uzbek: 'Nonushta uchun hech qanday sutimiz qolmadi.', audioText: 'We haven\'t got any milk left for breakfast.' },
        { id: 'ex27-3', english: 'Would you like some hot tea with lemon?', uzbek: 'Limonli qaynoq choy ichishni xohlaysizmi?', audioText: 'Would you like some hot tea with lemon?' },
        { id: 'ex27-4', english: 'How many students are there in your English class?', uzbek: 'Ingliz tili guruhingizda nechta talaba bor?', audioText: 'How many students are there in your English class?' },
        { id: 'ex27-5', english: 'How much sugar do you take in your coffee?', uzbek: 'Qahvangizga qancha shakar solasiz?', audioText: 'How much sugar do you take in your coffee?' },
        { id: 'ex27-6', english: 'He has got a lot of interesting ideas for the project.', uzbek: 'Uning loyiha uchun ko\'plab qiziqarli g\'oyalari bor.', audioText: 'He has got a lot of interesting ideas for the project.' },
        { id: 'ex27-7', english: 'I don\'t eat much bread during dinner.', uzbek: 'Kechki ovqat paytida ko\'p non yemayman.', audioText: 'I don\'t eat much bread during dinner.' },
        { id: 'ex27-8', english: 'Are there any supermarkets near your hotel?', uzbek: 'Mehmonxonangiz yaqinida biror supermarket bormi?', audioText: 'Are there any supermarkets near your hotel?' },
        { id: 'ex27-9', english: 'Can I have some water, please? I am very thirsty.', uzbek: 'Biroz suv olsam bo\'ladimi, iltimos? Juda chanqadim.', audioText: 'Can I have some water, please? I am very thirsty.' },
        { id: 'ex27-10', english: 'She reads many historical books every year.', uzbek: 'U har yili ko\'plab tarixiy kitoblarni o\'qiydi.', audioText: 'She reads many historical books every year.' }
      ],
      vocabulary: [
        { id: 'v27-1', word: 'some', transcription: '/sʌm/', partOfSpeech: 'determiner', translation: 'bir nechta, bir oz', example: 'I have some apples.', audioText: 'some' },
        { id: 'v27-2', word: 'any', transcription: '/ˈeni/', partOfSpeech: 'determiner', translation: 'hech qanday, biror', example: 'Do you have any tea?', audioText: 'any' },
        { id: 'v27-3', word: 'much', transcription: '/mʌtʃ/', partOfSpeech: 'determiner', translation: 'ko\'p (sanalmaydigan)', example: 'Not much water.', audioText: 'much' },
        { id: 'v27-4', word: 'many', transcription: '/ˈmeni/', partOfSpeech: 'determiner', translation: 'ko\'p (sanaladigan)', example: 'Many students.', audioText: 'many' },
        { id: 'v27-5', word: 'a lot of', transcription: '/ə lɒt əv/', partOfSpeech: 'phrase', translation: 'juda ko\'p', example: 'A lot of money.', audioText: 'a lot of' },
        { id: 'v27-6', word: 'how much', transcription: '/haʊ mʌtʃ/', partOfSpeech: 'phrase', translation: 'qancha (narx/miqdor)', example: 'How much is it?', audioText: 'how much' },
        { id: 'v27-7', word: 'how many', transcription: '/haʊ ˈmeni/', partOfSpeech: 'phrase', translation: 'nechta (soni)', example: 'How many pencils?', audioText: 'how many' },
        { id: 'v27-8', word: 'a few', transcription: '/ə fjuː/', partOfSpeech: 'phrase', translation: 'bir nechta (yetarli)', example: 'A few friends.', audioText: 'a few' },
        { id: 'v27-9', word: 'a little', transcription: '/ə ˈlɪtl/', partOfSpeech: 'phrase', translation: 'ozgina (yetarli)', example: 'A little milk.', audioText: 'a little' },
        { id: 'v27-10', word: 'plenty of', transcription: '/ˈplenti əv/', partOfSpeech: 'phrase', translation: 'juda mo\'l, serob', example: 'Plenty of time.', audioText: 'plenty of' },
        { id: 'v27-11', word: 'enough', transcription: '/ɪˈnʌf/', partOfSpeech: 'adverb', translation: 'yetarli', example: 'That is enough.', audioText: 'enough' },
        { id: 'v27-12', word: 'thirsty', transcription: '/ˈθɜːsti/', partOfSpeech: 'adjective', translation: 'chanqagan', example: 'I am thirsty.', audioText: 'thirsty' },
        { id: 'v27-13', word: 'hungry', transcription: '/ˈhʌŋɡri/', partOfSpeech: 'adjective', translation: 'och qolgan', example: 'Are you hungry?', audioText: 'hungry' },
        { id: 'v27-14', word: 'offer', transcription: '/ˈɒfə/', partOfSpeech: 'verb', translation: 'taklif qilmoq', example: 'Offer some tea.', audioText: 'offer' },
        { id: 'v27-15', word: 'request', transcription: '/rɪˈkwest/', partOfSpeech: 'noun', translation: 'iltimos, so\'rov', example: 'A polite request.', audioText: 'request' },
        { id: 'v27-16', word: 'biscuit', transcription: '/ˈbɪskɪt/', partOfSpeech: 'noun', translation: 'pechenye', example: 'Eat a biscuit.', audioText: 'biscuit' },
        { id: 'v27-17', word: 'salt', transcription: '/sɔːlt/', partOfSpeech: 'noun', translation: 'tuz', example: 'Add some salt.', audioText: 'salt' },
        { id: 'v27-18', word: 'pepper', transcription: '/ˈpepə/', partOfSpeech: 'noun', translation: 'qalampir, murch', example: 'Black pepper.', audioText: 'pepper' },
        { id: 'v27-19', word: 'fruit', transcription: '/fruːt/', partOfSpeech: 'noun', translation: 'meva', example: 'Eat fresh fruit.', audioText: 'fruit' },
        { id: 'v27-20', word: 'vegetable', transcription: '/ˈvedʒtəbl/', partOfSpeech: 'noun', translation: 'sabzavot', example: 'Green vegetables.', audioText: 'vegetable' }
      ],
      listening: {
        title: 'Baking a Birthday Cake',
        audioUrl: '',
        speakers: ['Anvar', 'Nilufar'],
        transcript: `Anvar: Nilufar, let\'s check our ingredients for the birthday cake. Do we have any flour?
Nilufar: Yes, we have some flour, about half a kilo.
Anvar: Good. How many eggs do we need?
Nilufar: We need four eggs, but there are only two in the fridge. We don\'t have many eggs left.
Anvar: What about sugar?
Nilufar: We haven\'t got any sugar! Please run to the shop and get a packet of sugar and ten eggs.`,
        translationUz: `Anvar: Nilufar, kel tug'ilgan kun pirogi uchun masalliqlarni tekshiraylik. Bizda un bormi?
Nilufar: Ha, biroz unimiz bor, taxminan yarim kilo.
Anvar: Yaxshi. Bizga nechta tuxum kerak?
Nilufar: To'rtta tuxum kerak, lekin muzlatgichda faqat ikkita qolibdi. Tuxumlarimiz ko'p emas.
Anvar: Shakar-chi?
Nilufar: Hech qanday shakarimiz yo'q! Iltimos, do'konga borib bir pachka shakar va o'nta tuxum olib kel.`,
        questions: [
          { id: 'lq27-1', question: 'How much flour do they have?', options: ['About half a kilo (some flour)', 'None', 'Five kilos', 'One spoon'], correctIndex: 0, explanation: 'About half a kilo.' },
          { id: 'lq27-2', question: 'Do they have any sugar?', options: ['Yes, a lot', 'No, they haven\'t got any sugar', 'They have a cup', 'Unknown'], correctIndex: 1, explanation: 'Hech qanday shakar yo\'q (haven\'t got any).' }
        ]
      },
      reading: {
        title: 'Smart Grocery Shopping on a Budget',
        content: `Many consumers spend excessive money at supermarkets simply because they do not plan ahead. Before leaving home, smart shoppers always prepare a detailed inventory.

Do you have any butter? How much rice remains in the cupboard? How many apples do the children eat per week? By answering these questions honestly, you avoid buying unnecessary items that spoil quickly.

Furthermore, buying staples in larger quantities often saves a lot of money. However, don\'t purchase perishable foods unless you have specific recipes in mind for the coming days. Mindful grocery habits ensure healthy nutrition while preserving family financial resources.`,
        translationUz: `Ko'pgina xaridorlar shunchaki oldindan rejalashtirmaganliklari sababli supermarketlarda ortiqcha pul sarflaydilar. Uydan chiqishdan oldin oqil xaridorlar doimo batafsil ro'yxat tayyorlaydilar.

Sizda saryog' bormi? Shkafda qancha guruch qolgan? Bolalar haftasiga nechta olma iste'mol qiladilar? Bu savollarga to'g'ri javob berish orqali siz tez buziladigan keraksiz mahsulotlarni xarid qilishdan saqlanasiz.

Bundan tashqari, asosiy mahsulotlarni kattaroq hajmda sotib olish ko'pincha ancha pulni tejaydi. Biroq, agar yaqin kunlar uchun aniq retseptlaringiz bo'lmasa, tez buziladigan mahsulotlarni ko'p olmang. Ehtiyotkorona xarid odatlari oilaviy byudjetni saqlagan holda sog'lom ovqatlanishni ta'minlaydi.`,
        vocabularyFootnotes: [
          { word: 'excessive', meaning: 'haddan tashqari ko\'p' },
          { word: 'perishable', meaning: 'tez ayniydigan, buziluvchan' },
          { word: 'staples', meaning: 'asosiy oziq-ovqat mahsulotlari' }
        ],
        comprehensionQuestions: [
          { id: 'rq27-1', question: 'What do smart shoppers do before leaving home?', options: ['Eat a huge meal', 'Prepare a detailed inventory list', 'Call their bank', 'Sleep'], correctIndex: 1, explanation: 'Batafsil ro\'yxat tayyorlaydilar.' },
          { id: 'rq27-2', question: 'When should you avoid buying perishable foods in bulk?', options: ['When you don\'t have specific recipes in mind', 'Always', 'Only on Sundays', 'Never'], correctIndex: 0, explanation: 'Aniq retseptlar bo\'lmaganda.' }
        ]
      },
      speaking: {
        dialogues: [
          { speaker: 'A', text: 'Would you like some tea or juice?' },
          { speaker: 'B', text: 'Some green tea would be wonderful, thank you.' },
          { speaker: 'A', text: 'Do you take any sugar in it?' },
          { speaker: 'B', text: 'No, thank you. I don\'t take any sugar.' }
        ],
        questionsAndAnswers: [
          { question: 'How much water do you drink a day?', answer: 'I drink about two litres of water every day.' },
          { question: 'Are there any good cafes near here?', answer: 'Yes, there are some lovely cafes on the next street.' }
        ],
        pronunciationDrills: [
          'Some /sʌm/ (kuchsiz: /səm/)',
          'Any /ˈeni/',
          'A lot of /ə ˈlɒt əv/'
        ],
        task: 'Mehmonga choy va shirinlik taklif qilish bo\'yicha "Would you like some...?" yordamida dialog ayting.'
      },
      writing: {
        prompt: '"Some", "any", "much", "many" va "a lot of" so\'zlaridan foydalanib xaridlar ro\'yxati haqida 5-7 ta gap yozing.',
        sentenceStarters: [
          'In my fridge, there is some ...',
          'There aren\'t any ...',
          'We need many ...',
          'I don\'t drink much ...',
          'There are a lot of ...'
        ],
        modelResponse: 'Today I am checking our pantry. There is some milk in the fridge, but we haven\'t got any cheese. We need to buy many eggs because my brother loves omelets. We don\'t need much sugar because we rarely bake sweets. There are a lot of fresh apples on the counter.'
      },
      interactivePractice: [
        { id: 'p27-1', type: 'multiple_choice', prompt: 'I have ___ friends in London. (positive sentence)', options: ['some', 'any', 'much', 'none'], correctAnswer: 'some', points: 10 },
        { id: 'p27-2', type: 'multiple_choice', prompt: 'I don\'t have ___ money left.', options: ['any', 'some', 'many', 'few'], correctAnswer: 'any', points: 10 },
        { id: 'p27-3', type: 'fill_blank', prompt: 'Would you like ___ coffee? (Polite offer)', correctAnswer: 'some', points: 10 },
        { id: 'p27-4', type: 'matching', prompt: 'Match questions with quantifiers:', pairs: [
          { left: 'How ___ apples?', right: 'many' },
          { left: 'How ___ milk?', right: 'much' },
          { left: 'I haven\'t got ___ pens.', right: 'any' },
          { left: 'I bought ___ bananas.', right: 'some' }
        ], points: 15 },
        { id: 'p27-5', type: 'sentence_reorder', prompt: 'Put words in order:', words: ['tea', 'some', 'Would', 'like', 'you', '?'], correctSentence: 'Would you like some tea ?', points: 10 },
        { id: 'p27-6', type: 'true_false', prompt: 'We always use "any" in affirmative positive sentences.', correctAnswer: 'false', points: 10, explanation: 'Darak gaplarda "some" ishlatiladi.' },
        { id: 'p27-7', type: 'translation', prompt: 'Tarjima: "Sizda savollar bormi?"', correctAnswer: 'Do you have any questions?', options: ['Do you have any questions?', 'Do you have some questions?', 'Have you much questions?', 'Are you any questions?'], points: 10 },
        { id: 'p27-8', type: 'error_correction', prompt: 'Fix: "How much apples do you have?"', sentenceWithMistake: 'How much apples do you have?', correctedSentence: 'How many apples do you have?', points: 10 },
        { id: 'p27-9', type: 'multiple_choice', prompt: 'How ___ does this watch cost?', options: ['much', 'many', 'any', 'some'], correctAnswer: 'much', points: 10 },
        { id: 'p27-10', type: 'fill_blank', prompt: 'There are a ___ of books in our library.', correctAnswer: 'lot', points: 10 },
        { id: 'p27-11', type: 'multiple_choice', prompt: 'Can I have ___ water, please? (Request)', options: ['some', 'any', 'many', 'no'], correctAnswer: 'some', points: 10 },
        { id: 'p27-12', type: 'word_order', prompt: 'Order:', words: ['any', 'haven\'t', 'We', 'bread', 'got'], correctSentence: 'We haven\'t got any bread', points: 10 },
        { id: 'p27-13', type: 'fill_blank', prompt: 'How ___ brothers do you have?', correctAnswer: 'many', points: 10 },
        { id: 'p27-14', type: 'multiple_choice', prompt: 'Which phrase is natural in affirmative: "I have ___ time"?', options: ['a lot of', 'much', 'many', 'any'], correctAnswer: 'a lot of', points: 10 },
        { id: 'p27-15', type: 'error_correction', prompt: 'Fix: "I haven\'t got some water."', sentenceWithMistake: 'I haven\'t got some water.', correctedSentence: 'I haven\'t got any water.', points: 10 }
      ],
      gamification: {
        xpReward: 100,
        badgeUnlocked: 'Quantifier Prodigy',
        badgeIcon: 'PieChart',
        streakBonus: true
      },
      finalQuiz: [
        { id: 'fq27-1', question: 'Which word goes in: "I don\'t have ___ time"?', options: ['any', 'some', 'many', 'a'], correctIndex: 0, explanation: 'Inkor gapda "any".' },
        { id: 'fq27-2', question: '"Would you like ___ orange juice?"', options: ['some', 'any', 'many', 'much of'], correctIndex: 0, explanation: 'Muloyim taklifda "some".' },
        { id: 'fq27-3', question: '"How ___ people were at the concert?"', options: ['many', 'much', 'some', 'any'], correctIndex: 0, explanation: 'people (ko\'plik sanaladigan) -> many.' },
        { id: 'fq27-4', question: '"How ___ luggage do you have?"', options: ['much', 'many', 'some', 'any'], correctIndex: 0, explanation: 'luggage sanalmaydi -> much.' },
        { id: 'fq27-5', question: 'Choose the correct affirmative sentence:', options: ['I have some good news for you.', 'I have any good news for you.', 'I have much good news for you.', 'I have many good news.'], correctIndex: 0, explanation: 'some good news.' },
        { id: 'fq27-6', question: 'Can "a lot of" be used with countable nouns?', options: ['Yes (a lot of books)', 'No, only with liquids', 'Only in questions', 'Never'], correctIndex: 0, explanation: 'Ha, a lot of ham sanaladigan, ham sanalmaydigan bilan keladi.' },
        { id: 'fq27-7', question: 'What does "a few" mean?', options: ['Bir nechta (sanaladigan)', 'Ozgina (sanalmaydigan)', 'Juda ko\'p', 'Hech qancha'], correctIndex: 0, explanation: 'Bir nechta.' },
        { id: 'fq27-8', question: 'What does "a little" mean?', options: ['Ozgina (sanalmaydigan: a little milk)', 'Katta', 'Bir nechta', 'Ko\'p'], correctIndex: 0, explanation: 'Ozgina.' },
        { id: 'fq27-9', question: 'Complete: "There isn\'t ___ milk in the bottle."', options: ['any', 'some', 'many', 'few'], correctIndex: 0, explanation: 'isn\'t -> any.' },
        { id: 'fq27-10', question: 'Why do we use "some" in "Can I have some water?"', options: ['Because it is a polite request', 'It is an error', 'Because water is plural', 'Because of past tense'], correctIndex: 0, explanation: 'Muloyim iltimos bo\'lgani uchun.' }
      ],
      homework: {
        taskTitle: 'Muzlatgich va do\'kon hisoboti',
        instructions: 'O\'zingizda bor (some), tugagan (not any), ko\'p (a lot of / many) va kam (not much) bo\'lgan narsalar haqida 6 ta gap yozing.',
        minWords: 60,
        submissionType: 'text'
      },
      teacherReview: {
        criteria: ['Some va Any qoidasiga to\'g\'ri amal qilish', 'Much va Many to\'g\'ri moslashtirilishi', 'Taklif va iltimoslarda some qo\'llanilishi'],
        aiReviewPrompt: 'Check proper quantifier usage (some/any/much/many/a lot of) depending on sentence polarity and noun countability.'
      },
      completion: {
        minPassingScore: 75,
        unlockNextLesson: true
      }
    },

    // LESSON 28: At the Shop
    {
      id: 'les-a1-28',
      order: 28,
      moduleId: 'mod-a1-7',
      moduleTitle: 'MODUL 7. FOOD AND SHOPPING',
      level: 'A1',
      title: '28. At the Shop (Do\'konda xarid qilish)',
      description: 'Supermarket va kiyim do\'konlarida erkin muloqot: narx so\'rash, o\'lcham va rang tanlash, to\'lov usullari (naqd / karta) va chek olish.',
      objectives: [
        'Do\'konda xaridor va sotuvchi o\'rtasidagi barcha asosiy iboralarni o\'rganish',
        'Narx so\'rash ("How much is this?", "Can I try this on?") va o\'lchamlarni aytish',
        'To\'lov qilish usullari (by card, in cash, receipt, change)ni to\'liq bilish'
      ],
      learningOutcomes: [
        'Chet elda istalgan do\'konda xijolat bo\'lmasdan xarid qila olasiz',
        'Kiyim kiyib ko\'rish (fitting room) va qaytim hamda chek so\'rashni erkin bajarasiz'
      ],
      estimatedMinutes: 45,
      videoLesson: {
        title: 'Shopping in English - Useful Phrases for Clothes and Grocery Stores',
        videoUrl: 'https://www.youtube.com/embed/5a4dD6-sK9g',
        durationMinutes: 9,
        explanationUz: 'Ushbu videoda do\'kondagi real vaziyatlar: sotuvchining savollari, kiyim sinash va kassadagi to\'lov jarayoni ko\'rsatilgan.',
        transcriptEn: 'When you enter a shop, the assistant says: "Can I help you?" You can answer: "I\'m just looking, thank you" or "I\'m looking for a white shirt." To ask for price, say: "How much is this?" To try clothes, ask: "Where is the fitting room?" Pay "by card" or "in cash".',
        subtitlesEn: 'Can I help you? How much is it? Fitting room. Cash or card?',
        questions: [
          { id: 'vq28-1', question: 'What do you say if you only want to look around without buying yet?', options: ['Go away', 'I\'m just browsing / looking, thank you', 'Give me clothes', 'I have no money'], correctIndex: 1, explanation: '"I\'m just looking, thank you" xushmuomala standart ibora.' },
          { id: 'vq28-2', question: 'Where do you try on clothes in a store?', options: ['In the kitchen', 'In the fitting room / changing room', 'At the cashier', 'Outside'], correctIndex: 1, explanation: 'Kiyinish xonasi — fitting room.' }
        ]
      },
      detailedTheory: {
        summaryUz: 'Do\'konda xarid qilishda ingliz tilida o\'ta xushmuomala iboralar (Could I...?, May I...?, Please) qo\'llaniladi.',
        rules: [
          {
            title: '1. Do\'konga kirgandagi iboralar',
            rule: '- Sotuvchi: "Can I help you?" / "Are you looking for anything in particular?"\n- Xaridor: "I\'m just looking, thank you." (Shunchaki qarab ko\'ryapman) yoki "Yes, I\'m looking for a winter jacket."',
            explanationUz: 'Sotuvchiga rad javobi berishda ham "thank you" qo\'shish shart.'
          },
          {
            title: '2. Kiyim sinash va narx so\'rash',
            rule: '- "How much is this?" (Birlikda: Bu qancha?)\n- "How much are these?" (Ko\'plikda: Bular qancha?)\n- "Can I try this on?" (Buni kiyib ko\'rsam bo\'ladimi?)\n- "Where is the fitting room?" (Kiyinib ko\'rish xonasi qayerda?)\n- "Do you have this in a medium / large?" (Buning M yoki L o\'lchami bormi?)',
            explanationUz: 'Kiyim o\'lchamlari: Small (S), Medium (M), Large (L), Extra Large (XL).'
          },
          {
            title: '3. Kassadagi to\'lov (At the checkout)',
            rule: '- "How would you like to pay?" — "By credit card" yoki "In cash."\n- "Here is your change and receipt." (Mana qaytimingiz va chekingiz.)',
            commonMistakes: [
              'Xato: "Pay with cash" -> To\'g\'ri: "Pay in cash".',
              'Xato: "Pay in card" -> To\'g\'ri: "Pay by card".'
            ]
          }
        ]
      },
      explanation: `Do'kondagi asosiy iboralar:
- Can I help you? (Yordam bera olamanmi?)
- I'm just looking, thanks. (Shunchaki qarayapman, rahmat)
- How much is this? (Bu qancha?)
- Can I try it on? (Kiyib ko'rsam bo'ladimi?)
- Where is the fitting room? (Kiyinish xonasi qayerda?)
- Do you have a smaller/bigger size? (Kichikroq/kattaroq o'lchami bormi?)
- Would you like a bag? (Paket xohlaysizmi?)
- By card or in cash? (Karta orqali yoki naqd?)
- Here is your receipt. (Mana chekingiz)`,
      grammarRules: [
        {
          rule: 'To\'lov usullari predloglari',
          formula: 'BY card / IN cash',
          explanationUz: 'Karta bilan "by card", naqd pul bilan "in cash" predlogi ishlatiladi.',
          examples: [
            { english: 'I will pay by debit card.', uzbek: 'Men debet kartasi bilan to\'layman.' },
            { english: 'He paid in cash.', uzbek: 'U naqd pulda to\'ladi.' }
          ]
        }
      ],
      examples: [
        { id: 'ex28-1', english: 'Excuse me, how much is this woolen sweater?', uzbek: 'Kechirasiz, bu jun sviter qancha turadi?', audioText: 'Excuse me, how much is this woolen sweater?' },
        { id: 'ex28-2', english: 'It costs forty-five dollars.', uzbek: 'U qirq besh dollar turadi.', audioText: 'It costs forty-five dollars.' },
        { id: 'ex28-3', english: 'Can I try it on, please? Where is the fitting room?', uzbek: 'Buni kiyib ko\'rsam bo\'ladimi? Kiyinish xonasi qayerda?', audioText: 'Can I try it on, please? Where is the fitting room?' },
        { id: 'ex28-4', english: 'The fitting room is right over there in the corner.', uzbek: 'Kiyinish xonasi ana u yerda, burchakda.', audioText: 'The fitting room is right over there in the corner.' },
        { id: 'ex28-5', english: 'This jacket is too tight. Have you got a larger size?', uzbek: 'Bu kurtka juda tor ekan. Sizda kattaroq o\'lchami bormi?', audioText: 'This jacket is too tight. Have you got a larger size?' },
        { id: 'ex28-6', english: 'How would you like to pay today, cash or card?', uzbek: 'Bugun qanday to\'laysiz, naqdmi yoki kartadami?', audioText: 'How would you like to pay today, cash or card?' },
        { id: 'ex28-7', english: 'I will pay by contactless card, please.', uzbek: 'Kontaktsiz karta bilan to\'layman, iltimos.', audioText: 'I will pay by contactless card, please.' },
        { id: 'ex28-8', english: 'Would you like your receipt in the bag?', uzbek: 'Chekni paketga solib beraymi?', audioText: 'Would you like your receipt in the bag?' },
        { id: 'ex28-9', english: 'Here is your change: five euros and twenty cents.', uzbek: 'Mana qaytimingiz: besh yevro yigirma sent.', audioText: 'Here is your change: five euros and twenty cents.' },
        { id: 'ex28-10', english: 'Thank you for shopping with us! Have a wonderful day!', uzbek: 'Bizdan xarid qilganingiz uchun rahmat! K取引ngiz ajoyib o\'tsin!', audioText: 'Thank you for shopping with us! Have a wonderful day!' }
      ],
      vocabulary: [
        { id: 'v28-1', word: 'shop', transcription: '/ʃɒp/', partOfSpeech: 'noun', translation: 'do\'kon', example: 'A grocery shop.', audioText: 'shop' },
        { id: 'v28-2', word: 'customer', transcription: '/ˈkʌstəmə/', partOfSpeech: 'noun', translation: 'xaridor, mijoz', example: 'Help the customer.', audioText: 'customer' },
        { id: 'v28-3', word: 'shop assistant', transcription: '/ˈʃɒp əˌsɪstənt/', partOfSpeech: 'noun', translation: 'sotuvchi maslahatchi', example: 'Ask the shop assistant.', audioText: 'shop assistant' },
        { id: 'v28-4', word: 'cashier', transcription: '/kæˈʃɪə/', partOfSpeech: 'noun', translation: 'kassir', example: 'Pay at the cashier.', audioText: 'cashier' },
        { id: 'v28-5', word: 'price', transcription: '/praɪs/', partOfSpeech: 'noun', translation: 'narx', example: 'The price is reasonable.', audioText: 'price' },
        { id: 'v28-6', word: 'fitting room', transcription: '/ˈfɪtɪŋ ruːm/', partOfSpeech: 'noun', translation: 'kiyinib ko\'rish xonasi', example: 'Go to the fitting room.', audioText: 'fitting room' },
        { id: 'v28-7', word: 'size', transcription: '/saɪz/', partOfSpeech: 'noun', translation: 'o\'lcham', example: 'What is your size?', audioText: 'size' },
        { id: 'v28-8', word: 'try on', transcription: '/traɪ ɒn/', partOfSpeech: 'phrasal verb', translation: 'kiyib ko\'rmoq', example: 'Try on the shirt.', audioText: 'try on' },
        { id: 'v28-9', word: 'cash', transcription: '/kæʃ/', partOfSpeech: 'noun', translation: 'naqd pul', example: 'Pay in cash.', audioText: 'cash' },
        { id: 'v28-10', word: 'credit card', transcription: '/ˈkredɪt kɑːd/', partOfSpeech: 'noun', translation: 'kredit karta', example: 'Pay by card.', audioText: 'credit card' },
        { id: 'v28-11', word: 'receipt', transcription: '/rɪˈsiːt/', partOfSpeech: 'noun', translation: 'chek, kvitansiya', example: 'Keep your receipt.', audioText: 'receipt' },
        { id: 'v28-12', word: 'change', transcription: '/tʃeɪndʒ/', partOfSpeech: 'noun', translation: 'qaytim (pul)', example: 'Here is your change.', audioText: 'change' },
        { id: 'v28-13', word: 'discount', transcription: '/ˈdɪskaʊnt/', partOfSpeech: 'noun', translation: 'chegirma', example: 'A 20% discount.', audioText: 'discount' },
        { id: 'v28-14', word: 'sale', transcription: '/seɪl/', partOfSpeech: 'noun', translation: 'sotuv, arzonlashtirilgan savdo', example: 'Winter sale.', audioText: 'sale' },
        { id: 'v28-15', word: 'expensive', transcription: '/ɪkˈspensɪv/', partOfSpeech: 'adjective', translation: 'qimmat', example: 'Too expensive.', audioText: 'expensive' },
        { id: 'v28-16', word: 'cheap', transcription: '/tʃiːp/', partOfSpeech: 'adjective', translation: 'arzon', example: 'Very cheap.', audioText: 'cheap' },
        { id: 'v28-17', word: 'bag', transcription: '/bæɡ/', partOfSpeech: 'noun', translation: 'sumka, paket', example: 'Plastic or paper bag.', audioText: 'bag' },
        { id: 'v28-18', word: 'checkout', transcription: '/ˈtʃekaʊt/', partOfSpeech: 'noun', translation: 'kassa rastasi', example: 'Proceed to checkout.', audioText: 'checkout' },
        { id: 'v28-19', word: 'tight', transcription: '/taɪt/', partOfSpeech: 'adjective', translation: 'tor (kiyim)', example: 'These shoes are tight.', audioText: 'tight' },
        { id: 'v28-20', word: 'loose', transcription: '/luːs/', partOfSpeech: 'adjective', translation: 'keng, bo\'sh', example: 'A loose shirt.', audioText: 'loose' }
      ],
      listening: {
        title: 'Buying a Jacket at a Department Store',
        audioUrl: '',
        speakers: ['Customer', 'Sales Assistant'],
        transcript: `Assistant: Hello! Can I help you find anything today?
Customer: Hello! Yes, I am looking for a warm blue jacket.
Assistant: We have this waterproof navy jacket on special offer.
Customer: It looks stylish. How much is it?
Assistant: It was ninety dollars, but today it is only sixty dollars.
Customer: That is a great discount! Can I try it on?
Assistant: Certainly! The fitting rooms are straight ahead on the right.
Customer (after trying): It fits perfectly! I\'ll take it. Can I pay by card?
Assistant: Yes, of course. Please tap your card here. Here is your receipt.`,
        translationUz: `Sotuvchi: Assalomu alaykum! Bugun biror narsa topishga yordam bera olamanmi?
Mijoz: Assalomu alaykum! Ha, men issiq ko'k kurtka qidiryapman.
Sotuvchi: Bizda mana bu suv o'tkazmaydigan to'q ko'k kurtkaga maxsus chegirma bor.
Mijoz: Juda chiroyli ko'rinyapti. U qancha turadi?
Sotuvchi: Ilgari 90 dollar edi, lekin bugun atigi 60 dollar.
Mijoz: Zo'r chegirma ekan! Kiyib ko'rsam bo'ladimi?
Sotuvchi: Albatta! Kiyinish xonalari to'g'riga o'ng tomonda.
Mijoz (kiyib ko'rgach): Judayam to'g'ri keldi! Buni olaman. Karta bilan to'lasam bo'ladimi?
Sotuvchi: Ha, albatta. Iltimos, kartangizni bu yerga tekkizing. Mana chekingiz.`,
        questions: [
          { id: 'lq28-1', question: 'How much does the jacket cost today?', options: ['$90', '$60', '$50', '$100'], correctIndex: 1, explanation: 'Bugun 60 dollar.' },
          { id: 'lq28-2', question: 'How does the customer pay?', options: ['In cash', 'By card', 'By cheque', 'Online later'], correctIndex: 1, explanation: 'By card (tap card).' }
        ]
      },
      reading: {
        title: 'Modern Retail: From Cash to Contactless',
        content: `The shopping experience has undergone remarkable transformations over recent decades.

In traditional bazaars and local grocery shops, haggling over prices and paying in physical banknotes was the absolute norm. Customers examined items by touch, and the cashier handed back paper receipts and metal coins as change.

Today, modern supermarkets and automated retail chains encourage self-service and frictionless checkout. Shoppers simply scan barcodes, bag their groceries, and hold their smartphone or smartwatch over the digital terminal. In many European cities, physical banknotes are becoming rare as contactless electronic payments process transactions in less than two seconds. Despite these technological advances, courteous dialogue between buyers and sellers remains the foundation of commerce.`,
        translationUz: `Xarid qilish tajribasi so'nggi o'n yilliklar ichida ulkan o'zgarishlarni boshdan kechirdi.

An'anaviy bozorlar va mahalliy do'konlarda narx savdolashish va naqd qog'oz pullar bilan to'lash mutlaq me'yor edi. Xaridorlar buyumlarni ushlab ko'rib tanlar edilar, kassir esa qaytim tariqasida qog'oz cheklar va tangalarni qaytarar edi.

Bugungi kunda zamonaviy supermarketlar va avtomatlashtirilgan do'konlar o'z-o'ziga xizmat ko'rsatishni va qulay to'lovni rag'batlantirmoqda. Xaridorlar shunchaki shtrix-kodlarni skanerlaydilar, buyumlarni paketga joylaydilar va smartfon yoki aqlli soatlarini to'lov terminaliga tekkizadilar. Ko'plab Yevropa shaharlarida naqd pullar kamyob bo'lib bormoqda, chunki kontaktsiz elektron to'lovlar ikki soniyadan kam vaqt oladi. Ushbu texnologik taraqqiyotga qaramay, xaridor va sotuvchi o'rtasidagi xushmuomala muloqot savdoning asosiy tayanchi bo'lib qolmoqda.`,
        vocabularyFootnotes: [
          { word: 'haggling', meaning: 'savdolashish, narx talashish' },
          { word: 'frictionless', meaning: 'muammosiz, silliq' },
          { word: 'courteous', meaning: 'odobli, xushmuomala' }
        ],
        comprehensionQuestions: [
          { id: 'rq28-1', question: 'How fast do contactless electronic payments take?', options: ['In ten minutes', 'In less than two seconds', 'In one hour', 'Instantly in 10 seconds'], correctIndex: 1, explanation: 'Ikki soniyadan kam vaqtda.' },
          { id: 'rq28-2', question: 'What remains the foundation of commerce despite technology?', options: ['Expensive prices', 'Courteous dialogue between buyers and sellers', 'Plastic bags', 'Paper coins'], correctIndex: 1, explanation: 'Xushmuomala muloqot.' }
        ]
      },
      speaking: {
        dialogues: [
          { speaker: 'A', text: 'Excuse me, do you have this shirt in size Medium?' },
          { speaker: 'B', text: 'Let me check in the stockroom... Yes, here is a Medium in dark green.' },
          { speaker: 'A', text: 'Can I try it on?' },
          { speaker: 'B', text: 'Sure, fitting room number three is available.' }
        ],
        questionsAndAnswers: [
          { question: 'How much are these jeans?', answer: 'They are thirty-five pounds on sale.' },
          { question: 'Do you accept cash?', answer: 'Yes, we accept both cash and all major credit cards.' }
        ],
        pronunciationDrills: [
          'Receipt /rɪˈsiːt/ (diqqat: P harfi o\'qilmaydi!)',
          'Fitting room /ˈfɪtɪŋ ruːm/',
          'Change /tʃeɪndʒ/'
        ],
        task: 'Kiyim do\'konida o\'zingizga ko\'ylak tanlab, narxini so\'rab, kiyib ko\'rish va karta orqali to\'lash dialogini ijro eting.'
      },
      writing: {
        prompt: 'Do\'konda xaridor va sotuvchi o\'rtasidagi 6-8 ta replikadan iborat qisqa xarid dialogini yozing.',
        sentenceStarters: [
          'Shop assistant: Hello, can I ...?',
          'Customer: Yes, please. I am looking for ...',
          'Shop assistant: We have ...',
          'Customer: How much ...?',
          'Customer: Can I pay by ...?'
        ],
        modelResponse: 'Shop assistant: Hello! Can I help you with anything?\nCustomer: Hello! Yes, I am looking for a warm winter scarf.\nShop assistant: We have this lovely cashmere scarf in blue and grey.\nCustomer: It looks very soft. How much is it?\nShop assistant: It is twenty-five dollars.\nCustomer: Great, I will take the blue one. Can I pay by card?\nShop assistant: Yes, of course. Here is your receipt and bag. Have a great day!'
      },
      interactivePractice: [
        { id: 'p28-1', type: 'multiple_choice', prompt: 'How much ___ this shirt?', options: ['is', 'are', 'do', 'have'], correctAnswer: 'is', points: 10 },
        { id: 'p28-2', type: 'multiple_choice', prompt: 'How much ___ these shoes?', options: ['are', 'is', 'do', 'does'], correctAnswer: 'are', points: 10 },
        { id: 'p28-3', type: 'fill_blank', prompt: 'Where is the ___ room? I want to try this jacket.', correctAnswer: 'fitting', points: 10 },
        { id: 'p28-4', type: 'matching', prompt: 'Match shopping phrases:', pairs: [
          { left: 'Can I help you?', right: 'I\'m just looking, thanks.' },
          { left: 'How much is it?', right: 'It costs twenty dollars.' },
          { left: 'How would you pay?', right: 'By credit card, please.' },
          { left: 'Here is your change.', right: 'Thank you very much.' }
        ], points: 15 },
        { id: 'p28-5', type: 'sentence_reorder', prompt: 'Put words in order:', words: ['try', 'I', 'this', 'Can', 'on', '?'], correctSentence: 'Can I try this on ?', points: 10 },
        { id: 'p28-6', type: 'true_false', prompt: 'In the word "receipt", the letter P is pronounced.', correctAnswer: 'false', points: 10, explanation: '"Receipt" /rɪˈsiːt/ deb o\'qiladi, P aytilmaydi.' },
        { id: 'p28-7', type: 'translation', prompt: 'Tarjima: "Men karta orqali to\'layman."', correctAnswer: 'I will pay by card', options: ['I will pay by card', 'I pay in card', 'I will pay on card', 'I pay with card'], points: 10 },
        { id: 'p28-8', type: 'error_correction', prompt: 'Fix: "I will pay with cash."', sentenceWithMistake: 'I will pay with cash.', correctedSentence: 'I will pay in cash.', points: 10 },
        { id: 'p28-9', type: 'multiple_choice', prompt: 'What does "change" mean at the cash register?', options: ['Qaytim puli', 'Kiyim almashtirish', 'Chegirma', 'Paket'], correctAnswer: 'Qaytim puli', points: 10 },
        { id: 'p28-10', type: 'dialogue_complete', prompt: 'A: "Would you like a bag?" B: "No, ___, I have my backpack."', options: ['thanks', 'please', 'help', 'excuse'], correctAnswer: 'thanks', points: 10 },
        { id: 'p28-11', type: 'fill_blank', prompt: 'Keep your paper ___ in case you want to return the item.', correctAnswer: 'receipt', points: 10 },
        { id: 'p28-12', type: 'word_order', prompt: 'Order words:', words: ['size', 'larger', 'a', 'have', 'you', 'Do', '?'], correctSentence: 'Do you have a larger size ?', points: 10 },
        { id: 'p28-13', type: 'multiple_choice', prompt: 'Opposite of "expensive":', options: ['Cheap', 'Costly', 'Small', 'Tight'], correctAnswer: 'Cheap', points: 10 },
        { id: 'p28-14', type: 'fill_blank', prompt: 'I will pay ___ cash. (in / on / by)', correctAnswer: 'in', points: 10 },
        { id: 'p28-15', type: 'multiple_choice', prompt: 'What does "sale" in red letters mean on a shop window?', options: ['Arzonlashtirilgan sotuv / chegirmalar', 'Do\'kon yopiq', 'Faqat naqd to\'lov', 'Mebel do\'koni'], correctAnswer: 'Arzonlashtirilgan sotuv / chegirmalar', points: 10 }
      ],
      gamification: {
        xpReward: 100,
        badgeUnlocked: 'Smart Shopper',
        badgeIcon: 'ShoppingBag',
        streakBonus: true
      },
      finalQuiz: [
        { id: 'fq28-1', question: 'How do you ask for price of one item?', options: ['How much is this?', 'How many is this?', 'How price is it?', 'What price are this?'], correctIndex: 0, explanation: 'How much is this?' },
        { id: 'fq28-2', question: 'What preposition is used with card payment?', options: ['by card', 'in card', 'on card', 'at card'], correctIndex: 0, explanation: 'by card.' },
        { id: 'fq28-3', question: 'What preposition is used with cash payment?', options: ['in cash', 'by cash', 'with cash', 'on cash'], correctIndex: 0, explanation: 'in cash.' },
        { id: 'fq28-4', question: 'How is "receipt" pronounced?', options: ['/rɪˈsiːt/ (silent p)', '/rɪˈsiːpt/', '/ˈresɪpt/', '/reˈkeɪpt/'], correctIndex: 0, explanation: '/rɪˈsiːt/.' },
        { id: 'fq28-5', question: 'Where do customers try on trousers or shirts?', options: ['Fitting room', 'Restroom', 'Kitchen', 'Storage room'], correctIndex: 0, explanation: 'Fitting room.' },
        { id: 'fq28-6', question: 'What does the shop assistant say when you enter?', options: ['Can I help you?', 'What do you buy?', 'Give me money.', 'Why are you here?'], correctIndex: 0, explanation: 'Can I help you?' },
        { id: 'fq28-7', question: 'What is "change" from a banknote called in Uzbek?', options: ['Qaytim', 'Kassa', 'Chek', 'Narx'], correctIndex: 0, explanation: 'Qaytim.' },
        { id: 'fq28-8', question: 'If an item costs less money than usual, it has a:', options: ['Discount', 'Fine', 'Tax', 'Debt'], correctIndex: 0, explanation: 'Discount (chegirma).' },
        { id: 'fq28-9', question: 'Which size stands for "M"?', options: ['Medium', 'Maximum', 'Mini', 'Modern'], correctIndex: 0, explanation: 'Medium.' },
        { id: 'fq28-10', question: 'How do you say "Men shunchaki qarab ko\'ryapman"?', options: ['I\'m just looking, thank you.', 'I am blind.', 'I see nothing.', 'I don\'t want to buy anything ever.'], correctIndex: 0, explanation: 'I\'m just looking, thank you.' }
      ],
      homework: {
        taskTitle: 'Xarid qilish dialogi ssenariysi',
        instructions: 'O\'zingiz yoqtirgan bir buyumni (masalan poyafzal yoki telefon) do\'kondan xarid qilish jarayonini (kamida 8 ta savol-javobdan iborat) yozma tarzda taqdim eting.',
        minWords: 70,
        submissionType: 'text'
      },
      teacherReview: {
        criteria: ['Do\'kon etiketi va iboralari', 'How much savollari va to\'lov turlari', 'So\'z boyligi'],
        aiReviewPrompt: 'Verify retail transaction phrases (fitting room, payment prepositions, sizes, currency exchanges).'
      },
      completion: {
        minPassingScore: 75,
        unlockNextLesson: true
      }
    }
  ]
};
