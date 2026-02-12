
import { GoogleGenAI } from "@google/genai";

export class GeminiService {
  /**
   * Generates a response from the Gemini model.
   * Following the guidelines:
   * 1. Uses 'gemini-3-flash-preview' for basic text tasks.
   * 2. Always creates a new GoogleGenAI instance before each request.
   * 3. Obtains the API key exclusively from process.env.API_KEY.
   * 4. Accesses the .text property of the response directly.
   */
  async askQuestion(question: string): Promise<string> {
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: question,
        config: {
          systemInstruction: `You are an expert Computer Science tutor for an LMS platform called EduVantage. 
          Answer student questions about HTML, CSS, JavaScript, React, Node.js, SQL, and Python. 
          Keep your answers encouraging, clear, and student-friendly. 
          Provide small code snippets when helpful.
          If the question is unrelated to web development or computer science, politely redirect them back to the course materials.`,
          temperature: 0.7,
        },
      });
      // Correct usage: Access the .text property directly.
      return response.text || "I'm sorry, I couldn't process that. Please try again!";
    } catch (error) {
      console.error("Gemini Error:", error);
      return "Oops! My brain is a bit fuzzy right now. Check your connection or try again later.";
    }
  }
}

export const gemini = new GeminiService();
