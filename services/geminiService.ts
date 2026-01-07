
import { GoogleGenAI, Type } from "@google/genai";
import { WebsiteData, SectionType } from "../types";

export const generateWebsite = async (prompt: string, colorPrefs?: { primary: string; accent: string }): Promise<WebsiteData> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const primary = colorPrefs?.primary || '#FF0000';
  const accent = colorPrefs?.accent || '#000000';

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `You are a Senior Visual Director specializing in high-end brutalist editorial design.
    Create a layout for "Daria Zapolnova", a Junior Marketing Media Specialist.
    Prompt context: "${prompt}".
    
    CRITICAL VISUAL RULES:
    1. NAME COLOR: Use the Primary Color (${primary}, Red) for the name text in all contexts.
    2. PROFESSIONAL TEXT COLOR: Information like "Editorial Media Engine", "Junior Marketing Media Specialist", and "Edition v6.5" must be DARK GREY (#1A1A1A). These labels will sit on light grey high-contrast backgrounds.
    3. TECHNICAL LAYOUT: Replicate a balanced centered composition with diamond logos and light blue/grey technical bounding boxes for professional information.
    4. STYLE: High-resolution editorial vibes, spray paint aura on the name using the primary color (${primary}), and sharp technical borders for the dark grey text sections.
    
    CHROMA: Primary: ${primary}, Accent: ${accent}.
    
    Return JSON with HERO, GALLERY, MANIFESTO, and CONTACT sections.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          siteTitle: { type: Type.STRING },
          tagline: { type: Type.STRING },
          primaryColor: { type: Type.STRING },
          backgroundColor: { type: Type.STRING },
          textColor: { type: Type.STRING },
          accentColor: { type: Type.STRING },
          navigationLinks: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          sections: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                type: { type: Type.STRING, enum: Object.values(SectionType) },
                title: { type: Type.STRING },
                subtitle: { type: Type.STRING },
                content: { type: Type.STRING },
                imageUrl: { type: Type.STRING },
                items: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      title: { type: Type.STRING },
                      description: { type: Type.STRING },
                      label: { type: Type.STRING },
                      imageUrl: { type: Type.STRING }
                    }
                  }
                }
              },
              required: ["id", "type", "title"]
            }
          }
        },
        required: ["siteTitle", "sections", "primaryColor", "accentColor", "backgroundColor", "textColor"]
      }
    }
  });

  const jsonStr = response.text;
  if (!jsonStr) throw new Error("No content generated");
  return JSON.parse(jsonStr) as WebsiteData;
};
