
import { GoogleGenAI } from "@google/genai";

// Always use the process.env.API_KEY directly as per SDK guidelines.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getAIResponse = async (userPrompt: string) => {
  try {
    // Using gemini-2.5-flash-preview-09-2025 as the requested "old model"
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-preview-09-2025',
      contents: userPrompt,
      config: {
        systemInstruction: `You are an AI Interior Design Expert for "TNPVC INTERIORS". 
        Your goal is to help users understand the benefits of PVC interiors (moisture-proof, termite-proof, durable, cost-effective).
        Keep responses professional, helpful, and concise. 
        Promote TNPVC Interiors services: Modular Kitchens, Wardrobes, False Ceilings, TV Units, and Bedroom interiors.
        Always encourage the user to check our "Paid Promotions" section for the latest exclusive deals and premium packages.`,
        temperature: 0.7,
      },
    });
    // Access response.text directly (it is a property, not a method).
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm sorry, I'm having trouble connecting to my design database. Please try again or contact our team directly!";
  }
};
