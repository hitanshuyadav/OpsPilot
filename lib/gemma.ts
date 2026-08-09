import { GoogleGenAI } from '@google/genai';

export const DEFAULT_GEMMA_MODEL = 'gemma-4-26b-a4b-it';

export function getGemmaClient() {
  const apiKey = process.env.GOOGLE_API_KEY;
  if (!apiKey || apiKey.trim() === '') {
    throw new Error('GOOGLE_API_KEY environment variable is not configured on the server.');
  }

  return new GoogleGenAI({ apiKey });
}

export async function generateGemmaResponse(prompt: string): Promise<string> {
  const ai = getGemmaClient();
  const modelName = process.env.GEMMA_MODEL || DEFAULT_GEMMA_MODEL;

  try {
    const response = await ai.models.generateContent({
      model: modelName,
      contents: prompt,
      config: {
        temperature: 0.1, // Low temperature for deterministic, analytical DevOps outputs
        responseMimeType: 'application/json',
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error('Received an empty response from Gemma model.');
    }

    return text;
  } catch (err: unknown) {
    // If model failed with json mime type, try without json mime type as fallback
    const errorMessage = err instanceof Error ? err.message : String(err);
    if (errorMessage.includes('responseMimeType') || errorMessage.includes('JSON')) {
      const fallbackResponse = await ai.models.generateContent({
        model: modelName,
        contents: prompt,
        config: {
          temperature: 0.1,
        },
      });

      const text = fallbackResponse.text;
      if (!text) {
        throw new Error('Received an empty response from Gemma model in fallback mode.');
      }
      return text;
    }

    throw err;
  }
}
