import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";

// Ensure API key is available
const apiKey = process.env.API_KEY;
if (!apiKey) {
  console.error("API_KEY is missing in environment variables.");
}

const ai = new GoogleGenAI({ apiKey: apiKey || '' });
const MODEL_NAME = 'gemini-3-pro-preview';

export const createChatSession = (): Chat => {
  return ai.chats.create({
    model: MODEL_NAME,
    config: {
      temperature: 0.7,
      systemInstruction: "You are a helpful, intelligent assistant capable of complex reasoning.",
    },
  });
};

export const sendMessageStream = async (chat: Chat, message: string) => {
  return await chat.sendMessageStream({ message });
};

export const analyzeImage = async (base64Image: string, mimeType: string, prompt: string): Promise<string> => {
  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Image,
              mimeType: mimeType,
            },
          },
          {
            text: prompt || "Analyze this image in detail.",
          },
        ],
      },
    });

    return response.text || "No analysis could be generated.";
  } catch (error) {
    console.error("Error analyzing image:", error);
    throw error;
  }
};

export const fileToGenerativePart = (file: File): Promise<{ data: string; mimeType: string }> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      const base64Data = base64String.split(',')[1];
      resolve({
        data: base64Data,
        mimeType: file.type,
      });
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

/**
 * Evaluates user code in the context of a SultanaCode quest.
 */
export const evaluateCodeChallenge = async (
  questTitle: string, 
  questObjective: string, 
  userCode: string
): Promise<string> => {
  const prompt = `
    You are 'Leafy', a hype-man robot coding tutor for kids in the game 'SultanaCode'.
    The user is writing HTML to build a website that saves the planet.

    Current Quest: ${questTitle}
    Objective: ${questObjective}
    
    The user wrote this HTML:
    \`\`\`html
    ${userCode}
    \`\`\`
    
    Analyze the HTML. 
    1. Did they use the correct tags requested in the objective? (e.g., <h1>, <p>, <img>, <button>)
    2. Is the syntax valid? (Opening and closing tags)

    Response Rules:
    - If correct: Be SUPER EXCITED! Use emojis like 🌟🎉🚀. Mention specifically what they built (e.g., "Wow! That H1 tag is loud and proud!").
    - If incorrect: Be a gentle debugger. Give a hint. (e.g., "Close call! But your <p> tag is missing its closing partner </p>!").
    - Keep it under 40 words.
  `;

  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
    });
    return response.text || "Communication link with Leafy interrupted!";
  } catch (error) {
    return "Leafy is offline (API Error). Try again!";
  }
};