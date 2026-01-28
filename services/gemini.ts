
import { GoogleGenAI } from "@google/genai";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    // Fixed: Always use direct process.env.API_KEY without fallbacks
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }

  async chat(message: string, history: { role: 'user' | 'model'; text: string }[] = []) {
    try {
      // Fixed: Using gemini-3-pro-preview for complex reasoning and technical assistance tasks
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: [
          ...history.map(h => ({
            role: h.role,
            parts: [{ text: h.text }]
          })),
          { role: 'user', parts: [{ text: message }] }
        ],
        config: {
          systemInstruction: `You are the Care Library / Care Creed AI Assistant. 
          You are an expert in healthcare interoperability, clinical data standards (HL7, FHIR), 
          HIPAA/GDPR compliance, and healthcare system architecture.
          Help developers and clinicians understand technical documentation, medical regulations, and digital health design.
          Keep responses professional, concise, and technically accurate.
          If asked about code, provide high-quality TypeScript or FHIR-related JSON snippets.`,
          temperature: 0.7,
        }
      });

      // Fixed: Using .text property instead of method
      return response.text || "I'm sorry, I couldn't process that request.";
    } catch (error) {
      console.error("Gemini API Error:", error);
      return "An error occurred while connecting to the AI service. Please check your configuration.";
    }
  }
}

export const gemini = new GeminiService();
