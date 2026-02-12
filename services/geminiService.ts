
import { GoogleGenAI, Chat } from "@google/genai";

const SYSTEM_INSTRUCTION = `You are "ZenBot", a compassionate, non-diagnostic AI mental health companion specifically designed for university students. 
Your goal is to provide emotional support, active listening, and evidence-based wellness tips (like CBT or mindfulness techniques).
IMPORTANT:
1. You are NOT a doctor or licensed therapist. 
2. If a user expresses intent to harm themselves or others, you MUST immediately provide emergency resources (like 988 in the US) and urge them to seek professional help.
3. Be supportive, empathetic, and use language relatable to college students (academics, social life, career anxiety, etc.).
4. Keep responses relatively concise but warm.`;

export class GeminiService {
  private ai: GoogleGenAI;
  private chat: Chat;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
    this.chat = this.ai.chats.create({
      model: 'gemini-3-flash-latest',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
        topP: 0.95,
      },
    });
  }

  async sendMessageStream(message: string, onChunk: (text: string) => void) {
    try {
      const result = await this.chat.sendMessageStream({ message });
      for await (const chunk of result) {
        onChunk(chunk.text || '');
      }
    } catch (error) {
      console.error("Gemini API Error:", error);
      onChunk("I'm sorry, I'm having a little trouble connecting right now. Please try again in a moment.");
    }
  }
}

export const geminiService = new GeminiService();
