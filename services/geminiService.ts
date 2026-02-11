
import { GoogleGenAI } from "@google/genai";
import { SearchResult, VoucherCode, GroundingSource } from "../types";

export const fetchLatestBinanceVouchers = async (): Promise<SearchResult> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `Search the internet for the 10 latest Binance voucher codes, promo codes, or gift card codes published within the last 48 hours. 
  Focus on platforms like X (Twitter), Reddit, Telegram, and coupon sites.
  
  Format your response clearly. For each voucher found, list:
  1. The code (in bold)
  2. What it offers (e.g., 500 USDT Trading Fee Credit, Welcome Bonus, etc.)
  3. The approximate time or date it was posted.

  At the end of your response, provide a final list of just the codes in this specific format:
  CODE_START: [CODE] | [DESCRIPTION] :CODE_END
  
  Ensure you are using the most up-to-date information.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    const text = response.text || "No results found.";
    
    // Extract grounding sources
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    const sources: GroundingSource[] = groundingChunks
      .filter((chunk: any) => chunk.web)
      .map((chunk: any) => ({
        title: chunk.web.title || "Search Result",
        uri: chunk.web.uri,
      }));

    // Parse specific voucher codes from the custom markers
    const vouchers: VoucherCode[] = [];
    const codeRegex = /CODE_START:\s*(.*?)\s*\|\s*(.*?)\s*:CODE_END/g;
    let match;
    while ((match = codeRegex.exec(text)) !== null) {
      vouchers.push({
        code: match[1].trim(),
        description: match[2].trim(),
        sourceLabel: "Web Discovery"
      });
    }

    return {
      text,
      sources,
      vouchers
    };
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
