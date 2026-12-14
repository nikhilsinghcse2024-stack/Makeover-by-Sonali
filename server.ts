import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI, Type } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

interface LookFinderPayload {
  occasion: string;
  skinTone: string;
  finish: string;
  outfitColour: string;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "64kb" }));

  // Optional Gemini enhancement endpoint for the Find My Look planner.
  // Silently falls back to `{ enhanced: false }` when no API key is configured
  // or if any upstream error occurs so the client never sees a technical error.
  app.post("/api/look-finder", async (req, res) => {
    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
      return res.json({ enhanced: false });
    }

    const { occasion, skinTone, finish, outfitColour } =
      (req.body ?? {}) as Partial<LookFinderPayload>;
    if (!occasion || !skinTone || !finish || !outfitColour) {
      return res.json({ enhanced: false });
    }

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });

      const prompt = [
        "Create concise, refined Indian bridal/occasion makeup styling guidance for Makeover by Sonali (Agra).",
        `Occasion: ${occasion}`,
        `Skin Tone: ${skinTone}`,
        `Preferred Finish: ${finish}`,
        `Outfit Colour Family: ${outfitColour}`,
        "Keep every field practical, elegant, and 1-2 short sentences without mentioning specific brand names.",
      ].join("\n");

      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: prompt,
        config: {
          systemInstruction:
            "You are a senior bridal makeup consultant. Return warm, clear, practical beauty styling notes without brand names.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              styleName: { type: Type.STRING },
              styleSummary: { type: Type.STRING },
              baseTip: { type: Type.STRING },
              eyeAndLipDirection: { type: Type.STRING },
              hairSuggestion: { type: Type.STRING },
              nailSuggestion: { type: Type.STRING },
            },
          },
        },
      });

      const raw = response.text?.trim();
      if (!raw) {
        return res.json({ enhanced: false });
      }
      const parsed = JSON.parse(raw);
      return res.json({ enhanced: true, data: parsed });
    } catch {
      return res.json({ enhanced: false });
    }
  });

  if (process.env.NODE_ENV === "production") {
    const distPath = path.resolve(__dirname, "dist");
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get("*", (_req, res) => {
        res.sendFile(path.join(distPath, "index.html"));
      });
    }
  } else {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Makeover by Sonali server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
