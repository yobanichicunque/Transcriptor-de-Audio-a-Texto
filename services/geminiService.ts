
import { GoogleGenAI } from "@google/genai";

// Assume process.env.API_KEY is configured in the environment
const API_KEY = process.env.API_KEY;
if (!API_KEY) {
    throw new Error("API_KEY is not configured in environment variables.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

/**
 * Transcribes an audio file using the Gemini multimodal model.
 * @param base64Audio The base64 encoded audio data.
 * @param mimeType The MIME type of the audio file (e.g., 'audio/mpeg').
 * @returns A promise that resolves to the transcription text.
 */
export const transcribeAudio = async (base64Audio: string, mimeType: string): Promise<string> => {
  try {
    const model = 'gemini-2.5-pro'; // Using a powerful model for better accuracy in complex tasks
    
    const audioPart = {
      inlineData: {
        mimeType: mimeType,
        data: base64Audio,
      },
    };

    const textPart = {
      text: "Eres un experto transcriptor. Transcribe el siguiente audio a texto. El idioma del audio es español. Asegúrate de que la transcripción sea lo más precisa posible, incluyendo signos de puntuación y separando los interlocutores si es posible.",
    };

    const response = await ai.models.generateContent({
        model: model,
        contents: { parts: [audioPart, textPart] },
    });
    
    return response.text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to transcribe audio. See console for details.");
  }
};
