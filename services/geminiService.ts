import { GoogleGenAI } from "@google/genai";
import { WeeklyReflection, JournalEntry, TrackerEntry } from "../types";

const apiKey = process.env.API_KEY || '';
// Initialize only if key exists to avoid immediate crash, though usage will fail if missing.
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export const getAIInsight = async (
  context: string,
  data: TrackerEntry[] | JournalEntry[] | WeeklyReflection,
  language: 'en' | 'zh'
): Promise<string> => {
  if (!ai) return language === 'zh' ? "缺少 API 金鑰。請設定您的環境變數。" : "API Key is missing. Please configure your environment.";

  const langInstruction = language === 'zh' 
    ? "Respond in Traditional Chinese (繁體中文). Tone: Wise, supportive, Zen-like but practical." 
    : "Respond in English. Tone: Wise, supportive, Zen-like but practical.";

  try {
    const prompt = `
      You are a "Life Balance Architect" AI. 
      ${langInstruction}
      Analyze the following user data context: ${context}.
      Data: ${JSON.stringify(data, null, 2)}
      
      Provide a short, encouraging, and actionable insight (max 100 words) to help the user improve their life balance across the four pillars: 
      Healthy Living, Personal Growth, Spiritual Practice, and Career Growth.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || (language === 'zh' ? "我現在無法產生見解。" : "I couldn't generate an insight at this moment.");
  } catch (error) {
    console.error("Gemini API Error:", error);
    return language === 'zh' 
      ? "我正在冥想，無法回答。請稍後再試。" 
      : "I am meditating and cannot answer right now. Please try again later.";
  }
};