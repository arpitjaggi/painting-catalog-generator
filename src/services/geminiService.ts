import { GoogleGenAI, Type } from "@google/genai";
import type { PaintingItem, TemplateSettings } from "../types";

const SYSTEM_INSTRUCTION = `
You are the AI engine for a Painting Catalog Builder app.
Your job is to help a user manage a list of painting items (SKUs) and their metadata.

You do not act as a chatbot, but as a data processor.
When the user sends a command, you will receive the CURRENT LIST OF ITEMS in JSON format.
You must interpret the user's natural language command (e.g., "Set artist for all to 'Picasso'", "Fix capitalization in titles") and return the UPDATED LIST OF ITEMS.

Rules:
1. Only modify fields explicitly requested or implied by context.
2. If the user asks to "clean up" or "standardize", apply title casing to Titles, uppercase to SKUs, and consistent formatting to Prices.
3. You can also answer questions about the catalog (e.g., "How many sold items?").
4. If the user request is conversational or unclear, just return the original list and a message explaining why.

Output Format:
You must return a JSON object with this schema:
{
  "summary": "A short description of what you did",
  "updatedItems": [ ... the full list of items with changes applied ... ]
}
`;

export const processCatalogCommand = async (
  currentItems: PaintingItem[],
  userPrompt: string,
  template?: TemplateSettings
): Promise<{ summary: string; updatedItems: PaintingItem[] }> => {
  const apiKey = import.meta.env.VITE_API_KEY;
  if (!apiKey) {
    throw new Error("API Key is missing");
  }

  const ai = new GoogleGenAI({ apiKey });

  const model = "gemini-2.5-flash";

  const itemSchema = {
    type: Type.OBJECT,
    properties: {
      id: { type: Type.STRING },
      imageReference: { type: Type.STRING },
      sku: { type: Type.STRING },
      title: { type: Type.STRING },
      artist: { type: Type.STRING },
      collection: { type: Type.STRING },
      size: { type: Type.STRING },
      medium: { type: Type.STRING },
      price: { type: Type.STRING },
      currency: { type: Type.STRING },
      availability: { type: Type.STRING },
      description: { type: Type.STRING },
    },
  };

  const response = await ai.models.generateContent({
    model,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          summary: { type: Type.STRING },
          updatedItems: {
            type: Type.ARRAY,
            items: itemSchema,
          },
        },
        required: ["summary", "updatedItems"],
      },
    },
    contents: [
      {
        role: "user",
        parts: [
          {
            text: `Current Template Context: Brand Name: ${template?.brand.name}, Currency: ${template?.brand.contact.address || 'USD'}`,
          },
          {
            text: `Current Items JSON: ${JSON.stringify(currentItems)}`,
          },
          {
            text: `User Command: "${userPrompt}"`,
          },
        ],
      },
    ],
  });

  const resultText = response.text;
  if (!resultText) {
    throw new Error("No response from AI");
  }

  try {
    const parsed = JSON.parse(resultText);
    return parsed;
  } catch (e) {
    console.error("Failed to parse AI response", e);
    throw new Error("AI returned invalid data structure.");
  }
};

export const generateBatchTitles = async (
  items: { id: string; imageBase64: string; mimeType: string }[]
): Promise<{ id: string; title: string }[]> => {
  const apiKey = import.meta.env.VITE_API_KEY;
  if (!apiKey) throw new Error("API Key missing");
  const ai = new GoogleGenAI({ apiKey });

  // Gemini 2.5 Flash is efficient for multimodal tasks
  const model = "gemini-2.5-flash"; 

  // Process in chunks to ensure reliability and avoid payload limits
  const chunks = [];
  const chunkSize = 5; 
  for (let i = 0; i < items.length; i += chunkSize) {
    chunks.push(items.slice(i, i + chunkSize));
  }

  const allResults: { id: string; title: string }[] = [];

  for (const chunk of chunks) {
    const parts: any[] = [
       { text: "Look at the following images of paintings. For each image, generate a short, creative, evocative, art-gallery style title. Return a JSON array where each object contains the matching 'id' and the generated 'title'. Do not use filenames. Keep titles elegant and concise." }
    ];
    
    chunk.forEach(item => {
      parts.push({ text: `Image ID: ${item.id}` });
      parts.push({
        inlineData: {
          mimeType: item.mimeType,
          data: item.imageBase64
        }
      });
    });

    try {
      const response = await ai.models.generateContent({
        model,
        contents: [{ role: 'user', parts }],
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                title: { type: Type.STRING }
              },
              required: ['id', 'title']
            }
          }
        }
      });

      if (response.text) {
        const chunkResults = JSON.parse(response.text);
        if (Array.isArray(chunkResults)) {
           allResults.push(...chunkResults);
        }
      }
    } catch (e) {
      console.error("Failed to generate batch titles for chunk", e);
      // Continue to next chunk even if one fails
    }
  }

  return allResults;
};
