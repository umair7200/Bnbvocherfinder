
import { GoogleGenAI } from "@google/genai";
import { SearchResult, VoucherCode, GroundingSource } from "../types";

export const fetchLatestVouchers = async (): Promise<SearchResult> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `Search the internet for the 10 most recent OKX promo codes, mystery box codes, referral codes, or voucher codes published within the last 20 hours. 
  Prioritize results from X (Twitter), Reddit, and official OKX community channels.
  
  For each code found, provide:
  1. The code itself.
  2. A brief description of the reward.
  3. The estimated time since posting.

  CRITICAL: You MUST include a structured section at the end of your response for parsing.
  Format each code exactly like this:
  CODE_START: [CODE] | [DESCRIPTION] :CODE_END
  
  Example:
  CODE_START: OKXBONUS | Get a Mystery Box up to $50 :CODE_END

  Ensure you distinguish between referral codes and general promo codes if possible.`;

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
        title: chunk.web.title || "Web Source",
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
        sourceLabel: "Verified"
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
