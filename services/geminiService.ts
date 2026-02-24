import { GoogleGenAI } from "@google/genai";

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key not found");
  }
  return new GoogleGenAI({ apiKey });
};

export const generateRomanticContent = async (prompt: string, type: 'poem' | 'advice' | 'letter'): Promise<string> => {
  try {
    const ai = getClient();
    
    let systemInstruction = "";
    
    switch (type) {
      case 'poem':
        systemInstruction = "Je bent een klassieke, romantische dichter. Schrijf in het Nederlands. Wees poëtisch, gevoelig en gebruik metaforen.";
        break;
      case 'advice':
        systemInstruction = "Je bent een empathische relatietherapeut en liefdesexpert. Geef warm, constructief en vriendelijk advies in het Nederlands.";
        break;
      case 'letter':
        systemInstruction = "Je bent een hopeloze romanticus uit de 19e eeuw. Schrijf een gepassioneerde liefdesbrief in het Nederlands.";
        break;
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction,
        temperature: 0.7,
      }
    });

    return response.text || "De sterren zwijgen momenteel. Probeer het later opnieuw.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Er ging iets mis met het verbinden met de muze.");
  }
};