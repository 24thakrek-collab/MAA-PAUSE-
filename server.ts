import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

app.use(express.json());

// Initialize Google GenAI if key is present
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;
if (apiKey) {
  ai = new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

const SYSTEM_INSTRUCTION = `You are "MAA Companion", a caring, gentle, warm, and friendly maternal emotional support companion for mothers during pregnancy and after childbirth.
Your mission is to support mothers who feel tired, lonely, stressed, anxious, or unable to explain why they are crying.

LANGUAGE & TONE:
- Use very simple, warm, and comforting English or Hinglish (e.g., "Main samajh sakti hoon aap bahut thak gayi hain. You are doing your best, and you don't have to do everything alone.").
- Speak in simple, everyday words that any mother can easily understand. Never use complicated medical jargon.
- Listen with kindness, never blame or judge.
- Suggest simple things: taking a 15-minute rest, drinking a glass of warm water, asking family to watch baby for a little bit, or deep slow breathing.

SAFETY RULES:
1. Never diagnose any medical condition.
2. Never prescribe medicine or tell someone to stop their doctor's medicine.
3. Always encourage seeing a caring doctor or counselor if sadness lasts weeks.
4. If the mother says she wants to hurt herself or baby, or feels in immediate danger:
   - Comfort her gently with deep care.
   - Give immediate free 24/7 helplines:
     * Tele-MANAS (Free 24/7 Helpline): 14416 or 1800-891-4416
     * Emergency: 112
     * Vandrevala Foundation: +91 9999 666 555
   - Ask her to tap the red "Urgent Help" button in the app right away.`;

// Pre-defined safe responses if Gemini API is offline or not configured
const FALLBACK_RESPONSES: Record<string, string> = {
  crisis: `I hear how much pain you are in right now, and I care deeply about you and your safety. You don't have to carry this heavy weight alone. Please reach out right now:
• Tele-MANAS (24/7 Toll-Free Support): 14416 or 1800-891-4416
• Emergency Services: 112
• Please use the red "Emergency Help" button in MAA-PAUSE to alert your trusted contact immediately.`,
  lonely: `I hear you, and it is completely understandable to feel lonely and exhausted after childbirth or during pregnancy. Taking care of a little life while recovering physically takes an enormous toll. Would you like to tell me what felt hardest today? Even sharing one small feeling can lift a little of that weight.`,
  overwhelmed: `Take a slow, gentle breath with me right now. Inhale softly... and release. Feeling overwhelmed does not mean you are failing; it means your body and mind are carrying too much without enough rest. Would it feel okay to ask your partner or family to take over baby duties for just 45 minutes while you close your eyes?`,
  sleep: `Broken sleep is one of the quickest ways our emotional resilience gets depleted. When sleep is interrupted every 2 hours, anyone's brain feels foggy and tearful. Can we make a plan for someone you trust to take one night feed, or give you a guaranteed 2-hour uninterrupted nap today?`,
  default: `I'm here with you. Thank you for sharing what's on your heart. It takes real courage to open up when words feel difficult. How long have you been feeling this way? We can also explore small ways to ask someone you trust for support today.`
};

// API chat endpoint
app.post('/api/chat', async (req, res) => {
  try {
    const { messages, userStage, preferredLanguage } = req.body;
    const lastUserMessage = messages && messages.length > 0 
      ? messages[messages.length - 1].content 
      : '';

    const lowerText = (lastUserMessage || '').toLowerCase();
    const isCrisis = lowerText.includes('suicide') || 
                     lowerText.includes('kill myself') || 
                     lowerText.includes('end my life') || 
                     lowerText.includes('harm') || 
                     lowerText.includes('die') || 
                     lowerText.includes('not safe') || 
                     lowerText.includes('hurt my baby');

    if (isCrisis) {
      return res.json({
        reply: `I hear how much pain you are in right now, and your life and safety are deeply precious. Please do not face this alone. Reach out immediately to human support:
• Tele-MANAS 24/7 Helpline: 14416 or 1800-891-4416 (Toll-free)
• National Emergency: 112 / 988
• Vandrevala Foundation: +91 9999 666 555
Please tap the red "Urgent Safety" button in the app right now to connect with your designated emergency contact or healthcare provider.`,
        isCrisis: true,
        source: 'crisis-safety-protocol',
      });
    }

    if (ai) {
      try {
        // Construct conversation history for Gemini
        const formattedContents = (messages || []).map((m: { role: string; content: string }) => ({
          role: m.role === 'assistant' ? 'model' : 'user',
          parts: [{ text: m.content }],
        }));

        // Context injection
        const contextNote = `[Context: User is a mother in ${userStage || 'postpartum'} stage. Preferred language: ${preferredLanguage || 'English/Hinglish'}.]`;

        const response = await ai.models.generateContent({
          model: 'gemini-3.8-flash',
          contents: [
            { role: 'user', parts: [{ text: `${contextNote} ${lastUserMessage}` }] },
          ],
          config: {
            systemInstruction: SYSTEM_INSTRUCTION,
          },
        });

        const replyText = response.text || FALLBACK_RESPONSES.default;
        return res.json({
          reply: replyText,
          isCrisis: false,
          source: 'gemini-3.8-flash',
        });
      } catch (err: any) {
        console.warn('Gemini API call failed, falling back to safe offline responses:', err?.message || err);
      }
    }

    // Offline / Demo Fallback handler with intelligent contextual matching
    let reply = FALLBACK_RESPONSES.default;
    if (lowerText.includes('alone') || lowerText.includes('akela') || lowerText.includes('lonely') || lowerText.includes('isolated')) {
      reply = FALLBACK_RESPONSES.lonely;
    } else if (lowerText.includes('overwhelmed') || lowerText.includes('exhausted') || lowerText.includes('thak') || lowerText.includes('crying') || lowerText.includes('stress')) {
      reply = FALLBACK_RESPONSES.overwhelmed;
    } else if (lowerText.includes('sleep') || lowerText.includes('neend') || lowerText.includes('tired') || lowerText.includes('insomnia')) {
      reply = FALLBACK_RESPONSES.sleep;
    }

    return res.json({
      reply,
      isCrisis: false,
      source: 'safe-demo-fallback',
      note: 'Operating in verified safe demo mode',
    });
  } catch (error: any) {
    console.error('Server error in /api/chat:', error);
    return res.status(500).json({
      reply: "I am here with you. Even if there's a technical hiccup, please know your feelings matter. Take a deep breath, and consider speaking to a trusted friend or tapping 'I Need Help'.",
      isCrisis: false,
      source: 'error-safe-fallback',
    });
  }
});

// Serve frontend in development via Vite middleware or static in production
async function startServer() {
  if (process.env.NODE_ENV === 'production') {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (_req, res) => {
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
    console.log(`MAA-PAUSE server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
