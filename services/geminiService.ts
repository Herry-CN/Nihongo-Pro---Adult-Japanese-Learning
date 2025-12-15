import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || ''; 

// In a real app, we might handle the missing key more gracefully in the UI.
// For this prototype, we'll assume it exists or fail in the console.

const ai = new GoogleGenAI({ apiKey });

export const checkWriting = async (text: string, topic: string) => {
  if (!text) return "Please enter some text.";
  
  try {
    const prompt = `
      As a Japanese language tutor, correct the following Japanese text written by a student.
      Topic: ${topic}
      Student Text: ${text}
      
      Please provide the response in this JSON format:
      {
        "correctedText": "The corrected Japanese text",
        "explanation": "A brief explanation of the mistakes and corrections in English",
        "score": 85 (0-100 based on naturalness and accuracy)
      }
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json'
      }
    });

    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};

export const chatWithTutor = async (history: {role: string, parts: {text: string}[]}[], message: string) => {
  try {
    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      history: [
        {
          role: 'user',
          parts: [{ text: "You are a helpful and encouraging Japanese language tutor. You speak naturally but adjust to the student's level (assume beginner/intermediate). Reply in Japanese, followed by an English translation in parentheses if the Japanese is complex." }]
        },
        {
          role: 'model',
          parts: [{ text: "わかりました。一緒に日本語を勉強しましょう！ (Understood. Let's study Japanese together!)" }]
        },
        ...history
      ]
    });

    const result = await chat.sendMessage({ message });
    return result.text;
  } catch (error) {
    console.error("Gemini Chat Error:", error);
    throw error;
  }
};

export const explainGrammar = async (grammarPoint: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Explain the Japanese grammar point "${grammarPoint}" simply for an English speaker. Include structure, usage, and 3 example sentences.`
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Explanation Error:", error);
    throw error;
  }
};