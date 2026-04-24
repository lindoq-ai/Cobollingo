/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function getCobolTip() {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: "Dê uma dica curta e curiosa (máximo 100 caracteres) sobre a linguagem COBOL ou computação mainframe para um iniciante. Em Português Brasileiro.",
    });
    return response.text.trim();
  } catch (error) {
    console.error("Gemini Error:", error);
    return "O COBOL ainda processa 85% das transações bancárias mundiais!";
  }
}
