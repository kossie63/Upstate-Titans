
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { SYSTEM_INSTRUCTION } from "../constants";

export const searchRecyclingLocations = async (
  query: string,
  location?: { latitude: number; longitude: number }
): Promise<{ text: string; sources: any[] }> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const response: GenerateContentResponse = await ai.models.generateContent({
    model: "gemini-2.5-flash-latest",
    contents: `Find recycling locations for: ${query}. Include dispensaries that have take-back programs or electronic waste facilities for vapes. Also explain briefly how this helps the planet in the long term.`,
    config: {
      tools: [{ googleMaps: {} }],
      toolConfig: {
        retrievalConfig: {
          latLng: location ? {
            latitude: location.latitude,
            longitude: location.longitude
          } : undefined
        }
      },
      systemInstruction: SYSTEM_INSTRUCTION
    },
  });

  const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
  return {
    text: response.text || "No specific locations found. Try expanding your search area.",
    sources
  };
};

export const getEcoAssistantResponse = async (message: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: message,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      temperature: 0.7
    }
  });
  return response.text;
};
