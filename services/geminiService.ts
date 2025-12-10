import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

export class GeminiService {
  private async getGenerativeModel() {
    // CRITICAL: Create a new GoogleGenAI instance right before making an API call to ensure
    // it always uses the most up-to-date API key from the dialog, if applicable.
    // The API key is assumed to be provided via process.env.API_KEY by the environment.
    return new GoogleGenAI({ apiKey: process.env.API_KEY });
  }

  public async summarizeText(text: string): Promise<string> {
    if (!text || text.trim() === '') {
      return 'No content to summarize.';
    }

    try {
      const ai = await this.getGenerativeModel();
      const response: GenerateContentResponse = await ai.models.generateContent({
        model: 'gemini-2.5-flash', // Suitable for basic text tasks like summarization
        contents: {
          parts: [{ text: `Summarize the following text concisely and highlight key points:\n\n${text}` }],
        },
        config: {
          temperature: 0.7,
          topP: 0.95,
          topK: 64,
          maxOutputTokens: 200 // Limit summary length
        }
      });
      return response.text?.trim() || 'Could not generate summary.';
    } catch (error) {
      console.error('Error summarizing text with Gemini API:', error);
      // More detailed error handling for API errors could be implemented here
      // For example, checking error.response for specific status codes.
      if (error instanceof Error && error.message.includes('API key')) {
         return 'Error: Invalid or missing API key. Please check your environment setup.';
      }
      return 'Failed to generate summary due to an API error.';
    }
  }
}
