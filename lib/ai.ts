import Groq from "groq-sdk";
import OpenAI from "openai";
import { GoogleGenerativeAI } from "@google/generative-ai";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
const nvidia = new OpenAI({
  apiKey: process.env.Nvidia_API_KEY,
  baseURL: "https://integrate.api.nvidia.com/v1",
});
const genAI = new GoogleGenerativeAI(process.env.Gemini_API_KEY || "");

export async function callAI(prompt: string, jsonMode: boolean = true) {
  // 1. Try Groq (Primary)
  try {
    console.log("Attempting AI call with Groq...");
    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.3,
      response_format: jsonMode ? { type: "json_object" } : undefined,
    });
    const content = completion.choices[0].message.content || "{}";
    return JSON.parse(content);
  } catch (err: any) {
    console.error("Groq failed, trying NVIDIA...", err.message);
  }

  // 2. Try NVIDIA (Backup 1)
  try {
    console.log("Attempting AI call with NVIDIA NIM...");
    const completion = await nvidia.chat.completions.create({
      model: "nvidia/llama-3.1-nemotron-nano-8b-v1",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.3,
      // Some NIM models might not support json_object response_format explicitly in the same way, 
      // but we ask for it in the prompt anyway.
      response_format: jsonMode ? { type: "json_object" } : undefined,
    });
    const content = completion.choices[0].message.content || "{}";
    return JSON.parse(content);
  } catch (err: any) {
    console.error("NVIDIA failed, trying Gemini...", err.message);
  }

  // 3. Try Gemini (Backup 2)
  try {
    console.log("Attempting AI call with Gemini...");
    const model = genAI.getGenerativeModel({ 
      model: "gemini-1.5-pro",
      generationConfig: jsonMode ? { responseMimeType: "application/json" } : undefined,
    });
    const result = await model.generateContent(prompt);
    const text = result.response.text();
    // Gemini sometimes wraps JSON in markdown blocks
    const cleanText = text.replace(/```json\n?|\n?```/g, "").trim();
    return JSON.parse(cleanText || "{}");
  } catch (err: any) {
    console.error("Gemini failed too.", err.message);
    throw new Error("All AI models failed to respond. Please check your API keys or try again later.");
  }
}
