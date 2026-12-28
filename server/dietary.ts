import { GoogleGenAI } from "@google/genai";
import type { Request, Response } from "express";
import { z } from "zod";
import { config } from "./config.js";

const DietaryCheckSchema = z.object({
  warn: z.boolean().describe("True if the item conflicts with any listed condition or restriction"),
  severity: z.enum(["none", "caution", "high"]).describe("Risk level for the warning banner"),
  reason: z.string().nullable().describe("Short plain-language reason, e.g. high added sugar for diabetes"),
  saferAlternative: z.string().nullable().describe("A simple alternative to suggest"),
});

export async function checkDietaryItem(request: Request, response: Response) {
  if (!config.geminiApiKey) {
    return response.status(503).json({ error: "GEMINI_API_KEY is not configured." });
  }
  const { itemName, description = "", conditions = [], notes = "" } = request.body ?? {};
  if (!itemName || !Array.isArray(conditions) || conditions.length === 0) {
    return response.json({ warn: false, severity: "none", reason: null, saferAlternative: null });
  }
  const ai = new GoogleGenAI({ apiKey: config.geminiApiKey });
  const result = await ai.models.generateContent({
    model: config.geminiModel,
    contents: [
      `Item: ${itemName}`,
      `Details/Ingredients: ${description || "Not provided by store"}`,
      `Medical conditions: ${conditions.join(", ")}`,
      `Extra dietary notes: ${notes || "None"}`,
      "Decide whether to warn the user BEFORE adding this item to their cart (for example, sugary snacks or drinks for diabetes). Keep reason under 20 words.",
    ].join("\n"),
    config: {
      responseMimeType: "application/json",
      responseJsonSchema: z.toJSONSchema(DietaryCheckSchema),
    },
  });
  const parsed = DietaryCheckSchema.parse(JSON.parse(result.text ?? "{}"));
  return response.json(parsed);
}
