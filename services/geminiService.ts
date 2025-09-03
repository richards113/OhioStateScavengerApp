import { GoogleGenAI } from "@google/genai";

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Verifies if the provided image contains the specified landmark.
 * @param base64ImageData - The base64 encoded image data (without the data URL prefix).
 * @param landmarkName - The name of the landmark to verify.
 * @returns A promise that resolves to true if the landmark is identified, false otherwise.
 */
export const verifyLandmark = async (base64ImageData: string, landmarkName: string): Promise<boolean> => {
  try {
    const prompt = `You are an expert on The Ohio State University landmarks. Analyze this image. Is this a picture of ${landmarkName}? Your answer must be a single word: YES or NO.`;

    const imagePart = {
      inlineData: {
        mimeType: 'image/jpeg',
        data: base64ImageData,
      },
    };
    
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: [prompt, imagePart],
        config: {
          thinkingConfig: { thinkingBudget: 0 } // For faster response
        }
    });

    const resultText = response.text.trim().toUpperCase();
    console.log(`Gemini response for ${landmarkName}: ${resultText}`);
    return resultText.includes('YES');

  } catch (error) {
    console.error("Error verifying landmark with Gemini API:", error);
    return false;
  }
};