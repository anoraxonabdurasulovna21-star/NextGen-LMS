import express, { Request, Response } from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

app.use(express.json({ limit: '10mb' }));

// Initialize Google Gemini AI SDK
const apiKey = process.env.GEMINI_API_KEY;
let aiClient: GoogleGenAI | null = null;
if (apiKey) {
  aiClient = new GoogleGenAI({ apiKey });
}

// Helper for Gemini call
async function callGemini(prompt: string, systemInstruction?: string): Promise<string> {
  if (!aiClient) {
    throw new Error("GEMINI_API_KEY sozlanmagan. Iltimos, serverda API kalitni kiriting.");
  }
  const response = await aiClient.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: prompt,
    config: {
      systemInstruction: systemInstruction || "Sen NextGen LMS platformasining professional AI ta'lim yordamchisisan. Javoblaringni aniq, o'zbek tilida, professional va pedagogik jihatdan foydali qilib ber.",
      temperature: 0.7,
    }
  });

  return response.text || '';
}

// 1. AI Quiz Generation
app.post('/api/ai/generate-quiz', async (req: Request, res: Response) => {
  try {
    const { courseTitle, topic, count = 5, difficulty = 'o\'rta' } = req.body;
    
    const prompt = `Mavzu: "${topic}" (Kurs: "${courseTitle}").
Qiyinlik darajasi: ${difficulty}.
Savollar soni: ${count} ta.

Quyidagi JSON formatida ${count} ta sifatli, mantiqiy va takrorlanmas test savolini yarat. Har bir savolda 4 ta variant (A, B, C, D), to'g'ri javob indeksi (0, 1, 2, 3), to'g'ri javob tushuntirishi va ball (1 dan 5 gacha) bo'lsin.
Faqat valid JSON qaytar, boshqa hech qanday izoh yoki markdown backtick qo'shma:
[
  {
    "id": "q1",
    "type": "single",
    "prompt": "Savol matni...",
    "options": ["Variant A", "Variant B", "Variant C", "Variant D"],
    "correctAnswer": 0,
    "points": 2,
    "explanation": "Bu javob to'g'ri, chunki..."
  }
]`;

    const rawText = await callGemini(prompt, "Sen professional test tuzuvchi mutaxassissan. Faqat toza JSON formatida javob qaytar.");
    
    // Clean potential markdown wrap
    const cleaned = rawText.replace(/```json/g, '').replace(/```/g, '').trim();
    const questions = JSON.parse(cleaned);

    res.json({ success: true, questions });
  } catch (error: any) {
    console.error('Error generating quiz:', error);
    res.status(500).json({ 
      success: false, 
      error: error.message || "Test savollarini yaratishda xatolik yuz berdi" 
    });
  }
});

// 2. AI Lesson Assistant (Q&A & Explanation)
app.post('/api/ai/lesson-assistant', async (req: Request, res: Response) => {
  try {
    const { lessonTitle, lessonContext, question } = req.body;

    const prompt = `Dars mavzusi: "${lessonTitle}"
Dars mazmuni konteksti:
${lessonContext ? lessonContext.slice(0, 2000) : "Kontekst berilmagan"}

O'quvchining savoli: "${question}"

Iltimos, o'quvchiga tushunarli, pedagogik usulda, kerak bo'lsa real hayotiy misol yoki kod bilan javob ber. Javobing o'zbek tilida bo'lsin.`;

    const answer = await callGemini(prompt, "Sen talabaning samimiy va bilimdon AI repetitorisan.");
    res.json({ success: true, answer });
  } catch (error: any) {
    console.error('Error in lesson assistant:', error);
    res.status(500).json({ 
      success: false, 
      error: error.message || "AI yordamchisidan javob olishda xatolik" 
    });
  }
});

// 3. AI Assignment Evaluation (Grading & Feedback)
app.post('/api/ai/grade-submission', async (req: Request, res: Response) => {
  try {
    const { assignmentTitle, rubric, maxPoints = 100, submissionContent } = req.body;

    const prompt = `Topshiriq nomi: "${assignmentTitle}"
Maksimal ball: ${maxPoints}
Baholash mezoni (Rubrika): "${rubric || "To'liqligi, aniqligi va amaliy tushunchasi"}"

O'quvchining topshirgan ishi:
"""
${submissionContent}
"""

Iltimos, ishni tahlil qil va quyidagi JSON formatida xolis baho ber:
Faqat valid JSON qaytar:
{
  "suggestedGrade": 85,
  "strengths": "Ishdagi asosiy yutuqlar...",
  "improvements": "Kamchiliklar va qayerlarni to'g'rilash kerakligi...",
  "detailedFeedback": "O'quvchiga to'liq tavsiyalar va xulosa...",
  "approved": true
}`;

    const rawText = await callGemini(prompt, "Sen xolis va professional o'qituvchi assistentisan. Faqat toza JSON qaytar.");
    const cleaned = rawText.replace(/```json/g, '').replace(/```/g, '').trim();
    const evaluation = JSON.parse(cleaned);

    res.json({ success: true, evaluation });
  } catch (error: any) {
    console.error('Error grading submission:', error);
    res.status(500).json({ 
      success: false, 
      error: error.message || "Topshiriqni baholashda xatolik yuz berdi" 
    });
  }
});

// 4. AI Learning Recommendations based on student analytics
app.post('/api/ai/learning-recommendations', async (req: Request, res: Response) => {
  try {
    const { studentName, coursesData, averageScore } = req.body;

    const prompt = `O'quvchi: ${studentName || "O'quvchi"}
O'rtacha o'zlashtirish: ${averageScore}%
Kurslar va natijalar haqida ma'lumot:
${JSON.stringify(coursesData || [])}

O'quvchining natijalarini ko'rib chiqib, unga keyingi o'rganish bo'yicha 3 ta eng muhim shaxsiy tavsiya, kuchli tomonlari va e'tibor qaratishi kerak bo'lgan bo'shliqlarni ber. O'zbek tilida motivatsion va aniq shaklda yoz.`;

    const recommendations = await callGemini(prompt, "Sen ta'lim yo'naltiruvchisi va kognitiv murabbiysan.");
    res.json({ success: true, recommendations });
  } catch (error: any) {
    console.error('Error in recommendations:', error);
    res.status(500).json({ 
      success: false, 
      error: error.message || "Tavsiyalarni olishda xatolik yuz berdi" 
    });
  }
});

// 5. AI English Teacher Review Assistant (Grammar & Mistake Highlighting)
app.post('/api/ai/english-review-assistant', async (req: Request, res: Response) => {
  try {
    const { studentAnswer, taskType = 'writing', level = 'A1', title } = req.body;

    const prompt = `Vazifa: "${title}" (Daraja: ${level}, Turi: ${taskType})
O'quvchining yozgan/aytgan javobi:
"""
${studentAnswer}
"""

Sen oliy toifali ingliz tili o'qituvchisi (IELTS & CEFR Examiner) va pedagogik assistentsan. 
O'qituvchiga ushbu o'quvchining ishini tekshirishda yordam berishing kerak.
O'quvchining javobidagi:
1. Grammatik, orfografik va leksik xatolarni aniqlab, har biri uchun original parcha, to'g'irlangan shakl va o'zbek tilida qisqa tushuntirish ber.
2. O'quvchining to'g'ri va muvaffaqiyatli ishlatgan gap yoki iboralarini ko'rsat.
3. 100 ballik shkalada tavsiya etiladigan ball (suggestedScore).
4. O'qituvchi nomidan o'quvchiga yo'naltirilgan samimiy, rag'batlantiruvchi va tushunarli pedagogik izoh (feedback) taklif qil.

Faqat toza JSON qaytar, boshqa hech qanday belgi qo'shma:
{
  "suggestedScore": 85,
  "corrections": [
    {
      "id": "c1",
      "original": "xato matn parchasi",
      "corrected": "to'g'ri shakli",
      "explanation": "Nega bunday bo'lishi kerakligi haqida tushuntirish"
    }
  ],
  "highlights": ["yaxshi chiqqan gap 1", "yaxshi chiqqan gap 2"],
  "suggestedFeedback": "O'quvchiga tavsiya qilinadigan o'qituvchi sharhi...",
  "needsRevision": false
}`;

    const rawText = await callGemini(prompt, "Sen ingliz tili o'qituvchisi assistentisan. Faqat valid JSON formatida javob ber.");
    const cleaned = rawText.replace(/```json/g, '').replace(/```/g, '').trim();
    const reviewData = JSON.parse(cleaned);

    res.json({ success: true, ...reviewData });
  } catch (error: any) {
    console.error('Error in English review assistant:', error);
    res.status(500).json({ 
      success: false, 
      error: error.message || "AI tahlil assistentida xatolik yuz berdi" 
    });
  }
});

// Setup Vite middleware in dev or static files in production
async function startServer() {
  if (process.env.NODE_ENV === 'production') {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`NextGen LMS Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
