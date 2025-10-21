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
    const model = 'gemini-2.5-flash'; // Using a fast and efficient model for transcription
    
    const audioPart = {
      inlineData: {
        mimeType: mimeType,
        data: base64Audio,
      },
    };

    const textPart = {
      text: "Actúe como un servicio de transcripción profesional. Su tarea es transcribir el audio proporcionado al español. Por favor, asegúrese de que la transcripción sea precisa, con la puntuación correcta. Si se detectan varios interlocutores, diferéncielos en el texto, por ejemplo, utilizando 'Interlocutor 1:', 'Interlocutor 2:', etc.",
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