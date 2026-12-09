import { Assignment, Course, Test } from '../types';

export const KOREAN_COURSE_ID = 'course-korean-zero-to-hero';
export const MARJONA_KOREAN_OWNER_EMAIL = 'abdurasulovamarjona822@gmail.com';
export const MARJONA_KOREAN_OWNER_NAME = 'Marjona Abdurasulova';
export const MARJONA_KOREAN_OWNER_ID = 'teacher-marjona-korean';

export const KOREAN_COURSE_IDS = new Set([KOREAN_COURSE_ID]);
export const LEGACY_KOREAN_OWNER_IDS = new Set([
  MARJONA_KOREAN_OWNER_ID,
  'teacher-marjona'
]);

export const KOREAN_TEST_IDS = new Set(['quiz-kr-hangul', 'quiz-kr-grammar']);
export const KOREAN_ASSIGNMENT_IDS = new Set([
  'assign-kr-hangul',
  'assign-kr-intro',
  'assign-kr-daily'
]);

const SEED_TIMESTAMP = '2026-04-01T09:00:00.000Z';

export const INITIAL_KOREAN_COURSE: Course = {
  id: KOREAN_COURSE_ID,
  title: 'Koreys tili 0 dan: Hanguldan erkin muloqotgacha (TOPIK I)',
  description:
    "Koreys tilini mutlaqo noldan boshlovchilar uchun mukammal tizimli kurs: Hangul alifbosi (unlilar, undoshlar, batchim), to'g'ri talaffuz, kundalik salomlashuv, o'zini tanishtirish, sonlar tizimi va asosiy grammatika (-은/는, -이/가, -을/를, -아요/어요).",
  category: 'world-languages',
  level: 'beginner',
  teacherId: MARJONA_KOREAN_OWNER_ID,
  teacherName: MARJONA_KOREAN_OWNER_NAME,
  published: true,
  enrolledCount: 24,
  coverImage:
    'https://images.unsplash.com/photo-1517154421773-0529f29ea451?w=800&auto=format&fit=crop&q=60',
  createdAt: SEED_TIMESTAMP,
  updatedAt: SEED_TIMESTAMP,
  modules: [
    {
      id: 'mod-kr-1',
      title: '1-Modul: Hangul — Koreys Alifbosi (0 dan O\'qish va Yozish)',
      order: 1,
      description:
        "Koreys yozuvi mantiqi, 10 ta asosiy unli, 14 ta undosh, qo'sh harflar va pastki undosh (Batchim) qoidalari.",
      lessons: [
        {
          id: 'les-kr-1',
          title: '1-Dars: Hangulga Kirish va 10 ta Asosiy Unli Harf (기본 모음)',
          order: 1,
          durationMinutes: 35,
          goals: [
            "Hangul (한글) alifbosining bo'g'inli blok tuzilishini tushunish",
            '10 ta asosiy unli harfni (ㅏ, ㅑ, ㅓ, ㅕ, ㅗ, ㅛ, ㅜ, ㅠ, ㅡ, ㅣ) yozish va aniq talaffuz qilish',
            "Tovushsiz 'ㅇ' undoshi yordamida birinchi koreys so'zlarini o'qiy olish"
          ],
          theory: `Hangul (한글) — 1443-yilda Qirol Sejong tomonidan yaratilgan dunyodagi eng mantiqiy va ilmiy alifbo hisoblanadi. Boshqa ieroglif yozuvlardan farqli o'laroq, Hangul harflardan tashkil topgan bo'lib, atigi bir necha dars ichida o'qish va yozishni to'liq o'rganish mumkin.

Koreys tilida harflar qatorga emas, balki BO'G'IN BLOKLARI (syllable blocks) shaklida yoziladi. Har bir bo'g'inda kamida bitta undosh va bitta unli bo'lishi shart. Agar bo'g'in faqat unli tovush bilan boshlansa, uning boshiga tovushsiz "ㅇ" (ieung) belgisi qo'yiladi.

10 ta asosiy unli ikki guruhga bo'linadi:
1. Tik chiziqli unlilar (undoshning O'NG tomoniga yoziladi):
   • ㅏ [a] — og'iz keng ochiladi ("olma"dagi a)
   • ㅑ [ya] — ㅏ ga yana bir chiziqcha qo'shilsa [y] tovushi qo'shiladi
   • ㅓ [eo / o'] — og'iz bo'sh va biroz kengroq ("ot" so'zining o'zbekcha yumshoq o' tovushiga yaqin)
   • ㅕ [yeo / yo']
   • ㅣ [i] — "ism" so'zidagi i

2. Yotiq chiziqli unlilar (undoshning PASTIGA yoziladi):
   • ㅗ [o] — lablar doira shaklida oldinga cho'ziladi
   • ㅛ [yo]
   • ㅜ [u] — "uy" so'zidagi u
   • ㅠ [yu]
   • ㅡ [eu / i'] — lablarni yoyib, tilni orqaga tortib aytiladigan qisqa tovush`,
          concepts: [
            {
              term: 'Hangul (한글)',
              definition:
                "Koreys tilining rasmiy alifbosi. Jami 24 ta asosiy harfdan (14 undosh + 10 unli) iborat."
            },
            {
              term: 'ㅇ (Ieung — Nol undosh)',
              definition:
                "Bo'g'in boshida kelganda hech qanday tovush bermaydi; unli harfning yolg'iz yozilmasligi uchun tayanch vazifasini bajaradi (masalan: 아 [a])."
            },
            {
              term: "Bo'g'in bloki (Syllable Block)",
              definition:
                'Undosh va unlining bitta kvadrat ichiga birikishi: chap-o‘ng (아, 이) yoki tepa-past (오, 우, 으).'
            }
          ],
          stepByStep: [
            "1-Qadam: Yozish qoidasini eslab qoling — chiziqlar doim YUQORIDAN PASTGA va CHAPDAN O'NGGA tortiladi.",
            "2-Qadam: Tik unlilarni 'ㅇ' ning o'ng tomoniga qo'ying: 아 [a], 야 [ya], 어 [eo], 여 [yeo], 이 [i].",
            "3-Qadam: Yotiq unlilarni 'ㅇ' ning pastiga qo'ying: 오 [o], 요 [yo], 우 [u], 유 [yu], 으 [eu].",
            "4-Qadam: Har bir unlini baland ovozda 5 martadan talaffuz qilib, daftarizga yozib mashq qiling."
          ],
          examples: [
            {
              title: '1-Misol: 아 + 이 = 아이 [ai]',
              scenario: 'Ikki tik unlidan tashkil topgan ilk koreyscha so‘zni o‘qish.',
              solution:
                "ㅇ tovushsiz + ㅏ [a] = 아 [a]. ㅇ tovushsiz + ㅣ [i] = 이 [i]. Birgalikda 'ai' — Bola degan ma'noni anglatadi.",
              codeOrFormula: '아이 [a-i] = Bola / Farzand'
            },
            {
              title: '2-Misol: 오 + 이 = 오이 [oi]',
              scenario: 'Yotiq unli (ㅗ) va tik unli (ㅣ) birikmasini o‘qish.',
              solution:
                "오 [o] (pastga yozilgan) va 이 [i] (o'ngga yozilgan) qo'shilib 'oi' — Bodring so'zini hosil qiladi.",
              codeOrFormula: '오이 [o-i] = Bodring'
            },
            {
              title: '3-Misol: 우 + 유 = 우유 [uyu]',
              scenario: 'Ikki yotiq unli bilan yoziladigan kundalik so‘z.',
              solution:
                "우 [u] + 유 [yu] = 우유 [u-yu] — Sut. Yozishda ㅇ tepada, ㅜ va ㅠ esa pastda joylashadi.",
              codeOrFormula: '우유 [u-yu] = Sut'
            }
          ],
          practicalExercises: [
            'Daftaringizga 10 ta asosiy unlini ㅇ undoshi bilan juftlab 3 qatordan yozing (아, 야, 어, 여, 오, 요, 우, 유, 으, 이).',
            'Quyidagi so‘zlarni o‘qing va ma’nosini yodlang: 아이 (bola), 오이 (bodring), 우유 (sut), 여우 (tulki — yeo-u), 이유 (sabab — i-yu).',
            'ㅗ [o] va ㅓ [eo] unlilarining lab harakatidagi farqini ko‘zguga qarab mashq qiling.'
          ],
          keyTakeaways: [
            'Koreyscha unli harf hech qachon yolg‘iz yozilmaydi — oldida yoki tepasida doim undosh (yoki ㅇ) turadi.',
            'Tik unlilar (ㅏ, ㅓ, ㅣ) o‘ngga, yotiq unlilar (ㅗ, ㅜ, ㅡ) esa pastga joylashadi.',
            'Bitta chiziqcha qo‘shilishi (ㅏ→ㅑ, ㅗ→ㅛ) tovush boshiga [y] qo‘shadi.'
          ],
          completionCriteria:
            '10 ta asosiy unlini xatosiz o‘qish va Hangul testidan o‘tish.',
          quizId: 'quiz-kr-hangul',
          gameType: 'word-match',
          assignmentId: 'assign-kr-hangul',
          videoLesson: {
            title: 'Video Dars 1: Hangul Asosiy Unlilari va Tovushsiz ㅇ Undoshi',
            videoUrl: 'https://www.youtube.com/embed/HNm1rA3SyFY',
            watchUrl: 'https://www.youtube.com/watch?v=HNm1rA3SyFY',
            durationMinutes: 8,
            instructorNoteUz:
              "Ushbu video darsda koreys alifbosidagi tik (ㅏ, ㅓ, ㅣ) va yotiq (ㅗ, ㅜ, ㅡ) unlilarining og'iz shakli, chiziq tartibi hamda 'ㅇ' undoshi bilan bo'g'in yozish jonli ko'rsatiladi.",
            transcript:
              '아 [a] · 야 [ya] · 어 [eo] · 여 [yeo] · 오 [o] · 요 [yo] · 우 [u] · 유 [yu] · 으 [eu] · 이 [i]',
            keyPhrases: [
              { korean: '아이', pronunciation: 'a-i', meaningUz: 'Bola / Farzand' },
              { korean: '오이', pronunciation: 'o-i', meaningUz: 'Bodring' },
              { korean: '우유', pronunciation: 'u-yu', meaningUz: 'Sut' },
              { korean: '여우', pronunciation: 'yeo-u', meaningUz: 'Tulki' }
            ]
          }
        },
        {
          id: 'les-kr-2',
          title: '2-Dars: 14 ta Asosiy Undosh Harf (기본 자음) va Bo‘g‘in Tuzish',
          order: 2,
          durationMinutes: 40,
          goals: [
            '14 ta asosiy undoshni (ㄱ, ㄴ, ㄷ, ㄹ, ㅁ, ㅂ, ㅅ, ㅇ, ㅈ, ㅊ, ㅋ, ㅌ, ㅍ, ㅎ) yodlash',
            'Yumshoq (ㄱ, ㄷ, ㅂ, ㅈ) va nafasli/kuchli (ㅋ, ㅌ, ㅍ, ㅊ) undoshlar farqini bilish',
            'Undosh + Unli (CV) bloklari orqali 20+ ta koreyscha so‘zni o‘qish'
          ],
          theory: `Koreys undoshlari nutq a'zolarining (til, lab, tomoq) shakliga qarab yaratilgan!

14 ta asosiy undosh va talaffuzi:
1. ㄱ [g/k] — so‘z boshida yumshoq k ga yaqin, o‘rtasida g (가 [ka/ga])
2. ㄴ [n] — aniq n tovushi (나 [na])
3. ㄷ [d/t] — so‘z boshida yumshoq t, o‘rtasida d (다 [ta/da])
4. ㄹ [r/l] — unlilar orasida yumshoq r, bo‘g‘in oxirida l (라 [ra])
5. ㅁ [m] — kvadrat shakli og‘iz/labni eslatadi (마 [ma])
6. ㅂ [b/p] — so‘z boshida p ga yaqin, o‘rtasida b (바 [pa/ba])
7. ㅅ [s/sh] — oddiy s, lekin ㅣ/ㅑ/ㅕ/ㅛ/ㅠ oldida "sh" kabi yumshoq eshitiladi (사 [sa], 시 [shi])
8. ㅇ [-/ng] — boshida tovushsiz, pastda (batchimda) "ng"
9. ㅈ [j/ch] — yumshoq j/ch (자 [ja])
10. ㅊ [ch'] — kuchli nafas bilan chiqadigan ch (차 [ch'a])
11. ㅋ [k'] — kuchli nafasli k (카 [k'a])
12. ㅌ [t'] — kuchli nafasli t (타 [t'a])
13. ㅍ [p'] — kuchli nafasli p (파 [p'a])
14. ㅎ [h] — tomoqdan chiqadigan h (하 [ha])`,
          concepts: [
            {
              term: 'Nafasli undoshlar (Aspirated — 거센소리)',
              definition:
                'ㅋ [k’], ㅌ [t’], ㅍ [p’], ㅊ [ch’] — og‘iz oldida qog‘oz varag‘ini qimirlatadigan darajada kuchli havo oqimi bilan aytiladi.'
            },
            {
              term: '가나다라 (Ganadara) tartibi',
              definition:
                'Koreys lug‘atlaridagi rasmiy alifbo ketma-ketligi: ㄱ ㄴ ㄷ ㄹ ㅁ ㅂ ㅅ ㅇ ㅈ ㅊ ㅋ ㅌ ㅍ ㅎ.'
            }
          ],
          stepByStep: [
            '1-Qadam: Birinchi 7 ta yumshoq undoshni yodlang: ㄱ(g), ㄴ(n), ㄷ(d), ㄹ(r), ㅁ(m), ㅂ(b), ㅅ(s).',
            '2-Qadam: Qolgan 7 tasini juftlab yodlang: ㅇ(-), ㅈ(j)→ㅊ(ch), ㄱ→ㅋ(k’), ㄷ→ㅌ(t’), ㅂ→ㅍ(p’), ㅎ(h).',
            '3-Qadam: Undosh + ㅏ bilan o‘qing: 가 나 다 라 마 바 사 아 자 차 카 타 파 하.',
            '4-Qadam: So‘zlarni bo‘g‘inlab qo‘shib o‘qing.'
          ],
          examples: [
            {
              title: '1-Misol: 가 + 방 / 나 + 무',
              scenario: 'Asosiy undoshlar bilan sodda kundalik otlarni o‘qish.',
              solution:
                'ㄴ+ㅏ=나 [na], ㅁ+ㅜ=무 [mu] -> 나무 [namu] (Daraxt). ㅂ+ㅏ=바 [ba], ㄷ+ㅏ=다 [da] -> 바다 [bada] (Dengiz).',
              codeOrFormula: '나무 [namu] = Daraxt | 바다 [bada] = Dengiz'
            },
            {
              title: '2-Misol: ㄱ vs ㅋ (Kuchli nafas farqi)',
              scenario: '가 [ka/ga] va 카 [k’a] orasidagi talaffuz farqini tushunish.',
              solution:
                '고기 [ko-gi] (Go‘sht) yumshoq, 커피 [k’eo-p’i] (Kofe) esa ㅋ va ㅍ sababli kuchli havo bilan aytiladi.',
              codeOrFormula: '고기 [kogi] = Go‘sht | 커피 [k’eop’i] = Kofe'
            },
            {
              title: '3-Misol: ㅅ + ㅣ qoidasi',
              scenario: 'ㅅ harfining ㅣ unlisi oldidagi talaffuzi.',
              solution:
                'ㅅ + ㅏ = 사 [sa] (사자 [saja] — Sher), lekin ㅅ + ㅣ = 시 [shi] (시간 [shigan] — Vaqt).',
              codeOrFormula: '사자 [saja] = Sher | 도시 [doshi] = Shahar'
            }
          ],
          practicalExercises: [
            '14 ta undoshni ㅏ va ㅗ unlilari bilan bog‘lab jadval tuzing (가, 나, 다... va 고, 노, 도...).',
            'Quyidagi so‘zlarni o‘qing: 모자 (shlyapa), 바지 (shim), 구두 (tufli), 가구 (mebel), 피아노 (pianino), 토마토 (pomidor).',
            'O‘zingizning ismingizni koreys alifbosida bo‘g‘inlarga ajratib yozib ko‘ring.'
          ],
          keyTakeaways: [
            'ㄱ, ㄷ, ㅂ, ㅈ so‘z boshida kuchsiz jarangli/jarangsiz oraliq tovush, ikki unli orasida esa aniq g, d, b, j bo‘lib eshitiladi.',
            'ㅋ, ㅌ, ㅍ, ㅊ harflari kuchli nafas (aspiratsiya) bilan aytiladi.',
            'ㄹ harfi bo‘g‘in boshida yumshoq r, oxirida esa l tovushini beradi.'
          ],
          completionCriteria:
            '14 ta undoshni to‘liq yodlash va berilgan lug‘at so‘zlarini o‘qish.',
          quizId: 'quiz-kr-hangul',
          gameType: 'word-builder',
          videoLesson: {
            title: 'Video Dars 2: 14 ta Asosiy Undosh (ㄱ–ㅎ) va Unli + Undosh Birikmasi',
            videoUrl: 'https://www.youtube.com/embed/oi0EQJ8BQNI',
            watchUrl: 'https://www.youtube.com/watch?v=oi0EQJ8BQNI',
            durationMinutes: 11,
            instructorNoteUz:
              "Videoda har bir undoshning talaffuz o'rni (yumshoq ㄱ, ㄷ, ㅂ, ㅈ va nafasli ㅋ, ㅌ, ㅍ, ㅊ) va undosh+unli bo'g'in blokini yig'ish qoidalari batafsil tushuntiriladi.",
            transcript:
              '가 [ga] · 나 [na] · 다 [da] · 라 [ra] · 마 [ma] · 바 [ba] · 사 [sa] · 아 [a] · 자 [ja] · 차 [cha] · 카 [ka] · 타 [ta] · 파 [pa] · 하 [ha]',
            keyPhrases: [
              { korean: '나무', pronunciation: 'na-mu', meaningUz: 'Daraxt' },
              { korean: '바다', pronunciation: 'ba-da', meaningUz: 'Dengiz' },
              { korean: '커피', pronunciation: "k'eo-p'i", meaningUz: 'Qahva' },
              { korean: '사자', pronunciation: 'sa-ja', meaningUz: 'Sher' }
            ]
          }
        },
        {
          id: 'les-kr-3',
          title: '3-Dars: Qo‘sh Unlilar, Qo‘sh Undoshlar (쌍자음) va Batchim (받침)',
          order: 3,
          durationMinutes: 45,
          goals: [
            '11 ta qo‘sh unli (ㅐ, ㅔ, ㅘ, ㅝ, ㅢ...) va 5 ta qo‘sh undoshni (ㄲ, ㄸ, ㅃ, ㅆ, ㅉ) o‘qish',
            'Batchim (pastki undosh — 받침) tuzilishini (CVC) tushunish',
            'Liaison (연음 법칙 — tovush ulanishi) qoidasini amalda qo‘llash'
          ],
          theory: `Endi Hangulni 100% tugallaymiz! Bugungi darsdan keyin siz istalgan koreyscha matn, qo‘shiq matni yoki ko‘cha yozuvini o‘qiy olasiz.

1. 5 ta Qo‘sh (Kuchaytirilgan) Undosh (쌍자음):
   • ㄲ [kk], ㄸ [tt], ㅃ [pp], ㅆ [ss], ㅉ [jj]
   Nafas chiqarmasdan, tomoq va tilni taranglashtirib qisqa va keskin aytiladi (masalan: 오빠 [o-ppa] — aka, 비싸요 [pi-ssa-yo] — qimmat).

2. Muhim Qo‘sh Unlilar (복합 모음):
   • ㅐ [ae / e] va ㅔ [e] — zamonaviy koreys tilida deyarli bir xil "e" kabi aytiladi (네 [ne] — ha).
   • ㅘ [wa] (ㅗ+ㅏ), ㅝ [wo] (ㅜ+ㅓ), ㅟ [wi] (ㅜ+ㅣ), ㅙ/ㅞ/ㅚ [we], ㅢ [ui].

3. BATCHIM (받침 — Pastki Undosh):
   Bo‘g‘in blokining eng pastiga yoziladigan undosh "Batchim" deyiladi:
   • 한 (ㅎ + ㅏ + ㄴ) = [han]
   • 국 (ㄱ + ㅜ + ㄱ) = [kuk]
   • 한 + 국 = 한국 [hanguk] — Koreya!

4. OLTIN QOIDA — Liaison (연음 법칙):
   Agar batchimdan keyin ㅇ (tovushsiz undosh) bilan boshlanuvchi bo‘g‘in kelsa, pastdagi undosh keyingi bo‘g‘inga ko‘chib o‘qiladi!
   Masalan: 한국어 (Koreys tili) -> [한구거 / hangugo], 이름이 -> [이르미 / ireumi].`,
          concepts: [
            {
              term: 'Batchim (받침)',
              definition:
                "Bo'g'inning pastki qismida keladigan yopuvchi undosh (masalan: 밥 [pap] dagi pastki ㅂ, 물 [mul] dagi ㄹ)."
            },
            {
              term: 'ㅇ Batchimda ([ng])',
              definition:
                'ㅇ harfi yuqorida tovushsiz bo‘lsa, pastda (batchimda) "ng" tovushini beradi: 사랑 [sa-rang] (sevgi), 가방 [ka-bang] (sumka).'
            },
            {
              term: '연음 법칙 (Tovush ko‘chishi)',
              definition:
                'Batchimdagi undosh o‘zidan keyin ㅇ kelganda uning o‘rniga o‘tib talaffuz qilinishi: 책이 [책+이] → [채기 / chaegi].'
            }
          ],
          stepByStep: [
            '1-Qadam: Qo‘sh undoshlar bilan so‘zlar o‘qing: 까만, 딸기 (qulupnay), 빵 (non), 쓰다 (yozmoq), 짜다.',
            '2-Qadam: Batchim joylashuvini yozib ko‘ring: Undosh + Unli + Batchim (한, 국, 집, 책, 물).',
            '3-Qadam: 7 ta yakuniy tovushni eslab qoling: ㅅ/ㅈ/ㅊ/ㅌ batchimda [t] kabi eshitiladi (masalan: 꽃 [kkot] — gul).',
            '4-Qadam: Agar keyingi bo‘g‘in ㅇ bilan boshlansa, batchimni keyingi bo‘g‘inga ulab o‘qing: 한국어 → [한구거].'
          ],
          examples: [
            {
              title: '1-Misol: 한국 va 한국어',
              scenario: 'Batchimli so‘z va uning ㅇ bilan davom etuvchi shakli.',
              solution:
                '한국 = 한(h+a+n) + 국(g+u+k) = Koreya. Orqasidan 어 kelsa, ㄱ keyingi bo‘g‘inga o‘tadi: 한국어 → [한구거] (Koreys tili).',
              codeOrFormula: '한국 [Hanguk] → 한국어 [Hangugeo]'
            },
            {
              title: '2-Misol: Batchimda ㅇ [ng] va ㅁ [m]',
              scenario: 'Burun tovushli batchimlarni to‘g‘ri talaffuz qilish.',
              solution:
                '사랑 [sarang] (sevgi), 한국 사람 [hanguk saram] (koreys kishi), 엄마 [eomma] (ona).',
              codeOrFormula: '사랑 [sa-rang] | 이름 [i-reum] | 학생 [hak-saeng]'
            },
            {
              title: '3-Misol: Qo‘sh unli ㅘ va ㅝ',
              scenario: 'Kundalik suhbatdagi eng ko‘p ishlatiladigan qo‘sh unlilar.',
              solution:
                '과일 [kwa-il] (meva), 화요일 [hwa-yo-il] (seshanba), 뭐 [mwo] (nima).',
              codeOrFormula: '과일 [kwail] = Meva | 뭐 [mwo] = Nima?'
            }
          ],
          practicalExercises: [
            'Quyidagi batchimli so‘zlarni o‘qing: 책 (kitob), 집 (uy), 물 (suv), 밥 (guruch/ovqat), 선생님 (ustoz), 학교 (maktab).',
            'Liaison qoidasini qo‘llab o‘qing: 책이 → [채기], 집에 → [지베], 이름이 → [이르미].',
            'Koreyscha menyu yoki qo‘shiqdan 5 ta so‘zni bo‘g‘inlarga ajratib yozing.'
          ],
          keyTakeaways: [
            'ㅇ yuqorida tovushsiz, batchimda esa "ng" tovushini beradi.',
            'Batchim + ㅇ kelganda tovush albatta keyingi bo‘g‘inga ulanadi (한구거).',
            'Endi siz Hangul alifbosini 100% o‘qiy olasiz!'
          ],
          completionCriteria:
            'Hangul yakuniy testidan kamida 80% to‘plash va 15 ta so‘zni yozish topshirig‘ini topshirish.',
          quizId: 'quiz-kr-hangul',
          gameType: 'memory-cards',
          assignmentId: 'assign-kr-hangul',
          videoLesson: {
            title: 'Video Dars 3: Batchim (받침 — Pastki Undosh) va Tovush Ulanishi Qoidalari',
            videoUrl: 'https://www.youtube.com/embed/dCqM-7ydBvM',
            watchUrl: 'https://www.youtube.com/watch?v=dCqM-7ydBvM',
            durationMinutes: 10,
            instructorNoteUz:
              "Bu video darslik bo'g'inning pastki qismida keladigan yopuvchi undoshlar (Batchim) hamda ikki batchimli so'zlarni va tovush ko'chishini (연음 법칙) oson o'qishni o'rgatadi.",
            transcript:
              '한국 [han-guk] → 한국어 [han-gu-geo] | 책이 [chae-gi] | 사랑 [sa-rang]',
            keyPhrases: [
              { korean: '한국어', pronunciation: 'han-gu-geo', meaningUz: 'Koreys tili' },
              { korean: '학생', pronunciation: 'hak-saeng', meaningUz: 'Talaba / O‘quvchi' },
              { korean: '사랑', pronunciation: 'sa-rang', meaningUz: 'Sevgi' },
              { korean: '책이', pronunciation: 'chae-gi', meaningUz: 'Kitob (ega)' }
            ]
          }
        }
      ]
    },
    {
      id: 'mod-kr-2',
      title: '2-Modul: Kundalik Muloqot va O‘zini Tanishtirish',
      order: 2,
      description:
        "Salomlashish, xushmuomalalik iboralari, hurmat darajalari, -은/-는 va -이에요/-예요 bilan o'zini tanishtirish.",
      lessons: [
        {
          id: 'les-kr-4',
          title: '4-Dars: Salomlashish, Xayrlashish va Xushmuomalalik Iboralari',
          order: 1,
          durationMinutes: 30,
          goals: [
            'Koreys tilida hurmat darajalarini (rasmiy -ㅂ니다/습니다 va kundalik muloyim -아/어요) farqlash',
            'Eng muhim 12 ta salomlashish va minnatdorchilik iborasini ishlatish',
            'Ketayotgan va qolayotgan insonga aytiladigan ikki xil xayrlashuvni to‘g‘ri qo‘llash'
          ],
          theory: `Koreys madaniyatida yosh va maqomga qarab hurmat ko‘rsatish juda muhim. Noldan o‘rganayotganda sizga eng kerakli ikkita muloyim uslub:
1. Rasmiy-muloyim uslub (-ㅂ니다 / -습니다): Yangiliklarda, taqdimotlarda, ilk uchrashuvda va kattalarga nisbatan ishlatiladi.
2. Kundalik muloyim uslub (-아요 / -어요): Kundalik hayotda hamkasblar, do‘stlar, do‘kon va kafeda eng ko‘p ishlatiladi.

Eng muhim 10 ta ibora:
• 안녕하세요 [annyeonghaseyo] — Assalomu alaykum / Salom (kun bo‘yi ishlatiladi)
• 감사합니다 [kamsahamnida] / 고마워요 [gomawoyo] — Rahmat
• 죄송합니다 [joesonghamnida] / 미안해요 [mianhaeyo] — Kechirasiz / Uzr
• 괜찮아요 [gwaenchanayo] — Hammasi joyida / Zarari yo‘q
• 네 [ne] — Ha / Xo‘p | 아니요 [aniyo] — Yo‘q
• 만나서 반갑습니다 [mannaseo pangapseumnida] — Tanishganimdan xursandman!`,
          concepts: [
            {
              term: '안녕히 가세요 [annyeonghi gaseyo]',
              definition:
                'Xayr, yaxshi boring! (Ketayotgan odamga aytiladi, chunki 가다 = bormoq).'
            },
            {
              term: '안녕히 계세요 [annyeonghi gyeseyo]',
              definition:
                'Xayr, yaxshi qoling! (Joyida qolayotgan odamga, masalan do‘kondan chiqayotganda sotuvchiga aytiladi).'
            },
            {
              term: '잠시만요 [jamshimanyo]',
              definition:
                'Bir daqiqa kuting / Kechirasiz, o‘tib olay (ko‘chada yoki xizmat ko‘rsatishda).'
            }
          ],
          stepByStep: [
            '1-Qadam: Kunni boshlashda hammaga birdek "안녕하세요!" deb murojaat qiling.',
            '2-Qadam: Rahmat aytish uchun rasmiy "감사합니다" yoki yumshoq "고마워요" ni tanlang.',
            '3-Qadam: Xayrlashganda kim ketayotganiga qarang: siz qolsangiz "안녕히 가세요", siz ketsangiz "안녕히 계세요" deng.',
            '4-Qadam: Tanishuvda "만나서 반갑습니다!" iborasini qo‘shing.'
          ],
          examples: [
            {
              title: '1-Misol: Do‘konda muloqot',
              scenario: 'Xaridor do‘konga kirib, to‘lov qilgach xayrlashmoqda.',
              solution:
                'Kirishda: 안녕하세요! To‘lagandan keyin: 감사합니다! Chiqib ketayotib sotuvchiga: 안녕히 계세요! (Yaxshi qoling!).',
              codeOrFormula: 'Sotuvchi: 안녕히 가세요! | Xaridor: 안녕히 계세요!'
            },
            {
              title: '2-Misol: Yangi ustoz bilan uchrashuv',
              scenario: 'Marjona ustoz bilan birinchi darsda rasmiy salomlashish.',
              solution:
                '안녕하세요, 선생님! 만나서 반갑습니다. (Assalomu alaykum, ustoz! Tanishganimdan xursandman.)',
              codeOrFormula: '안녕하세요, 선생님! 만나서 반갑습니다.'
            },
            {
              title: '3-Misol: Tasodifan turtib yuborganda',
              scenario: 'Jamoat joyida uzr so‘rash va javob qaytarish.',
              solution:
                '죄송합니다! (Kechirasiz!) -> 아니요, 괜찮아요. (Yo‘q, hammasi joyida.)',
              codeOrFormula: '죄송합니다! — 아니요, 괜찮아요.'
            }
          ],
          practicalExercises: [
            'Oila a’zolaringizga bugun koreyscha "안녕하세요" va "감사합니다" deb murojaat qiling.',
            '안녕히 가세요 va 안녕히 계세요 iboralari ishlatiladigan 2 ta qisqa dialog yozing.',
            'Yangi so‘zlarni talaffuz qilib ovozli tarzda takrorlang.'
          ],
          keyTakeaways: [
            '안녕하세요 ertalab ham, tushda ham, kechqurun ham universal salomlashuvdir.',
            '가다 (ketmoq) → 가세요 (yaxshi boring); 계시다 (qolmoq) → 계세요 (yaxshi qoling).',
            'Rasmiy -ㅂ니다/습니다 va kundalik -아요/어요 ikkalasi ham muloyim hisoblanadi.'
          ],
          completionCriteria:
            'Salomlashuv iboralari o‘yinini yakunlash va tanishuv matniga tayyorlanish.',
          gameType: 'word-match',
          assignmentId: 'assign-kr-intro',
          videoLesson: {
            title: 'Video Dars 4: Koreyscha Salomlashish, Rahmat va Uzr So‘rash Iboralari',
            videoUrl: 'https://www.youtube.com/embed/ZmV_3sRmJNo',
            watchUrl: 'https://www.youtube.com/watch?v=ZmV_3sRmJNo',
            durationMinutes: 7,
            instructorNoteUz:
              "Haqiqiy koreys nutqidagi ohang bilan 안녕하세요, 감사합니다, 죄송합니다 va xayrlashuvning ikki shaklini (가세요 / 계세요) tinglab takrorlang.",
            transcript:
              '안녕하세요 (Salom) · 감사합니다 (Rahmat) · 죄송합니다 (Kechirasiz) · 안녕히 가세요 (Yaxshi boring) · 안녕히 계세요 (Yaxshi qoling)',
            keyPhrases: [
              { korean: '안녕하세요', pronunciation: 'an-nyeong-ha-se-yo', meaningUz: 'Assalomu alaykum / Salom' },
              { korean: '감사합니다', pronunciation: 'gam-sa-ham-ni-da', meaningUz: 'Katta rahmat' },
              { korean: '죄송합니다', pronunciation: 'joe-song-ham-ni-da', meaningUz: 'Kechirasiz / Uzr' },
              { korean: '안녕히 가세요', pronunciation: 'an-nyeong-hi ga-se-yo', meaningUz: 'Yaxshi boring' }
            ]
          }
        },
        {
          id: 'les-kr-5',
          title: '5-Dars: O‘zini Tanishtirish — "-이에요/-예요" va Mavzu Qo‘shimchasi (-은/-는)',
          order: 2,
          durationMinutes: 35,
          goals: [
            'Shaxsiy olmoshlar: 저 (men - kamtar), 저는 (men esa)',
            'Mavzu qo‘shimchasi (-은 / -는) ni unli va undoshga qarab to‘g‘ri qo‘shish',
            '"-dir / bo‘lmoq" bog‘lamasi (-이에요 / -예요) bilan ism, millat va kasbni aytish'
          ],
          theory: `Koreys tilida gap oxirida doim fe'l yoki ot-kesim bog‘lamasi turadi. O‘zbek tilida "Men talabaman", "U o‘zbekistonlik" deganda oxiriga "-man/-dir" qo‘shilganidek, koreys tilida -이에요 yoki -예요 qo‘shiladi.

1. Mavzu qo‘shimchasi (-은 / -는): Gap kim yoki nima haqida ketayotganini bildiradi.
   • So‘z BATCHIM (undosh) bilan tugasa → -은 (masalan: 이름은 [ireum-eun] — ism esa)
   • So‘z UNLI bilan tugasa → -는 (masalan: 저는 [jeo-neun] — men esa)

2. Ot-kesim bog‘lamasi (-이에요 / -예요 = "...dir / ...man"):
   • Ot BATCHIM bilan tugasa → -이에요 (학생이에요 — talabaman, 선생님이에요 — o‘qituvchiman)
   • Ot UNLI bilan tugasa → -예요 (마르조나예요 — Marjonaman, 우즈베키스탄 사람이에요 — O‘zbekistonlikman)

Shuningdek, savol berish uchun oxirgi intonatsiyani ko‘tarish kifoya!
"학생이에요." (Talabaman.) → "학생이에요?" (Siz talabamisiz?)`,
          concepts: [
            {
              term: '저 (Jeo) vs 나 (Na)',
              definition:
                '저 — kattalar va notanishlar bilan gaplashganda ishlatiladigan kamtar "men". 나 — yaqin do‘stlar orasida.'
            },
            {
              term: '-은 / -는 (Mavzu qo‘shimchasi)',
              definition:
                'Batchimli otga -은 (책은), unlili otga -는 (저는) qo‘shilib gapning asosiy mavzusini ajratadi.'
            },
            {
              term: '-이에요 / -예요 (Bog‘lama)',
              definition:
                'Batchimli otga -이에요 (한국 사람이에요), unlili otga -예요 (친구예요) qo‘shiladi.'
            }
          ],
          stepByStep: [
            '1-Qadam: Gapni 저는 (Men esa) bilan boshlang.',
            '2-Qadam: Ismingizni yozing va oxirgi harfiga qarang (batchim bormi?).',
            '3-Qadam: Batchim bo‘lsa -이에요, unli bo‘lsa -예요 qo‘shing.',
            '4-Qadam: Millat va kasbingizni ham shu qolipda qo‘shing: 저는 우즈베키스탄 사람이에요. 저는 학생이에요.'
          ],
          examples: [
            {
              title: '1-Misol: O‘qituvchining o‘zini tanishtirishi',
              scenario: 'Marjona ustoz birinchi darsda o‘zini tanishtirmoqda.',
              solution:
                '안녕하세요! 저는 마르조나예요. 한국어 선생님이에요. (Assalomu alaykum! Men Marjonaman. Koreys tili o‘qituvchisiman.)',
              codeOrFormula: '저는 마르조나예요. 선생님이에요.'
            },
            {
              title: '2-Misol: Talabaning millati va kasbi',
              scenario: 'Alisher ismli o‘quvchi o‘zini tanishtirishi.',
              solution:
                '"알리셰르" oxiri unli (르) → 알리셰르예요. "우즈베키스탄 사람" oxiri batchim (ㅁ) → 사람이에요.',
              codeOrFormula: '저는 알리셰르예요. 우즈베키스탄 사람이에요. 학생이에요.'
            },
            {
              title: '3-Misol: Narsalarni ko‘rsatish (이것 / 그것 / 저것)',
              scenario: 'Yaqin va uzoqdagi narsalarning nomini so‘rash.',
              solution:
                '이것은 뭐예요? (Bu nima?) — 이것은 책이에요. (Bu kitob.)',
              codeOrFormula: '이것은 책이에요. | 저것은 가방이에요.'
            }
          ],
          practicalExercises: [
            'O‘zingiz haqingizda 4 ta gap yozing: Salomlashish + Ism + Millat + Kasb/O‘quvchi ekanligingiz.',
            'Quyidagi so‘zlarga to‘g‘ri qo‘shimchani tanlang (-이에요 yoki -예요): 의사 (shifokor), 가수 (qo‘shiqchi), 친구 (do‘st), 컴퓨터 (kompyuter), 회사원 (ofis xodimi).',
            '2-Topshiriq (자기소개) ni bajarib ustozga topshiring.'
          ],
          keyTakeaways: [
            'Batchim bor → -은 / -이에요; Batchim yo‘q (unli) → -는 / -예요.',
            'Koreys tilida savol yasash uchun so‘z tartibini o‘zgartirish shart emas — oxirini ko‘tarinki ohangda o‘qish yetarli.',
            '이름이 뭐예요? — Ismingiz nima?'
          ],
          completionCriteria:
            'O‘zini tanishtirish vazifasini topshirish va grammatika testida qatnashish.',
          quizId: 'quiz-kr-grammar',
          gameType: 'fill-blank',
          assignmentId: 'assign-kr-intro',
          videoLesson: {
            title: 'Video Dars 5: O‘zini Tanishtirish — 은/는 va 이에요/예요 Amaliyoti',
            videoUrl: 'https://www.youtube.com/embed/V0h0NEVqMks',
            watchUrl: 'https://www.youtube.com/watch?v=V0h0NEVqMks',
            durationMinutes: 9,
            instructorNoteUz:
              "Videoda 'Men ...man' (-이에요/-예요) va mavzu qo'shimchasi (-은/-는) yordamida ism, millat va kasbni tabiiy dialoglarda qo'llash ko'rsatilgan.",
            transcript:
              '안녕하세요! 저는 마르조나예요. 우즈베키스탄 사람이에요. 만나서 반갑습니다!',
            keyPhrases: [
              { korean: '저는 학생이에요', pronunciation: 'jeo-neun hak-saeng-i-e-yo', meaningUz: 'Men talabaman' },
              { korean: '선생님이에요', pronunciation: 'seon-saeng-nim-i-e-yo', meaningUz: 'O‘qituvchiman' },
              { korean: '이름이 뭐예요?', pronunciation: 'i-reu-mi mwo-ye-yo?', meaningUz: 'Ismingiz nima?' },
              { korean: '만나서 반갑습니다', pronunciation: 'man-na-seo ban-gap-seum-ni-da', meaningUz: 'Tanishganimdan xursandman' }
            ]
          }
        }
      ]
    },
    {
      id: 'mod-kr-3',
      title: '3-Modul: Sonlar, Vaqt va Kundalik Hayot',
      order: 3,
      description:
        "Koreyscha va Xitoy-koreyscha ikki son tizimi, soat aytish, pul birligi, joylashuv va 'bor/yo'q' (있다/없다).",
      lessons: [
        {
          id: 'les-kr-6',
          title: '6-Dars: Ikki Xil Son Tizimi — Koreys (하나, 둘) va Xitoy-Koreys (일, 이, 삼)',
          order: 1,
          durationMinutes: 40,
          goals: [
            '1 dan 10 gacha bo‘lgan asli koreys sonlarini (하나, 둘, 셋, 넷, 다섯...) yodlash',
            'Xitoy-koreys sonlarini (일, 이, 삼, 사, 오, 육, 칠, 팔, 구, 십) yodlash',
            'Soat aytishda (시 — koreyscha, 분 — xitoycha) ikki tizimni birga to‘g‘ri qo‘llash'
          ],
          theory: `Koreys tilining eng qiziqarli xususiyatlaridan biri — unda IKKITA parallel son tizimi mavjud! Qaysi vaziyatda qaysinisini ishlatishni boshidan aniq bilib olish kerak:

1. XITOY-KOREYS SONLARI (한자어 수사):
   1 일(il), 2 이(i), 3 삼(sam), 4 사(sa), 5 오(o), 6 육(yuk), 7 칠(chil), 8 팔(pal), 9 구(gu), 10 십(ship), 100 백(baek), 1000 천(cheon), 10000 만(man).
   Qayerda ishlatiladi?
   • Daqiqa (분), Sana (yil/oy/kun), Telefon raqami, Pul narxi (원 — Von), Qavat (층), Dars tartib raqami (과).

2. ASLI KOREYS SONLARI (고유어 수사):
   1 하나(hana), 2 둘(dul), 3 셋(set), 4 넷(net), 5 다섯(daseot), 6 여섯(yeoseot), 7 일곱(ilgop), 8 여덟(yeodeol), 9 아홉(ahop), 10 열(yeol), 20 스물(seumul).
   DIQQAT: Hisob so‘zlari (개 dona, 명 kishi, 시 soat, 살 yosh) oldida 1, 2, 3, 4 va 20 qisqaradi:
   하나 → 한, 둘 → 두, 셋 → 세, 넷 → 네, 스물 → 스무!
   Qayerda ishlatiladi?
   • Soat (시), Yosh (살), Narsalarni sanash (개), Odamlarni sanash (명/분), Stakan/chashka (잔).`,
          concepts: [
            {
              term: 'Soat formulas: [Koreys] 시 + [Xitoy] 분',
              definition:
                'Soat uchun koreys soni (한 시, 두 시), daqiqa uchun esa xitoy-koreys soni ishlatiladi: 2:30 = 두 시 삼십 분 (yoki 반 — yarim).'
            },
            {
              term: 'Hisob so‘zlari (Counters)',
              definition:
                '개 (narsa/dona), 명 (odam), 마리 (hayvon), 권 (kitob), 잔 (finjon/stakan).'
            }
          ],
          stepByStep: [
            '1-Qadam: Xitoy-koreyscha 1–10 ni ritm bilan yodlang: 일 이 삼 사 오 육 칠 팔 구 십.',
            '2-Qadam: 11–99 ni yasash juda oson: 15 = 십오 (10+5), 24 = 이십사 (2×10+4).',
            '3-Qadam: Koreyscha 1–10 ni yodlang va qisqargan shakllarini eslab qoling (한, 두, 세, 네).',
            '4-Qadam: Soatni ayting: 지금 몇 시예요? (Hozir soat necha?) → 세 시 십 분이에요 (Soat 3:10).'
          ],
          examples: [
            {
              title: '1-Misol: Kafeda buyurtma berish',
              scenario: 'Do‘konda ikki stakan qahva va uchta olma olish.',
              solution:
                '둘 → 두, 셋 → 세 ga qisqaradi: 커피 두 잔 주세요. 사과 세 개 주세요.',
              codeOrFormula: '커피 두 잔 = 2 stakan qahva | 사과 세 개 = 3 ta olma'
            },
            {
              title: '2-Misol: Soat necha bo‘ldi?',
              scenario: 'Soat 9:15 va 12:30 ni koreys tilida aytish.',
              solution:
                '9 = 아홉 시, 15 = 십오 분 → 아홉 시 십오 분이에요. 12:30 → 열두 시 반이에요.',
              codeOrFormula: '9:15 = 아홉 시 십오 분 | 12:30 = 열두 시 반'
            },
            {
              title: '3-Misol: Narx so‘rash (얼마예요?)',
              scenario: 'Kitob narxi 15,000 von ekanligini o‘qish.',
              solution:
                'Pulda xitoy-koreys soni ishlatiladi: 10,000 (만) + 5,000 (오천) + 원 = 만 오천 원이에요.',
              codeOrFormula: '이 책은 얼마예요? — 만 오천 원이에요.'
            }
          ],
          practicalExercises: [
            'Hozirgi soatni koreys tilida yozing (masalan: 여덟 시 이십 분이에요).',
            'Yoshingizni va telefon raqamingizning oxirgi 4 ta raqamini koreyscha yozib chiqing.',
            '35, 48, 72 sonlarini xitoy-koreys tizimida yozing (삼십오, 사십팔, 칠십이).'
          ],
          keyTakeaways: [
            'Soat (시), yosh (살) va dona (개) uchun koreys soni (한, 두, 세, 네) ishlatiladi.',
            'Daqiqa (분), sana, narx (원) va telefon raqami uchun xitoy-koreys soni (일, 이, 삼) ishlatiladi.',
            '20 daqiqa emas, 30 daqiqani qisqacha 반 (yarim) deyish mumkin.'
          ],
          completionCriteria: 'Sonlar bo‘yicha Tezkor Viktorinani bajarish.',
          quizId: 'quiz-kr-grammar',
          gameType: 'speed-quiz',
          videoLesson: {
            title: 'Video Dars 6: Koreys (하나, 둘) va Xitoy-Koreys (일, 이, 삼) Sonlari & Soat',
            videoUrl: 'https://www.youtube.com/embed/7xOjbRS9cJM',
            watchUrl: 'https://www.youtube.com/watch?v=7xOjbRS9cJM',
            durationMinutes: 12,
            instructorNoteUz:
              "Ikki xil koreys son tizimini qachon ishlatishni, 1–4 sonlarining hisob so'zlari oldida qisqarishini (한, 두, 세, 네) va soat aytishni video orqali mustahkamlang.",
            transcript:
              '하나, 둘, 셋, 넷, 다섯 (Koreys) | 일, 이, 삼, 사, 오 (Xitoy-koreys) | 지금 세 시 십 분이에요 (Hozir 3:10)',
            keyPhrases: [
              { korean: '하나, 둘, 셋', pronunciation: 'ha-na, dul, set', meaningUz: 'Bir, ikki, uch (Asli koreys)' },
              { korean: '일, 이, 삼', pronunciation: 'il, i, sam', meaningUz: 'Bir, ikki, uch (Xitoy-koreys)' },
              { korean: '지금 몇 시예요?', pronunciation: 'ji-geum myeot si-ye-yo?', meaningUz: 'Hozir soat necha?' },
              { korean: '커피 두 잔 주세요', pronunciation: "k'eo-p'i du jan ju-se-yo", meaningUz: 'Ikki stakan qahva bering' }
            ]
          }
        },
        {
          id: 'les-kr-7',
          title: '7-Dars: Joylashuv, "Bor/Yo‘q" (있다 / 없다) va O‘rin Qo‘shimchasi (에 / 에서)',
          order: 2,
          durationMinutes: 35,
          goals: [
            '있다 (bor/mavjud) va 없다 (yo‘q) fe’llarini present tensda qo‘llash (있어요 / 없어요)',
            'Joylashuv so‘zlari: 위 (ustida), 아래/밑 (tagida), 앞 (oldida), 뒤 (orqasida), 안 (ichida), 옆 (yonida)',
            '-에 (statik joy/yo‘nalish) va -에서 (harakat bajariladigan joy) farqini ajratish'
          ],
          theory: `Koreys tilida "Menda vaqt bor" yoki "Stol ustida kitob bor" degan gaplarning hammasi bitta "있다" (mavjud bo‘lmoq) fe'li bilan yasaladi. Inkor shakli esa "없다" (yo‘q bo‘lmoq).

1. Hozirgi zamonda:
   • 있다 → 있어요 [isseoyo] — bor / mavjud
   • 없다 → 없어요 [eopseoyo] — yo‘q

2. Joylashuv qolipi: [Joy] + 에 + [Narsa] + 이/가 있어요.
   Masalan: 교실에 학생이 있어요. (Sinfxonada o‘quvchi bor.)
   Aniq joylashuv so‘zlari: 위 (tepa/ust), 아래 (past), 앞 (old), 뒤 (orqa), 안 (ich), 옆 (yon).
   Masalan: 책상 위에 컴퓨터가 있어요. (Stol ustida kompyuter bor.)

3. -에 vs -에서 farqi:
   • -에: Narsa qayerda TURGANINI (있다/없다) yoki qayerga BORAYOTGANINI (가다/오다) bildiradi (학교에 가요 — maktabga boryapman).
   • -에서: Biror HARAKAT qayerda sodir bo‘layotganini bildiradi (도서관에서 공부해요 — kutubxonada o‘qiyapman).`,
          concepts: [
            {
              term: '있어요 / 없어요',
              definition:
                'Mavjudlik yoki egalikni bildiradi: 시간이 있어요 (Vaqtim bor) / 돈이 없어요 (Pulim yo‘q).'
            },
            {
              term: '-에 (Static Location / Destination)',
              definition:
                '있다, 없다, 살다, 가다, 오다 fe’llari bilan ishlatiladi (집에 있어요 — uydaman).'
            },
            {
              term: '-에서 (Action Location)',
              definition:
                '공부하다, 일하다, 먹다 kabi faol harakat fe’llari bilan ishlatiladi (카페에서 커피를 마셔요 — kafeda kofe ichyapman).'
            }
          ],
          stepByStep: [
            '1-Qadam: Narsaning o‘rnini aytish uchun [Katta joy] + [O‘rin so‘zi] + 에 tartibida yozing (가방 안에 — sumka ichida).',
            '2-Qadam: Mavjud bo‘lgan narsaga -이/가 qo‘shing (열쇠가 — kalit).',
            '3-Qadam: Oxiriga 있어요 yoki 없어요 qo‘ying: 가방 안에 열쇠가 있어요.',
            '4-Qadam: Harakat joyi bo‘lsa -에 emas, -에서 ishlating!'
          ],
          examples: [
            {
              title: '1-Misol: Xonadagi narsalarni tasvirlash',
              scenario: 'Stol ustida telefon va kitob borligini aytish.',
              solution:
                '책상 위에 책하고 휴대폰이 있어요. (Stol ustida kitob va telefon bor.)',
              codeOrFormula: '책상 위에 책이 있어요. | 의자 아래에 가방이 있어요.'
            },
            {
              title: '2-Misol: Egalikni bildirish (Vaqt bormi?)',
              scenario: 'Do‘stingizdan bugun vaqti bor-yo‘qligini so‘rash.',
              solution:
                '오늘 시간이 있어요? — 네, 있어요. / 아니요, 시간이 없어요.',
              codeOrFormula: '시간이 있어요? — 네, 있어요.'
            },
            {
              title: '3-Misol: -에 va -에서 ni solishtirish',
              scenario: 'Maktabga borish vs Maktabda o‘qish.',
              solution:
                'Borish (가다) → 학교에 가요. O‘qish (공부하다) → 학교에서 공부해요.',
              codeOrFormula: '학교에 가요 (boraman) | 학교에서 공부해요 (o‘qiyman)'
            }
          ],
          practicalExercises: [
            'Xonangizda nima qayerda joylashganini tasvirlab 4 ta gap yozing (위, 안, 옆 so‘zlarini ishlating).',
            'Bo‘sh joyga -에 yoki -에서 qo‘ying: 집___ 자요 (uyda uxlayman); 도서관___ 가요 (kutubxonaga boraman).',
            'Kundalik tartib topshirig‘ida joylashuv qo‘shimchalarini qo‘llang.'
          ],
          keyTakeaways: [
            '있다/없다, 가다/오다 fe’llari bilan doim -에 ishlatiladi.',
            'Barcha boshqa harakat fe’llari bilan joyni ko‘rsatishda -에서 ishlatiladi.',
            '이/가 있어요 savoli ham egalik ("Sizda ... bormi?"), ham joylashuvni so‘raydi.'
          ],
          completionCriteria: 'Bo‘sh joyni to‘ldirish mashg‘ulotini bajarish.',
          gameType: 'fill-blank',
          videoLesson: {
            title: 'Video Dars 7: Joylashuv va Mavjudlik — 에 있어요 / 없어요 va 에서',
            videoUrl: 'https://www.youtube.com/embed/msAY1ZXH1EM',
            watchUrl: 'https://www.youtube.com/watch?v=msAY1ZXH1EM',
            durationMinutes: 10,
            instructorNoteUz:
              "Ushbu darsda narsa va insonlarning joylashuvini (위, 아래, 안, 옆) aytish hamda '-에' va '-에서' qo'shimchalarini adashtirmaslik misollar bilan ko'rsatiladi.",
            transcript:
              '책상 위에 책이 있어요 (Stol ustida kitob bor) | 도서관에서 공부해요 (Kutubxonada o‘qiyapman)',
            keyPhrases: [
              { korean: '시간이 있어요', pronunciation: 'si-ga-ni i-sseo-yo', meaningUz: 'Vaqtim bor' },
              { korean: '집에 없어요', pronunciation: 'ji-be eop-seo-yo', meaningUz: 'Uyda yo‘q' },
              { korean: '책상 위에 있어요', pronunciation: 'chaek-sang wi-e i-sseo-yo', meaningUz: 'Stol ustida bor' },
              { korean: '학교에서 공부해요', pronunciation: 'hak-gyo-e-seo gong-bu-hae-yo', meaningUz: 'Maktabda o‘qiyapman' }
            ]
          }
        }
      ]
    },
    {
      id: 'mod-kr-4',
      title: '4-Modul: Asosiy Grammatika va Erkin Gap Tuzish (SOV)',
      order: 4,
      description:
        "Fe'llarni hozirgi zamonda tuslash (-아요/-어요/-해요), ega/to'ldiruvchi qo'shimchalari (이/가, 을/를) va inkor.",
      lessons: [
        {
          id: 'les-kr-8',
          title: '8-Dars: Fe’llarni Hozirgi Zamonda Tuslash (-아요 / -어요 / -해요) va -을/-를',
          order: 1,
          durationMinutes: 45,
          goals: [
            'Koreyscha gap tuzilishini (Ega + To‘ldiruvchi + Fe’l — SOV) mukammal qo‘llash',
            'To‘ldiruvchi qo‘shimchasi (-을 / -를) ni to‘g‘ri tanlash',
            'Lug‘atdagi -다 bilan tugagan fe’llarni hozirgi zamon -아요 / -어요 / -해요 shakliga o‘girish'
          ],
          theory: `Tabriklaymiz! Koreys tilida mustaqil gaplar tuzish bosqichiga yetib keldingiz.

1. KOREYS GAP TARTIBI (SOV — Ega + To‘ldiruvchi + Fe’l):
   O‘zbek tiliga judayam o‘xshash! Fe’l hamisha gapning eng OXIRIDA keladi:
   "Men koreys tilini o‘rganyapman" = 저는 (Men) + 한국어를 (koreys tilini) + 공부해요 (o‘rganyapman).

2. TO‘LDIRUVCHI QO‘SHIMCHASI (-을 / -를 — "...ni"):
   • Ot BATCHIM bilan tugasa → -을 (밥을 먹어요 — ovqat yeyapman, 책을 읽어요 — kitob o‘qiyapman)
   • Ot UNLI bilan tugasa → -를 (한국어를 공부해요, 우유를 마셔요 — sut ichyapman)

3. FE’LNI HOZIRGI ZAMONDA TUSLASH (Lug‘at shakli -다 ni olib tashlaymiz):
   Qolgan o‘zakning oxirgi unlisiga qaraymiz:
   • O‘zakda ㅏ yoki ㅗ unlisi bo‘lsa → -아요 (가다 → 가요 [boraman], 보다 → 봐요 [ko‘raman], 좋다 → 좋아요 [yaxshi])
   • Boshqa barcha unlilar (ㅓ, ㅜ, ㅡ, ㅣ) bo‘lsa → -어요 (먹다 → 먹어요 [yeyman], 읽다 → 읽어요 [o‘qiyman], 마시다 → 마셔요 [ichaman])
   • 하다 bilan tugaydigan barcha fe’llar → -해요 (공부하다 → 공부해요, 일하다 → 일해요, 사랑하다 → 사랑해요)

4. INKOR YASASH (안 = ...mayman):
   Fe’lning oldiga шунчаки "안" qo‘ying: 안 가요 (bormayman), 안 먹어요 (yemayman). "하다" fe’llarida esa o‘rtasiga: 공부 안 해요.`,
          concepts: [
            {
              term: 'Unli uyg‘unligi (ㅏ/ㅗ → -아요)',
              definition:
                'Fe’l o‘zagida yorug‘ unlilar (ㅏ, ㅗ) bo‘lsa -아요, qolgan barcha holatlarda -어요 ulanadi.'
            },
            {
              term: '하다 → 해요',
              definition:
                'Ot + 하다 dan yasalgan yuzlab fe’llar (공부하다 o‘qimoq, 운동하다 sport qilmoq, 요리하다 pishirmoq) doim 해요 ga aylanadi.'
            },
            {
              term: '-을 / -를 (Object Particle)',
              definition:
                'Harakat qaratilgan ob’ektni bildiradi (o‘zbekcha tushum kelishigi "-ni").'
            }
          ],
          stepByStep: [
            '1-Qadam: Lug‘at fe’lidan -다 qo‘shimchasini olib tashlang (masalan: 먹다 → 먹, 공부하다 → 공부하).',
            '2-Qadam: 하다 bo‘lsa darhol 해요 qiling (공부해요).',
            '3-Qadam: O‘zakda ㅏ yoki ㅗ bo‘lsa -아요, boshqa unli bo‘lsa -어요 qo‘shing (먹 + 어요 = 먹어요).',
            '4-Qadam: Ega + Vaqt/Joy + To‘ldiruvchi(-을/를) + Fe’l tartibida to‘liq gap tuzing!'
          ],
          examples: [
            {
              title: '1-Misol: Ertalabki odatlar',
              scenario: 'Kofe ichish va koreys tilini o‘rganish haqida gap.',
              solution:
                '저는 아침에 커피를 마셔요. 그리고 한국어를 공부해요. (Men ertalab kofe ichaman. Va koreys tilini o‘rganaman.)',
              codeOrFormula: '저는 아침에 커피를 마셔요. 그리고 한국어를 공부해요.'
            },
            {
              title: '2-Misol: Do‘st bilan suhbat (Savol va Inkor)',
              scenario: 'Do‘stingizdan tushlik yegan-yemaganini so‘rash.',
              solution:
                '밥을 먹어요? — 아니요, 지금 안 먹어요. (Ovqat yeyapsizmi? — Yo‘q, hozir yemayapman.)',
              codeOrFormula: '지금 밥을 먹어요? — 아니요, 안 먹어요.'
            },
            {
              title: '3-Misol: Kutubxonada kitob o‘qish',
              scenario: 'Harakat joyi (-에서) va to‘ldiruvchi (-을) ni birlashtirish.',
              solution:
                '오늘 도서관에서 한국어 책을 읽어요. (Bugun kutubxonada koreys tili kitobini o‘qiyapman.)',
              codeOrFormula: '도서관에서 한국어 책을 읽어요.'
            }
          ],
          practicalExercises: [
            'Quyidagi fe’llarni hozirgi zamonga o‘giring: 자다 (uxlamoq), 먹다 (yemoq), 마시다 (ichmoq), 쓰다 (yozmoq — 써요), 운동하다 (sport bilan shug‘ullanmoq).',
            'Bog‘lovchilar 그리고 (va) hamda 하지만 (lekin) yordamida kundalik tartibingiz haqida 6 ta gap yozing.',
            'Yakuniy 0-daraja grammatika testini topshiring!'
          ],
          keyTakeaways: [
            'Koreyscha gap tartibi o‘zbek tilidek fe’l bilan yakunlanadi (SOV).',
            'Batchimli otga -을, unlili otga -를 qo‘shiladi.',
            'ㅏ/ㅗ → -아요 | boshqa unli → -어요 | 하다 → 해요; inkor uchun fe’ldan oldin 안 qo‘yiladi.'
          ],
          completionCriteria:
            'Koreys tili 0-daraja testidan kamida 80% natija olish va kundalik tartib topshirig‘ini topshirish.',
          quizId: 'quiz-kr-grammar',
          gameType: 'word-builder',
          assignmentId: 'assign-kr-daily',
          videoLesson: {
            title: 'Video Dars 8: Fe’llarni Hozirgi Zamonda Tuslash (-아요 / -어요 / -해요)',
            videoUrl: 'https://www.youtube.com/embed/wzAypph_trI',
            watchUrl: 'https://www.youtube.com/watch?v=wzAypph_trI',
            durationMinutes: 11,
            instructorNoteUz:
              "Koreys tilida gap tuzishning yuragi — fe'l o'zagidan '-다' ni olib tashlab ㅏ/ㅗ ga qarab '-아요' yoki '-어요' hamda '-하다 → 해요' ga aylantirishni videodan o'rganing.",
            transcript:
              '가다 → 가요 | 먹다 → 먹어요 | 마시다 → 마셔요 | 공부하다 → 공부해요 | 저는 한국어를 공부해요',
            keyPhrases: [
              { korean: '한국어를 공부해요', pronunciation: 'han-gu-geo-reul gong-bu-hae-yo', meaningUz: 'Koreys tilini o‘rganyapman' },
              { korean: '밥을 먹어요', pronunciation: 'ba-beul meo-geo-yo', meaningUz: 'Ovqat yeyapman' },
              { korean: '커피를 마셔요', pronunciation: "k'eo-p'i-reul ma-syeo-yo", meaningUz: 'Qahva ichyapman' },
              { korean: '오늘 안 가요', pronunciation: 'o-neul an ga-yo', meaningUz: 'Bugun bormayman' }
            ]
          }
        }
      ]
    }
  ]
};

export const INITIAL_KOREAN_TESTS: Test[] = [
  {
    id: 'quiz-kr-hangul',
    title: 'Hangul Alifbosi, Bo‘g‘in va Batchim Bo‘yicha Sinov',
    description:
      "Koreys alifbosidagi unlilar, undoshlar, qo'sh harflar va batchim talaffuz qoidalarini tekshiruvchi test.",
    courseId: KOREAN_COURSE_ID,
    lessonId: 'les-kr-1',
    teacherId: MARJONA_KOREAN_OWNER_ID,
    timeLimitMinutes: 15,
    passingScore: 75,
    maxAttempts: 5,
    createdAt: SEED_TIMESTAMP,
    questions: [
      {
        id: 'kr-q1',
        type: 'single',
        prompt: "Bo'g'in boshida keladigan 'ㅇ' undoshi qanday tovush beradi?",
        options: [
          'Tovushsiz (faqat tayanch vazifasini bajaradi)',
          '"ng" tovushini beradi',
          '"h" tovushini beradi',
          '"y" tovushini beradi'
        ],
        correctAnswer: 0,
        points: 10,
        explanation:
          "ㅇ harfi bo'g'in boshida kelganda o'qilmaydi (아 = a), faqat batchimda (pastda) kelganda 'ng' tovushini beradi."
      },
      {
        id: 'kr-q2',
        type: 'single',
        prompt: '"우유" so‘zi qanday o‘qiladi va nimani anglatadi?',
        options: [
          'oi — bodring',
          'ai — bola',
          'uyu — sut',
          'yeou — tulki'
        ],
        correctAnswer: 2,
        points: 10,
        explanation: '우 [u] + 유 [yu] = 우유 [uyu] — Sut.'
      },
      {
        id: 'kr-q3',
        type: 'single',
        prompt: 'Quyidagi qaysi qator faqat kuchli nafasli (aspirated) undoshlardan iborat?',
        options: [
          'ㄱ, ㄴ, ㄷ, ㄹ',
          'ㅋ, ㅌ, ㅍ, ㅊ',
          'ㄲ, ㄸ, ㅃ, ㅉ',
          'ㅁ, ㅂ, ㅅ, ㅇ'
        ],
        correctAnswer: 1,
        points: 10,
        explanation:
          "ㅋ [k'], ㅌ [t'], ㅍ [p'], ㅊ [ch'] kuchli nafas oqimi bilan talaffuz qilinadi."
      },
      {
        id: 'kr-q4',
        type: 'single',
        prompt: '"한국어" (Koreys tili) so‘zi Liaison (연음 법칙) qoidasiga ko‘ra qanday talaffuz qilinadi?',
        options: ['[한구거 / hangugo]', '[한국어 / han-kuk-eo]', '[한누거 / hannugo]', '[한국어 / han-gug]'],
        correctAnswer: 0,
        points: 10,
        explanation:
          'Pastdagi ㄱ batchimi keyingi bo‘g‘in boshidagi ㅇ tovushsiz undoshining o‘rniga ko‘chib [한구거] shaklida o‘qiladi.'
      },
      {
        id: 'kr-q5',
        type: 'true_false',
        prompt: 'Koreys tilida tik chiziqli unlilar (ㅏ, ㅓ, ㅣ) undoshning o‘ng tomoniga, yotiq unlilar (ㅗ, ㅜ, ㅡ) esa pastiga yoziladi.',
        options: ['To‘g‘ri', 'Noto‘g‘ri'],
        correctAnswer: 0,
        points: 10,
        explanation: 'Masalan: 아 (o‘ngga), 오 (pastga).'
      }
    ]
  },
  {
    id: 'quiz-kr-grammar',
    title: 'Koreys Tili 0-Daraja: Tanishuv, Sonlar va Hozirgi Zamon Testi',
    description:
      "-은/-는, -이에요/-예요, koreys/xitoy sonlari, -에/-에서 va -아요/-어요/-해요 grammatikasi bo'yicha yakuniy imtihon.",
    courseId: KOREAN_COURSE_ID,
    lessonId: 'les-kr-8',
    teacherId: MARJONA_KOREAN_OWNER_ID,
    timeLimitMinutes: 20,
    passingScore: 75,
    maxAttempts: 5,
    createdAt: SEED_TIMESTAMP,
    questions: [
      {
        id: 'kr-g1',
        type: 'single',
        prompt: '"저는 학생___." (Men talabaman) gapida bo‘sh joyga qaysi qo‘shimcha mos keladi?',
        options: ['-예요', '-이에요', '-은', '-를'],
        correctAnswer: 1,
        points: 10,
        explanation: '학생 so‘zi batchim (ㅇ) bilan tugagani uchun -이에요 qo‘shiladi: 학생이에요.'
      },
      {
        id: 'kr-g2',
        type: 'single',
        prompt: 'Soat "3:15" koreys tilida qanday to‘g‘ri aytiladi?',
        options: [
          '삼 시 십오 분',
          '세 시 열다섯 분',
          '세 시 십오 분',
          '셋 시 십오 분'
        ],
        correctAnswer: 2,
        points: 10,
        explanation:
          'Soat uchun qisqargan koreys soni (세 시), daqiqa uchun xitoy-koreys soni (십오 분) ishlatiladi.'
      },
      {
        id: 'kr-g3',
        type: 'single',
        prompt: '"오늘 도서관___ 한국어를 공부해요." (Bugun kutubxonada koreys tilini o‘rganyapman) gapida qaysi qo‘shimcha kerak?',
        options: ['-에', '-에서', '-은', '-을'],
        correctAnswer: 1,
        points: 10,
        explanation: '공부하다 faol harakat fe’li bo‘lgani uchun harakat joyini -에서 bildiradi.'
      },
      {
        id: 'kr-g4',
        type: 'single',
        prompt: '"먹다" (yemoq) va "가다" (bormoq) fe’llarining hozirgi zamon (-아요/-어요) shakllari qaysilar?',
        options: [
          '먹아요 / 가어요',
          '먹어요 / 가요',
          '먹해요 / 가해요',
          '먹아 / 가어'
        ],
        correctAnswer: 1,
        points: 10,
        explanation: '먹다 o‘zagida ㅓ bor → 먹어요. 가다 da ㅏ bor (가+아요 qisqarib) → 가요.'
      },
      {
        id: 'kr-g5',
        type: 'single',
        prompt: '"Men kitob o‘qiyapman" jumlasining koreyscha to‘g‘ri tarjimasi qaysi?',
        options: [
          '저는 책을 읽어요.',
          '저는 책를 읽어요.',
          '저는 읽어요 책.',
          '저는 책에 있어요.'
        ],
        correctAnswer: 0,
        points: 10,
        explanation: '책 batchim (ㄱ) bilan tugaydi → 책을. Fe’l (읽어요) esa gap oxirida keladi.'
      }
    ]
  }
];

export const INITIAL_KOREAN_ASSIGNMENTS: Assignment[] = [
  {
    id: 'assign-kr-hangul',
    title: '1-Topshiriq: Hangul Harflari va 15 ta Ilk So‘zni Yozish & O‘qish',
    description:
      '10 ta asosiy unli va 14 ta undoshdan foydalanib 15 ta koreyscha so‘zni Hangulda yozing (masalan: 아이, 오이, 우유, 나무, 바다, 가방, 한국, 선생님, 책, 집...) va ularning o‘zbekcha ma’nosini hamda talaffuzini izoh sifatida yuboring.',
    courseId: KOREAN_COURSE_ID,
    courseTitle: INITIAL_KOREAN_COURSE.title,
    lessonId: 'les-kr-1',
    teacherId: MARJONA_KOREAN_OWNER_ID,
    maxPoints: 100,
    dueDate: '2026-12-30',
    rubric:
      'Hangul yozuv to‘g‘riligi (40 ball), talaffuz transkripsiyasi (30 ball), 15 ta so‘z to‘liqligi (30 ball)',
    createdAt: SEED_TIMESTAMP
  },
  {
    id: 'assign-kr-intro',
    title: '2-Topshiriq: Koreys Tilida O‘zini Tanishtirish Matni (자기소개)',
    description:
      'Salomlashish (안녕하세요), ismingiz (-이에요/-예요), millatingiz (우즈베키스탄 사람이에요), kasbingiz yoki o‘quvchi ekanligingiz hamda xushmuomalalik yakuni (만나서 반갑습니다) ni o‘z ichiga olgan 5-6 gaplik tanishtiruv matnini koreys tilida yozib yuboring.',
    courseId: KOREAN_COURSE_ID,
    courseTitle: INITIAL_KOREAN_COURSE.title,
    lessonId: 'les-kr-5',
    teacherId: MARJONA_KOREAN_OWNER_ID,
    maxPoints: 100,
    dueDate: '2026-12-30',
    rubric:
      '-은/-는 va -이에요/-예요 qo‘shimchalari aniqligi (40 ball), imlo va bo‘g‘in tuzilishi (30 ball), tabiiy ohang (30 ball)',
    createdAt: SEED_TIMESTAMP
  },
  {
    id: 'assign-kr-daily',
    title: '3-Topshiriq: Kundalik Tartibim — -아요/-어요 va -을/-를 bilan 6 ta Gap',
    description:
      'Ertalabdan kechgacha bajaradigan ishlaringiz haqida SOV (Ega + To‘ldiruvchi + Fe‘l) tartibida 6 ta gap yozing. Kamida bitta soat (시/분), bitta joy qo‘shimchasi (-에 / -에서) va bitta inkor (안) gap bo‘lishi shart.',
    courseId: KOREAN_COURSE_ID,
    courseTitle: INITIAL_KOREAN_COURSE.title,
    lessonId: 'les-kr-8',
    teacherId: MARJONA_KOREAN_OWNER_ID,
    maxPoints: 100,
    dueDate: '2026-12-30',
    rubric:
      'Fe’l tuslanishi -아요/-어요/-해요 (40 ball), qo‘shimchalar -을/-를, -에/-에서 (35 ball), soat va inkor shakli (25 ball)',
    createdAt: SEED_TIMESTAMP
  }
];
