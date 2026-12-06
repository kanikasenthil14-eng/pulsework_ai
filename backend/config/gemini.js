import { GoogleGenAI } from "@google/genai";

// GEMINI_API_KEY is loaded by server.js via dotenv.config() before this runs
const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

export default ai;
