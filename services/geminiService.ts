import { GoogleGenAI, Type } from "@google/genai";
import { WebsiteData, SectionType } from "../types";

export const generateWebsite = async (prompt: string, colorPrefs?: { primary: string; accent: string }): Promise<WebsiteData> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const primary = colorPrefs?.primary || '#FF0000';
  const accent = colorPrefs?.accent || '#000000';

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Act as a Senior Creative Strategist and Design Director. Create a high-end, Dossier-style portfolio for: "${prompt}".

The visual concept is "Strategic Brutalism" — precision-engineered layouts with raw editorial impact.

MANDATORY ARCHITECTURE:
1. SITE_TITLE: Full Professional Identity.
2. HERO: Bold, cinematic introduction with a high-res spray-painted title.
3. MANIFESTO: An authoritative "Mission Logic" editorial block.
4. GALLERY (FIELD_REPORTS): 4-6 high-impact project records. Each record MUST have:
   - "label": Tactical identifier (e.g., [SYSTEM_01], [INTERVENTION], [PROTOCOL]).
   - "tags": Strategic focus areas (e.g., Narrative Design, Visual Systems).
   - "date": Project timeline (e.g., Q2 // 2024).
5. DOSSIER (CORE_CAPABILITIES): Technical grid of skills presented as "Operational Nodes".
6. CONTACT: Direct transmission channels.

EDITORIAL TONE:
- Authoritative, precise, and visionary.
- Use military-industrial and editorial terminology (Nodes, Archives, Interventions, Logic, Protocol).
- Headers and labels must be UPPERCASE.

Return strictly valid JSON for the provided schema.`,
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
                      date: { type: Type.STRING },
                      imageUrl: { type: Type.STRING },
                      tags: { type: Type.ARRAY, items: { type: Type.STRING } }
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