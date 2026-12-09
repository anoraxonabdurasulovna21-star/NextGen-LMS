import { Course, Module, Lesson } from '../types';
import {
  INITIAL_KOREAN_COURSE,
  INITIAL_KOREAN_TESTS,
  INITIAL_KOREAN_ASSIGNMENTS
} from './koreanCourse';

export const INITIAL_COURSES: Course[] = [
  INITIAL_KOREAN_COURSE,
  {
    id: 'course-python-pro',
    title: 'Python bilan Dasturlash Asoslaridan Mutaxassislikkacha',
    description: 'Python tilini noldan o\'rganing: ma\'lumot turlari, algoritmlar, funksiyalar, OOP, fayllar bilan ishlash va real loyihalar yaratish.',
    category: 'programming',
    level: 'beginner',
    teacherId: 'teacher-anoraxon',
    teacherName: 'Anoraxon Abdurasulovna',
    published: true,
    enrolledCount: 42,
    coverImage: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&auto=format&fit=crop&q=60',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    modules: [
      {
        id: 'mod-1',
        title: '1-Modul: Python bilan tanishuv va O\'zgaruvchilar',
        order: 1,
        description: 'Python sintaksisi, o\'rnatish, o\'zgaruvchilar, ma\'lumot turlari va print funksiyasi.',
        lessons: [
          {
            id: 'les-py-1',
            title: '1-Dars: Python asoslari va Birinchi Dastur',
            order: 1,
            durationMinutes: 30,
            goals: [
              'Python muhitini tushunish va dastur ishga tushirish',
              'print() va input() funksiyalaridan foydalanish',
              'O\'zgaruvchilar va asosiy ma\'lumot turlarini (str, int, float, bool) farqlash'
            ],
            theory: `Python – o'qilishi oson, qudratli va dunyodagi eng ommabop dinamik dasturlash tili. U veb-ishlanmalar, sun'iy intellekt, ma'lumotlar tahlili va avtomatlashtirishda keng qo'llaniladi. Python kodlari interpretatsiya qilinadi, ya'ni qatorma-qator o'qilib bajariladi.

Dasturda ma'lumotlarni saqlash uchun o'zgaruvchilardan foydalanamiz. Pythonda o'zgaruvchini e'lon qilish uchun unga shunchaki nom va qiymat beriladi (masalan: ism = "Ali").`,
            concepts: [
              { term: 'O\'zgaruvchi (Variable)', definition: 'Xotirada ma\'lumotni saqlash uchun ajratilgan nomlangan katakcha.' },
              { term: 'Ma\'lumot turi (Data Type)', definition: 'Qiymatning qaysi turga mansubligi (matn, butun son, o\'nlik son, mantiqiy).' },
              { term: 'Interpretator', definition: 'Dastur kodini mashina tiliga tarjima qilib birma-bir bajaruvchi maxsus dastur.' }
            ],
            stepByStep: [
              '1-Qadam: Dastur faylini yarating (main.py)',
              '2-Qadam: O\'zgaruvchilarni e\'lon qiling: ism = "Anora", yosh = 24',
              '3-Qadam: Ekranga natijani chop eting: print(f"Salom, {ism}!")',
              '4-Qadam: Terminalda dasturni ishga tushiring: python main.py'
            ],
            examples: [
              {
                title: '1-Misol: Foydalanuvchi bilan muloqot',
                scenario: 'Foydalanuvchining ismini so\'rab, unga iliq xush kelibsiz xabari berish.',
                solution: 'input() orqali ismni olib, f-string orqali ekranga chiqaramiz.',
                codeOrFormula: 'ism = input("Ismingiz nima? ")\nprint(f"NextGen LMS ga xush kelibsiz, {ism}!")'
              },
              {
                title: '2-Misol: Yoshni hisoblash kalkulyatori',
                scenario: 'Tug\'ilgan yilni kiritganda joriy yoshni hisoblab chiqarish.',
                solution: 'Kiritilgan matnli qiymatni int() ga o\'girib, 2026 dan ayiramiz.',
                codeOrFormula: 'tugilgan_yil = int(input("Tug\'ilgan yilingiz: "))\nyosh = 2026 - tugilgan_yil\nprint(f"Siz {yosh} yoshdasiz.")'
              },
              {
                title: '3-Misol: Mahsulot narxini hisoblash (Do\'kon amaliyoti)',
                scenario: 'Do\'konda xarid qilingan mahsulot soni va donasining narxidan umumiy summani topish.',
                solution: 'Ko\'paytirish amalini qo\'llaymiz: jami = narx * miqdor',
                codeOrFormula: 'narx = 15000\nmiqdor = 4\njami = narx * miqdor\nprint(f"Jami to\'lov: {jami} so\'m")'
              }
            ],
            practicalExercises: [
              'Foydalanuvchidan to\'g\'ri to\'rtburchakning eni va bo\'yini so\'rang va yuzini hisoblang.',
              'Foydalanuvchidan sevimli kitobi va muallifini olib, chiroyli jumla tuzing.',
              'Haroratni Selsiydan Farengeytga o\'tkazuvchi mini formula yozing: F = C * 1.8 + 32.'
            ],
            keyTakeaways: [
              'Python kodlari yuqoridan pastga qarab tartib bilan o\'qiladi.',
              'input() doim matn (str) qaytaradi, raqamlar bilan hisoblash uchun int() yoki float() qilish shart.',
              'f-string (f"Salom {ism}") o\'zgaruvchilarni matnga joylashning eng qulay usulidir.'
            ],
            completionCriteria: 'Dars testidan kamida 80% natija to\'plash va amaliy topshiriq kodini yuborish.',
            quizId: 'quiz-py-1',
            gameType: 'code-assembler',
            assignmentId: 'assign-py-1'
          },
          {
            id: 'les-py-2',
            title: '2-Dars: Shart operatorlari (if, elif, else)',
            order: 2,
            durationMinutes: 35,
            goals: [
              'Shartli mantiq va taqqoslash operatorlarini (==, !=, >, <, >=, <=) o\'zlashtirish',
              'Murakkab shartlar uchun and, or, not mantiqiy bog\'lovchilarni qo\'llash',
              'O\'quvchi bahosini avtomatik aniqlovchi dastur yoza olish'
            ],
            theory: `Dasturlashda eng muhim narsa bu tanlov qilish qobiliyatidir. Har bir dastur turli vaziyatlarda turlicha qaror qabul qilishi kerak. Pythonda bu if-elif-else operatorlari orqali amalga oshiriladi.

Belgilangan shart rost (True) bo'lsa, tegishli blokdagi kod bajariladi, aks holda keyingi shart tekshiriladi.`,
            concepts: [
              { term: 'Mantiqiy ifoda (Boolean)', definition: 'Faqat True (rost) yoki False (yolg\'on) qiymat oluvchi holat.' },
              { term: 'Indentatsiya (Bo\'sh joy)', definition: 'Pythonda bloklarni ajratish uchun 4 ta probel (yoki Tab) qat\'iy talab etiladi.' }
            ],
            stepByStep: [
              '1-Qadam: Tekshiriladigan qiymatni o\'zgaruvchiga oling',
              '2-Qadam: "if shart:" deb yozib, 4 bo\'sh joy tashlab bajariladigan kodni yozing',
              '3-Qadam: Qo\'shimcha variantlar uchun "elif shart:" dan foydalaning',
              '4-Qadam: Hech qaysi shart bajarilmaganda "else:" blokini qo\'ying'
            ],
            examples: [
              {
                title: '1-Misol: Kirish huquqini tekshirish',
                scenario: 'Saytga kirish uchun yosh 18 dan katta yoki tengligini tekshirish.',
                solution: 'if yosh >= 18 shartini qo\'llaymiz.',
                codeOrFormula: 'yosh = int(input("Yoshingiz: "))\nif yosh >= 18:\n    print("Kirishga ruxsat berildi!")\nelse:\n    print("Kechirasiz, yoshingiz yetarli emas.")'
              },
              {
                title: '2-Misol: Baholash tizimi (LMS baholash mezonlari)',
                scenario: 'O\'quvchi to\'plagan balliga qarab bahoni belgilash (86-100: A\'lo, 71-85: Yaxshi, 56-70: Qoniqarli).',
                solution: 'elif ketma-ketligidan foydalanamiz.',
                codeOrFormula: 'ball = 88\nif ball >= 86:\n    print("Baho: A\'lo (5)")\nelif ball >= 71:\n    print("Baho: Yaxshi (4)")\nelif ball >= 56:\n    print("Baho: Qoniqarli (3)")\nelse:\n    print("Qayta topshirish talab etiladi.")'
              },
              {
                title: '3-Misol: Juft yoki toq sonni aniqlash',
                scenario: 'Foydalanuvchi kiritgan son juft yoki toqligini aniqlash.',
                solution: 'Qoldiqli bo\'lish operatoridan (%) foydalanamiz: son % 2 == 0 bo\'lsa juft.',
                codeOrFormula: 'son = int(input("Son kiriting: "))\nif son % 2 == 0:\n    print(f"{son} - juft son")\nelse:\n    print(f"{son} - toq son")'
              }
            ],
            practicalExercises: [
              'Foydalanuvchining login va parolini tekshiruvchi autentifikatsiya mantiqini yozing.',
              'Kiritilgan 3 ta sonning eng kattasini topuvchi dastur tuzing.',
              'Do\'konda xarid summasi 100 000 so\'mdan oshsa 10% chegirma beruvchi dastur yozing.'
            ],
            keyTakeaways: [
              'Pythonda sintaktik bloklar faqat bo\'sh joylar (indentation) orqali boshqariladi.',
              'and amali barcha shartlar to\'g\'ri bo\'lgandagina True qaytaradi.',
              'or amali kamida bitta shart to\'g\'ri bo\'lsa True qaytaradi.'
            ],
            completionCriteria: 'Shart operatorlari bo\'yicha viktorinani yakunlash va toq/juft dasturini sinab ko\'rish.',
            quizId: 'quiz-py-2',
            gameType: 'speed-quiz'
          }
        ]
      },
      {
        id: 'mod-2',
        title: '2-Modul: Sikllar (for, while) va Ro\'yxatlar (Lists)',
        order: 2,
        description: 'Takrorlanuvchi jarayonlar, massivlar bilan ishlash va ma\'lumotlar to\'plami ustida amallar.',
        lessons: [
          {
            id: 'les-py-3',
            title: '3-Dars: Ro\'yxatlar bilan ishlash (Python Lists)',
            order: 1,
            durationMinutes: 40,
            goals: ['Ro\'yxat yaratish va elementlarga indeks orqali murojaat qilish', 'append(), remove(), pop() metodlarini bilish', 'Ro\'yxat bo\'ylab for sikli yordamida o\'tish'],
            theory: 'Ro\'yxat (List) – tartiblangan va o\'zgartirilishi mumkin bo\'lgan ma\'lumotlar to\'plami. Bir ro\'yxat ichida bir nechta qiymat saqlash mumkin.',
            concepts: [
              { term: 'Indeks', definition: 'Elementning ro\'yxatdagi o\'rni, 0 dan boshlab sanaladi.' },
              { term: 'Mutabilitet', definition: 'Ro\'yxat tarkibidagi qiymatlarni o\'zgartirish, yangi element qo\'shish yoki o\'chirish mumkinligi.' }
            ],
            stepByStep: ['1-Qadam: mevalar = ["olma", "anor", "behi"]', '2-Qadam: mevalar.append("uzum")', '3-Qadam: print(mevalar[0])'],
            examples: [
              {
                title: '1-Misol: O\'quvchilar ro\'yxati',
                scenario: 'Guruhdagi barcha o\'quvchilar ismini ekranga birma-bir chiqarish.',
                solution: 'for siklidan foydalanamiz.',
                codeOrFormula: 'oquvchilar = ["Ali", "Vali", "Anora", "Malika"]\nfor ism in oquvchilar:\n    print(f"O\'quvchi: {ism}")'
              },
              {
                title: '2-Misol: Eng yuqori ballni topish',
                scenario: 'Olingan ballar orasidan maksimal ballni aniqlash.',
                solution: 'max() va sum() funksiyalaridan foydalanish.',
                codeOrFormula: 'ballar = [78, 92, 65, 88, 99, 84]\nprint("Maksimal ball:", max(ballar))\nprint("O\'rtacha ball:", sum(ballar) / len(ballar))'
              },
              {
                title: '3-Misol: Faol talabalar filtri',
                scenario: 'Balli 80 dan yuqori bo\'lgan a\'lochi talabalarni alohida ro\'yxatga ajratish.',
                solution: 'Yangi bo\'sh ro\'yxat yaratib, shart asosida append qilamiz.',
                codeOrFormula: 'natijalar = [95, 60, 85, 72, 91]\na\'lochilar = []\nfor b in natijalar:\n    if b >= 80:\n        a\'lochilar.append(b)\nprint("A\'lochilar:", a\'lochilar)'
              }
            ],
            practicalExercises: ['5 ta sevimli filmingiz ro\'yxatini tuzing va alifbo bo\'yicha saralang.', 'Sonlar ro\'yxatidan faqat juftlarini chiqaruvchi kod yozing.'],
            keyTakeaways: ['Indekslash 0 dan boshlanadi.', 'len() ro\'yxat uzunligini aniqlaydi.'],
            completionCriteria: 'Ro\'yxatlar amaliy mashg\'ulotini yakunlash.'
          }
        ]
      }
    ]
  },
  {
    id: 'course-react-fullstack',
    title: 'Zamonaviy Web Dasturlash: React va Full-Stack',
    description: 'HTML5, Tailwind CSS, TypeScript, React 19 va server backend bilan zamonaviy veb-ilovalarni noldan yaratish.',
    category: 'web-development',
    level: 'intermediate',
    teacherId: 'teacher-anoraxon',
    teacherName: 'Anoraxon Abdurasulovna',
    published: true,
    enrolledCount: 38,
    coverImage: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&auto=format&fit=crop&q=60',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    modules: [
      {
        id: 'mod-react-1',
        title: '1-Modul: React Komponentlar va JSX Asoslari',
        order: 1,
        description: 'React arxitekturasi, Virtual DOM, deklarativ UI va funksional komponentlar.',
        lessons: [
          {
            id: 'les-react-1',
            title: '1-Dars: React Komponentlar va Props Tushunchasi',
            order: 1,
            durationMinutes: 35,
            goals: ['React funksional komponentlarini yaratish', 'Props orqali ota komponentdan bola komponentga ma\'lumot uzatish', 'TypeScript interfeysi yordamida props turlarini tekshirish'],
            theory: `React – zamonaviy foydalanuvchi interfeyslarini (UI) yaratish uchun eng kuchli JavaScript kutubxonasidir. React'ning asosiy kuchi komponentli yondashuvidadir. Katta veb-sahifa kichik, qayta ishlatiluvchi va mustaqil bloklarga (komponentlarga) bo'linadi.

Props (xususiyatlar) orqali ota komponent o'z bolalariga ma'lumot uzatadi, xuddi HTML teglari atributlar olgani kabi.`,
            concepts: [
              { term: 'Komponent (Component)', definition: 'O\'z HTML (JSX), logikasi va uslubini bitta joyda birlashtiruvchi mustaqil UI bloki.' },
              { term: 'Props (Properties)', definition: 'Komponentga tashqaridan beriladigan o\'zgarmas (read-only) parametrlar.' }
            ],
            stepByStep: [
              '1-Qadam: Yangi komponent faylini yarating (CourseCard.tsx)',
              '2-Qadam: Props interfeysini e\'lon qiling (title: string, duration: number)',
              '3-Qadam: Komponentni funksiya sifatida yozib JSX qaytaring',
              '4-Qadam: Asosiy sahifada komponentni chaqiring va props bering'
            ],
            examples: [
              {
                title: '1-Misol: O\'quvchi profili kartochkasi',
                scenario: 'Talabaning ismi va yo\'nalishini ko\'rsatuvchi qayta ishlatiluvchi kartochka.',
                solution: 'Funksional komponent orqali propslarni qabul qilamiz.',
                codeOrFormula: 'interface StudentCardProps {\n  name: string;\n  role: string;\n}\nexport function StudentCard({ name, role }: StudentCardProps) {\n  return (\n    <div className="p-4 bg-slate-800 rounded-xl border border-slate-700">\n      <h3 className="font-bold text-white">{name}</h3>\n      <p className="text-cyan-400 text-sm">{role}</p>\n    </div>\n  );\n}'
              },
              {
                title: '2-Misol: Interaktiv Tugma (Button)',
                scenario: 'Turli rang va matnlarga moslashuvchi yagona tugma komponenti.',
                solution: 'variant va onClick parametrlarini qo\'shamiz.',
                codeOrFormula: 'export function Button({ label, onClick }: { label: string; onClick: () => void }) {\n  return (\n    <button onClick={onClick} className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg">\n      {label}\n    </button>\n  );\n}'
              },
              {
                title: '3-Misol: Kurslar ro\'yxatini map() orqali chiqarish',
                scenario: 'Massivdagi 10 ta kursni ekranga chiroyli qator qilib joylashtirish.',
                solution: 'courses.map() usulida har bir elementga unikal key beramiz.',
                codeOrFormula: '{courses.map(course => (\n  <CourseCard key={course.id} title={course.title} duration={course.duration} />\n))}'
              }
            ],
            practicalExercises: ['Statistika ko\'rsatkichlarini ifodalovchi StatCard komponentini yarating.', 'Badge (yorliq) komponenti yasab, unga status qiymatlarini uzating.'],
            keyTakeaways: ['Komponent nomi doim Katta harf bilan boshlanishi shart.', 'Propslarni komponent ichida to\'g\'ridan-to\'g\'ri o\'zgartirib bo\'lmaydi.'],
            completionCriteria: 'Props va JSX mashg\'ulotidan o\'tish.'
          }
        ]
      }
    ]
  },
  {
    id: 'course-english-mastery',
    title: 'General English & IELTS: Noldan Erkin So\'zlashuvgacha',
    description: 'Ingliz tili grammatikasi, kundalik suhbat iboralari, so\'z boyligi, tinglab tushunish va imtihonlarga tayyorgarlik.',
    category: 'english',
    level: 'beginner',
    teacherId: 'teacher-anoraxon',
    teacherName: 'Anoraxon Abdurasulovna',
    published: true,
    enrolledCount: 65,
    coverImage: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=800&auto=format&fit=crop&q=60',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    modules: [
      {
        id: 'mod-eng-1',
        title: '1-Modul: To Be fe\'li, O\'zini tanishtirish va Present Simple',
        order: 1,
        description: 'Ingliz tilidagi eng muhim grammatik poydevor va rasmiy/norasmiy tanishuv.',
        lessons: [
          {
            id: 'les-eng-1',
            title: '1-Dars: Verb "To Be" (am, is, are) va Shaxsiy Olmoshlar',
            order: 1,
            durationMinutes: 25,
            goals: ['I, You, He, She, It, We, They olmoshlarini to\'g\'ri qo\'llash', 'am, is, are yordamida darak, inkor va so\'roq gaplar tuzish', 'O\'z kasbi va millatini ingliz tilida erkin aytish'],
            theory: `Ingliz tilida har qanday gapda albatta fe'l (harakat yoki holat) bo'lishi shart. O'zbek tilidagi "Men talabaman" jumlasida ochiq fe'l ko'rinmaydi, ammo ingliz tilida "I AM a student" deb holat fe'li ishlatiladi.

To Be fe'li shaxs va songa qarab uchta shaklga ega: AM (faqat I uchun), IS (He, She, It uchun), ARE (You, We, They uchun).`,
            concepts: [
              { term: 'Pronoun (Olmosh)', definition: 'Ot o\'rnida qo\'llanuvchi so\'z (I, you, he, she...).' },
              { term: 'Auxiliary Verb (Yordamchi fe\'l)', definition: 'Gap tuzilishini va zamonni ifodalashda yordam beruvchi fe\'l.' }
            ],
            stepByStep: [
              'Darak gap: Ega + am/is/are + ot/sifat (She is a teacher)',
              'Inkor gap: Ega + am/is/are + NOT + ot/sifat (He is not at home)',
              'So\'roq gap: Am/Is/Are + ega + ot/sifat? (Are you ready?)'
            ],
            examples: [
              {
                title: '1-Misol: O\'zini tanishtirish (Self-Introduction)',
                scenario: 'Xalqaro konferensiyada o\'zingizni tanishtirish.',
                solution: 'I am...',
                codeOrFormula: 'Hello! I am Anora. I am 24 years old. I am an EdTech specialist.'
              },
              {
                title: '2-Misol: Joylashuv va holatni aytish',
                scenario: 'Hamkasbingiz qayerda ekanligini bildirish.',
                solution: 'He is...',
                codeOrFormula: 'Where is Akmal? - He is in the library. He is very busy today.'
              },
              {
                title: '3-Misol: Savol-javob muloqoti',
                scenario: 'Aeroportda yoki kutubxonada tekshiruv savoli.',
                solution: 'Are you... Yes, I am / No, I am not.',
                codeOrFormula: 'Are you a student of NextGen LMS?\nYes, I am! I am learning Python.'
              }
            ],
            practicalExercises: ['O\'zingiz va oila a\'zolaringiz haqida to be fe\'li bilan 5 ta gap yozing.', 'Berilgan jumlalarni inkor va so\'roq shakllariga o\'giring.'],
            keyTakeaways: ['He, She, It bilan faqat IS ishlatiladi.', 'Ko\'plikda (We, They) va You bilan faqat ARE ishlatiladi.'],
            completionCriteria: 'Lug\'at va grammatik testdan kamida 80 ball to\'plash.'
          }
        ]
      }
    ]
  },
  {
    id: 'course-math-pro',
    title: 'Matematika: Arifmetikadan Oliy Matematika va Analizgacha',
    description: 'Sonlar nazariyasi, tenglamalar, logarifmlar, geometrik shakllar, hosila va integral sirlari.',
    category: 'mathematics',
    level: 'intermediate',
    teacherId: 'teacher-anoraxon',
    teacherName: 'Anoraxon Abdurasulovna',
    published: true,
    enrolledCount: 29,
    coverImage: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=800&auto=format&fit=crop&q=60',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    modules: [
      {
        id: 'mod-math-1',
        title: '1-Modul: Chiziqli va Kvadrat Tenglamalar',
        order: 1,
        description: 'Diskriminant, Viyet teoremasi va tenglamalar sistemasini yechish usullari.',
        lessons: [
          {
            id: 'les-math-1',
            title: '1-Dars: Kvadrat tenglamalar va Diskriminant Formulalari',
            order: 1,
            durationMinutes: 35,
            goals: ['Kvadrat tenglamaning umumiy ko\'rinishini bilish: ax² + bx + c = 0', 'Diskriminant formulasini (D = b² - 4ac) qo\'llash', 'Ildizlar soni va qiymatlarini aniqlash'],
            theory: `Kvadrat tenglama – noma'lum sonning eng yuqori darajasi 2 bo'lgan tenglama. Bu tabiat qonunlari, fizika (jism harakati, trayektoriya) va iqtisodiy foydani maksimallashtirishda asosiy matematik vositadir.

Tenglamaning ildizlari soni Diskriminantga (D) bog'liq:
1. D > 0 bo'lsa: 2 ta turli haqiqiy ildiz bor.
2. D = 0 bo'lsa: 1 ta ildiz (karrali) bor.
3. D < 0 bo'lsa: haqiqiy sonlar to'plamida ildiz yo'q.`,
            concepts: [
              { term: 'Diskriminant', definition: 'Tenglama ildizlarining xarakterini belgilovchi ifoda: D = b² - 4ac.' },
              { term: 'Viyet Teoremasi', definition: 'Keltirilgan kvadrat tenglamada ildizlar yig\'indisi -b ga, ko\'paytmasi c ga teng.' }
            ],
            stepByStep: [
              '1-Qadam: Tenglamani standart shaklga keltiring: ax² + bx + c = 0',
              '2-Qadam: a, b, c koeffitsiyentlarni aniqlang',
              '3-Qadam: D = b² - 4ac ni hisoblang',
              '4-Qadam: x₁,₂ = (-b ± √D) / (2a) formula orqali ildizlarni toping'
            ],
            examples: [
              {
                title: '1-Misol: Oddiy kvadrat tenglama',
                scenario: 'x² - 5x + 6 = 0 tenglamani yeching.',
                solution: 'a=1, b=-5, c=6. D = (-5)² - 4*1*6 = 25 - 24 = 1. x₁ = (5+1)/2 = 3; x₂ = (5-1)/2 = 2.',
                codeOrFormula: 'Ildizlar: x₁ = 3, x₂ = 2'
              },
              {
                title: '2-Misol: Diskriminant nolga teng holat',
                scenario: 'x² - 6x + 9 = 0 tenglamani yeching.',
                solution: 'D = (-6)² - 4*1*9 = 36 - 36 = 0. x = 6 / 2 = 3.',
                codeOrFormula: 'Yagona ildiz: x = 3'
              },
              {
                title: '3-Misol: Fizikadagi jismning tushish vaqti',
                scenario: 'Balandlikdan tashlangan jismning yerga tushish vaqti: h = gt²/2 formulasidan t ni aniqlash.',
                solution: 'Kvadrat ildiz chiqarish orqali: t = √(2h/g).',
                codeOrFormula: 'h = 20m, g = 10m/s² bo\'lsa: t = √(40/10) = √4 = 2 soniya.'
              }
            ],
            practicalExercises: ['2x² + 7x + 3 = 0 tenglamani diskriminant orqali yeching.', 'Viyet teoremasidan foydalanib ildizlari 4 va -3 bo\'lgan tenglama tuzing.'],
            keyTakeaways: ['D musbat bo\'lsa doim 2 ta ildiz bo\'ladi.', 'a nolga teng bo\'lishi mumkin emas, aks holda chiziqli tenglama bo\'lib qoladi.'],
            completionCriteria: 'Matematik chaqiriq o\'yinida 5 ta tenglamani to\'g\'ri yechish.'
          }
        ]
      }
    ]
  },
  {
    id: 'course-ai-gemini',
    title: 'Sun’iy Intellekt, Gemini API & Prompt Muhandisligi',
    description: 'Katta til modellari (LLM), Gemini 2.5 Flash, multimodal promptlar, function calling va AI integratsiyalari.',
    category: 'ai-machine-learning',
    level: 'advanced',
    teacherId: 'teacher-anoraxon',
    teacherName: 'Anoraxon Abdurasulovna',
    published: true,
    enrolledCount: 52,
    coverImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=60',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    modules: [
      {
        id: 'mod-ai-1',
        title: '1-Modul: Prompt Engineering va LLM Arxitekturasi',
        order: 1,
        description: 'Sun\'iy intellektga aniq ko\'rsatma berish, rol belgilash va kontekst boshqaruvi.',
        lessons: [
          {
            id: 'les-ai-1',
            title: '1-Dars: Samarali Prompt Yozish San\'ati (System Instruction)',
            order: 1,
            durationMinutes: 30,
            goals: ['AI modeliga rol, cheklov va kontekst berishni o\'rganish', 'Zero-shot, Few-shot va Chain-of-Thought metodlarini farqlash', 'Gemini API yordamida sifatli natijalar olish'],
            theory: `Katta til modellari (LLM) so'zlarning ehtimoliyligiga asoslanib javob yaratadi. Prompt (ko'rsatma) qanchalik aniq, tuzilmali va kontekstli bo'lsa, olinadigan natija shunchalik sifatli va xatosiz bo'ladi.

Professional prompt formulasining asosiy 4 ustuni:
1. Rol (Role): Kim sifatida javob berishi kerak?
2. Vazifa (Task): Aniq nima qilishi kerak?
3. Kontekst va Cheklovlar (Context & Constraints): Qanday uslubda va qaysi chegaralarda?
4. Kutilayotgan format (Output Format): JSON, jadval yoki punktlar ro'yxati.`,
            concepts: [
              { term: 'Few-Shot Prompting', definition: 'Modelga vazifani tushuntirish uchun 2-3 ta namunaviy misol (misollar juftligi) taqdim etish.' },
              { term: 'Hallucination (Alahsirash)', definition: 'Model o\'zi bilmagan ma\'lumotni to\'qib chiqarishi. Aniq cheklovlar bilan oldi olinadi.' }
            ],
            stepByStep: [
              '1-Qadam: Modelga rol bering (Masalan: "Sen tajribali IELTS 8.5 murabbiyisan")',
              '2-Qadam: Kiruvchi matnni kiritib, vazifani qo\'ying',
              '3-Qadam: Cheklov qo\'ying: "Faqat berilgan matn asosida xulosa qil, taxmin qilma"',
              '4-Qadam: Natija formatini belgilang (Masalan: JSON formatida)'
            ],
            examples: [
              {
                title: '1-Misol: Avtomatik matn tahlili va xulosa',
                scenario: 'Katta maqoladan 3 ta asosiy fikrni ajratib olish.',
                solution: 'Aniq punktli so\'rov berish.',
                codeOrFormula: 'Prompt: "Quyidagi matnni tahlil qil va eng muhim 3 ta g\'oyani o\'zbek tilida 1 jumlada yozib ber:"'
              },
              {
                title: '2-Misol: JSON formatida tuzilmali ma\'lumot olish',
                scenario: 'Foydalanuvchi xabaridan kontakt va buyurtma ma\'lumotlarini filtrlash.',
                solution: 'Schema belgilangan prompt.',
                codeOrFormula: 'Prompt: "Faqat valid JSON qaytar: { clientName: string, phone: string, items: string[] }"'
              },
              {
                title: '3-Misol: Kod tahlili va xatolarni tuzatish',
                scenario: 'Dasturdagi xatoni topib, nima uchun yuz berganini tushuntirish.',
                solution: 'Kod parchasi va xato logini taqdim etish.',
                codeOrFormula: 'Prompt: "Ushbu Python kodidagi xatoni aniqla va tuzatilgan toza variantni ber:"'
              }
            ],
            practicalExercises: ['O\'z yo\'nalishingiz bo\'yicha mukammal prompt shablonini yarating.', 'Gemini AI assistentimiz bilan suhbatlashib, test savoli tuzdiring.'],
            keyTakeaways: ['Aniq ko\'rsatma yaxshi natijaning 90 foizidir.', 'Modelga javob formatini qat\'iy ko\'rsatish xatolarni keskin kamaytiradi.'],
            completionCriteria: 'AI bilan ishlash testini topshirish va prompt natijasini olish.'
          }
        ]
      }
    ]
  }
];

export const INITIAL_TESTS = [
  {
    id: 'quiz-py-1',
    title: 'Python Asoslari va O\'zgaruvchilar Bo\'yicha Test',
    description: '1-Dars bo\'yicha o\'zlashtirishni tekshiruvchi test.',
    courseId: 'course-python-pro',
    lessonId: 'les-py-1',
    teacherId: 'teacher-anoraxon',
    timeLimitMinutes: 10,
    passingScore: 75,
    maxAttempts: 3,
    createdAt: new Date().toISOString(),
    questions: [
      {
        id: 'q1',
        type: 'single',
        prompt: 'Pythonda konsolga matn chiqarish uchun qaysi funksiyadan foydalaniladi?',
        options: ['echo()', 'print()', 'console.log()', 'System.out.println()'],
        correctAnswer: 1,
        points: 5,
        explanation: 'Pythonda standart chop etish funksiyasi print() hisoblanadi.'
      },
      {
        id: 'q2',
        type: 'single',
        prompt: 'input() funksiyasi foydalanuvchidan ma\'lumotni qaysi turda (data type) qabul qiladi?',
        options: ['int (butun son)', 'float (o\'nlik son)', 'str (matn)', 'bool (mantiqiy)'],
        correctAnswer: 2,
        points: 5,
        explanation: 'input() doim kiritilgan qiymatni string (matn) ko\'rinishida qaytaradi.'
      },
      {
        id: 'q3',
        type: 'single',
        prompt: 'x = 10 va y = "20" bo\'lsa, x * 2 ifodasi qanday natija beradi?',
        options: ['"1010"', '20', 'Error', 'None'],
        correctAnswer: 1,
        points: 5,
        explanation: 'x bu butun son (int), 10 * 2 = 20.'
      },
      {
        id: 'q4',
        type: 'true_false',
        prompt: 'Pythonda o\'zgaruvchi e\'lon qilishda uning turini oldindan ko\'rsatish (masalan int x) shart emas.',
        options: ['To\'g\'ri', 'Noto\'g\'ri'],
        correctAnswer: 0,
        points: 5,
        explanation: 'Python dinamik turlanuvchi til bo\'lib, o\'zgaruvchi turi avtomatik aniqlanadi.'
      }
    ]
  },
  {
    id: 'quiz-py-2',
    title: 'Shart Operatorlari (if, elif, else) Bo\'yicha Sinov',
    description: 'Mantiqiy ifodalar va shartlar bo\'yicha test.',
    courseId: 'course-python-pro',
    lessonId: 'les-py-2',
    teacherId: 'teacher-anoraxon',
    timeLimitMinutes: 15,
    passingScore: 80,
    maxAttempts: 3,
    createdAt: new Date().toISOString(),
    questions: [
      {
        id: 'q2-1',
        type: 'single',
        prompt: 'Tenglikni tekshirish uchun qaysi operator qo\'llaniladi?',
        options: ['=', '==', '===', 'equals'],
        correctAnswer: 1,
        points: 5,
        explanation: 'Bir dona = qiymat berish, ikkita == esa tenglikni taqqoslash operatoridir.'
      },
      {
        id: 'q2-2',
        type: 'single',
        prompt: 'and mantiqiy operatori qachon True qaytaradi?',
        options: ['Faqat barcha shartlar True bo\'lganda', 'Kamida bitta shart True bo\'lganda', 'Ikkala shart ham False bo\'lganda', 'Hech qachon'],
        correctAnswer: 0,
        points: 5,
        explanation: 'and operatori barcha shartlar qanoatlantirilgandagina True natija beradi.'
      }
    ]
  },
  ...INITIAL_KOREAN_TESTS
];

export const INITIAL_ASSIGNMENTS = [
  ...INITIAL_KOREAN_ASSIGNMENTS,
  {
    id: 'assign-py-1',
    title: '1-Topshiriq: Shaxsiy Kalkulyator Dasturi Yaratish',
    description: 'Foydalanuvchidan 2 ta son va amalni (+, -, *, /) so\'rab, natijani hisoblab chiqaruvchi to\'liq Python dasturi kodini yozing. Nolga bo\'lish holatini (ZeroDivisionError) hisobga oling.',
    courseId: 'course-python-pro',
    courseTitle: 'Python bilan Dasturlash Asoslaridan Mutaxassislikkacha',
    lessonId: 'les-py-1',
    teacherId: 'teacher-anoraxon',
    maxPoints: 100,
    dueDate: '2026-11-30',
    rubric: 'Kod tozaligi (30 ball), to\'g\'ri ishlashi (40 ball), xatoliklarni inobatga olish (30 ball)',
    createdAt: new Date().toISOString()
  }
];
