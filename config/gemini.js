require('dotenv').config();
const { GoogleGenerativeAI } = require('@google/generative-ai');

if (!process.env.GEMINI_API_KEY) {
  console.warn('⚠️ GEMINI_API_KEY belum diset di .env');
}

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Model stabil yang tersedia di Gemini API.
const MODEL_NAME = process.env.GEMINI_MODEL || "gemini-3.6-flash";

console.log(`🤖 Gemini model: ${MODEL_NAME}`);

module.exports = { genAI, MODEL_NAME };
