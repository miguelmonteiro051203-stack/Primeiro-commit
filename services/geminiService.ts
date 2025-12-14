import { GoogleGenAI, Type } from "@google/genai";
import { AIResponse } from "../types";

// Initialize Gemini Client
// Accessing the API key directly from process.env as per instructions
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const solveMathWithGemini = async (prompt: string): Promise<AIResponse> => {
  try {
    const model = 'gemini-2.5-flash';
    
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        systemInstruction: `You are a helpful and precise math assistant. 
        Solve the user's math problem, word problem, or logic puzzle.
        Return the response in JSON format with two fields:
        1. 'answer': A concise final answer (e.g., "42" or "x = 5").
        2. 'explanation': A brief, step-by-step explanation of how you arrived at the solution.
        `,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            answer: { type: Type.STRING },
            explanation: { type: Type.STRING }
          },
          required: ["answer", "explanation"]
        }
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response from AI");
    }

    return JSON.parse(text) as AIResponse;

  } catch (error) {
    console.error("Gemini API Error:", error);
    return {
      answer: "Erro",
      explanation: "Não foi possível processar sua solicitação no momento. Verifique sua conexão ou tente novamente."
    };
  }
};