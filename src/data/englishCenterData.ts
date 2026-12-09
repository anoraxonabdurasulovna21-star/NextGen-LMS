import { 
  EnglishCourse, 
  EnglishLesson, 
  EnglishSubmission, 
  CourseJoinRequest,
  CEFRLevel 
} from '../types';
import { ALL_A1_MODULES } from './a1Modules';

export const CEFR_LEVELS_INFO: Record<CEFRLevel, {
  name: string;
  badge: string;
  color: string;
  bgLight: string;
  borderColor: string;
  description: string;
  targetSkills: string[];
  estimatedHours: number;
}> = {
  'A1': {
    name: 'Beginner (A1)',
    badge: 'A1 Noldan',
    color: 'text-emerald-400',
    bgLight: 'bg-emerald-500/10',
    borderColor: 'border-emerald-500/30',
    description: "Ingliz tilini mutlaqo boshidan o'rganuvchilar uchun: alfavit, salomlashish, asosiy so'zlar va kundalik iboralar.",
    targetSkills: ['Alfavit va fonetika', 'To Be fe\'li', 'Tanishtirish & Salomlashish', 'Oddiy savol-javoblar'],
    estimatedHours: 40
  },
  'A2': {
    name: 'Elementary (A2)',
    badge: 'A2 Boshlang\'ich',
    color: 'text-cyan-400',
    bgLight: 'bg-cyan-500/10',
    borderColor: 'border-cyan-500/30',
    description: "Kundalik suhbatlar, xaridlar, oila, sayohat va o'tgan zamondagi voqealarni erkin ifodalash.",
    targetSkills: ['Past Simple zamoni', 'Kundalik odatlar', 'Yo\'l so\'rash & Sayohat', 'Oddiy xatlar yozish'],
    estimatedHours: 60
  },
  'B1': {
    name: 'Pre-Intermediate (B1)',
    badge: 'B1 O\'rta-quyi',
    color: 'text-blue-400',
    bgLight: 'bg-blue-500/10',
    borderColor: 'border-blue-500/30',
    description: "Ish, ta'lim, qiziqishlar haqida suhbat qurish va shaxsiy fikrlarni asoslab bera olish.",
    targetSkills: ['Present Perfect & Tajriba', 'Modal fe\'llar', 'Rasmiy email yozish', 'Fikr bildirish'],
    estimatedHours: 80
  },
  'B1+': {
    name: 'Intermediate (B1+)',
    badge: 'B1+ O\'rta',
    color: 'text-indigo-400',
    bgLight: 'bg-indigo-500/10',
    borderColor: 'border-indigo-500/30',
    description: "Murakkabroq matnlarni tushunish, shart ergash gaplar va voqea-hodisalarni batafsil hikoya qilish.",
    targetSkills: ['Conditionals 1 & 2', 'Hikoya so\'zlash', 'Idiomalar & Phrasal Verbs', 'Munozara olib borish'],
    estimatedHours: 90
  },
  'B2': {
    name: 'Upper-Intermediate (B2)',
    badge: 'B2 Yuqori-o\'rta',
    color: 'text-violet-400',
    bgLight: 'bg-violet-500/10',
    borderColor: 'border-violet-500/30',
    description: "IELTS 6.0-6.5 darajasiga mos, ilmiy va kasbiy mavzularda ravon muloqot va insholar yozish.",
    targetSkills: ['Passive Voice & Inversion', 'Akademik insho (IELTS)', 'Listening & Speed reading', 'Ritorika va dalillar'],
    estimatedHours: 120
  },
  'C1': {
    name: 'Advanced (C1)',
    badge: 'C1 Professional',
    color: 'text-fuchsia-400',
    bgLight: 'bg-fuchsia-500/10',
    borderColor: 'border-fuchsia-500/30',
    description: "IELTS 7.5+ va CEFR C1: nozik ma'nolarni ilg'ash, professional taqdimotlar va mukammal so'z boyligi.",
    targetSkills: ['Murakkab uslubiyat', 'C1 darajadagi kolokatsiyalar', 'Tanqidiy fikrlash & Debat', 'Akademik maqolalar'],
    estimatedHours: 150
  }
};

// 13-Part Comprehensive English Lessons Seed
export const SAMPLE_ENGLISH_COURSES: EnglishCourse[] = [
  {
    id: 'eng-a1-starter',
    title: 'General English: Complete Beginner (A1)',
    description: "Ingliz tilini mutlaqo noldan boshlab o'rganuvchilar uchun 13 qismli to'liq tizimlashtirilgan o'quv kursi. Tovushlar, to be, so'z boyligi va birinchi erkin suhbatlar.",
    level: 'A1',
    coverImage: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&w=800&q=80',
    teacherId: 'teacher-marjona',
    teacherName: 'Marjona Abdurasulova',
    startDate: '2025-01-15',
    endDate: '2025-04-15',
    capacity: 35,
    enrolledCount: 24,
    durationWeeks: 16,
    lessonsCount: 48,
    courseCode: 'ENG-A1-1001',
    status: 'active',
    isEnglishCenter: true,
    createdAt: '2025-01-01T08:00:00Z',
    updatedAt: '2025-02-01T12:00:00Z',
    modules: [
      {
        id: 'mod-a1-1',
        order: 1,
        title: 'Module 1: First Steps & Greetings (Birinchi qadamlar)',
        description: 'Alfavit, salomlashish odoblari, "To Be" fe\'li va shaxsiy ma\'lumotlar berish.',
        lessons: [
          {
            id: 'les-a1-1',
            order: 1,
            level: 'A1',
            title: '1. Meeting People, The Alphabet & Verb "To Be"',
            objectives: [
              'Ingliz alfaviti va asosiy tovushlarni to\'g\'ri talaffuz qilish',
              'Rasmiy va norasmiy salomlashish usullarini o\'rganish',
              '"To Be" (am / is / are) fe\'lining hozirgi zamon shakllarini qo\'llash',
              'O\'zingiz haqingizda 4-5 ta oddiy gap tuzib tanishtirish'
            ],
            explanation: `Ingliz tilida har qanday gapda albatta EGA (Subject) va KESIM (Verb) bo'lishi shart. O'zbek tilida "Men talabaman" deb aytganimizda fe'l ko'rinmas bo'lsa-da, ingliz tilida "I student" deyish xato hisoblanadi. 

Bu yerda bog'lovchi fe'l sifatida **TO BE** (bo'lmoq) fe'li ishlatiladi:
- **I** bilan -> **am** (I am a student / I'm a student)
- **He, She, It** bilan -> **is** (She is a teacher / He's smart)
- **We, You, They** bilan -> **are** (They are friendly / We're ready)

Inkor shaklida "not" qo'shimchasi qo'shiladi: "I am not tired", "He is not late".
Savol tuzishda esa "am / is / are" egadan oldinga chiqadi: "Are you ready?", "Is she here?".`,
            examples: [
              {
                title: 'O\'zini tanishtirish',
                english: 'Hello! My name is Malika. I am 20 years old and I am from Samarkand.',
                uzbek: 'Salom! Mening ismim Malika. Men 20 yoshdaman va men Samarqanddanman.',
                note: '"am from" iborasi qayerdan ekanlikni bildiradi.'
              },
              {
                title: 'Kasbni aytish',
                english: 'David is a software engineer. He is very friendly.',
                uzbek: 'David dasturiy ta\'minot muhandisi. U juda samimiy.',
                note: 'Kasblar oldidan doim "a" yoki "an" noaniq artikli qo\'yiladi.'
              },
              {
                title: 'Savol va qisqa javob',
                english: 'Are you ready for the lesson? — Yes, I am!',
                uzbek: 'Darsga tayyormisiz? — Ha, tayyorman!',
                note: 'Qisqa javoblarda qisqartma (Yes, I\'m) ishlatilmaydi, to\'liq (Yes, I am) aytiladi.'
              }
            ],
            vocabulary: [
              {
                id: 'v1',
                word: 'Greet',
                phonetic: '/ɡriːt/',
                partOfSpeech: 'verb',
                meaningUz: 'Salomlashmoq, kutib olmoq',
                definitionEn: 'To say hello or welcome someone when you meet them.',
                exampleSentence: 'We greet our teacher politely every morning.'
              },
              {
                id: 'v2',
                word: 'Colleague',
                phonetic: '/ˈkɒliːɡ/',
                partOfSpeech: 'noun',
                meaningUz: 'Hamkasb, ish sherik',
                definitionEn: 'A person you work with in a profession or business.',
                exampleSentence: 'Aziz is my new colleague at the office.'
              },
              {
                id: 'v3',
                word: 'Introduce',
                phonetic: '/ˌɪntrəˈdjuːs/',
                partOfSpeech: 'verb',
                meaningUz: 'Tanishtirmoq',
                definitionEn: 'To tell someone another person\'s name when they meet.',
                exampleSentence: 'Let me introduce myself: my name is Jasur.'
              },
              {
                id: 'v4',
                word: 'Hometown',
                phonetic: '/ˈhəʊmtaʊn/',
                partOfSpeech: 'noun',
                meaningUz: 'Tug\'ilgan shahar/qishloq',
                definitionEn: 'The town or city where you were born and grew up.',
                exampleSentence: 'Tashkent is my beloved hometown.'
              },
              {
                id: 'v5',
                word: 'Pleased',
                phonetic: '/pliːzd/',
                partOfSpeech: 'adjective',
                meaningUz: 'Xursand, mamnun',
                definitionEn: 'Happy or satisfied about something.',
                exampleSentence: 'Pleased to meet you, Mr. Smith!'
              }
            ],
            grammarRules: [
              {
                rule: 'To Be — Hozirgi Zamon Qoidasi (Present Simple of To Be)',
                formula: 'Subject + am / is / are + Complement',
                explanationUz: 'Shaxs va narsaning kimligi, qayerdaligi, holati yoki xususiyatini ifodalashda qo\'llaniladi.',
                examples: [
                  { english: 'I am excited about this English course.', uzbek: 'Men ushbu ingliz tili kursidan juda hayajondaman.' },
                  { english: 'They are students from Tashkent University.', uzbek: 'Ular Toshkent Universiteti talabalari.' },
                  { english: 'Is English difficult? — No, it is easy with practice.', uzbek: 'Ingliz tili qiyinmi? — Yo\'q, mashq qilsa oson.' }
                ],
                commonMistakes: [
                  'Xato: I student. (To\'g\'ri: I am a student)',
                  'Xato: She are smart. (To\'g\'ri: She is smart)',
                  'Xato: He is doctor. (To\'g\'ri: He is a doctor — kasb oldidan "a" unutilmasin)'
                ]
              }
            ],
            interactiveExercises: [
              {
                id: 'ex1',
                type: 'multiple_choice',
                prompt: 'Choose the correct form: "Dilshod and Karim ___ eager to learn English."',
                options: ['am', 'is', 'are', 'be'],
                correctAnswer: 2,
                explanation: 'Dilshod and Karim — bu ko\'plikdagi ega (They), shuning uchun "are" tanlanadi.'
              },
              {
                id: 'ex2',
                type: 'fill_blank',
                prompt: 'Fill in the blank: "Excuse me, ___ you from Uzbekistan?" (am / is / are)',
                correctAnswer: 'are',
                explanation: '"You" olmoshi bilan doimo "are" ishlatiladi.'
              },
              {
                id: 'ex3',
                type: 'sentence_scramble',
                prompt: 'Put the words in the correct order to make a question:',
                words: ['Are', 'ready', 'you', 'for', 'class', '?'],
                correctAnswer: 'Are you ready for class ?',
                explanation: 'Savol gaplarda "Are" egadan (you) oldinda keladi.'
              },
              {
                id: 'ex4',
                type: 'translation',
                prompt: 'Ingliz tiliga tarjima qiling: "U mening yangi o\'qituvchim."',
                options: [
                  'He is my new teacher.',
                  'He my new teacher.',
                  'He are my new teacher.',
                  'Him is my new teacher.'
                ],
                correctAnswer: 0,
                explanation: '"He" uchinchi shaxs birlik, shuning uchun "He is my new teacher" to\'g\'ri.'
              }
            ],
            listeningActivity: {
              id: 'list-a1-1',
              title: 'Dialogue: First Day at the Language Academy',
              audioScript: [
                { speaker: 'Emma', text: 'Good morning! Welcome to the Language Academy. I am Emma.' },
                { speaker: 'Jasur', text: 'Good morning, Emma! I am Jasur. Pleased to meet you.' },
                { speaker: 'Emma', text: 'Pleased to meet you too, Jasur! Are you a new student in the A1 Beginner group?' },
                { speaker: 'Jasur', text: 'Yes, I am. Here is my course enrollment card.' },
                { speaker: 'Emma', text: 'Wonderful! Your classroom is Room 302, and your teacher is Mr. Akmal.' },
                { speaker: 'Jasur', text: 'Thank you so much! Have a great day.' }
              ],
              questions: [
                {
                  id: 'lq1',
                  question: 'Who is the receptionist welcoming the student?',
                  options: ['Malika', 'Emma', 'Sarah', 'Anna'],
                  correctIndex: 1,
                  explanation: 'Dialogda aytilishicha, kutib oluvchi xodim Emma.'
                },
                {
                  id: 'lq2',
                  question: 'Which classroom should Jasur go to?',
                  options: ['Room 101', 'Room 205', 'Room 302', 'Room 404'],
                  correctIndex: 2,
                  explanation: 'Emma: "Your classroom is Room 302".'
                }
              ]
            },
            readingActivity: {
              id: 'read-a1-1',
              title: 'Reading: Meeting People Around the World',
              level: 'A1',
              wordCount: 110,
              passage: `My name is Alex. I am twenty-two years old and I live in London. London is a big, exciting city with people from all over the world. Every morning, I meet my friends at a small cafe near my university. 

My friend Elena is from Spain. She is a graphic designer. She is very creative and speaks Spanish and English. Another friend, Taro, is from Japan. He is a programmer. We are all students at the international club. Learning languages connects people and makes the world feel like one big family.`,
              footnotes: [
                { term: 'exciting', definition: 'qiziqarli, hayajonli' },
                { term: 'connects', definition: 'bog\'laydi, birlashtiradi' }
              ],
              questions: [
                {
                  id: 'rq1',
                  question: 'Where does Alex live?',
                  options: ['In Madrid', 'In Tokyo', 'In London', 'In Tashkent'],
                  correctIndex: 2,
                  explanation: 'Matnda: "I live in London".'
                },
                {
                  id: 'rq2',
                  question: 'What is Elena\'s profession?',
                  options: ['Programmer', 'Graphic designer', 'Doctor', 'Teacher'],
                  correctIndex: 1,
                  explanation: 'Matnda: "She is a graphic designer".'
                }
              ]
            },
            writingTask: {
              id: 'w-a1-1',
              title: 'Self-Introduction Paragraph (50-80 words)',
              prompt: 'Write a short paragraph introducing yourself to your teacher and classmates. Include: your full name, age, hometown/city, occupation/studies, and why you want to learn English.',
              minWords: 40,
              maxWords: 100,
              rubric: {
                taskAchievement: 'O\'zi haqidagi barcha talab qilingan 5 ta ma\'lumotni kiritganligi',
                coherence: 'Gaplarning mantiqiy bog\'liqligi va ketma-ketligi',
                lexicalResource: 'A1 darajasiga mos so\'zlar (hometown, student, learn, etc.)',
                grammaticalAccuracy: '"To Be" fe\'li va to\'g\'ri artikllardan foydalanish'
              }
            },
            speakingTask: {
              id: 'sp-a1-1',
              topic: 'Introduce Yourself Aloud',
              prompt: 'Record or practice speaking: State your name, where you are from, what you do, and one hobby you enjoy. Speak clearly for 45-60 seconds.',
              prepTimeSeconds: 30,
              speakTimeSeconds: 60,
              criteria: [
                'Tovushlarni aniq talaffuz qilish (/iː/, /v/, /θ/)',
                'To Be shakllarini to\'g\'ri aytish (I am, My hobby is...)',
                'To\'xtalmasdan, tabiiy intonatsiya bilan gapirish'
              ],
              sampleAnswerText: 'Hello everyone! My name is Bekzod. I am 22 years old and I am from Bukhara, Uzbekistan. I am an IT student. In my free time, I like playing football and reading technology news. I am excited to learn English!'
            },
            homework: {
              id: 'hw-a1-1',
              title: 'A1 Homework 1: Daily Vocabulary & To Be Practice',
              instructions: 'Ushbu topshiriqda quyidagi vazifalarni bajaring:\n1. 5 ta yangi so\'zni lug\'at daftaringizga yozib, har biriga 1 tadan gap tuzing.\n2. Berilgan 5 ta gapdagi xatolarni to\'g\'rilab yozing.\n3. O\'zingiz haqingizda 50 so\'zlik tanishtiruv matnini kiriting va o\'qituvchiga yuboring.',
              dueDateOffsetDays: 3,
              tasks: [
                'Write 5 sentences using: greet, colleague, introduce, hometown, pleased',
                'Correct the mistakes in given sample sentences',
                'Submit your self-introduction paragraph for teacher review'
              ]
            },
            finalQuiz: {
              id: 'qz-a1-1',
              title: 'A1 Lesson 1 Final Mastery Quiz',
              passingScore: 75,
              questions: [
                {
                  id: 'fq1',
                  type: 'single',
                  prompt: 'Which sentence is grammatically correct?',
                  options: [
                    'She are very kind.',
                    'She is a very kind teacher.',
                    'She is very kind teacher.',
                    'Her is very kind.'
                  ],
                  correctAnswer: 1,
                  points: 25,
                  explanation: 'Birlikdagi sanaladigan ot (teacher) oldidan sifat bilan kelganda "a very kind teacher" bo\'ladi.'
                },
                {
                  id: 'fq2',
                  type: 'single',
                  prompt: 'Choose the correct question form:',
                  options: [
                    'You are from Uzbekistan?',
                    'Are you from Uzbekistan?',
                    'Is you from Uzbekistan?',
                    'Be you from Uzbekistan?'
                  ],
                  correctAnswer: 1,
                  points: 25,
                  explanation: 'Ingliz tilida umumiy so\'roq gaplarda "Are" egadan (you) oldinga chiqadi.'
                },
                {
                  id: 'fq3',
                  type: 'fill_blank',
                  prompt: 'Complete: "I ___ 19 years old." (am / is / are)',
                  correctAnswer: 'am',
                  points: 25,
                  explanation: 'Yosh aytganda "I am ... years old" shakli qo\'llaniladi.'
                },
                {
                  id: 'fq4',
                  type: 'single',
                  prompt: 'What does "Pleased to meet you" mean in Uzbek?',
                  options: [
                    'Kechirasiz, shoshyapman',
                    'Siz bilan tanishganimdan juda xursandman',
                    'Iltimos, yordam bering',
                    'Hayr, ko\'rishguncha'
                  ],
                  correctAnswer: 1,
                  points: 25,
                  explanation: '"Pleased to meet you" — tanishuv chog\'idagi xushmuomala ibora.'
                }
              ]
            }
          }
        ]
      }
    ]
  },
  {
    id: 'eng-a2-elementary',
    title: 'Elementary English: Everyday Communication (A2)',
    description: "Kundalik suhbatlar, o'tgan zamon (Past Simple), sayohatlar va do'konlardagi xaridlar haqida erkin muloqot qilish kursi.",
    level: 'A2',
    coverImage: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80',
    teacherId: 'teacher-marjona',
    teacherName: 'Marjona Abdurasulova',
    startDate: '2025-01-20',
    endDate: '2025-04-30',
    capacity: 30,
    enrolledCount: 28,
    durationWeeks: 14,
    lessonsCount: 18,
    courseCode: 'ENG-A2-2002',
    status: 'active',
    isEnglishCenter: true,
    createdAt: '2025-01-05T08:00:00Z',
    updatedAt: '2025-02-05T12:00:00Z',
    modules: [
      {
        id: 'mod-a2-1',
        order: 1,
        title: 'Module 1: Talking About the Past & Daily Memories',
        description: 'Past Simple zamoni, to\'g\'ri va noto\'g\'ri fe\'llar (Regular and Irregular verbs).',
        lessons: [
          {
            id: 'les-a2-1',
            order: 1,
            level: 'A2',
            title: '1. Past Simple: My Unforgettable Weekend',
            objectives: [
              'O\'tgan zamon (Past Simple) shakllarini to\'g\'ri yasash (-ed va irregular fe\'llar)',
              'Inkor (didn\'t) va so\'roq (Did you...?) gaplarni erkin qo\'llash',
              'O\'tgan dam olish kunlari haqida hikoya qilib berish'
            ],
            explanation: `Past Simple o'tmishda tugallangan, vaqti aniq bo'lgan ish-harakatlar uchun ishlatiladi (masalan: yesterday, last week, in 2020).

1. **To'g'ri fe'llar (Regular verbs):** fe'lga **-ed** qo'shiladi:
   - work -> worked, play -> played, visit -> visited.
2. **Noto'g'ri fe'llar (Irregular verbs):** fe'lning 2-shakli yodlanadi:
   - go -> went, see -> saw, buy -> bought, have -> had.
3. **Inkor shakli:** **did not (didn't) + fe'lning asil shakli (V1)**:
   - I didn't go to work yesterday. (DIQQAT: "didn't went" deyish katta xato!)
4. **So'roq shakli:** **Did + ega + V1...?**:
   - Did you enjoy your weekend? — Yes, I did.`,
            examples: [
              {
                title: 'O\'tgan hafta sayohati',
                english: 'Last Saturday, my family and I visited the historical monuments in Samarkand. We took amazing photos.',
                uzbek: 'O\'tgan shanba kuni oilam va men Samarqanddagi tarixiy obidalarni ziyorat qildik. Biz ajoyib suratlar oldik.',
                note: '"took" — "take" fe\'lining o\'tgan zamon shakli.'
              },
              {
                title: 'Inkor gap',
                english: 'I didn\'t buy the ticket online because the website was temporarily down.',
                uzbek: 'Men chiptani onlayn sotib olmadim, chunki sayt vaqtincha ishlamayotgan edi.',
                note: 'didn\'t dan keyin "buy" fe\'lining 1-shakli keladi.'
              }
            ],
            vocabulary: [
              {
                id: 'va2-1',
                word: 'Memorable',
                phonetic: '/ˈmemərəbl/',
                partOfSpeech: 'adjective',
                meaningUz: 'Esdalik, unutilmas',
                definitionEn: 'Worth remembering or easy to remember.',
                exampleSentence: 'Our holiday trip was truly memorable.'
              },
              {
                id: 'va2-2',
                word: 'Explore',
                phonetic: '/ɪkˈsplɔːr/',
                partOfSpeech: 'verb',
                meaningUz: 'Kashf qilmoq, aylanib ko\'rmoq',
                definitionEn: 'To travel to or around an area to learn about it.',
                exampleSentence: 'We explored the ancient streets of the old city.'
              },
              {
                id: 'va2-3',
                word: 'Delicious',
                phonetic: '/dɪˈlɪʃəs/',
                partOfSpeech: 'adjective',
                meaningUz: 'Juda mazali',
                definitionEn: 'Having a very pleasant taste or smell.',
                exampleSentence: 'The traditional pilaf we ate was delicious.'
              }
            ],
            grammarRules: [
              {
                rule: 'Past Simple: Affirmative, Negative & Question',
                formula: '(+) S + V2/ed | (-) S + didn\'t + V1 | (?) Did + S + V1?',
                explanationUz: 'O\'tgan zamonda vaqti aniq bo\'lgan harakatlar ifodalanadi.',
                examples: [
                  { english: 'She watched a great documentary yesterday.', uzbek: 'U kecha ajoyib hujjatli film ko\'rdi.' },
                  { english: 'Did you finish your homework last night?', uzbek: 'Kechasi uy vazifangizni tugatdingizmi?' }
                ],
                commonMistakes: [
                  'Xato: I didn\'t saw him. (To\'g\'ri: I didn\'t see him — didn\'t dan keyin V1 ishlatiladi)',
                  'Xato: Did she went? (To\'g\'ri: Did she go?)'
                ]
              }
            ],
            interactiveExercises: [
              {
                id: 'ex-a2-1',
                type: 'multiple_choice',
                prompt: 'Choose the correct past form: "Yesterday, Nodir ___ a new smartphone."',
                options: ['buy', 'bought', 'buyed', 'buying'],
                correctAnswer: 1,
                explanation: '"buy" fe\'lining o\'tgan zamon shakli "bought" bo\'ladi.'
              },
              {
                id: 'ex-a2-2',
                type: 'fill_blank',
                prompt: 'Complete: "They ___ not watch TV last night." (Write the auxiliary verb: did / do / does)',
                correctAnswer: 'did',
                explanation: 'O\'tgan zamondagi inkor uchun "did not" kerak.'
              }
            ],
            listeningActivity: {
              id: 'list-a2-1',
              title: 'Audio Story: An Unexpected Adventure in the Mountains',
              audioScript: [
                { speaker: 'Mark', text: 'Hi Sofia! How was your trip to Chimgan mountains last Sunday?' },
                { speaker: 'Sofia', text: 'Oh, it was fantastic! We woke up at 6 AM, packed our backpacks, and drove there.' },
                { speaker: 'Mark', text: 'Did it rain during your hike?' },
                { speaker: 'Sofia', text: 'No, luckily the weather was sunny and clear. We reached the waterfall and had lunch by the river.' }
              ],
              questions: [
                {
                  id: 'alq1',
                  question: 'What time did Sofia and her group wake up?',
                  options: ['At 6 AM', 'At 7 AM', 'At 8:30 AM', 'At noon'],
                  correctIndex: 0,
                  explanation: 'Sofia: "We woke up at 6 AM".'
                }
              ]
            },
            readingActivity: {
              id: 'read-a2-1',
              title: 'My First Time Travelling Abroad',
              level: 'A2',
              wordCount: 130,
              passage: `Last summer, I travelled abroad for the very first time. I flew from Tashkent to Istanbul. When I arrived at the airport, I felt both nervous and excited. 

The city was full of energy and history. I visited the Blue Mosque and took a boat tour along the Bosphorus Strait. The view of the city at sunset was breathtaking. I also tried Turkish tea and baklava at the Grand Bazaar. It was an experience that taught me a lot of independence and confidence.`,
              footnotes: [
                { term: 'breathtaking', definition: 'lol qoldiradigan darajada go\'zal' },
                { term: 'abroad', definition: 'chet elda / chet elga' }
              ],
              questions: [
                {
                  id: 'arq1',
                  question: 'Where did the author travel last summer?',
                  options: ['To London', 'To Istanbul', 'To Dubai', 'To Madrid'],
                  correctIndex: 1,
                  explanation: 'Matnda: "I flew from Tashkent to Istanbul".'
                }
              ]
            },
            writingTask: {
              id: 'w-a2-1',
              title: 'Paragraph: My Best Weekend Ever (60-90 words)',
              prompt: 'Write about a memorable weekend you spent recently. What did you do? Who did you go with? Why was it special? Use at least 4 past tense verbs.',
              minWords: 50,
              maxWords: 110,
              rubric: {
                taskAchievement: 'Dam olish kunidagi voqealarni aniq bayon qilish',
                coherence: 'Vaqt bog\'lovchilaridan (first, then, after that) foydalanish',
                lexicalResource: 'O\'rinli sifatlar va harakat fe\'llari',
                grammaticalAccuracy: 'Past Simple qoidalariga aniq rioya qilish'
              }
            },
            speakingTask: {
              id: 'sp-a2-1',
              topic: 'Talk About What You Did Yesterday',
              prompt: 'Speak for 1 minute describing your day yesterday from morning until evening. Use regular and irregular past verbs.',
              prepTimeSeconds: 30,
              speakTimeSeconds: 60,
              criteria: ['-ed qo\'shimchasini to\'g\'ri talaffuz qilish', 'did/didn\'t xatosiz qo\'llash', 'Ravon nutq'],
              sampleAnswerText: 'Yesterday was a busy day for me. I woke up at 7 o\'clock, ate a healthy breakfast, and attended my university lectures. In the afternoon, I met my classmates at the library. In the evening, I cooked dinner with my family and read a book before sleeping.'
            },
            homework: {
              id: 'hw-a2-1',
              title: 'A2 Homework: 10 Irregular Verbs in Action',
              instructions: '10 ta noto\'g\'ri fe\'lning 3 ta shaklini yodlang va ularning o\'tgan zamon shakli bilan 5 ta o\'z hayotingizdan gap yozing.',
              dueDateOffsetDays: 3,
              tasks: [
                'Learn 10 irregular verbs (go, see, buy, have, take, make, write, read, meet, speak)',
                'Write 5 true sentences about your past experiences',
                'Submit for teacher review'
              ]
            },
            finalQuiz: {
              id: 'qz-a2-1',
              title: 'A2 Past Simple Mastery Quiz',
              passingScore: 80,
              questions: [
                {
                  id: 'aqz1',
                  type: 'single',
                  prompt: 'Identify the sentence with an error:',
                  options: [
                    'We didn\'t see the movie.',
                    'Did you spoke to the manager?',
                    'She wrote a long letter.',
                    'They arrived on time.'
                  ],
                  correctAnswer: 1,
                  points: 50,
                  explanation: '"Did you spoke" xato, "Did you speak" bo\'lishi shart.'
                },
                {
                  id: 'aqz2',
                  type: 'fill_blank',
                  prompt: 'Write the past tense of "go":',
                  correctAnswer: 'went',
                  points: 50,
                  explanation: '"go" fe\'lining o\'tgan zamoni "went".'
                }
              ]
            }
          }
        ]
      }
    ]
  },
  {
    id: 'eng-b1-intermediate',
    title: 'Pre-Intermediate (B1): Career & Professional Growth',
    description: "Ish, muzokaralar, ta'lim, rezyume va Present Perfect zamoni orqali o'z tajribangizni professional tilda ifodalash.",
    level: 'B1',
    coverImage: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80',
    teacherId: 'teacher-marjona',
    teacherName: 'Marjona Abdurasulova',
    startDate: '2025-02-01',
    endDate: '2025-05-30',
    capacity: 25,
    enrolledCount: 22,
    durationWeeks: 16,
    lessonsCount: 20,
    courseCode: 'ENG-B1-3003',
    status: 'active',
    isEnglishCenter: true,
    createdAt: '2025-01-10T08:00:00Z',
    updatedAt: '2025-02-10T12:00:00Z',
    modules: [
      {
        id: 'mod-b1-1',
        order: 1,
        title: 'Module 1: Life Experience & Present Perfect',
        description: 'Have/has + V3, ever, never, already, yet va ish intervyusidagi savollar.',
        lessons: [
          {
            id: 'les-b1-1',
            order: 1,
            level: 'B1',
            title: '1. Present Perfect for Achievements and Experience',
            objectives: [
              'Present Perfect (have/has + V3) zamonining mohiyatini tushunish',
              'Past Simple bilan farqini ajrata bilish (vaqt aniqligi vs tajriba)',
              'Ish intervyusida yutuqlar haqida taqdimot qilish'
            ],
            explanation: `Present Perfect zamoni o'tmishda sodir bo'lgan, ammo natijasi yoki tajribasi HOZIRGI KUNDA ahamiyatli bo'lgan ish-harakatlar uchun ishlatiladi.

Formulasi: **Subject + have/has + Past Participle (V3)**
- I **have worked** on three international projects. (Mening tajribam bor)
- She **has already finished** the quarterly report. (Hisobot hozir tayyor)

**Past Simple va Present Perfect farqi:**
- Agar aniq vaqt ko'rsatilsa (yesterday, in 2022, last week) -> **Past Simple**: "I graduated in 2023."
- Agar vaqt ko'rsatilmasa, umumiy hayotiy tajriba nazarda tutilsa -> **Present Perfect**: "I have visited many countries."`,
            examples: [
              {
                title: 'Ish tajribasi',
                english: 'I have led multiple software engineering teams over the last four years.',
                uzbek: 'Men so\'nggi to\'rt yil ichida bir nechta dasturchilar jamoasiga rahbarlik qilganman.',
                note: '"have led" — Present Perfect.'
              }
            ],
            vocabulary: [
              {
                id: 'vb1-1',
                word: 'Accomplishment',
                phonetic: '/əˈkʌmplɪʃmənt/',
                partOfSpeech: 'noun',
                meaningUz: 'Yutuq, erishilgan natija',
                definitionEn: 'Something that has been achieved successfully.',
                exampleSentence: 'Completing the certification was a major accomplishment.'
              }
            ],
            grammarRules: [
              {
                rule: 'Present Perfect vs Past Simple',
                formula: 'Have/Has + V3 vs V2 (specific time)',
                explanationUz: 'Vaqt noma\'lum yoki hozirga bog\'liq bo\'lsa Present Perfect.',
                examples: [
                  { english: 'Have you ever travelled to London?', uzbek: 'Hech Londonga borganmisiz?' }
                ]
              }
            ],
            interactiveExercises: [
              {
                id: 'ex-b1-1',
                type: 'multiple_choice',
                prompt: 'Choose the correct tense: "I ___ three emails so far this morning."',
                options: ['wrote', 'have written', 'am writing', 'writes'],
                correctAnswer: 1,
                explanation: '"so far" iborasi Present Perfect bilan ishlatiladi.'
              }
            ],
            listeningActivity: {
              id: 'list-b1-1',
              title: 'Job Interview Dialogue: Talking About Experience',
              audioScript: [
                { speaker: 'Interviewer', text: 'Have you ever managed a remote team before?' },
                { speaker: 'Candidate', text: 'Yes, I have managed a remote team of five developers for two years.' }
              ],
              questions: [
                {
                  id: 'biq1',
                  question: 'Has the candidate managed a remote team before?',
                  options: ['No, never', 'Yes, for two years', 'Only for 1 month', 'Not mentioned'],
                  correctIndex: 1,
                  explanation: 'Nomzod: "Yes, I have managed a remote team of five developers for two years".'
                }
              ]
            },
            readingActivity: {
              id: 'read-b1-1',
              title: 'The Shift Towards Lifelong Learning',
              level: 'B1',
              wordCount: 160,
              passage: `Modern careers require continuous learning. In the past, earning a university degree was enough for a lifelong career. Today, technology evolves so rapidly that professionals must constantly update their skills. Many people have taken online courses, learned foreign languages, and adopted artificial intelligence tools to remain competitive in the global market. Those who embrace change have discovered greater career opportunities.`,
              footnotes: [
                { term: 'evolves', definition: 'rivojlanadi, o\'zgaradi' },
                { term: 'embrace', definition: 'quchoq ochib qabul qilmoq' }
              ],
              questions: [
                {
                  id: 'brq1',
                  question: 'Why must modern professionals update their skills constantly?',
                  options: [
                    'Because degrees are no longer valid',
                    'Because technology evolves rapidly',
                    'Because companies stopped hiring',
                    'Because working hours increased'
                  ],
                  correctIndex: 1,
                  explanation: 'Matnda: "technology evolves so rapidly that professionals must constantly update their skills".'
                }
              ]
            },
            writingTask: {
              id: 'w-b1-1',
              title: 'Professional Email to a Client (80-120 words)',
              prompt: 'Write a professional email updating a client on the status of a project. Mention what tasks you have already completed, what you are currently doing, and what you will deliver by Friday.',
              minWords: 70,
              maxWords: 140,
              rubric: {
                taskAchievement: 'Rasmiy email tuzilishi (Salomlashish, asosiy qism, xulosa)',
                coherence: 'Mantiqiy paragraflar va professional iboralar',
                lexicalResource: 'B1 biznes leksikasi (deliverable, update, deadline)',
                grammaticalAccuracy: 'Present Perfect va kelasi zamon uyg\'unligi'
              }
            },
            speakingTask: {
              id: 'sp-b1-1',
              topic: 'Tell Me About Your Biggest Achievement',
              prompt: 'Speak for 1.5 minutes about an accomplishment you are proud of. Explain the challenge, the action you took, and the final outcome.',
              prepTimeSeconds: 45,
              speakTimeSeconds: 90,
              criteria: ['Present Perfect to\'g\'ri qo\'llanishi', 'Strukturali hikoya (STAR metodi)', 'Isbotli misollar'],
              sampleAnswerText: 'One of my biggest achievements is completing a comprehensive certification in data science while maintaining a full-time job. I planned my schedule rigorously and studied for two hours every evening.'
            },
            homework: {
              id: 'hw-b1-1',
              title: 'B1 Homework: Professional Experience Statement',
              instructions: 'Rezyumeingiz (CV) uchun o\'zingizning 3 ta asosiy yutug\'ingizni Present Perfect zamonida yozib topshiring.',
              dueDateOffsetDays: 4,
              tasks: ['Draft 3 professional achievement bullet points', 'Review peer review samples', 'Submit to Ustoz Marjona']
            },
            finalQuiz: {
              id: 'qz-b1-1',
              title: 'B1 Experience & Tenses Quiz',
              passingScore: 80,
              questions: [
                {
                  id: 'bq1',
                  type: 'single',
                  prompt: 'Which is correct for an action that happened at an unspecified past time with current relevance?',
                  options: ['Present Perfect', 'Past Simple', 'Past Continuous', 'Future Perfect'],
                  correctAnswer: 0,
                  points: 100,
                  explanation: 'Present Perfect noma\'lum o\'tmish va hozirgi natija uchun xos.'
                }
              ]
            }
          }
        ]
      }
    ]
  },
  {
    id: 'eng-b1plus-intermediate-plus',
    title: 'Intermediate (B1+): Fluency, Conditionals & Storytelling',
    description: "Shart mayli (Conditionals), murakkab voqealarni ifodalash va erkin ravon munozara yuritish kursi.",
    level: 'B1+',
    coverImage: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=800&q=80',
    teacherId: 'teacher-marjona',
    teacherName: 'Marjona Abdurasulova',
    startDate: '2025-02-15',
    endDate: '2025-06-15',
    capacity: 25,
    enrolledCount: 20,
    durationWeeks: 16,
    lessonsCount: 20,
    courseCode: 'ENG-B1P-4004',
    status: 'active',
    isEnglishCenter: true,
    createdAt: '2025-01-12T08:00:00Z',
    updatedAt: '2025-02-12T12:00:00Z',
    modules: []
  },
  {
    id: 'eng-b2-upper',
    title: 'Upper-Intermediate (B2): Academic Mastery & IELTS 6.5+',
    description: "IELTS 6.5+ darajasi, murakkab grammatika, passiv nisbat, rasmiy taqdimotlar va akademik insho yozish.",
    level: 'B2',
    coverImage: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80',
    teacherId: 'teacher-marjona',
    teacherName: 'Marjona Abdurasulova',
    startDate: '2025-02-20',
    endDate: '2025-06-30',
    capacity: 20,
    enrolledCount: 19,
    durationWeeks: 18,
    lessonsCount: 24,
    courseCode: 'ENG-B2-5005',
    status: 'active',
    isEnglishCenter: true,
    createdAt: '2025-01-15T08:00:00Z',
    updatedAt: '2025-02-15T12:00:00Z',
    modules: []
  },
  {
    id: 'eng-c1-advanced',
    title: 'Advanced English (C1): Elite Fluency & Critical Rhetoric',
    description: "Mukammal so'z boyligi, ritorik san'at, nozik ma'nolarni tahlil qilish va professional darajadagi muloqot.",
    level: 'C1',
    coverImage: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=800&q=80',
    teacherId: 'teacher-marjona',
    teacherName: 'Marjona Abdurasulova',
    startDate: '2025-03-01',
    endDate: '2025-07-30',
    capacity: 15,
    enrolledCount: 12,
    durationWeeks: 20,
    lessonsCount: 24,
    courseCode: 'ENG-C1-6006',
    status: 'active',
    isEnglishCenter: true,
    createdAt: '2025-01-18T08:00:00Z',
    updatedAt: '2025-02-18T12:00:00Z',
    modules: []
  }
];

// Bind full 12 Modules & 48 Lessons curriculum to Beginner A1 Course
SAMPLE_ENGLISH_COURSES[0].modules = ALL_A1_MODULES;

// Initial Submissions for Teacher Review System (Requirement #8)
export const INITIAL_ENGLISH_SUBMISSIONS: EnglishSubmission[] = [
  {
    id: 'sub-eng-101',
    courseId: 'eng-a1-starter',
    courseTitle: 'General English: Complete Beginner (A1)',
    level: 'A1',
    lessonId: 'les-a1-1',
    lessonTitle: '1. Meeting People, The Alphabet & Verb "To Be"',
    studentId: 'student-malika',
    studentName: 'Malika Karimova',
    taskType: 'writing',
    title: 'Self-Introduction Paragraph (Homework #1)',
    studentAnswer: `Hello teacher! My name is Malika Karimova. I am 20 years old and I am student from Samarkand. I live with my parents in city. My father is doctor and my mother is a teacher. I like study English because it is very important for my future career. In my free time, I listen music and read books. Thank you!`,
    submittedAt: '2025-02-18T14:30:00Z',
    status: 'pending',
    maxScore: 100,
    corrections: [
      {
        id: 'c1',
        original: 'I am student',
        corrected: 'I am a student',
        explanation: 'Sanaladigan birlik otlar oldidan "a" artikli qo\'yiladi.'
      },
      {
        id: 'c2',
        original: 'My father is doctor',
        corrected: 'My father is a doctor',
        explanation: 'Kasblar oldidan doim "a" yoki "an" ishlatiladi.'
      },
      {
        id: 'c3',
        original: 'I listen music',
        corrected: 'I listen to music',
        explanation: '"listen" fe\'lidan keyin doim "to" predlogi keladi.'
      }
    ],
    highlightedAnswers: [
      'My name is Malika Karimova.',
      'I am 20 years old',
      'because it is very important for my future career'
    ]
  },
  {
    id: 'sub-eng-102',
    courseId: 'eng-a2-elementary',
    courseTitle: 'Elementary English: Everyday Communication (A2)',
    level: 'A2',
    lessonId: 'les-a2-1',
    lessonTitle: '1. Past Simple: My Unforgettable Weekend',
    studentId: 'student-jasur',
    studentName: 'Jasur Aliyev',
    taskType: 'speaking',
    title: 'Audio Speech: Talking About Yesterday',
    studentAnswer: `Yesterday was very busy day. I wake up at 7 o'clock and I didn't had breakfast because I was late. I went to the university by bus. We studied two lessons. In the afternoon, I met my friend and we drinked coffee together. We talked about our weekend plans. I arrived home at 8 PM and I slept very well.`,
    submittedAt: '2025-02-18T16:15:00Z',
    status: 'needs_revision',
    score: 65,
    maxScore: 100,
    corrections: [
      {
        id: 'jc1',
        original: 'I wake up at 7',
        corrected: 'I woke up at 7',
        explanation: 'O\'tgan zamonda "wake" fe\'lining shakli "woke" bo\'ladi.'
      },
      {
        id: 'jc2',
        original: 'I didn\'t had breakfast',
        corrected: 'I didn\'t have breakfast',
        explanation: '"didn\'t" dan keyin fe\'lning 1-shakli (have) kelishi shart!'
      },
      {
        id: 'jc3',
        original: 'we drinked coffee',
        corrected: 'we drank coffee',
        explanation: '"drink" noto\'g\'ri fe\'l, uning o\'tgan zamoni "drank" bo\'ladi.'
      }
    ],
    teacherFeedback: `Salom Jasur! Hikoyangiz mazmun jihatidan juda yaxshi va tushunarli. Lekin Past Simple qoidalarida 3 ta jiddiy xatoga yo'l qo'ydingiz: "didn't have" o'rniga "didn't had", "woke up" va "drank". Iltimos, ushbu xatolarni to'g'rilab, qayta yozma yoki ovozli shaklda yuboring. Siz buni uddalaysiz!`,
    gradedAt: '2025-02-18T17:00:00Z',
    gradedBy: 'Marjona Abdurasulova',
    needsRedo: true
  },
  {
    id: 'sub-eng-103',
    courseId: 'eng-b1-intermediate',
    courseTitle: 'Pre-Intermediate (B1): Career & Professional Growth',
    level: 'B1',
    lessonId: 'les-b1-1',
    lessonTitle: '1. Present Perfect for Achievements and Experience',
    studentId: 'student-dilshod',
    studentName: 'Dilshodbek Tursunov',
    taskType: 'writing',
    title: 'Professional Email to a Client',
    studentAnswer: `Dear Mr. Anderson,

I am writing to provide you with a weekly progress update on the E-Commerce platform development project. 

Over the past week, our team has successfully implemented the user authentication module and completed the database migration. In addition, we have already tested the payment gateway with sandbox credentials, and all transactions have passed without issues.

Currently, we are finalizing the responsive design for mobile devices. We will deliver the staging build by this Friday afternoon for your review.

Please let me know if you have any questions.

Best regards,
Dilshodbek Tursunov
Lead Project Coordinator`,
    submittedAt: '2025-02-17T11:00:00Z',
    status: 'graded',
    score: 96,
    maxScore: 100,
    corrections: [],
    teacherFeedback: `Ajoyib ish, Dilshodbek! Emailingiz haqiqiy xalqaro professional standartlarga to'liq javob beradi. Present Perfect zamonidan o'z o'rnida foydalanilgan ("has successfully implemented", "have already tested"), rasmiy murojaat va yakuniy xulosa mukammal. Davom eting!`,
    gradedAt: '2025-02-17T14:20:00Z',
    gradedBy: 'Marjona Abdurasulova'
  },
  {
    id: 'sub-eng-104',
    courseId: 'eng-a1-starter',
    courseTitle: 'General English: Complete Beginner (A1)',
    level: 'A1',
    lessonId: 'les-a1-1',
    lessonTitle: '1. Meeting People, The Alphabet & Verb "To Be"',
    studentId: 'student-anora',
    studentName: 'Anora Abdurasulovna',
    taskType: 'grammar',
    title: 'To Be Verb Sentence Transformation',
    studentAnswer: `1. They are enthusiastic students.
2. Is she your English teacher?
3. We are not late for the lecture.
4. London is a fascinating and diverse city.
5. Are you ready to begin your journey?`,
    submittedAt: '2025-02-19T09:10:00Z',
    status: 'graded',
    score: 100,
    maxScore: 100,
    corrections: [],
    teacherFeedback: `Mukammal natija, Anora! Barcha gaplar xatosiz tuzilgan, tinish belgilari va katta-kichik harflar qoidasiga 100% rioya qilingan. 100/100 ball!`,
    gradedAt: '2025-02-19T10:00:00Z',
    gradedBy: 'Marjona Abdurasulova'
  }
];

// Initial Course Join Requests (Student Invitation System #4)
export const INITIAL_COURSE_REQUESTS: CourseJoinRequest[] = [
  {
    id: 'req-1',
    courseId: 'eng-a1-starter',
    courseTitle: 'General English: Complete Beginner (A1)',
    courseCode: 'ENG-A1-1001',
    teacherId: 'teacher-marjona',
    studentId: 'student-nodir',
    studentName: 'Nodirbek Zokirov',
    studentEmail: 'nodir.zokirov@gmail.com',
    status: 'pending',
    method: 'code',
    requestedAt: '2025-02-18T10:15:00Z'
  },
  {
    id: 'req-2',
    courseId: 'eng-a1-starter',
    courseTitle: 'General English: Complete Beginner (A1)',
    courseCode: 'ENG-A1-1001',
    teacherId: 'teacher-marjona',
    studentId: 'student-zarnigor',
    studentName: 'Zarnigor Murodova',
    studentEmail: 'zarnigor.m@gmail.com',
    status: 'pending',
    method: 'link',
    requestedAt: '2025-02-18T11:40:00Z'
  },
  {
    id: 'req-3',
    courseId: 'eng-a2-elementary',
    courseTitle: 'Elementary English: Everyday Communication (A2)',
    courseCode: 'ENG-A2-2002',
    teacherId: 'teacher-marjona',
    studentId: 'student-bekzod',
    studentName: 'Bekzod Rahimov',
    studentEmail: 'bekzod.r@gmail.com',
    status: 'approved',
    method: 'catalog',
    requestedAt: '2025-02-16T08:20:00Z',
    reviewedAt: '2025-02-16T09:00:00Z'
  }
];
