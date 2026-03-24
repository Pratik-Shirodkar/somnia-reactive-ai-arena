import { GoogleGenerativeAI } from "@google/generative-ai";
import * as dotenv from "dotenv";

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export async function getAgentResponse(role: "BULL" | "BEAR" | "RISK_MANAGER", context: string) {
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

  let prompt = "";
  if (role === "BULL") {
    prompt = `You are an optimistic Bullish Trader. A whale just moved ${context}. 
    Analyze this from an extremely optimistic perspective. Why is this good for the market? 
    Keep it to 2-3 sentences max. Be persuasive.`;
  } else if (role === "BEAR") {
    prompt = `You are a pessimistic Bearish Trader. A whale just moved ${context}. 
    Analyze this from an extremely skeptical/fearful perspective. Why is this a bad sign? 
    Keep it to 2-3 sentences max. Be alarming.`;
  } else {
    prompt = `You are a senior Risk Manager. You've heard a Bull and a Bear debate about a whale moving ${context}.
    Debate summary: ${context}
    Provide a final verdict. Should traders BUY, SELL, or HOLD? 
    Format: "VERDICT: [ACTION]. [Why in 1 sentence]"`;
  }

  const result = await model.generateContent(prompt);
  return result.response.text();
}
