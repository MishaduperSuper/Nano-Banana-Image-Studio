import { GoogleGenAI, Modality } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });
const model = 'gemini-2.5-flash-image';

const extractBase64Image = (response: any): string => {
  for (const candidate of response.candidates) {
    for (const part of candidate.content.parts) {
      if (part.inlineData && part.inlineData.data) {
        return part.inlineData.data;
      }
    }
  }
  throw new Error("No image data found in the API response.");
};

export const generateImage = async (prompt: string, numberOfImages: number): Promise<string[]> => {
  if (numberOfImages < 1) {
    return [];
  }

  // The model generates one image per request, so we make parallel requests.
  const generationPromises = Array(numberOfImages).fill(0).map(() =>
    ai.models.generateContent({
      model,
      contents: {
        parts: [{ text: prompt }],
      },
      config: {
        responseModalities: [Modality.IMAGE],
      },
    })
  );

  const responses = await Promise.all(generationPromises);
  return responses.map(extractBase64Image);
};

export const editImage = async (prompt: string, imageData: string, mimeType: string): Promise<string> => {
  const response = await ai.models.generateContent({
    model,
    contents: {
      parts: [
        {
          inlineData: {
            data: imageData,
            mimeType: mimeType,
          },
        },
        { text: prompt },
      ],
    },
    config: {
      responseModalities: [Modality.IMAGE],
    },
  });
  
  return extractBase64Image(response);
};
