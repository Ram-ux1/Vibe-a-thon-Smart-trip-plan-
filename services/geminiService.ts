
import { GoogleGenAI, Type } from "@google/genai";
import { TripPlan, ChatMessage } from '../types';

if (!process.env.API_KEY) {
  // This is a placeholder for a real-world scenario.
  // In this environment, process.env.API_KEY is expected to be set.
  console.warn("API_KEY environment variable not set. Using a mock key.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || 'mock_api_key' });

const tripPlanSchema = {
  type: Type.OBJECT,
  properties: {
    itinerary: {
      type: Type.ARRAY,
      description: "A day-by-day itinerary.",
      items: {
        type: Type.OBJECT,
        properties: {
          day: { type: Type.INTEGER, description: "Day number" },
          title: { type: Type.STRING, description: "A catchy title for the day's plan." },
          activities: { type: Type.ARRAY, items: { type: Type.STRING }, description: "List of activities for the day." }
        },
        required: ["day", "title", "activities"]
      }
    },
    hotels: {
      type: Type.ARRAY,
      description: "Hotel suggestions.",
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING, description: "Hotel name" },
          description: { type: Type.STRING, description: "Brief description of the hotel and why it's recommended." }
        },
        required: ["name", "description"]
      }
    },
    food: {
      type: Type.ARRAY,
      description: "Food and local cuisine suggestions.",
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING, description: "Dish or restaurant name" },
          description: { type: Type.STRING, description: "Description of the food item or restaurant." }
        },
        required: ["name", "description"]
      }
    },
    tips: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "General travel tips for the destination."
    }
  },
  required: ["itinerary", "hotels", "food", "tips"]
};

export const generateTripPlan = async (destination: string, days: number, budget: number): Promise<Omit<TripPlan, 'id' | 'destination' | 'days' | 'budget'>> => {
  try {
    const prompt = `You are an expert travel agent. Create a detailed travel plan for a ${days}-day trip to ${destination} with a budget of $${budget}. Provide a day-by-day itinerary, suggest 3-4 hotels, recommend 3-4 local foods or restaurants, and offer some practical travel tips. Present the output in a structured JSON format.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: tripPlanSchema,
      },
    });

    const text = response.text.trim();
    // In case the API returns the json wrapped in ```json ... ```
    const cleanedText = text.replace(/^```json\n?/, '').replace(/\n?```$/, '');
    return JSON.parse(cleanedText);
  } catch (error) {
    console.error("Error generating trip plan:", error);
    throw new Error("Failed to generate trip plan. The AI model might be busy. Please try again.");
  }
};
// Fix: Refactor getChatResponse to use structured conversation history, which is a more robust way to interact with the chat model.
export const getChatResponse = async (history: ChatMessage[], newMessage: string): Promise<string> => {
  try {
    const model = 'gemini-2.5-flash';
    
    const contents = [
      ...history.map(msg => ({
        role: msg.role,
        parts: [{ text: msg.content }]
      })),
      { role: 'user', parts: [{ text: newMessage }] }
    ];
    
    const response = await ai.models.generateContent({
        model,
        contents: contents,
        config: {
            systemInstruction: "You are a helpful travel assistant."
        }
    });

    return response.text;
  } catch (error) {
    console.error("Error getting chat response:", error);
    throw new Error("Failed to get chat response. Please try again.");
  }
};
