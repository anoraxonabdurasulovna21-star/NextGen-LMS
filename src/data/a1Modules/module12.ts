import { EnglishModule } from '../../types';

export const MODULE_12: EnglishModule = {
  id: 'mod-12',
  title: 'Real-Life English',
  level: 'Beginner (A1)',
  description: 'Haqiqiy hayotiy vaziyatlarda ingliz tilidan foydalanish: restoranda buyurtma berish, mehmonxona va aeroportda muloqot, xabarlar yozish va o\'z hayoti haqida ravon gapirish.',
  order: 12,
  lessons: [
    {
      id: 'a1-l45',
      moduleId: 'mod-12',
      title: 'At a Restaurant',
      order: 45,
      estimatedMinutes: 45,
      introduction: {
        description: 'Restoranda stol band qilish, taomnoma bilan tanishish, xushmuomalalik bilan ovqat va ichimlik buyurtma qilish hamda hisobni to\'lash qoidalari.',
        objectives: [
          'Restoran va kafe taomnomasidagi bo\'limlarni tushunish',
          '"I would like / Can I have / Could we get" iboralari bilan xushmuomala buyurtma berish',
          'Ovqatlanish jarayonida ofitsiant bilan muloqot qilish va hisobni so\'rash'
        ],
        learningOutcomes: [
          'Ingliz tilida mustaqil ravishda restoranda buyurtma bera olasiz',
          'Ofitsiantning standart savollariga (Would you like anything to drink?) to\'g\'ri javob berasiz',
          'Hisob-kitob qilish, to\'lov usulini tanlash va choychaqa (tip) qoldirishni bilib olasiz'
        ]
      },
      videoLesson: {
        videoUrl: 'https://www.youtube.com/embed/goxp_G6l6hE',
        title: 'Ordering Food and Drinks at a Restaurant',
        durationMinutes: 12,
        transcript: 'Waiter: Good evening! A table for two? Customer: Yes, please. Waiter: Here is the menu. Are you ready to order? Customer: Yes, I would like the tomato soup for a starter and grilled chicken for the main course. Waiter: Would you like anything to drink? Customer: Still water, please. Later: Waiter: How was everything? Customer: It was delicious, thank you! Could we have the bill, please? Waiter: Certainly! Card or cash?',
        keySubtitlesUz: 'Xush kelibsiz! Ikki kishilik stolmi? Mana menyu. Buyurtma berishga tayyormisiz? Ha, bulyon va tovuq xohlayman. Ichishgachi? Gazsiz suv. Keyinroq: Hammasi yoqdimi? Juda mazali bo\'ldi, hisobni olib kela olasizmi?',
        checkQuestions: [
          'Stol so\'rashda qaysi ibora ishlatiladi? (A table for two, please)',
          'Buyurtma berishda eng xushmuomala ibora qaysi? (I would like...)',
          'Hisobni so\'rash qanday aytiladi? (Could we have the bill, please?)'
        ]
      },
      theory: {
        explanationUz: 'Restoranda muloqot madaniyatida xushmuomalalik (politeness) juda muhim. Buyruq ohangida "Give me" emas, balki "I would like" (I\'d like) yoki "Could I have..." konstruksiyalari ishlatiladi. Menyu odatda 4 qismga bo\'linadi: Starters/Appetizers (gazaklar), Main courses/Mains (asosiy taomlar), Desserts (shirinliklar) va Beverages/Drinks (ichimliklar). Hisob so\'rashda Britaniyada "bill", AQShda esa "check" so\'zi ishlatiladi.',
        grammarRules: [
          {
            title: 'Polite Requests (Xushmuomala so\'rovlar)',
            formula: 'I would like + noun / to + verb  yoki  Could I / we have + noun, please?',
            explanation: '"I want" juda qo\'pol eshitiladi. Buning o\'rniga doimo "I\'d like" yoki "Could I have..." iboralarini ishlating.',
            examples: [
              'I would like a green salad, please. (Men ko\'katli salat xohlardim, iltimos.)',
              'Could I have a glass of orange juice? (Bir stakan apelsin sharbati olsam bo\'ladimi?)'
            ]
          },
          {
            title: 'Waiter\'s Common Questions (Ofitsiantning asosiy savollari)',
            formula: 'Are you ready to order? / What would you like? / Anything to drink?',
            explanation: 'Ofitsiant sizdan buyurtmangizni, ichimliklaringizni yoki taom yoqqan-yoqmaganligini so\'raydi.',
            examples: [
              'Are you ready to order? - Yes, we are. (Buyurtma berishga tayyormisiz? - Ha, tayyormiz.)',
              'Can I get you something to drink? - Just water, please. (Sizga biror ichimlik olib kelaymi? - Shunchaki suv, iltimos.)'
            ]
          }
        ],
        commonMistakes: [
          'XATO: Give me coffee. (Bu juda qo\'pol) -> TO\'G\'RI: Could I have a coffee, please? / I would like a coffee, please.',
          'XATO: How much is all? -> TO\'G\'RI: Could we have the bill, please?',
          'XATO: I take chicken. -> TO\'G\'RI: I will have the chicken. / I\'d like the chicken.'
        ]
      },
      examples: [
        { english: 'A table for two by the window, please.', uzbek: 'Deraza yonidagi ikki kishilik stol, iltimos.', audioText: 'A table for two by the window, please.' },
        { english: 'Are you ready to order, sir?', uzbek: 'Buyurtma berishga tayyormisiz, janob?', audioText: 'Are you ready to order, sir?' },
        { english: 'I would like the mushroom soup for a starter.', uzbek: 'Gazak uchun qo\'ziqorinli sho\'rva xohlardim.', audioText: 'I would like the mushroom soup for a starter.' },
        { english: 'For the main course, I will have the grilled salmon.', uzbek: 'Asosiy taomga men panjarada pishirilgan losos balig\'ini olaman.', audioText: 'For the main course, I will have the grilled salmon.' },
        { english: 'Would you like still or sparkling water?', uzbek: 'Gazsiz yoki gazli suv xohlaysizmi?', audioText: 'Would you like still or sparkling water?' },
        { english: 'Excuse me, could we have some extra napkins?', uzbek: 'Kechirasiz, qo\'shimcha salfetka olib kela olasizmi?', audioText: 'Excuse me, could we have some extra napkins?' },
        { english: 'The steak is delicious and very tender.', uzbek: 'Bifshteks juda mazali va nihoyatda yumshoq ekan.', audioText: 'The steak is delicious and very tender.' },
        { english: 'Could we see the dessert menu, please?', uzbek: 'Shirinliklar menyusini ko\'rsak bo\'ladimi, iltimos?', audioText: 'Could we see the dessert menu, please?' },
        { english: 'Could I have the bill, please?', uzbek: 'Hisobni olib kela olasizmi, iltimos?', audioText: 'Could I have the bill, please?' },
        { english: 'Can I pay by credit card?', uzbek: 'Kredit karta orqali to\'lasam bo\'ladimi?', audioText: 'Can I pay by credit card?' }
      ],
      vocabulary: [
        { word: 'Menu', transcription: '/ˈmen.juː/', translation: 'Taomnoma, menyu', partOfSpeech: 'noun', example: 'Here is our evening menu.' },
        { word: 'Starter / Appetizer', transcription: '/ˈstɑː.tər/', translation: 'Birinchi yengil taom, gazak', partOfSpeech: 'noun', example: 'Soup is a popular starter.' },
        { word: 'Main course', transcription: '/meɪn kɔːs/', translation: 'Asosiy taom', partOfSpeech: 'noun', example: 'For the main course, I want steak.' },
        { word: 'Dessert', transcription: '/dɪˈzɜːt/', translation: 'Shirinlik, desert', partOfSpeech: 'noun', example: 'We have chocolate cake for dessert.' },
        { word: 'Beverage / Drink', transcription: '/ˈbev.ər.ɪdʒ/', translation: 'Ichimlik', partOfSpeech: 'noun', example: 'What beverage would you like?' },
        { word: 'Waiter', transcription: '/ˈweɪ.tər/', translation: 'Ofitsiant (erkak)', partOfSpeech: 'noun', example: 'The waiter brought our drinks quickly.' },
        { word: 'Waitress', transcription: '/ˈweɪ.trəs/', translation: 'Ofitsiant (ayol)', partOfSpeech: 'noun', example: 'The waitress was very friendly.' },
        { word: 'Order', transcription: '/ˈɔː.dər/', translation: 'Buyurtma bermoq, buyurtma', partOfSpeech: 'verb / noun', example: 'Are you ready to order?' },
        { word: 'Bill / Check', transcription: '/bɪl/', translation: 'Hisob-kitob qog\'ozi', partOfSpeech: 'noun', example: 'Can we have the bill, please?' },
        { word: 'Tip', transcription: '/tɪp/', translation: 'Choychaqa (ofitsiantga)', partOfSpeech: 'noun / verb', example: 'We left a generous tip for the good service.' },
        { word: 'Still water', transcription: '/stɪl ˈwɔː.tər/', translation: 'Gazsiz oddiy suv', partOfSpeech: 'noun', example: 'A bottle of cold still water, please.' },
        { word: 'Sparkling water', transcription: '/ˈspɑː.klɪŋ/', translation: 'Gazli mineral suv', partOfSpeech: 'noun', example: 'Do you prefer sparkling water?' },
        { word: 'Napkin', transcription: '/ˈnæp.kɪn/', translation: 'Salfetka', partOfSpeech: 'noun', example: 'Here are your paper napkins.' },
        { word: 'Fork', transcription: '/fɔːk/', translation: 'Sanchqi, vilka', partOfSpeech: 'noun', example: 'Could I get a clean fork?' },
        { word: 'Knife', transcription: '/naɪf/', translation: 'Pichoq', partOfSpeech: 'noun', example: 'The steak knife is sharp.' },
        { word: 'Spoon', transcription: '/spuːn/', translation: 'Qoshiq', partOfSpeech: 'noun', example: 'Use a spoon for your soup.' },
        { word: 'Delicious', transcription: '/dɪˈlɪʃ.əs/', translation: 'Mazali, lazzatli', partOfSpeech: 'adjective', example: 'The pasta was truly delicious.' },
        { word: 'Spicy', transcription: '/ˈspaɪ.si/', translation: 'Achchiq, ziravorli', partOfSpeech: 'adjective', example: 'Is this curry spicy?' },
        { word: 'Vegetarian', transcription: '/ˌvedʒ.ɪˈteə.ri.ən/', translation: 'Go\'sht yemaydigan, vegetarian', partOfSpeech: 'adjective / noun', example: 'Do you have vegetarian dishes?' },
        { word: 'Cash', transcription: '/kæʃ/', translation: 'Naqd pul', partOfSpeech: 'noun', example: 'I will pay in cash.' }
      ],
      listening: {
        title: 'Ordering Dinner at an Italian Restaurant',
        audioUrl: '',
        transcript: 'Waiter: Good evening! Welcome to Bella Italia. Do you have a reservation? \nCustomer: Good evening. Yes, a table for two under the name of Sardor. \nWaiter: Right this way, please. Here are your menus. Would you like some drinks while you decide? \nCustomer: Yes, please. Could we have two glasses of mineral water with lemon? \nWaiter: Certainly. Five minutes later... \nWaiter: Are you ready to order your meals? \nCustomer: Yes. For a starter, we would like the bruschetta. For the main courses, my friend would like the spaghetti bolognese, and I will have the four cheese pizza. \nWaiter: Excellent choice. Would you like any dessert later? \nCustomer: We will decide after the main course, thank you.',
        dialogue: [
          { speaker: 'Waiter', text: 'Good evening! Welcome to Bella Italia. Do you have a reservation?' },
          { speaker: 'Sardor', text: 'Good evening. Yes, a table for two under the name of Sardor.' },
          { speaker: 'Waiter', text: 'Right this way, please. Would you like some drinks while you decide?' },
          { speaker: 'Sardor', text: 'Yes, please. Could we have two glasses of mineral water with lemon?' },
          { speaker: 'Waiter', text: 'Are you ready to order your meals?' },
          { speaker: 'Sardor', text: 'For starter, bruschetta. For main courses, spaghetti bolognese and four cheese pizza, please.' }
        ],
        comprehensionQuestions: [
          {
            question: 'Under what name is the table booked?',
            options: ['John', 'Sardor', 'Bella', 'David'],
            correctAnswer: 1
          },
          {
            question: 'What drinks did they order?',
            options: ['Two sodas', 'Orange juice', 'Two glasses of mineral water with lemon', 'Hot tea'],
            correctAnswer: 2
          },
          {
            question: 'What did Sardor order as a main course?',
            options: ['Four cheese pizza', 'Tomato soup', 'Grilled salmon', 'Green salad'],
            correctAnswer: 0
          }
        ]
      },
      reading: {
        title: 'Dining Out in London',
        passage: 'Eating out at restaurants is a popular pastime in London. When you arrive at a restaurant in the UK, it is polite to wait at the entrance until a member of staff welcomes you and guides you to a table. The waiter usually hands you a menu and asks if you would like some tap water or bottled water. Tap water in the UK is clean, safe to drink, and completely free of charge. After eating, you do not need to walk to the cashier. You simply raise your hand slightly, catch the waiter\'s eye, and say, "Excuse me, could we have the bill, please?" In many London restaurants, a service charge of 10% to 12.5% is automatically added to the bill. If it is not included, leaving a 10% cash tip is standard custom for good service.',
        translationUz: 'Londonda restoranlarda ovqatlanish mashhur mashg\'ulotdir. Buyuk Britaniyada restoranga kelganingizda, xodim sizni kutib olib stolga boshlab borguniga qadar kirish eshigi oldida kutish odobdan hisoblanadi. Ofitsiant odatda sizga menyu uzatadi va vodoprovod suvi (tap water) yoki shisha idishdagi suv xohlashingizni so\'raydi. Buyuk Britaniyada jo\'mrak suvi toza, ichish uchun xavfsiz va mutlaqo bepul. Ovqatlanib bo\'lgach, kassir oldiga borishingiz shart emas. Shunchaki qo\'lingizni sal ko\'tarib: "Kechirasiz, hisobni olib kela olasizmi?" deb so\'raysiz. Ko\'pgina London restoranlarida 10%-12.5% xizmat haqi (service charge) avtomatik tarzda hisobga qo\'shiladi. Agar qo\'shilmagan bo\'lsa, yaxshi xizmat uchun 10% choychaqa (tip) qoldirish an\'anadir.',
        footnotes: [
          { term: 'Tap water', definition: 'Jo\'mrakdan oqadigan toza ichimlik suvi (bepul beriladi)' },
          { term: 'Service charge', definition: 'Ofitsiant xizmati uchun hisobga qo\'shiladigan qo\'shimcha foiz' },
          { term: 'Cashier', definition: 'G\'aznachi, kassa xodimi' }
        ],
        questions: [
          {
            question: 'What should you do when entering a UK restaurant?',
            options: ['Sit at any table immediately', 'Wait at the entrance for staff to guide you', 'Go straight to the kitchen', 'Pay money first'],
            correctAnswer: 1
          },
          {
            question: 'Is tap water in the UK restaurants free?',
            options: ['No, it costs £10', 'Yes, it is clean and completely free', 'Only in summer', 'Only with dessert'],
            correctAnswer: 1
          },
          {
            question: 'What is the standard tip percentage in the UK if service charge is not included?',
            options: ['50%', 'About 10%', 'No tip ever', '25%'],
            correctAnswer: 1
          }
        ]
      },
      speaking: {
        prompt: 'Tasavvur qiling, siz do\'stingiz bilan kafeda o\'tiribsiz. Ofitsiantga salom bering, menyu so\'rang, sevimli taomingiz va ichimligingizni buyurtma qiling hamda oxirida hisobni so\'rang.',
        modelDialogue: [
          'Hello! Could we see the menu, please?',
          'I would like a chicken sandwich and a fresh apple juice, please.',
          'Excuse me, could I have the bill, please? Can I pay by card?'
        ],
        pronunciationDrills: [
          'I would like the soup, please.',
          'Could we have the bill, please?',
          'Everything was delicious, thank you!'
        ]
      },
      writing: {
        taskDescription: 'O\'zingiz yoqtirgan restoran yoki kafedagi kechki ovqat haqida 5-7 ta gapdan iborat qisqa sharh (review) yozing. Taom nomi, xizmat ko\'rsatish va hisob haqida to\'xtaling.',
        sentenceStarters: [
          'Last Friday, I went to...',
          'For a starter, I ordered...',
          'The main course was...',
          'The waiter was very...',
          'I paid by...'
        ],
        modelResponse: 'Last Friday, I went to an Italian restaurant with my family. For a starter, I ordered a fresh vegetable salad. For the main course, I had delicious pasta with creamy cheese. The waiter was very kind and polite. Everything was great, and we left a 10% tip.'
      },
      practice: [
        {
          id: 'p45-1',
          type: 'multiple-choice',
          instruction: 'Eng xushmuomala variantni tanlang:',
          question: 'Ofitsiantdan menyu so\'rashning to\'g\'ri yo\'li qaysi?',
          options: ['Give me menu now!', 'Could we see the menu, please?', 'Where is menu?', 'Bring food!'],
          correctAnswer: 1,
          explanation: '"Could we see the menu, please?" eng xushmuomala va grammatik to\'g\'ri shakldir.'
        },
        {
          id: 'p45-2',
          type: 'fill-blank',
          instruction: 'Bo\'sh joyni to\'ldiring:',
          sentence: 'I _____ like a cup of green tea, please.',
          correctAnswer: 'would',
          explanation: '"I would like" - men xohlardim degan ma\'noni beradi.'
        },
        {
          id: 'p45-3',
          type: 'matching',
          instruction: 'Restoran atamalarini tarjimalari bilan moslashtiring:',
          pairs: [
            { left: 'Starter', right: 'Birinchi yengil gazak' },
            { left: 'Main course', right: 'Asosiy taom' },
            { left: 'Dessert', right: 'Shirinlik' },
            { left: 'The bill', right: 'Hisob-kitob qog\'ozi' }
          ]
        },
        {
          id: 'p45-4',
          type: 'sentence-building',
          instruction: 'So\'zlardan to\'g\'ri gap tuzing:',
          words: ['we', 'Could', 'have', 'the', 'bill,', 'please?'],
          correctSentence: 'Could we have the bill, please?'
        },
        {
          id: 'p45-5',
          type: 'true-false',
          instruction: 'Fikr to\'g\'rimi yoki noto\'g\'rimi?',
          statement: '"I want" iborasi restoranda ofitsiantga buyurtma berishda eng xushmuomala so\'zdir.',
          isTrue: false,
          explanation: '"I want" qo\'pol eshitiladi, o\'rniga "I would like" yoki "Could I have" ishlatiladi.'
        },
        {
          id: 'p45-6',
          type: 'correct-mistake',
          instruction: 'Gapdagi xatoni to\'g\'rilang:',
          incorrectSentence: 'Can I pay on credit card?',
          correctedSentence: 'Can I pay by credit card?'
        },
        {
          id: 'p45-7',
          type: 'complete-dialogue',
          instruction: 'Muloqotni yakunlang:',
          dialogueSnippet: 'Waiter: Would you like still or sparkling water?\nCustomer: _________',
          options: ['Still water, please.', 'Yes, I am happy.', 'No, I have two cats.', 'Yesterday.'],
          correctAnswer: 0
        },
        {
          id: 'p45-8',
          type: 'multiple-choice',
          instruction: 'To\'g\'ri so\'zni tanlang:',
          question: 'Gazsiz oddiy toza suv ingliz tilida nima deyiladi?',
          options: ['Sparkling water', 'Still water', 'Hot oil', 'Spicy water'],
          correctAnswer: 1
        },
        {
          id: 'p45-9',
          type: 'translation',
          instruction: 'Ingliz tiliga tarjima qiling:',
          sentenceUz: 'Bizga deraza yonidagi stol kerak, iltimos.',
          correctAnswer: 'A table by the window, please.'
        },
        {
          id: 'p45-10',
          type: 'drag-and-drop',
          instruction: 'Taom turlarini to\'g\'ri ketma-ketlikda joylashtiring:',
          items: ['Starter (Gazak)', 'Main Course (Asosiy taom)', 'Dessert (Shirinlik)'],
          correctOrder: ['Starter (Gazak)', 'Main Course (Asosiy taom)', 'Dessert (Shirinlik)']
        },
        {
          id: 'p45-11',
          type: 'fill-blank',
          instruction: 'Bo\'sh joyni to\'ldiring:',
          sentence: 'Can we pay _____ cash or card?',
          correctAnswer: 'in',
          explanation: '"in cash" (naqd pulda) yoki "by card" (karta orqali).'
        },
        {
          id: 'p45-12',
          type: 'multiple-choice',
          instruction: 'Ofitsiant yaxshi xizmat qilgani uchun qoldiriladigan qo\'shimcha pul:',
          question: 'Choychaqa ingliz tilida nima deyiladi?',
          options: ['Menu', 'Bill', 'Tip', 'Fork'],
          correctAnswer: 2
        },
        {
          id: 'p45-13',
          type: 'sentence-building',
          instruction: 'Gap tuzing:',
          words: ['ready', 'Are', 'to', 'order?', 'you'],
          correctSentence: 'Are you ready to order?'
        },
        {
          id: 'p45-14',
          type: 'true-false',
          instruction: 'Haqiqatmi?',
          statement: 'Buyuk Britaniyada jo\'mrak suvi (tap water) bepul beriladi.',
          isTrue: true,
          explanation: 'Buyuk Britaniya qonunchiligiga ko\'ra restoranlar bepul toza tap water taqdim etadi.'
        },
        {
          id: 'p45-15',
          type: 'word-ordering',
          instruction: 'To\'g\'ri ketma-ketlik:',
          jumbledText: 'salmon / like / the / I / grilled / would',
          correctAnswer: 'I would like the grilled salmon'
        }
      ],
      gamification: {
        xpReward: 160,
        badgeUnlocked: 'Gourmet Diner',
        streakBonus: 10
      },
      quiz: {
        title: 'At a Restaurant Final Quiz',
        questions: [
          {
            question: 'Qaysi ibora "Ovqat buyurtma qilishga tayyormisiz?" degan ma\'noni bildiradi?',
            options: ['Are you ready to eat?', 'Are you ready to order?', 'Do you have money?', 'Where is your food?'],
            correctAnswer: 1,
            explanation: '"Are you ready to order?" ofitsiantning standart savolidir.'
          },
          {
            question: '"I would like" qanday qisqartiriladi?',
            options: ['I\'m like', 'I\'d like', 'I\'ll like', 'I like'],
            correctAnswer: 1,
            explanation: '"I would like" qisqa shaklda "I\'d like" bo\'ladi.'
          },
          {
            question: 'Katta taomdan oldin yeyiladigan kichik taom nima deyiladi?',
            options: ['Main course', 'Starter / Appetizer', 'Dessert', 'Bill'],
            correctAnswer: 1,
            explanation: 'Starter yoki appetizer - bu birinchi gazak taom.'
          },
          {
            question: 'Gazli mineral suv qanday ataladi?',
            options: ['Still water', 'Sparkling water', 'Boiled water', 'Tap juice'],
            correctAnswer: 1,
            explanation: 'Gazli suv - "sparkling water".'
          },
          {
            question: '"Could I have the bill, please?" jumlasi nimani bildiradi?',
            options: ['Menyu bering', 'Hisobni bering', 'Suv bering', 'Ovqat yoqmadi'],
            correctAnswer: 1,
            explanation: 'Bu hisob-kitob qog\'ozini so\'rashdir.'
          },
          {
            question: '"Delicious" so\'zining ma\'nosi nima?',
            options: ['Achchiq', 'Mazali, shirin', 'Sovuq', 'Qimmat'],
            correctAnswer: 1,
            explanation: 'Delicious - mazali, nihoyatda totli.'
          },
          {
            question: 'Salfetka ingliz tilida nima deyiladi?',
            options: ['Fork', 'Spoon', 'Napkin', 'Plate'],
            correctAnswer: 2,
            explanation: 'Napkin - salfetka.'
          },
          {
            question: 'Qaysi gapda xatolik BOR?',
            options: ['Could I have some water?', 'I would like the soup.', 'Give me chicken now please.', 'Can we pay by card?'],
            correctAnswer: 2,
            explanation: '"Give me" buyruq ohangida bo\'lib, xushmuomala emas.'
          },
          {
            question: 'Choychaqa (ofitsiantga pul qoldirish) nima deyiladi?',
            options: ['Tip', 'Tax', 'Receipt', 'Coupon'],
            correctAnswer: 0,
            explanation: 'Tip - choychaqa.'
          },
          {
            question: 'Vilka va pichoq juftligi ingliz tilida:',
            options: ['Cup and glass', 'Fork and knife', 'Spoon and plate', 'Bowl and pan'],
            correctAnswer: 1,
            explanation: 'Fork - sanchqi/vilka, knife - pichoq.'
          }
        ]
      },
      homework: {
        instructionsUz: 'O\'zingiz yoqtirgan kafening xayoliy menyusini (Starters, Mains, Drinks, Desserts) tuzing va undan 3 ta taomni "I would like..." yoki "Could I have..." iboralari bilan buyurtma qilib audio va matn ko\'rinishida yuboring.',
        submissionType: 'text-and-audio',
        gradingCriteria: [
          'Menyu bo\'limlarining to\'g\'ri yozilishi (25%)',
          'Buyurtma berish iboralarining grammatik to\'g\'riligi (40%)',
          'Talaffuz ravonligi va xushmuomala ohang (35%)'
        ]
      }
    },
    {
      id: 'a1-l46',
      moduleId: 'mod-12',
      title: 'At the Hotel and Airport',
      order: 46,
      estimatedMinutes: 50,
      introduction: {
        description: 'Aeroportda ro\'yxatdan o\'tish (check-in), pasport nazorati, yuk topshirish, samolyotga chiqish va mehmonxonada xona band qilish hamda xizmatlardan foydalanish.',
        objectives: [
          'Aeroportdagi asosiy e\'lonlar va belgilarni (Departures, Arrivals, Gate) tushunish',
          'Ro\'yxatdan o\'tishda (check-in desk) pasport va chiptani taqdim qilish, joy tanlash (window/aisle seat)',
          'Mehmonxonaga joylashish (check-in), Wi-Fi va nonushta vaqtini so\'rash'
        ],
        learningOutcomes: [
          'Xalqaro aeroportda mustaqil harakatlana olasiz',
          'Mehmonxona resepshinida (front desk) o\'z xonangiz kalitini olib, zarur ma\'lumotlarni aniqlashtira olasiz',
          'Yuk, reys va xona bo\'yicha muammolar yuzaga kelsa, yordam so\'ray olasiz'
        ]
      },
      videoLesson: {
        videoUrl: 'https://www.youtube.com/embed/5W5u_z398kQ',
        title: 'Travel English: Airport and Hotel Conversations',
        durationMinutes: 14,
        transcript: 'Airport Agent: Good morning! Where are you flying today? Passenger: To London, Heathrow. Agent: May I see your passport and ticket, please? Passenger: Here you go. Agent: Would you like a window seat or an aisle seat? Passenger: A window seat, please. Agent: How many bags are you checking in? Passenger: Just one suitcase and one carry-on backpack. Agent: Here is your boarding pass. Gate 14. Boarding starts at 10:30. \nAt Hotel: Receptionist: Welcome to Grand Hotel! How can I help you? Guest: Hello, I have a reservation for a single room for three nights. My name is Rustam. Receptionist: Welcome, Mr. Rustam. Here is your keycard. Room 402 on the fourth floor. Breakfast is from 7 to 10 AM.',
        keySubtitlesUz: 'Qayerga uchayapsiz? Londonga. Pasport va chiptangizni ko\'rsata olasizmi? Mana oling. Deraza yonimi yoki yo\'lak yonimi? Deraza yonini iltimos. Nechta yuk topshirasiz? Bitta chamadon va bitta qo\'l yuki. Mana samolyotga chiqish taloningiz (boarding pass). Mehmonxonada: Xush kelibsiz! Rustam nomiga 3 kechaga band qilingan xona. Mana kalit kartangiz. 402-xona, 4-qavat. Nonushta 7 dan 10 gacha.',
        checkQuestions: [
          'Deraza yonidagi joy qanday ataladi? (Window seat)',
          'Samolyotga chiqish taloni nima deyiladi? (Boarding pass)',
          'Mehmonxona kalit-kartasi nima deyiladi? (Keycard)'
        ]
      },
      theory: {
        explanationUz: 'Sayohat davomida aeroport va mehmonxona eng muhim nuqtalar hisoblanadi. Aeroportda asosiy jarayonlar: Check-in (ro\'yxatdan o\'tish), Baggage drop (yuk topshirish), Security check (xavfsizlik nazorati), Passport control (pasport nazorati) va Boarding (samolyotga chiqish). Mehmonxonada: Check-in (joylashish), Check-out (mehmonxonadan chiqish), Single room (bir kishilik xona), Double room (ikki kishilik bir katta karavotli xona), Twin room (ikki alohida karavotli xona). Wi-Fi paroli, nonushta vaqti va xona kalitini so\'rash uchun xushmuomala modal fe\'llar (Can I / Could I) ishlatiladi.',
        grammarRules: [
          {
            title: 'Polite Requests for Travel (Sayohatdagi so\'rovlar)',
            formula: 'Could I have + noun, please? / What time is + event?',
            explanation: 'Zarur ma\'lumot va buyumlarni so\'rash uchun ishlatiladi.',
            examples: [
              'Could I have a wake-up call at 6 AM, please? (Ertalab soat 6 da uyg\'otib qo\'ya olasizmi, iltimos?)',
              'What time is breakfast served? (Nonushta soat nechada beriladi?)'
            ]
          },
          {
            title: 'Important Travel Signs (Sayohat belgilari)',
            formula: 'Departures (Uchib ketish) / Arrivals (Uchib kelish) / Baggage Claim (Yuk olish)',
            explanation: 'Aeroport terminallari ushbu belgilar bilan tartibga solinadi.',
            examples: [
              'Follow the signs to Baggage Claim. (Yuk olish belgilariga qarab boring.)',
              'Flight HY201 is boarding at Gate 12. (HY201 reysi 12-chiqishda samolyotga o\'tirilmoqda.)'
            ]
          }
        ],
        commonMistakes: [
          'XATO: I want sleep in double room. -> TO\'G\'RI: I have a reservation for a double room.',
          'XATO: Where is my luggage taking place? -> TO\'G\'RI: Where is the baggage claim area?',
          'XATO: Open door please. -> TO\'G\'RI: My keycard is not working, could you help me?'
        ]
      },
      examples: [
        { english: 'May I see your passport and flight booking?', uzbek: 'Pasportingiz va parvoz buyurtmangizni ko\'rsam bo\'ladimi?', audioText: 'May I see your passport and flight booking?' },
        { english: 'I would prefer a window seat, please.', uzbek: 'Deraza yonidagi joyni afzal ko\'rardim, iltimos.', audioText: 'I would prefer a window seat, please.' },
        { english: 'How many pieces of luggage do you have?', uzbek: 'Sizda nechta yuk bor?', audioText: 'How many pieces of luggage do you have?' },
        { english: 'Here is your boarding pass, your gate is 21B.', uzbek: 'Mana sizning chiqish taloningiz, chiqish darvozangiz 21B.', audioText: 'Here is your boarding pass, your gate is 21B.' },
        { english: 'What time does the flight begin boarding?', uzbek: 'Parvozga chiqish soat nechada boshlanadi?', audioText: 'What time does the flight begin boarding?' },
        { english: 'I have a hotel reservation under the name Karimova.', uzbek: 'Menda Karimova nomiga mehmonxona band qilingan.', audioText: 'I have a hotel reservation under the name Karimova.' },
        { english: 'Is breakfast included in the room price?', uzbek: 'Nonushta xona narxiga kiritilganmi?', audioText: 'Is breakfast included in the room price?' },
        { english: 'What is the Wi-Fi password for guests?', uzbek: 'Mehmonlar uchun Wi-Fi paroli nima?', audioText: 'What is the Wi-Fi password for guests?' },
        { english: 'Could you please call a taxi for tomorrow morning?', uzbek: 'Ertaga ertalabga taksi chaqirib bera olasizmi, iltimos?', audioText: 'Could you please call a taxi for tomorrow morning?' },
        { english: 'What time is check-out tomorrow?', uzbek: 'Ertaga xonani topshirish (check-out) soat nechada?', audioText: 'What time is check-out tomorrow?' }
      ],
      vocabulary: [
        { word: 'Airport', transcription: '/ˈeə.pɔːt/', translation: 'Aeroport', partOfSpeech: 'noun', example: 'We arrived at the airport early.' },
        { word: 'Flight', transcription: '/flaɪt/', translation: 'Parvoz, reys', partOfSpeech: 'noun', example: 'Our flight is on time.' },
        { word: 'Passport', transcription: '/ˈpɑːs.pɔːt/', translation: 'Pasport', partOfSpeech: 'noun', example: 'Keep your passport in a safe place.' },
        { word: 'Boarding pass', transcription: '/ˈbɔː.dɪŋ pɑːs/', translation: 'Samolyotga chiqish taloni', partOfSpeech: 'noun', example: 'Show your boarding pass at the gate.' },
        { word: 'Gate', transcription: '/ɡeɪt/', translation: 'Chiqish darvozasi (aeroportda)', partOfSpeech: 'noun', example: 'Please proceed to Gate 18.' },
        { word: 'Luggage / Baggage', transcription: '/ˈlʌɡ.ɪdʒ/', translation: 'Yuk, chamadonlar', partOfSpeech: 'noun', example: 'My luggage weighs 20 kilograms.' },
        { word: 'Suitcase', transcription: '/ˈsuːt.keɪs/', translation: 'Chamadon', partOfSpeech: 'noun', example: 'I packed my clothes in a blue suitcase.' },
        { word: 'Carry-on bag', transcription: '/ˈkær.i.ɒn bæɡ/', translation: 'Qo\'l yuki (samolyot saloniga)', partOfSpeech: 'noun', example: 'You can take one carry-on bag.' },
        { word: 'Window seat', transcription: '/ˈwɪn.dəʊ siːt/', translation: 'Deraza yonidagi o\'rindiq', partOfSpeech: 'noun', example: 'I love watching clouds from the window seat.' },
        { word: 'Aisle seat', transcription: '/aɪl siːt/', translation: 'Yo\'lakcha yonidagi o\'rindiq', partOfSpeech: 'noun', example: 'An aisle seat gives you more leg space.' },
        { word: 'Hotel', transcription: '/həʊˈtel/', translation: 'Mehmonxona', partOfSpeech: 'noun', example: 'We booked a four-star hotel.' },
        { word: 'Reception / Front desk', transcription: '/rɪˈsep.ʃən/', translation: 'Kabulxona, resepshin', partOfSpeech: 'noun', example: 'Please go to the reception to check in.' },
        { word: 'Check-in', transcription: '/ˈtʃek.ɪn/', translation: 'Ro\'yxatdan o\'tish / Joylashish', partOfSpeech: 'noun / verb', example: 'Check-in starts at 2 PM.' },
        { word: 'Check-out', transcription: '/ˈtʃek.aʊt/', translation: 'Xonani bo\'shatish va to\'lash', partOfSpeech: 'noun / verb', example: 'Check-out is at 11 AM.' },
        { word: 'Keycard', transcription: '/ˈkiː.kɑːd/', translation: 'Elektron kalit-karta', partOfSpeech: 'noun', example: 'Touch your keycard on the door lock.' },
        { word: 'Single room', transcription: '/ˈsɪŋ.ɡəl ruːm/', translation: 'Bir kishilik xona', partOfSpeech: 'noun', example: 'I booked a single room for two nights.' },
        { word: 'Double room', transcription: '/ˈdʌb.əl ruːm/', translation: 'Ikki kishilik xona (bitta katta karavot)', partOfSpeech: 'noun', example: 'Do you have a double room available?' },
        { word: 'Twin room', transcription: '/twɪn ruːm/', translation: 'Ikkita alohida karavotli xona', partOfSpeech: 'noun', example: 'My brother and I need a twin room.' },
        { word: 'Elevator / Lift', transcription: '/ˈel.ɪ.veɪ.tər/', translation: 'Lift', partOfSpeech: 'noun', example: 'Take the elevator to the fifth floor.' },
        { word: 'Delay', transcription: '/dɪˈleɪ/', translation: 'Kechikish, kechiktirmoq', partOfSpeech: 'noun / verb', example: 'Due to fog, the flight has a short delay.' }
      ],
      listening: {
        title: 'Checking In at Dubai Airport',
        audioUrl: '',
        transcript: 'Agent: Good afternoon, sir. Can I have your ticket and travel documents? \nTraveler: Good afternoon. Here is my passport and e-ticket. \nAgent: Thank you. Are you flying to Tashkent today? \nTraveler: Yes, that is correct. \nAgent: Perfect. Do you have any check-in baggage? \nTraveler: Yes, I have this large black suitcase. \nAgent: Please place it on the scale. It weighs 19 kilos, that is fine. Would you like an aisle seat or a window seat? \nTraveler: An aisle seat, please. \nAgent: Here is your boarding pass, Mr. Alimov. Your flight departs from Gate B22. Boarding will begin at 15:45. Have a safe flight!',
        dialogue: [
          { speaker: 'Agent', text: 'Can I have your ticket and travel documents, please?' },
          { speaker: 'Traveler', text: 'Good afternoon. Here is my passport and e-ticket.' },
          { speaker: 'Agent', text: 'Do you have any check-in baggage?' },
          { speaker: 'Traveler', text: 'Yes, this large suitcase. It weighs 19 kilos.' },
          { speaker: 'Agent', text: 'Would you prefer an aisle or window seat?' },
          { speaker: 'Traveler', text: 'An aisle seat, please.' }
        ],
        comprehensionQuestions: [
          {
            question: 'Where is the traveler flying to?',
            options: ['London', 'Tashkent', 'New York', 'Paris'],
            correctAnswer: 1
          },
          {
            question: 'How much does the suitcase weigh?',
            options: ['10 kilos', '19 kilos', '30 kilos', '5 kilos'],
            correctAnswer: 1
          },
          {
            question: 'Which seat did the traveler choose?',
            options: ['Window seat', 'Middle seat', 'Aisle seat', 'Pilot seat'],
            correctAnswer: 2
          }
        ]
      },
      reading: {
        title: 'A Guide to Hotel Stays for Travelers',
        passage: 'Staying at a hotel in another country is simple if you know the basic steps. When you arrive, locate the front desk or reception area. Tell the receptionist that you have a reservation and state your surname. You will be asked for your passport so the hotel can make a copy for official registration. Most hotels also ask for a credit card to hold as a security deposit. After completing the form, you receive your keycard and instructions about amenities. You can ask: "What time is breakfast?", "Is there a gym?", and "Could you give me the Wi-Fi password?" Always check what time check-out is on your final day, as leaving late might result in an extra charge.',
        translationUz: 'Boshqa davlatda mehmonxonada qolish asosiy qadamlarni bilsangiz juda oson. Yetib kelganingizda, qabulxona (reception) qismini toping. Reseptionistga band qilganingizni va familiyangizni ayting. Rasmiy ro\'yxatdan o\'tkazish uchun sizdan pasportingiz so\'raladi. Ko\'pchilik mehmonxonalar garov (depozit) sifatida kredit karta ham so\'raydi. Shaklni to\'ldirgach, kalit-kartangizni va qulayliklar bo\'yicha ko\'rsatmalarni olasiz. "Nonushta soat nechada?", "Trenajor zali bormi?", "Wi-Fi parolini bera olasizmi?" deb so\'rashingiz mumkin. Oxirgi kuningizda xonani topshirish (check-out) vaqtini aniqlang, kechikib topshirish qo\'shimcha to\'lovga olib kelishi mumkin.',
        footnotes: [
          { term: 'Front desk', definition: 'Qabulxona, mehmonlarni kutib oladigan stol' },
          { term: 'Security deposit', definition: 'Xavfsizlik depoziti (vaqtincha muzlatib qo\'yiladigan pul)' },
          { term: 'Amenities', definition: 'Mehmonxonadagi qulayliklar (hovuz, sportzal, internet)' }
        ],
        questions: [
          {
            question: 'What document does the hotel receptionist need to copy?',
            options: ['Driving license', 'Passport', 'School diploma', 'Library card'],
            correctAnswer: 1
          },
          {
            question: 'What do you receive after registration at the hotel?',
            options: ['A boarding pass', 'A keycard', 'A new bicycle', 'A car'],
            correctAnswer: 1
          },
          {
            question: 'Why should you check the check-out time?',
            options: ['To win a prize', 'To avoid extra late charges', 'Because the hotel closes', 'To clean the room yourself'],
            correctAnswer: 1
          }
        ]
      },
      speaking: {
        prompt: 'Aeroportda yo\'lovchi sifatida ro\'yxatdan o\'tish (check-in) suhbatini va mehmonxonada Wi-Fi paroli hamda nonushta vaqtini so\'rashni ovoz chiqarib mashq qiling.',
        modelDialogue: [
          'Hello, I would like to check in for flight TK365 to Istanbul.',
          'Here is my passport. Could I have a window seat, please?',
          'Excuse me, what is the Wi-Fi password and what time is breakfast served?'
        ],
        pronunciationDrills: [
          'Here is my passport and boarding pass.',
          'What time does boarding start at Gate 15?',
          'Is breakfast included in my room reservation?'
        ]
      },
      writing: {
        taskDescription: 'Mehmonxona menejeriga xona band qilish bo\'yicha qisqa email yozing (5-6 gap). Unda kelish sanangiz, xona turi (single/double), necha kecha qolishingiz va aeroportdan kutib olish (airport transfer) kerakligini bildiring.',
        sentenceStarters: [
          'Dear Hotel Manager,',
          'I would like to book a...',
          'I will arrive on...',
          'I plan to stay for...',
          'Could you also arrange an airport transfer?',
          'Best regards,'
        ],
        modelResponse: 'Dear Hotel Manager,\nI would like to book a single room for three nights. I will arrive on October 15th and check out on October 18th. Could you also arrange an airport transfer from Heathrow Airport? Please let me know the total price. Thank you!\nBest regards,\nAnvar Aliyev'
      },
      practice: [
        {
          id: 'p46-1',
          type: 'multiple-choice',
          instruction: 'To\'g\'ri javobni tanlang:',
          question: 'Samolyotga chiqish uchun beriladigan qog\'oz talon nima deyiladi?',
          options: ['Credit card', 'Boarding pass', 'Passport cover', 'Receipt'],
          correctAnswer: 1,
          explanation: 'Boarding pass - samolyotga chiqish taloni.'
        },
        {
          id: 'p46-2',
          type: 'fill-blank',
          instruction: 'Bo\'sh joyni to\'ldiring:',
          sentence: 'Would you prefer a window seat or an _____ seat?',
          correctAnswer: 'aisle',
          explanation: '"aisle seat" - yo\'lakcha yonidagi o\'rindiq.'
        },
        {
          id: 'p46-3',
          type: 'matching',
          instruction: 'Aeroport so\'zlarini moslashtiring:',
          pairs: [
            { left: 'Departures', right: 'Uchib ketish' },
            { left: 'Arrivals', right: 'Uchib kelish' },
            { left: 'Gate', right: 'Chiqish darvozasi' },
            { left: 'Baggage claim', right: 'Yuk olish joyi' }
          ]
        },
        {
          id: 'p46-4',
          type: 'sentence-building',
          instruction: 'Gap tuzing:',
          words: ['included', 'Is', 'breakfast', 'the', 'in', 'price?'],
          correctSentence: 'Is breakfast included in the price?'
        },
        {
          id: 'p46-5',
          type: 'true-false',
          instruction: 'To\'g\'rimi?',
          statement: '"Check-out" mehmonxonaga kelib birinchi joylashish jarayonini bildiradi.',
          isTrue: false,
          explanation: 'Joylashish "check-in" deyiladi, xonani bo\'shatib ketish esa "check-out" deyiladi.'
        },
        {
          id: 'p46-6',
          type: 'correct-mistake',
          instruction: 'Xatoni tuzating:',
          incorrectSentence: 'May I look your passport?',
          correctedSentence: 'May I see your passport?'
        },
        {
          id: 'p46-7',
          type: 'complete-dialogue',
          instruction: 'Dialogdagi bo\'shliqni to\'ldiring:',
          dialogueSnippet: 'Hotel Reception: Here is your keycard, room 305.\nGuest: Thank you. _________',
          options: ['What time is breakfast served?', 'I don\'t like tennis.', 'My cat is orange.', 'Last year.'],
          correctAnswer: 0
        },
        {
          id: 'p46-8',
          type: 'multiple-choice',
          instruction: 'Xona turi:',
          question: 'Ikkita alohida karavotli mehmonxona xonasi qanday ataladi?',
          options: ['Single room', 'Twin room', 'King suite', 'Airport room'],
          correctAnswer: 1,
          explanation: 'Twin room ikkita alohida karavotga ega.'
        },
        {
          id: 'p46-9',
          type: 'translation',
          instruction: 'Inglizchaga o\'giring:',
          sentenceUz: 'Wi-Fi paroli nima?',
          correctAnswer: 'What is the Wi-Fi password?'
        },
        {
          id: 'p46-10',
          type: 'drag-and-drop',
          instruction: 'Aeroportdagi tartibni to\'g\'ri ketma-ketlikda joylang:',
          items: ['Check-in & Bag Drop', 'Security Check', 'Passport Control', 'Boarding at Gate'],
          correctOrder: ['Check-in & Bag Drop', 'Security Check', 'Passport Control', 'Boarding at Gate']
        },
        {
          id: 'p46-11',
          type: 'fill-blank',
          instruction: 'Bo\'sh joyni to\'ldiring:',
          sentence: 'Flight 502 departs _____ Gate 9.',
          correctAnswer: 'from',
          explanation: '"departs from Gate 9" (9-darvozadan jo\'naydi).'
        },
        {
          id: 'p46-12',
          type: 'multiple-choice',
          instruction: 'Qo\'l yuki nima deyiladi?',
          options: ['Heavy truck', 'Carry-on bag', 'Big container', 'Checked cargo'],
          correctAnswer: 1
        },
        {
          id: 'p46-13',
          type: 'sentence-building',
          instruction: 'Gap tuzing:',
          words: ['reservation', 'have', 'I', 'a', 'room.', 'for', 'a'] ,
          correctSentence: 'I have a reservation for a room.'
        },
        {
          id: 'p46-14',
          type: 'true-false',
          instruction: 'To\'g\'rimi?',
          statement: '"Keycard" zamonaviy mehmonxonalarda eshikni ochish uchun ishlatiladi.',
          isTrue: true,
          explanation: 'Keycard elektron magnit kalit hisoblanadi.'
        },
        {
          id: 'p46-15',
          type: 'word-ordering',
          instruction: 'So\'zlarni tartiblang:',
          jumbledText: 'passport / see / I / May / please? / your',
          correctAnswer: 'May I see your passport please?'
        }
      ],
      gamification: {
        xpReward: 165,
        badgeUnlocked: 'Globe Trotter',
        streakBonus: 10
      },
      quiz: {
        title: 'Airport and Hotel Mastery Quiz',
        questions: [
          {
            question: '"Boarding pass" nimani anglatadi?',
            options: ['Haydovchilik guvohnomasi', 'Samolyotga chiqish taloni', 'Mehmonxona menyusi', 'Poyezd chiptasi'],
            correctAnswer: 1,
            explanation: 'Boarding pass - samolyotga o\'tirish ruxsatnomasi.'
          },
          {
            question: 'Yo\'lakcha yonidagi o\'rindiq qaysi?',
            options: ['Aisle seat', 'Window seat', 'Middle seat', 'Balcony seat'],
            correctAnswer: 0,
            explanation: 'Aisle seat - samolyot yo\'lagi yonidagi o\'rindiq.'
          },
          {
            question: 'Mehmonxonaga birinchi kirib ro\'yxatdan o\'tish qanday ataladi?',
            options: ['Check-out', 'Check-in', 'Luggage drop', 'Good bye'],
            correctAnswer: 1,
            explanation: 'Check-in mehmonxonaga joylashishdir.'
          },
          {
            question: 'Bir kishilik xona ingliz tilida:',
            options: ['Twin room', 'Double room', 'Single room', 'Triple room'],
            correctAnswer: 2,
            explanation: 'Single room - bir kishilik xona.'
          },
          {
            question: 'Parvoz kechikkan bo\'lsa, tablodagi yozuv:',
            options: ['On time', 'Cancelled', 'Delayed', 'Boarding'],
            correctAnswer: 2,
            explanation: 'Delayed - kechiktirilgan.'
          },
          {
            question: '"Luggage" so\'zining ma\'nosi:',
            options: ['Yuk, chamadonlar', 'Samolyot chiptasi', 'Chiqish eshigi', 'Mehmonxona xodimi'],
            correctAnswer: 0,
            explanation: 'Luggage - yuk.'
          },
          {
            question: '"What time is check-out tomorrow?" savolining ma\'nosi nima?',
            options: ['Ertaga nonushta qachon?', 'Ertaga xonani soat nechada bo\'shatish kerak?', 'Ertaga reys soat nechada?', 'Lift qayerda?'],
            correctAnswer: 1,
            explanation: 'Check-out mehmonxonani topshirish vaqtini so\'rashdir.'
          },
          {
            question: 'Samolyot saloniga olib kiriladigan sumka:',
            options: ['Carry-on bag', 'Cargo trunk', 'Checked luggage', 'Safe box'],
            correctAnswer: 0,
            explanation: 'Carry-on bag - qo\'l yuki.'
          },
          {
            question: '"Elevator" so\'zining Britaniya inglizchasidagi muqobili:',
            options: ['Stairs', 'Lift', 'Escalator', 'Tunnel'],
            correctAnswer: 1,
            explanation: 'AQShda elevator, Britaniyada lift deyiladi.'
          },
          {
            question: 'Aeroportda yuk olinadigan hudud:',
            options: ['Departures', 'Duty Free', 'Baggage Claim', 'Security checkpoint'],
            correctAnswer: 2,
            explanation: 'Baggage Claim - yuklarni qabul qilib olish zali.'
          }
        ]
      },
      homework: {
        instructionsUz: 'O\'zingiz orzu qilgan xorijiy shaharga (masalan, London, Parij yoki Dubay) sayohat qilayotganingizni tasavvur qiling. Aeroportda ro\'yxatdan o\'tish va mehmonxonaga kelib resepshin bilan muloqot qilishingizni aks ettiruvchi 10 qatorli dialog yozing va uni audio tarzida o\'qib yuboring.',
        submissionType: 'text-and-audio',
        gradingCriteria: [
          'Sayohat atamalarining to\'g\'ri qo\'llanishi (30%)',
          'Savol va javoblar tuzilishining xushmuomala bo\'lishi (35%)',
          'Talaffuz va ohang ravonligi (35%)'
        ]
      }
    },
    {
      id: 'a1-l47',
      moduleId: 'mod-12',
      title: 'Writing: Messages and Short Paragraphs',
      order: 47,
      estimatedMinutes: 50,
      introduction: {
        description: 'Ingliz tilida norasmiy va yarim-rasmiy xatlar, qisqa xabarlar (SMS, chat), tabriknoma va taklifnomalar yozish hamda to\'g\'ri tinish belgilari va bog\'lovchilardan foydalanish.',
        objectives: [
          'Email va xat boshlash hamda tugatish qoidalarini (Greetings and Sign-offs) o\'rganish',
          'Bog\'lovchilar (and, but, because, so) yordamida mantiqiy murakkabroq gaplar tuzish',
          'Do\'stlarga taklifnoma, tashakkurnoma va taassurot xabarlarini yozish'
        ],
        learningOutcomes: [
          'Do\'stlaringiz va hamkasblaringizga to\'g\'ri shakllangan inglizcha email va xabarlar yoza olasiz',
          'Oddiy gaplarni bog\'lovchilar yordamida bog\'lab, chiroyli matn tuza olasiz',
          'Ingliz tilida xat yozishdagi odob-axloq qoidalariga rioya qilasiz'
        ]
      },
      videoLesson: {
        videoUrl: 'https://www.youtube.com/embed/5v8H75nB1Qo',
        title: 'How to Write Short Emails and Messages in English',
        durationMinutes: 13,
        transcript: 'Writing in English is easy when you follow a clear structure! Every email or message has three parts: 1. Opening greeting: Dear Sarah, Hi Alex, or Hello Mr. Green. 2. Main body: State your reason for writing clearly. Use linking words like "and", "but", "because", and "so". 3. Closing and sign-off: "Looking forward to hearing from you", "Best wishes", or "Kind regards", followed by your name. Remember capital letters for names and "I"!',
        keySubtitlesUz: 'Ingliz tilida yozish aniq tuzilishga ega: 1. Salomlashish qismi: Dear Sarah, Hi Alex. 2. Asosiy mazmun: Nega yozayotganingizni aniq bildiring. "and", "but", "because", "so" bog\'lovchilaridan foydalaning. 3. Xayrlashish va imzo: "Best wishes", "Kind regards" va ismingiz. Bosh harflarga va "I" (men) olmoshiga e\'tibor bering!',
        checkQuestions: [
          'Email necha asosiy qismdan iborat? (Uch qism: Greeting, Body, Sign-off)',
          'Sababni ko\'rsatish uchun qaysi bog\'lovchi ishlatiladi? (Because)',
          'Natijani ko\'rsatish uchun qaysi bog\'lovchi ishlatiladi? (So)'
        ]
      },
      theory: {
        explanationUz: 'Yozma ingliz tili qat\'iy tartibga ega. Har qanday xat salomlashish (Opening), maqsad (Reason for writing), tafsilotlar (Details), yakunlovchi jumla (Call to action / Closing) va imzo (Sign-off) dan iborat bo\'ladi. Norasmiy yozishmada (do\'stlarga) "Hi Tom", "See you soon", "Best" kabi erkin iboralar ishlatilsa, rasmiyroq holatlarda "Dear Mr. Smith", "Kind regards", "Sincerely" qo\'llaniladi. Shuningdek, gaplarni bir-biriga ulash uchun to\'rtta oltin bog\'lovchi (Linking words) yordam beradi: AND (va), BUT (lekin), BECAUSE (chunki), SO (shuning uchun).',
        grammarRules: [
          {
            title: 'The Four Key Linking Words (To\'rtta asosiy bog\'lovchi)',
            formula: 'Sentence 1 + [and / but / because / so] + Sentence 2',
            explanation: 'Gaplarni bir-biri bilan mantiqiy bog\'laydi.',
            examples: [
              'I like tea, and my brother likes coffee. (Men choyni yoqtiraman, akam esa qahvani yoqtiradi.)',
              'I wanted to go out, but it was raining. (Men ko\'chaga chiqmoqchi edim, lekin yomg\'ir yog\'ayotgan edi.)',
              'I stayed home because I was sick. (Men kasal bo\'lganim uchun uyda qoldim.)',
              'It was very cold, so I wore a warm jacket. (Havo juda sovuq edi, shuning uchun men issiq kurtka kiydim.)'
            ]
          },
          {
            title: 'Email Openings and Endings (Xatni boshlash va yakunlash)',
            formula: 'Informal: Hi [Name] -> Best wishes / Formal: Dear [Name] -> Kind regards',
            explanation: 'Qabul qiluvchi kimligiga qarab to\'g\'ri darajani tanlash kerak.',
            examples: [
              'Informal: Hi Dilshod, Thanks for your message! ... Talk soon, Anvar.',
              'Formal: Dear Ms. Johnson, I am writing to inquire about the course. ... Kind regards, Malika.'
            ]
          }
        ],
        commonMistakes: [
          'XATO: i am writing to you. -> TO\'G\'RI: I am writing to you. ("I" har doim katta yoziladi)',
          'XATO: Because I was tired, so I slept. -> TO\'G\'RI: Because I was tired, I slept. (Ikkala bog\'lovchini birdan ishlatmang)',
          'XATO: Hello teacher! -> TO\'G\'RI: Dear Mr. Smith / Dear Teacher (Ism bilan aytish yaxshiroq)'
        ]
      },
      examples: [
        { english: 'Hi Nodir, are you free this Saturday evening?', uzbek: 'Salom Nodir, bu shanba oqshomida bo\'shmisan?', audioText: 'Hi Nodir, are you free this Saturday evening?' },
        { english: 'I am writing to invite you to my birthday party.', uzbek: 'Seni tug\'ilgan kunimga taklif qilish uchun yozyapman.', audioText: 'I am writing to invite you to my birthday party.' },
        { english: 'The party starts at 7 PM at my house.', uzbek: 'Kechki ziyofat soat 7 da mening uyimda boshlanadi.', audioText: 'The party starts at 7 PM at my house.' },
        { english: 'Please let me know if you can come.', uzbek: 'Kela olishingni menga xabar qilgin, iltimos.', audioText: 'Please let me know if you can come.' },
        { english: 'I wanted to buy the book, but the shop was closed.', uzbek: 'Men kitobni sotib olmoqchi edim, lekin do\'kon yopiq edi.', audioText: 'I wanted to buy the book, but the shop was closed.' },
        { english: 'She is learning English because she wants to travel.', uzbek: 'U sayohat qilishni xohlagani uchun ingliz tilini o\'rganmoqda.', audioText: 'She is learning English because she wants to travel.' },
        { english: 'It was raining heavily, so we took a taxi.', uzbek: 'Qattiq yomg\'ir yog\'ayotgan edi, shuning uchun biz taksi oldik.', audioText: 'It was raining heavily, so we took a taxi.' },
        { english: 'Thank you very much for your kind help yesterday.', uzbek: 'Kechagi samimiy yordamingiz uchun katta rahmat.', audioText: 'Thank you very much for your kind help yesterday.' },
        { english: 'I hope you are doing well.', uzbek: 'Umid qilamanki, ishlaringiz yaxshi.', audioText: 'I hope you are doing well.' },
        { english: 'Best wishes, your friend Aziz.', uzbek: 'Eng yaxshi tilaklar bilan, do\'stingiz Aziz.', audioText: 'Best wishes, your friend Aziz.' }
      ],
      vocabulary: [
        { word: 'Message', transcription: '/ˈmes.ɪdʒ/', translation: 'Xabar, sms', partOfSpeech: 'noun', example: 'I sent you a text message.' },
        { word: 'Email', transcription: '/ˈiː.meɪl/', translation: 'Elektron xat', partOfSpeech: 'noun / verb', example: 'Check your email inbox.' },
        { word: 'Dear', transcription: '/dɪər/', translation: 'Hurmatli, qadrli (xat boshida)', partOfSpeech: 'adjective', example: 'Dear Sarah, how are you?' },
        { word: 'Invite', transcription: '/ɪnˈvaɪt/', translation: 'Taklif qilmoq', partOfSpeech: 'verb', example: 'I want to invite you to my graduation.' },
        { word: 'Invitation', transcription: '/ˌɪn.vɪˈteɪ.ʃən/', translation: 'Taklifnoma', partOfSpeech: 'noun', example: 'Did you receive the party invitation?' },
        { word: 'Because', transcription: '/bɪˈkɒz/', translation: 'Chunki, sababli', partOfSpeech: 'conjunction', example: 'I am happy because the weather is warm.' },
        { word: 'So', transcription: '/səʊ/', translation: 'Shuning uchun, natijada', partOfSpeech: 'conjunction', example: 'I was thirsty, so I drank water.' },
        { word: 'Although / But', transcription: '/bʌt/', translation: 'Lekin, ammo', partOfSpeech: 'conjunction', example: 'The car is old, but it runs well.' },
        { word: 'Subject', transcription: '/ˈsʌb.dʒekt/', translation: 'Xat mavzusi', partOfSpeech: 'noun', example: 'Write a clear subject line for your email.' },
        { word: 'Attachment', transcription: '/əˈtætʃ.mənt/', translation: 'Biriktirilgan fayl', partOfSpeech: 'noun', example: 'Please find the document in the attachment.' },
        { word: 'Reply', transcription: '/rɪˈplaɪ/', translation: 'Javob qaytarmoq, javob', partOfSpeech: 'verb / noun', example: 'I will reply to your message soon.' },
        { word: 'Forward', transcription: '/ˈfɔː.wəd/', translation: 'Boshqaga jo\'natmoq', partOfSpeech: 'verb', example: 'Can you forward that email to me?' },
        { word: 'Regards', transcription: '/rɪˈɡɑːdz/', translation: 'Hurmat ila (xat oxirida)', partOfSpeech: 'noun', example: 'Kind regards, John.' },
        { word: 'Apologize / Sorry', transcription: '/əˈpɒl.ə.dʒaɪz/', translation: 'Uzr so\'ramoq', partOfSpeech: 'verb', example: 'I apologize for the late reply.' },
        { word: 'Paragraph', transcription: '/ˈpær.ə.ɡrɑːf/', translation: 'Xatboshi, paragraf', partOfSpeech: 'noun', example: 'Write your essay in three paragraphs.' },
        { word: 'Punctuation', transcription: '/ˌpʌŋk.tʃuˈeɪ.ʃən/', translation: 'Tinish belgilari', partOfSpeech: 'noun', example: 'Do not forget punctuation marks like commas.' },
        { word: 'Capital letter', transcription: '/ˈkæp.ɪ.təl ˈlet.ər/', translation: 'Bosh harf', partOfSpeech: 'noun', example: 'Start every sentence with a capital letter.' },
        { word: 'Full stop / Period', transcription: '/fʊl stɒp/', translation: 'Nuqta (.)', partOfSpeech: 'noun', example: 'Put a full stop at the end of the sentence.' },
        { word: 'Comma', transcription: '/ˈkɒm.ə/', translation: 'Vergul (,)', partOfSpeech: 'noun', example: 'Use a comma before "but".' },
        { word: 'Question mark', transcription: '/ˈkwes.tʃən mɑːk/', translation: 'So\'roq belgisi (?)', partOfSpeech: 'noun', example: 'Does this sentence have a question mark?' }
      ],
      listening: {
        title: 'Voice Notes and Chat Messages',
        audioUrl: '',
        transcript: 'Emma: Hey Lucas, are you coming to football training today? \nLucas: Hi Emma. I am really sorry, but I cannot make it today because I have to finish my history project for school. \nEmma: Oh, that is too bad! When will you be free? \nLucas: I will finish around 6 PM, so maybe we can meet at the library tomorrow after classes? \nEmma: That sounds great. Bring your notes, and we can study together. See you tomorrow! \nLucas: Thanks Emma, see you!',
        dialogue: [
          { speaker: 'Emma', text: 'Hey Lucas, are you coming to football training today?' },
          { speaker: 'Lucas', text: 'I am really sorry, but I cannot come today because I have a school project.' },
          { speaker: 'Emma', text: 'When will you be free?' },
          { speaker: 'Lucas', text: 'I will finish around 6 PM, so we can meet at the library tomorrow.' },
          { speaker: 'Emma', text: 'That sounds great! See you tomorrow at the library.' }
        ],
        comprehensionQuestions: [
          {
            question: 'Why can Lucas not come to training?',
            options: ['He is playing video games', 'He has to finish a school history project', 'He is ill in bed', 'He went to London'],
            correctAnswer: 1
          },
          {
            question: 'What linking word does Lucas use to explain the reason?',
            options: ['So', 'Because', 'And', 'Or'],
            correctAnswer: 1
          },
          {
            question: 'Where will Emma and Lucas meet tomorrow?',
            options: ['At the stadium', 'At the library', 'At a restaurant', 'At the airport'],
            correctAnswer: 1
          }
        ]
      },
      reading: {
        title: 'Two Short Emails',
        passage: 'Email 1:\nSubject: Thank you for a wonderful weekend!\nDear Grandma and Grandpa,\nThank you so much for having me at your house last weekend. I really enjoyed the delicious food and the walks in the garden. I felt very relaxed, and I slept very well. I hope to visit you again next month! Lots of love, Sophie.\n\nEmail 2:\nSubject: Project Meeting Tomorrow\nDear Team,\nPlease remember that our project meeting is tomorrow at 10:00 AM in Room 204. Please bring your laptops and monthly reports because we need to finalize the quarterly plan. If you cannot attend, please email me before 9:00 AM. Best regards, Mark Davies (Team Lead).',
        translationUz: '1-Email:\nMavzu: Ajoyib dam olish kunlari uchun rahmat!\nQadrli buvijon va bobojon,\nO\'tgan dam olish kunlarida meni uyingizda mehmondorchilik qilganingiz uchun katta rahmat. Menga mazali taomlar va bog\'dagi sayrlar juda yoqdi. O\'zimni juda xotirjam his qildim va yaxshi uxladim. Kelasi oyda yana siznikiga borishdan umidvorman! Katta muhabbat bilan, Sofi.\n\n2-Email:\nMavzu: Ertaga loyiha yig\'ilishi\nQadrli jamoa,\nErtaga soat 10:00 da 204-xonada loyiha yig\'ilishimiz borligini unutmang. Noutbuklaringizni va oylik hisobotlaringizni olib keling, chunki biz chorak rejasini yakunlashimiz kerak. Agar qatnasha olmasangiz, soat 9:00 gacha menga email yozing. Hurmat bilan, Mark Deyvis (Jamoa yetakchisi).',
        footnotes: [
          { term: 'Lots of love', definition: 'Oila a\'zolariga xat oxirida ishlatiladigan mehrli ibora' },
          { term: 'Quarterly plan', definition: 'Choraklik (uch oylik) reja' },
          { term: 'Finalize', definition: 'Yakuniga yetkazmoq, oxiriga yetkazib tasdiqlamoq' }
        ],
        questions: [
          {
            question: 'Why did Sophie write to her grandparents?',
            options: ['To ask for money', 'To thank them for the weekend visit', 'To invite them to a concert', 'To complain about food'],
            correctAnswer: 1
          },
          {
            question: 'What time is Mark\'s team meeting tomorrow?',
            options: ['At 8:00 AM', 'At 10:00 AM', 'At 3:00 PM', 'At midnight'],
            correctAnswer: 1
          },
          {
            question: 'Why do team members need their laptops?',
            options: ['To play games', 'To watch films', 'Because they need to finalize the quarterly plan', 'To repair them'],
            correctAnswer: 2
          }
        ]
      },
      speaking: {
        prompt: 'Do\'stingizga audio xabar qoldiring. Salomlashing, o\'tgan hafta qanday o\'tganini ayting, nima uchun band bo\'lganingizni (because/so) tushuntiring va hafta oxirida birga kinoga borishni taklif qiling.',
        modelDialogue: [
          'Hi Jasur! How are you doing? I was very busy this week because I had university exams.',
          'Now I finished everything, so I am completely free this weekend.',
          'Do you want to watch a new movie at the cinema on Sunday? Let me know!'
        ],
        pronunciationDrills: [
          'I am writing to invite you to my party.',
          'I was tired, so I went to bed early.',
          'Please reply as soon as possible.'
        ]
      },
      writing: {
        taskDescription: 'Do\'stingizga 6-8 gapdan iborat email yozing. Unda: 1) Salomlashing, 2) O\'tgan haftada nima qilganingizni ayting, 3) Kamida bittadan "because", "so", "but" bog\'lovchilarini ishlating, 4) Biror tadbirga taklif qiling va 5) Chiroyli imzo bilan yakunlang.',
        sentenceStarters: [
          'Hi [Friend\'s Name],',
          'I hope you are having a wonderful week.',
          'Last weekend, I went to... but...',
          'I am studying hard because...',
          'On Saturday, I am free, so...',
          'Would you like to come?',
          'Best wishes,'
        ],
        modelResponse: 'Hi Timur,\nI hope you are having a wonderful week! Last weekend, I went to Samarkand with my family, but the train was delayed for an hour. Still, the trip was wonderful because we saw many ancient monuments. This Saturday is my brother\'s birthday, so we are having a picnic in the park. Would you like to join us at 2 PM? Let me know soon!\nBest wishes,\nFarhod'
      },
      practice: [
        {
          id: 'p47-1',
          type: 'multiple-choice',
          instruction: 'To\'g\'ri bog\'lovchini tanlang:',
          question: 'I was very thirsty, _____ I drank two glasses of water.',
          options: ['because', 'so', 'but', 'or'],
          correctAnswer: 1,
          explanation: '"so" natijani bildiradi: chanqagan edim, shuning uchun 2 stakan suv ichdim.'
        },
        {
          id: 'p47-2',
          type: 'fill-blank',
          instruction: 'Bo\'sh joyni to\'ldiring:',
          sentence: 'He stayed at home _____ he had a terrible headache.',
          correctAnswer: 'because',
          explanation: '"because" sababni bildiradi (chunki bosh og\'riyotgan edi).'
        },
        {
          id: 'p47-3',
          type: 'matching',
          instruction: 'Xat qismlarini ularning maqsadi bilan moslashtiring:',
          pairs: [
            { left: 'Dear Mr. Brown,', right: 'Rasmiy salomlashish' },
            { left: 'Hi Diyor,', right: 'Norasmiy do\'stona salomlashish' },
            { left: 'Kind regards,', right: 'Rasmiy xat yakunlovchi imzo' },
            { left: 'Lots of love,', right: 'Oila va yaqinlarga mehrli imzo' }
          ]
        },
        {
          id: 'p47-4',
          type: 'sentence-building',
          instruction: 'Gap tuzing:',
          words: ['party.', 'invite', 'to', 'am', 'you', 'I', 'to', 'my', 'writing'],
          correctSentence: 'I am writing to invite you to my party.'
        },
        {
          id: 'p47-5',
          type: 'true-false',
          instruction: 'Fikr to\'g\'rimi?',
          statement: 'Ingliz tilida "I" (men) olmoshi gapning qayerida kelishidan qat\'i nazar har doim katta harf bilan yoziladi.',
          isTrue: true,
          explanation: '"I" olmoshi ingliz tilida faqat va faqat bosh harf bilan yoziladi.'
        },
        {
          id: 'p47-6',
          type: 'correct-mistake',
          instruction: 'Xatoni to\'g\'rilang:',
          incorrectSentence: 'Because it was sunny so we went swimming.',
          correctedSentence: 'It was sunny so we went swimming.'
        },
        {
          id: 'p47-7',
          type: 'complete-dialogue',
          instruction: 'Email yakunini to\'ldiring:',
          dialogueSnippet: 'Text: I look forward to your reply.\nSign-off: _________\nName: David Miller',
          options: ['Kind regards,', 'Goodbye forever,', 'No thank you,', 'Yesterday morning,'],
          correctAnswer: 0
        },
        {
          id: 'p47-8',
          type: 'multiple-choice',
          instruction: 'Qaysi bog\'lovchi zidlikni (qarama-qarshilikni) ifodalaydi?',
          options: ['And', 'But', 'Because', 'So'],
          correctAnswer: 1,
          explanation: '"But" (lekin, ammo) zidlikni ifodalaydi.'
        },
        {
          id: 'p47-9',
          type: 'translation',
          instruction: 'Ingliz tiliga tarjima qiling:',
          sentenceUz: 'U ingliz tilini o\'rganmoqda, chunki u chet elga bormoqchi.',
          correctAnswer: 'She is learning English because she wants to go abroad.'
        },
        {
          id: 'p47-10',
          type: 'drag-and-drop',
          instruction: 'Emailning tuzilish tartibini to\'g\'rilang:',
          items: ['Greeting (Dear Sarah)', 'Reason for writing (I am writing to...)', 'Details & Linking words', 'Sign-off (Best regards)'],
          correctOrder: ['Greeting (Dear Sarah)', 'Reason for writing (I am writing to...)', 'Details & Linking words', 'Sign-off (Best regards)']
        },
        {
          id: 'p47-11',
          type: 'fill-blank',
          instruction: 'Bo\'sh joyni to\'ldiring:',
          sentence: 'I wanted to buy the shoes, _____ they were too expensive.',
          correctAnswer: 'but',
          explanation: '"but" - lekin ular juda qimmat edi.'
        },
        {
          id: 'p47-12',
          type: 'multiple-choice',
          instruction: 'Email mavzusi qayerda ko\'rsatiladi?',
          options: ['Spam box', 'Subject line', 'Password field', 'Footer'],
          correctAnswer: 1
        },
        {
          id: 'p47-13',
          type: 'sentence-building',
          instruction: 'Gap tuzing:',
          words: ['soon.', 'hear', 'hope', 'I', 'to', 'from', 'you'],
          correctSentence: 'I hope to hear from you soon.'
        },
        {
          id: 'p47-14',
          type: 'true-false',
          instruction: 'To\'g\'rimi?',
          statement: 'Ingliz tilida har bir yangi gap bosh harf bilan boshlanishi shart.',
          isTrue: true,
          explanation: 'Har qanday yangi gap bosh harf (capital letter) bilan boshlanishi grammatik talab.'
        },
        {
          id: 'p47-15',
          type: 'word-ordering',
          instruction: 'So\'zlarni tartiblang:',
          jumbledText: 'message / for / your / thank / kind / you',
          correctAnswer: 'thank you for your kind message'
        }
      ],
      gamification: {
        xpReward: 170,
        badgeUnlocked: 'Master Scribe',
        streakBonus: 10
      },
      quiz: {
        title: 'Writing Skills Final Quiz',
        questions: [
          {
            question: 'Sababni ko\'rsatish uchun qaysi bog\'lovchi qo\'llaniladi?',
            options: ['So', 'Because', 'And', 'Or'],
            correctAnswer: 1,
            explanation: '"Because" sababni (chunki) ifodalaydi.'
          },
          {
            question: '"Men ko\'chaga chiqdim, lekin yomg\'ir yog\'ayotgan edi" - to\'g\'ri tarjima:',
            options: [
              'I went out so it was raining.',
              'I went out, but it was raining.',
              'I went out because it was raining.',
              'I went out and raining.'
            ],
            correctAnswer: 1,
            explanation: '"but" zidlikni ifodalab, to\'g\'ri bog\'laydi.'
          },
          {
            question: 'Do\'stga yoziladigan samimiy xat boshlanishi qaysi?',
            options: ['Dear Sir / Madam,', 'Hi Kamol,', 'To whom it may concern,', 'Notice:'],
            correctAnswer: 1,
            explanation: '"Hi [Ism]" eng tabiiy do\'stona salomlashishdir.'
          },
          {
            question: 'Rasmiy email qaysi ibora bilan tugatiladi?',
            options: ['Hugs and kisses,', 'Kind regards,', 'See you dude,', 'Bye bye,'],
            correctAnswer: 1,
            explanation: '"Kind regards," rasmiy yozishmalarda eng ko\'p ishlatiladigan imzo.'
          },
          {
            question: 'Qaysi so\'z gap o\'rtasida ham har doim katta harf bilan yoziladi?',
            options: ['he', 'they', 'I (men)', 'we'],
            correctAnswer: 2,
            explanation: '"I" olmoshi doimo katta harf bilan yoziladi.'
          },
          {
            question: '"So" bog\'lovchisining ma\'nosi nima?',
            options: ['Chunki', 'Shuning uchun, natijada', 'Lekin', 'Yoki'],
            correctAnswer: 1,
            explanation: '"So" natijani ifodalaydi.'
          },
          {
            question: 'Email mavzusi qaysi qatorda yoziladi?',
            options: ['Attachment', 'Subject', 'CC', 'BCC'],
            correctAnswer: 1,
            explanation: 'Subject - bu mavzu qatori.'
          },
          {
            question: 'Biriktirilgan fayl nima deyiladi?',
            options: ['Spam', 'Trash', 'Attachment', 'Folder'],
            correctAnswer: 2,
            explanation: 'Attachment - xatga ilova qilingan fayl.'
          },
          {
            question: '"Nuqta" tinish belgisi ingliz tilida qanday nomlanadi?',
            options: ['Comma', 'Full stop / Period', 'Question mark', 'Hyphen'],
            correctAnswer: 1,
            explanation: 'Full stop (Britaniya) yoki period (AQSh) - nuqta.'
          },
          {
            question: 'Qaysi gap grammatik va tinish belgilari jihatidan mutlaqo to\'g\'ri?',
            options: [
              'i like pizza because it is tasty',
              'I like pizza because it is tasty.',
              'Because I like pizza so it is tasty.',
              'I like pizza, because.'
            ],
            correctAnswer: 1,
            explanation: 'Bosh harf "I" va oxirida nuqta qo\'yilgan to\'g\'ri variant.'
          }
        ]
      },
      homework: {
        instructionsUz: 'O\'qituvchingizga yoki do\'stingizga 60-80 so\'zdan iborat to\'liq email yozing. Unda o\'zingizning so\'nggi muvaffaqiyatingiz (masalan, ingliz tili darslarini o\'rganayotganingiz), "and, but, because, so" bog\'lovchilaridan foydalangan holda hikoya qiling va kelgusi rejangizni bayon eting.',
        submissionType: 'text-and-audio',
        gradingCriteria: [
          'Email tuzilishining to\'g\'riligi (Greeting, Body, Sign-off) (25%)',
          'Bog\'lovchilarning to\'g\'ri va o\'rinli ishlatilishi (35%)',
          'Orfografiya, tinish belgilari va bosh harflar qoidasiga amal qilinganligi (40%)'
        ]
      }
    },
    {
      id: 'a1-l48',
      moduleId: 'mod-12',
      title: 'Speaking: My Life and My World',
      order: 48,
      estimatedMinutes: 60,
      introduction: {
        description: 'Beginner (A1) bosqichining eng yakuniy va ulkan amaliy darsi: o\'zingiz, oilangiz, kundalik hayotingiz, qiziqishlaringiz, shaxringiz, o\'tmish xotiralaringiz va kelajak rejalaringiz haqida yaxlit va mustaqil ravishda ingliz tilida nutq so\'zlash!',
        objectives: [
          'A1 bosqichida o\'rganilgan barcha mavzularni (To be, Present Simple, Past Simple, Future with "going to") yagona yaxlit nutqda qo\'llash',
          'O\'zingiz haqingizda 2-3 daqiqalik to\'liq, ravon monolog tuza olish',
          'Kundalik savollarga erkin, ikkilanmasdan javob qaytarish malakasini mustahkamlash'
        ],
        learningOutcomes: [
          'Chet ellik suhbatdosh bilan o\'zingiz va hayotingiz haqida ishonch bilan inglizcha suhbatlasha olasiz',
          '48 ta dars davomida to\'plangan 1000 dan ortiq faol so\'z boyligini amalda namoyish etasiz',
          'A1 darajasi bo\'yicha to\'liq xalqaro CEFR talablariga javob berasiz va Elementary (A2) darajasiga tayyor bo\'lasiz'
        ]
      },
      videoLesson: {
        videoUrl: 'https://www.youtube.com/embed/S_8qM1qG0tY',
        title: 'Master Speaking: Introducing Your Whole Life in English (CEFR A1 Capstone)',
        durationMinutes: 18,
        transcript: 'Hello everyone and welcome to your final A1 speaking masterclass! Today, you bring everything together: who you are, what you do every day, your favourite places, what you did in the past, and what you are going to do in the future. Watch how our student tells her story: "Hello, my name is Malika. I am 22 years old and I live in Tashkent. I work as a graphic designer. Every morning, I wake up at 7 AM, have breakfast, and cycle to work. In my free time, I love reading and cooking Italian pasta. Last summer, I visited Samarkand and saw the Registan square. Next year, I am going to study abroad. English changed my life!" Now it is your turn to speak with confidence!',
        keySubtitlesUz: 'Xush kelibsiz A1 bosqichining yakuniy so\'zlashuv master-klassiga! Bugun siz barcha bilimlaringizni jamlaysiz: kimligingiz, nimalar qilishingiz, sevimli joylaringiz, o\'tmishdagi xotiralar va kelajakdagi rejalar. Barcha zamonlar uyg\'unlashadi: Present Simple, Past Simple va Future. Endi ishonch bilan gapirish sizning navbatingiz!',
        checkQuestions: [
          'Monologda qaysi uchta zamon birlashtirildi? (Present Simple, Past Simple, Future "going to")',
          'O\'z hayotingiz haqida gapirishda nimalar qamrab olinishi kerak? (Shaxsiy ma\'lumot, kasb, kun tartibi, qiziqishlar, o\'tmish va kelajak)',
          'Ravon gapirishning siri nimada? (Ikkilanmasdan, qisqa gaplar va bog\'lovchilar orqali fikrni ifodalash)'
        ]
      },
      theory: {
        explanationUz: 'A1 darajasining cho\'qqisi — bu o\'z hayotingiz haqida uzluksiz 2-3 daqiqa gapira olishdir. Buning uchun nutqingizni 6 ta mantiqiy blokga bo\'ling: 1. Identity (Ism, yosh, millat, yashash joyi, oila). 2. Daily Routine (Har kuni nima qilasiz, vaqtlar). 3. Likes and Hobbies (Bo\'sh vaqtda nima yoqadi). 4. My City (Shahar, transport, sevimli maskanlar). 5. Past Experiences (O\'tgan dam olish kunlari yoki ta\'til nima qildingiz). 6. Future Plans ("be going to" bilan kelajak maqsadlaringiz). Ushbu bloklar yordamida nutqingiz to\'liq va tizimli bo\'ladi.',
        grammarRules: [
          {
            title: 'The Full Timeline: Past, Present, Future (Uch zamon sintezi)',
            formula: 'Past Simple (did/was) + Present Simple (do/am) + Future (be going to do)',
            explanation: 'Haqiqiy hayotiy nutqda bir necha zamon navbatma-navbat qo\'llaniladi.',
            examples: [
              'Past: Last year, I started learning English. (O\'tgan yili ingliz tilini o\'rganishni boshladim.)',
              'Present: Now, I practice speaking every single day. (Hozir har kuni gapirishni mashq qilaman.)',
              'Future: Next month, I am going to take my final exam. (Kelasi oyda yakuniy imtihon topshirmoqchiman.)'
            ]
          },
          {
            title: 'Discourse Markers for Speaking (Nutqni jonlantiruvchi iboralar)',
            formula: 'Well, ... / Actually, ... / In my opinion, ... / For example, ...',
            explanation: 'Ushbu kirish so\'zlari suhbatingizga tabiiylik va ravonlik bag\'ishlaydi.',
            examples: [
              'Well, to be honest, I really love nature. (To\'g\'risini aytsam, tabiatni juda yaxshi ko\'raman.)',
              'Actually, my dream is to travel to London. (Aslida, mening orzuim Londonga sayohat qilish.)'
            ]
          }
        ],
        commonMistakes: [
          'XATO: I am live in Tashkent. -> TO\'G\'RI: I live in Tashkent.',
          'XATO: Yesterday I go to cinema. -> TO\'G\'RI: Yesterday I went to the cinema.',
          'XATO: Tomorrow I work. -> TO\'G\'RI: Tomorrow I am going to work.'
        ]
      },
      examples: [
        { english: 'Hello, my name is Sardor and I am twenty-five years old.', uzbek: 'Salom, mening ismim Sardor va men yigirma besh yoshdaman.', audioText: 'Hello, my name is Sardor and I am twenty-five years old.' },
        { english: 'I live in a comfortable apartment in the center of Bukhara.', uzbek: 'Men Buxoro markazidagi qulay kvartirada yashayman.', audioText: 'I live in a comfortable apartment in the center of Bukhara.' },
        { english: 'I am a software engineer and I love building modern apps.', uzbek: 'Men dasturchi-muhandisman va zamonaviy ilovalar yaratishni yaxshi ko\'raman.', audioText: 'I am a software engineer and I love building modern apps.' },
        { english: 'Every morning, I wake up at 6:30 and drink green tea.', uzbek: 'Har kuni ertalab 6:30 da uyg\'onaman va ko\'k choy ichaman.', audioText: 'Every morning, I wake up at 6:30 and drink green tea.' },
        { english: 'In my free time, I enjoy playing football and reading books.', uzbek: 'Bo\'sh vaqtimda futbol o\'ynash va kitob o\'qishdan zavqlanaman.', audioText: 'In my free time, I enjoy playing football and reading books.' },
        { english: 'There are four people in my family: my parents, my sister, and me.', uzbek: 'Oilamda to\'rt kishi bor: ota-onam, singlim va men.', audioText: 'There are four people in my family: my parents, my sister, and me.' },
        { english: 'Last weekend, I visited my grandparents in the countryside.', uzbek: 'O\'tgan dam olish kunlarida qishloqdagi bobo-buvimnikiga bordim.', audioText: 'Last weekend, I visited my grandparents in the countryside.' },
        { english: 'We cooked traditional plov and talked for hours.', uzbek: 'Biz an\'anaviy palov pishirdik va soatlab suhbatlashdik.', audioText: 'We cooked traditional plov and talked for hours.' },
        { english: 'Next summer, I am going to travel to Turkey with my friends.', uzbek: 'Kelasi yozda do\'stlarim bilan Turkiyaga sayohat qilmoqchiman.', audioText: 'Next summer, I am going to travel to Turkey with my friends.' },
        { english: 'Learning English gives me endless opportunities in life!', uzbek: 'Ingliz tilini o\'rganish hayotimda menga cheksiz imkoniyatlar beradi!', audioText: 'Learning English gives me endless opportunities in life!' }
      ],
      vocabulary: [
        { word: 'Confidence', transcription: '/ˈkɒn.fɪ.dəns/', translation: 'Ishonch, o\'ziga bo\'lgan ishonch', partOfSpeech: 'noun', example: 'Speak English with great confidence!' },
        { word: 'Fluently', transcription: '/ˈfluː.ənt.li/', translation: 'Ravon, to\'xtalmasdan', partOfSpeech: 'adverb', example: 'My goal is to speak fluently.' },
        { word: 'Opportunity', transcription: '/ˌɒp.əˈtʃuː.nə.ti/', translation: 'Imkoniyat', partOfSpeech: 'noun', example: 'This course is a huge opportunity.' },
        { word: 'Achievement', transcription: '/əˈtʃiːv.mənt/', translation: 'Yutuq, muvaffaqiyat', partOfSpeech: 'noun', example: 'Finishing 48 lessons is a great achievement.' },
        { word: 'Introduce', transcription: '/ˌɪn.trəˈdʒuːs/', translation: 'Tanishtirmoq', partOfSpeech: 'verb', example: 'Let me introduce myself.' },
        { word: 'Background', transcription: '/ˈbæk.ɡraʊnd/', translation: 'Kelib chiqish, tarjimai hol', partOfSpeech: 'noun', example: 'Tell us about your educational background.' },
        { word: 'Routine', transcription: '/ruːˈtiːn/', translation: 'Kun tartibi, odatiy rejim', partOfSpeech: 'noun', example: 'I follow a strict morning routine.' },
        { word: 'Experience', transcription: '/ɪkˈspɪə.ri.əns/', translation: 'Tajriba, xotira', partOfSpeech: 'noun', example: 'Traveling gave me rich experience.' },
        { word: 'Goal', transcription: '/ɡəʊl/', translation: 'Maqsad, niyat', partOfSpeech: 'noun', example: 'My main goal is to study in the UK.' },
        { word: 'Hometown', transcription: '/ˈhəʊm.taʊn/', translation: 'Tug\'ilib o\'sgan shahar', partOfSpeech: 'noun', example: 'Samarkand is my historic hometown.' },
        { word: 'Career', transcription: '/kəˈrɪər/', translation: 'Kasbiy faoliyat, martaba', partOfSpeech: 'noun', example: 'English is vital for my career.' },
        { word: 'Memory', transcription: '/ˈmem.ər.i/', translation: 'Xotira', partOfSpeech: 'noun', example: 'That was an unforgettable memory.' },
        { word: 'Lifestyle', transcription: '/ˈlaɪf.staɪl/', translation: 'Hayot tarzi', partOfSpeech: 'noun', example: 'I try to live a healthy lifestyle.' },
        { word: 'Passionate', transcription: '/ˈpæʃ.ən.ət/', translation: 'Ishtiyoqli, qiziqqon', partOfSpeech: 'adjective', example: 'I am passionate about learning languages.' },
        { word: 'Improve', transcription: '/ɪmˈpruːv/', translation: 'Yaxshilamoq, rivojlantirmoq', partOfSpeech: 'verb', example: 'I want to improve my speaking skills.' },
        { word: 'Journey', transcription: '/ˈdʒɜː.ni/', translation: 'Sayohat, bosib o\'tilgan yo\'l', partOfSpeech: 'noun', example: 'Our English journey has just begun.' },
        { word: 'Pronunciation', transcription: '/prəˌnʌn.siˈeɪ.ʃən/', translation: 'Talaffuz', partOfSpeech: 'noun', example: 'His English pronunciation is clear.' },
        { word: 'Graduation', transcription: '/ˌɡrædʒ.uˈeɪ.ʃən/', translation: 'Bitiruv, o\'qishni tamomlash', partOfSpeech: 'noun', example: 'Congratulations on your graduation!' },
        { word: 'Certificate', transcription: '/səˈtɪf.ɪ.kət/', translation: 'Sertifikat, guvohnoma', partOfSpeech: 'noun', example: 'You will earn an official A1 certificate.' },
        { word: 'Succeed', transcription: '/səkˈsiːd/', translation: 'Muvaffaqiyatga erishmoq', partOfSpeech: 'verb', example: 'Work hard and you will succeed!' }
      ],
      listening: {
        title: 'Final Speaking Showcase: Anvar\'s Story',
        audioUrl: '',
        transcript: 'Interviewer: Good morning, Anvar! Welcome to your A1 speaking evaluation. Could you tell us about yourself? \nAnvar: Good morning! With pleasure. My name is Anvar, I am 20 years old and I am from Tashkent. Currently, I am a university student studying economics. In my everyday routine, I attend lectures in the morning and work part-time in the afternoon. In my leisure time, I like playing guitar and exploring new coffee shops with my friends. Last month, I took a wonderful trip to the Chimgan mountains where we hiked and took beautiful photographs. Looking ahead, I am going to take IELTS next year because I want to pursue a Master\'s degree in Europe. English has opened many new doors for me, and I am very happy to finish this A1 program! \nInterviewer: Outstanding job, Anvar! Your grammar, pronunciation, and vocabulary are exceptional for A1 level. Congratulations!',
        dialogue: [
          { speaker: 'Interviewer', text: 'Welcome to your speaking assessment, Anvar. Can you tell us about yourself?' },
          { speaker: 'Anvar', text: 'Good morning! My name is Anvar, I am 20, and I study economics in Tashkent.' },
          { speaker: 'Anvar', text: 'Every day I attend lectures and work part-time. In my free time, I play guitar.' },
          { speaker: 'Anvar', text: 'Last month, I went hiking in Chimgan, and next year I am going to take IELTS for Europe.' },
          { speaker: 'Interviewer', text: 'Outstanding fluency and pronunciation, Anvar. Congratulations!' }
        ],
        comprehensionQuestions: [
          {
            question: 'What does Anvar study at university?',
            options: ['Medicine', 'Economics', 'Aviation', 'Culinary arts'],
            correctAnswer: 1
          },
          {
            question: 'Where did Anvar travel last month?',
            options: ['To London', 'To Chimgan mountains', 'To Paris', 'To New York'],
            correctAnswer: 1
          },
          {
            question: 'What is Anvar\'s future plan for next year?',
            options: ['To buy a car', 'To take IELTS and study a Master\'s in Europe', 'To stop studying', 'To open a restaurant'],
            correctAnswer: 1
          }
        ]
      },
      reading: {
        title: 'The Power of Speaking English: A Learner\'s Journey',
        passage: 'Completing 48 lessons in the Beginner A1 course is a monumental step. Six months ago, many students could not understand a single sentence or introduce themselves. Today, they can navigate airports, order in restaurants, describe past weekend adventures, and write emails to friends across the globe. Language learning is not about perfection; it is about communication. When you communicate your thoughts, emotions, and dreams in English, the whole world becomes accessible. Continue practicing every day, read short stories, listen to podcasts, and never be afraid of making mistakes. Every mistake is a stepping stone toward fluency!',
        translationUz: 'Beginner A1 kursining 48 ta darsini yakunlash ulkan tarixiy qadamdir. Olti oy muqaddam ko\'plab o\'quvchilar bitta gapni ham tushunmas yoki o\'zlarini tanishtira olmas edilar. Bugun esa ular xalqaro aeroportlarda bemalol harakatlanadilar, restoranlarda buyurtma beradilar, o\'tgan dam olish kunlarini tasvirlaydilar va butun dunyodagi do\'stlariga email yoza oladilar. Til o\'rganish mukammallik haqida emas, bu muloqot qilish haqidadir. O\'z fikrlaringiz, his-tuyg\'ularingiz va orzularingizni ingliz tilida yetkaza olganingizda, butun dunyo siz uchun ochiq bo\'ladi. Har kuni mashq qilishni davom ettiring, qisqa hikoyalar o\'qing, podkastlar eshiting va hech qachon xato qilishdan qo\'rqmang. Har bir xato - ravonlik sari qo\'yilgan mustahkam qadamdir!',
        footnotes: [
          { term: 'Monumental step', definition: 'Ulkan, tarixiy ahamiyatga ega qadam' },
          { term: 'Accessible', definition: 'Erishsa bo\'ladigan, ochiq va qulay' },
          { term: 'Stepping stone', definition: 'Muvaffaqiyat sari olib boruvchi pillapoya' }
        ],
        questions: [
          {
            question: 'What is language learning truly about, according to the text?',
            options: ['Memorizing dictionary only', 'Communication and sharing thoughts', 'Never speaking to anyone', 'Passing one test and forgetting'],
            correctAnswer: 1
          },
          {
            question: 'What should learners do with mistakes?',
            options: ['Be afraid of them and stop speaking', 'Embrace them as stepping stones to fluency', 'Quit learning', 'Delete all apps'],
            correctAnswer: 1
          },
          {
            question: 'How many lessons does this complete A1 curriculum contain?',
            options: ['10 lessons', '24 lessons', 'Exactly 48 lessons across 12 modules', '100 lessons'],
            correctAnswer: 2
          }
        ]
      },
      speaking: {
        prompt: 'A1 bosqichining ENG ASOSIY AMALIY VAZIFASI: O\'zingiz haqingizda to\'liq 2-3 daqiqalik monolog yozib oling. Reja: 1) Ismingiz, yoshingiz va qayerdansiz; 2) Oila a\'zolaringiz; 3) Har kungi kun tartibingiz (Present Simple); 4) Sevimli mashg\'ulotlaringiz (Hobbies); 5) O\'tgan dam olish kunlarida nima qilganingiz (Past Simple); 6) Kelajakdagi orzu va rejalaringiz (Future: be going to).',
        modelDialogue: [
          'Hello everyone! My name is Nilufar, and I am from Samarkand.',
          'I live with my loving family. Every morning, I wake up at 7 AM, do exercise, and have breakfast.',
          'I work as an English teacher at school. In my free time, I love baking and reading poems.',
          'Last weekend, I visited the historical museums in my city and took many pictures.',
          'Next month, I am going to start the A2 Elementary course and travel to London next year!'
        ],
        pronunciationDrills: [
          'Hello, my name is... and I am proud of my progress.',
          'Every day I practice English speaking with confidence.',
          'I completed all 48 lessons of the Beginner A1 course!'
        ]
      },
      writing: {
        taskDescription: '"My Life, My Journey, and My Future" mavzusida 10-12 gapdan iborat katta yakuniy insho (essay) yozing. Insho o\'tmish (Past Simple), hozirgi kun (Present Simple) va kelajak (be going to) zamonlarini to\'liq qamrab olishi lozim.',
        sentenceStarters: [
          'Hello, let me introduce myself.',
          'My name is... and I live in...',
          'Every day, I...',
          'In my free time, I enjoy...',
          'In the past, I...',
          'Last summer, I...',
          'In the future, I am going to...',
          'English helps me to...'
        ],
        modelResponse: 'Hello, let me introduce myself. My name is Rustam, and I live in Tashkent, Uzbekistan. I am twenty-two years old and I work at a technology company. Every day, I wake up at 7:00 AM, have breakfast, and take the metro to work. In my free time, I enjoy playing chess, riding my bicycle, and studying foreign languages. In the past, I could not speak English at all, but three months ago, I started this Beginner A1 course. Last weekend, I watched an entire English film with subtitles and understood the main plot! In the future, I am going to travel around Europe and work on international projects. Learning English has truly transformed my life!'
      },
      practice: [
        {
          id: 'p48-1',
          type: 'multiple-choice',
          instruction: 'To\'g\'ri zamon shaklini tanlang:',
          question: 'O\'tgan dam olish kuni haqida gapirganda qaysi shakl to\'g\'ri?',
          options: ['Last Sunday, I go to park.', 'Last Sunday, I went to the park.', 'Last Sunday, I will go to park.', 'Last Sunday, I am going to park.'],
          correctAnswer: 1,
          explanation: '"Last Sunday" o\'tgan zamon (Past Simple), shuning uchun "went" to\'g\'ri.'
        },
        {
          id: 'p48-2',
          type: 'fill-blank',
          instruction: 'Bo\'sh joyni to\'ldiring (kelajak rejasi):',
          sentence: 'Next year, I am _____ to study abroad in England.',
          correctAnswer: 'going',
          explanation: '"be going to" kelajakdagi niyat va rejalarni bildiradi.'
        },
        {
          id: 'p48-3',
          type: 'matching',
          instruction: 'Zamonlarni ularning signal so\'zlari bilan moslashtiring:',
          pairs: [
            { left: 'Present Simple', right: 'Every day, usually, always' },
            { left: 'Present Continuous', right: 'Now, right now, at the moment' },
            { left: 'Past Simple', right: 'Yesterday, last week, in 2020' },
            { left: 'Future (going to)', right: 'Tomorrow, next month, next year' }
          ]
        },
        {
          id: 'p48-4',
          type: 'sentence-building',
          instruction: 'Gap tuzing:',
          words: ['proud', 'am', 'I', 'English', 'my', 'of', 'progress.'],
          correctSentence: 'I am proud of my English progress.'
        },
        {
          id: 'p48-5',
          type: 'true-false',
          instruction: 'Fikr to\'g\'rimi?',
          statement: 'A1 bosqichi 12 ta modul va jami 48 ta ketma-ket tizimli darsdan iborat.',
          isTrue: true,
          explanation: 'Beginner A1 to\'liq 12 modul va 48 ta professional darsni o\'z ichiga oladi.'
        },
        {
          id: 'p48-6',
          type: 'correct-mistake',
          instruction: 'Gapdagi xatoni to\'g\'rilang:',
          incorrectSentence: 'I am live in Uzbekistan.',
          correctedSentence: 'I live in Uzbekistan.'
        },
        {
          id: 'p48-7',
          type: 'complete-dialogue',
          instruction: 'Muloqotni yakunlang:',
          dialogueSnippet: 'Examiner: Congratulations on finishing all 48 lessons of A1!\nStudent: _________',
          options: ['Thank you very much! I learned so much.', 'I don\'t know.', 'No food today.', 'Yesterday was rainy.'],
          correctAnswer: 0
        },
        {
          id: 'p48-8',
          type: 'multiple-choice',
          instruction: 'O\'zingizni tanishtirishda qaysi ibora ishlatiladi?',
          options: ['Let me introduce myself.', 'Where is my car?', 'Give me five dollars.', 'It was delicious.'],
          correctAnswer: 0
        },
        {
          id: 'p48-9',
          type: 'translation',
          instruction: 'Ingliz tiliga tarjima qiling:',
          sentenceUz: 'Mening maqsadim ingliz tilida ravon gapirishdir.',
          correctAnswer: 'My goal is to speak English fluently.'
        },
        {
          id: 'p48-10',
          type: 'drag-and-drop',
          instruction: 'Nutq bloklarini to\'g\'ri ketma-ketlikda joylashtiring:',
          items: ['Identity & Personal Info', 'Daily Routine & Work', 'Hobbies & Passions', 'Past Experience & Memories', 'Future Goals & Dreams'],
          correctOrder: ['Identity & Personal Info', 'Daily Routine & Work', 'Hobbies & Passions', 'Past Experience & Memories', 'Future Goals & Dreams']
        },
        {
          id: 'p48-11',
          type: 'fill-blank',
          instruction: 'Bo\'sh joyni to\'ldiring:',
          sentence: 'Practice makes _____!',
          correctAnswer: 'perfect',
          explanation: '"Practice makes perfect" - mashq mukammallikka yetaklaydi.'
        },
        {
          id: 'p48-12',
          type: 'multiple-choice',
          instruction: 'Ravonlik ingliz tilida qanday ataladi?',
          options: ['Fluency', 'Silence', 'Difficulty', 'Grammar test'],
          correctAnswer: 0
        },
        {
          id: 'p48-13',
          type: 'sentence-building',
          instruction: 'Gap tuzing:',
          words: ['speak', 'I', 'English', 'can', 'confidence.', 'with'],
          correctSentence: 'I can speak English with confidence.'
        },
        {
          id: 'p48-14',
          type: 'true-false',
          instruction: 'Haqiqatmi?',
          statement: 'Ingliz tilida gapirishda xato qilish tabiiy va bu o\'rganishning ajralmas qismidir.',
          isTrue: true,
          explanation: 'Xatolar orqali o\'rganish ravonlikka olib boruvchi eng tez yo\'ldir.'
        },
        {
          id: 'p48-15',
          type: 'word-ordering',
          instruction: 'So\'zlarni to\'g\'ri tartiblang:',
          jumbledText: 'changed / learning / my / has / life / English',
          correctAnswer: 'learning English has changed my life'
        }
      ],
      gamification: {
        xpReward: 300,
        badgeUnlocked: 'A1 Course Champion',
        streakBonus: 30
      },
      quiz: {
        title: 'Lesson 48 & Course Capstone Quiz',
        questions: [
          {
            question: '"Men o\'zimni tanishtirishga ijozat bering" qanday aytiladi?',
            options: ['Look at me now.', 'Let me introduce myself.', 'Where am I going?', 'Give me your name.'],
            correctAnswer: 1,
            explanation: '"Let me introduce myself" rasmiy va samimiy o\'zini tanishtirish iborasi.'
          },
          {
            question: '"Har kuni ertalab 7 da uyg\'onaman" - to\'g\'ri tarjima:',
            options: [
              'Every day I am wake up at 7.',
              'Every day I wake up at 7 AM.',
              'Every day I woke up at 7.',
              'Every day I will wake up at 7.'
            ],
            correctAnswer: 1,
            explanation: 'Doimiy odat Present Simple da "wake up" shaklida ifodalanadi.'
          },
          {
            question: '"O\'tgan yili men Samarqandga bordim" - to\'g\'ri tarjima:',
            options: [
              'Last year I go to Samarkand.',
              'Last year I went to Samarkand.',
              'Last year I have go to Samarkand.',
              'Last year I was go to Samarkand.'
            ],
            correctAnswer: 1,
            explanation: 'Go fe\'lining o\'tgan zamon shakli - "went".'
          },
          {
            question: '"Kelasi oyda men yangi kursni boshlamoqchiman" - to\'g\'ri tarjima:',
            options: [
              'Next month I am going to start a new course.',
              'Next month I started a new course.',
              'Next month I starting a new course.',
              'Next month I was starting.'
            ],
            correctAnswer: 0,
            explanation: 'Niyat va reja "be going to" bilan ifodalanadi.'
          },
          {
            question: '"Fluently" so\'zining ma\'nosi nima?',
            options: ['Sekin', 'Ravon, to\'xtalmasdan', 'Baland ovozda', 'Qo\'rquv bilan'],
            correctAnswer: 1,
            explanation: 'Fluently - ravon tarzda.'
          },
          {
            question: 'Suhbatda fikrni tabiiy boshlash uchun qaysi so\'z yordam beradi?',
            options: ['Well, ... / Actually, ...', 'Stop, ...', 'Never, ...', 'No, ...'],
            correctAnswer: 0,
            explanation: '"Well" va "Actually" diskurs belgilari sifatida suhbatni tabiiy qiladi.'
          },
          {
            question: 'Qaysi gapda xatolik BOR?',
            options: [
              'I have two sisters.',
              'She likes reading novels.',
              'I am live in New York.',
              'We played football yesterday.'
            ],
            correctAnswer: 2,
            explanation: '"I live in New York" bo\'lishi kerak, "am live" xato.'
          },
          {
            question: '"Achievement" so\'zining o\'zbekcha ma\'nosi:',
            options: ['Yutuq, muvaffaqiyat', 'Xato', 'Mashq', 'Imtihon qog\'ozi'],
            correctAnswer: 0,
            explanation: 'Achievement - yutuq, katta muvaffaqiyat.'
          },
          {
            question: 'O\'tgan zamon savolida qaysi yordamchi fe\'l ishlatiladi?',
            options: ['Do', 'Did', 'Does', 'Will'],
            correctAnswer: 1,
            explanation: 'Past Simple so\'rog\'i "Did" bilan yasaladi (Did you see?).'
          },
          {
            question: 'Beginner A1 darajasini to\'liq tamomlagan o\'quvchi qaysi darajaga o\'tadi?',
            options: ['Pre-Intermediate (B1)', 'Elementary (A2)', 'Advanced (C1)', 'Starter (Pre-A1)'],
            correctAnswer: 1,
            explanation: 'A1 dan keyingi pog\'ona - Elementary (A2) darajasidir.'
          }
        ]
      },
      homework: {
        instructionsUz: 'GRAND CAPSTONE FINAL HOMEWORK: O\'zingiz haqingizda 3 daqiqalik to\'liq inglizcha video yoki audio nutq yozing. Unda: 1) Shaxsiy ma\'lumotingiz, 2) Oila va do\'stlaringiz, 3) Bir kunlik odatiy tartibingiz, 4) Qiziqishlaringiz, 5) Eng esda qolarli o\'tmish xotirangiz, 6) Kelajakdagi katta maqsadingizni bayon qiling. Nutqingiz matnini ham to\'liq ilova qiling.',
        submissionType: 'text-and-audio',
        gradingCriteria: [
          'Nutqning to\'liqligi va barcha 6 ta blokning qamrab olinganligi (30%)',
          'Zamonlarning (Present, Past, Future) to\'g\'ri almashishi (35%)',
          'Talaffuz ravonligi, intonatsiya va ishonch (35%)'
        ]
      }
    }
  ],
  finalExam: {
    id: 'exam-mod-12',
    title: 'Beginner (A1) Course Final Capstone Examination',
    description: 'Barcha 12 modul va 48 ta darsni qamrab oluvchi rasmiy yakuniy sertifikat imtihoni. 15 ta sinov savolini kamida 80% natija bilan topshiring va A1 sertifikatiga ega bo\'ling!',
    passingScorePercentage: 80,
    questions: [
      {
        question: 'Present Simple: "She _____ to the gym three times a week."',
        options: ['go', 'goes', 'going', 'is go'],
        correctAnswer: 1,
        explanation: '3-shaxs birlikda (he/she/it) fe\'lga -s/-es qo\'shiladi: goes.'
      },
      {
        question: 'Verb To Be: "Where _____ you born?"',
        options: ['was', 'were', 'are', 'did'],
        correctAnswer: 1,
        explanation: '"You" olmoshi bilan o\'tgan zamonda "were" ishlatiladi.'
      },
      {
        question: 'Past Simple: "We _____ a wonderful movie at the cinema yesterday."',
        options: ['saw', 'see', 'seen', 'seeing'],
        correctAnswer: 0,
        explanation: 'See fe\'lining o\'tgan zamon shakli - "saw".'
      },
      {
        question: 'Articles: "I would like to eat _____ apple and _____ banana."',
        options: ['a / an', 'an / a', 'the / the', 'an / an'],
        correctAnswer: 1,
        explanation: 'Unli tovush oldidan "an" (an apple), undosh oldidan "a" (a banana).'
      },
      {
        question: 'Prepositions: "The train departs _____ 9:30 AM _____ Monday."',
        options: ['in / at', 'at / on', 'on / in', 'at / at'],
        correctAnswer: 1,
        explanation: 'Aniq vaqt oldidan "at" (at 9:30), hafta kunlari oldidan "on" (on Monday).'
      },
      {
        question: 'Food & Quantifiers: "We don\'t have _____ milk left in the fridge."',
        options: ['some', 'any', 'many', 'a few'],
        correctAnswer: 1,
        explanation: 'Inkor gaplarda va sanalmaydigan otlar bilan "any" ishlatiladi.'
      },
      {
        question: 'Restaurant: Ofitsiantdan hisob-kitobni xushmuomala so\'rash:',
        options: ['Give me the bill now!', 'Could we have the bill, please?', 'Pay money!', 'How much is food?'],
        correctAnswer: 1,
        explanation: '"Could we have the bill, please?" eng xushmuomala standart iboradir.'
      },
      {
        question: 'Airport: Samolyotga chiqish ruxsatnomasi nima deyiladi?',
        options: ['Driving card', 'Boarding pass', 'Passport receipt', 'Visa photo'],
        correctAnswer: 1,
        explanation: 'Boarding pass - samolyotga chiqish taloni.'
      },
      {
        question: 'Present Continuous: "Look! The children _____ in the garden right now."',
        options: ['play', 'played', 'are playing', 'is playing'],
        correctAnswer: 2,
        explanation: 'Children (ko\'plik) + are + verb-ing: "are playing".'
      },
      {
        question: 'Future Plans: "Next month, my family _____ buy a new house."',
        options: ['is going to', 'are going to', 'was going to', 'will to'],
        correctAnswer: 1,
        explanation: 'My family (oilamizdagilar) / they -> are going to buy.'
      },
      {
        question: 'Linking words: "I stayed in bed all day _____ I was ill."',
        options: ['so', 'because', 'but', 'and'],
        correctAnswer: 1,
        explanation: '"because" sababni bildiradi (chunki kasal edim).'
      },
      {
        question: 'Adverbs of Frequency: Qaysi gapda so\'z tartibi to\'g\'ri?',
        options: [
          'She drinks always coffee.',
          'Always she drinks coffee.',
          'She always drinks coffee.',
          'She drinks coffee always.'
        ],
        correctAnswer: 2,
        explanation: 'Chastota ravishlari (always, usually, often) asosiy fe\'ldan oldin keladi.'
      },
      {
        question: 'There is / There are: "_____ two bedrooms and a spacious balcony in our flat."',
        options: ['There is', 'There are', 'There was', 'There has'],
        correctAnswer: 1,
        explanation: 'Ko\'plikdagi otlar (two bedrooms) bilan "There are" ishlatiladi.'
      },
      {
        question: 'Directions: "Go straight on, and _____ the first turning on the left."',
        options: ['take', 'make', 'do', 'go'],
        correctAnswer: 0,
        explanation: '"Take the first turning" - birinchi burilishdan buring.'
      },
      {
        question: 'Possession: "Have got / Has got": "He _____ any brothers or sisters."',
        options: ['hasn\'t got', 'haven\'t got', 'doesn\'t have got', 'isn\'t got'],
        correctAnswer: 0,
        explanation: 'He bilan inkor shakl "hasn\'t got" bo\'ladi.'
      }
    ]
  }
};
