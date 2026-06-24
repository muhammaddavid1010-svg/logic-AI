import express from "express";
import path from "path";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Lazy initialization of Gemini client
let aiInstance: GoogleGenAI | null = null;
function getAI() {
  if (!aiInstance) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is required but was not found in environment variables. Please configure it in your Secrets.");
    }
    aiInstance = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiInstance;
}

// API endpoint to generate story script
app.post("/api/generate-story", async (req, res) => {
  try {
    const {
      theme,
      topic,
      visualStyle,
      sceneCount,
      consistentCharacter,
      sceneDuration,
      videoRatio,
    } = req.body;

    const ai = getAI();

    const systemPrompt = `You are an expert viral content creator and cinematic director for TikTok, Reels, and YouTube Shorts.
Your goal is to generate a highly engaging, viral-ready multi-scene storyboard/script based on the user's inputs.
The output MUST be in Indonesian as requested, unless specified otherwise. Keep sentences snappy, dramatic, and optimized to capture attention in the first 3 seconds.

Create a storyboard with exactly ${sceneCount || 5} scenes.
User Inputs:
- Tema: ${theme}
- Topik Utama: ${topic}
- Gaya Visual: ${visualStyle}
- Karakter Konsisten: ${consistentCharacter}
- Durasi Scene: ${sceneDuration}
- Rasio Video: ${videoRatio}

Generate a structured JSON response containing:
- title: A clickbait/catchy viral title
- storyline: Summary of the video arc (1-2 sentences)
- voiceoverLanguage: "Indonesian"
- scenes: An array of scene objects, each having:
  - sceneNumber: number
  - duration: string (e.g. "${sceneDuration}")
  - visualPrompt: Detailed prompt for image generators (in English for better compatibility, but tailored to the requested Visual Style and Consistent Character)
  - voiceoverText: Narrative script (in Indonesian, spoken text, engaging and timed well for the duration)
  - soundEffectText: Sound design recommendation (e.g. "cinematic boom", "whoosh", "soft ticking clock")
  - cameraMovement: Recommended camera movement (e.g. "slow zoom-in", "panning-right", "orbital shot")`;

    const userPrompt = `Generate a high-quality viral story about: "${topic || 'fakta menarik'}" under the theme "${theme}". Make it extremely engaging, with cinematic descriptions and suspenseful voiceover script.`;

    const modelsToTry = ["gemini-3.5-flash", "gemini-flash-latest", "gemini-3.1-flash-lite"];
    let lastError: any = null;
    let text = "";

    for (const modelName of modelsToTry) {
      let attempts = 0;
      const maxAttempts = 3; // 3 attempts for better resilience

      while (attempts < maxAttempts) {
        try {
          console.log(`[API Request] Dispatching story generation with ${modelName} (Attempt ${attempts + 1})...`);
          const response = await ai.models.generateContent({
            model: modelName,
            contents: userPrompt,
            config: {
              systemInstruction: systemPrompt,
              responseMimeType: "application/json",
              responseSchema: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  storyline: { type: Type.STRING },
                  voiceoverLanguage: { type: Type.STRING },
                  scenes: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        sceneNumber: { type: Type.INTEGER },
                        duration: { type: Type.STRING },
                        visualPrompt: { type: Type.STRING },
                        voiceoverText: { type: Type.STRING },
                        soundEffectText: { type: Type.STRING },
                        cameraMovement: { type: Type.STRING },
                      },
                      required: ["sceneNumber", "duration", "visualPrompt", "voiceoverText", "soundEffectText", "cameraMovement"],
                    },
                  },
                },
                required: ["title", "storyline", "voiceoverLanguage", "scenes"],
              },
            },
          });

          if (response.text) {
            text = response.text;
            break;
          }
        } catch (error: any) {
          lastError = error;
          console.log(`[API Warning] ${modelName} is temporarily busy (Attempt ${attempts + 1}/${maxAttempts}): ${error.message || error}`);
          attempts++;
          if (attempts < maxAttempts) {
            // Wait with a small delay before retry (exponential backoff)
            const backoffTime = 2000 * attempts;
            await new Promise((resolve) => setTimeout(resolve, backoffTime));
          }
        }
      }

      if (text) {
        break; // Successfully got response
      }
    }

    if (!text) {
      throw lastError || new Error("Gagal mendapatkan naskah cerita dari semua model AI yang tersedia.");
    }

    const storyData = JSON.parse(text);
    res.json(storyData);
  } catch (error: any) {
    console.error("Error generating story:", error);
    res.status(500).json({
      error: error.message || "Gagal membuat naskah cerita. Silakan coba lagi.",
    });
  }
});

// API endpoint to generate viral ideas (Logic Ide)
app.post("/api/generate-idea", async (req, res) => {
  try {
    const { niche, audience, tone } = req.body;
    const ai = getAI();

    const systemPrompt = `You are an expert content strategist and creative director specializing in short-form viral videos (TikTok, Reels, Shorts).
Your task is to generate 3 extremely creative, high-retention video ideas in Indonesian based on the following input:
- Niche/Topik: ${niche || "Umum / Menarik"}
- Target Audiens: ${audience || "Semua Orang"}
- Nada/Tone: ${tone || "Sangat Menarik"}

Each idea must have high engagement potential (shareability, curiosity gap, emotional hook).
Return a JSON array of exactly 3 objects under a root property "ideas". Each object MUST contain:
1. title: A catchy working title.
2. hookScript: The absolute first sentence/phrase spoken in the first 3 seconds (in Indonesian, highly dramatic/provocative).
3. visualHookDesc: The visual/action description of what the viewer sees in the first 3 seconds (to stop the scroll).
4. storyConcept: Briefly explain the core progression/arc of the video (2-3 sentences).
5. tags: 4 highly targeted hashtags (e.g., ["#faktaunik", ...]).
6. keyRetentionTrick: An actionable tip to keep people watching until the end (e.g., "Taruh kesimpulan di detik terakhir", "Pakai loop video mulus").`;

    const userPrompt = `Generate 3 brilliant viral ideas for niche "${niche}" targeting "${audience}" with a "${tone}" tone. Use psychological hooks to maximize engagement.`;

    const modelsToTry = ["gemini-3.5-flash", "gemini-flash-latest", "gemini-3.1-flash-lite"];
    let lastError: any = null;
    let text = "";

    for (const modelName of modelsToTry) {
      let attempts = 0;
      const maxAttempts = 3; // 3 attempts for better resilience

      while (attempts < maxAttempts) {
        try {
          console.log(`[API Request] Dispatching idea generation with ${modelName} (Attempt ${attempts + 1})...`);
          const response = await ai.models.generateContent({
            model: modelName,
            contents: userPrompt,
            config: {
              systemInstruction: systemPrompt,
              responseMimeType: "application/json",
              responseSchema: {
                type: Type.OBJECT,
                properties: {
                  ideas: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        title: { type: Type.STRING },
                        hookScript: { type: Type.STRING },
                        visualHookDesc: { type: Type.STRING },
                        storyConcept: { type: Type.STRING },
                        tags: {
                          type: Type.ARRAY,
                          items: { type: Type.STRING }
                        },
                        keyRetentionTrick: { type: Type.STRING },
                      },
                      required: ["title", "hookScript", "visualHookDesc", "storyConcept", "tags", "keyRetentionTrick"],
                    },
                  },
                },
                required: ["ideas"],
              },
            },
          });

          if (response.text) {
            text = response.text;
            break;
          }
        } catch (error: any) {
          lastError = error;
          console.log(`[API Warning] ${modelName} is temporarily busy (Attempt ${attempts + 1}/${maxAttempts}): ${error.message || error}`);
          attempts++;
          if (attempts < maxAttempts) {
            const backoffTime = 2000 * attempts;
            await new Promise((resolve) => setTimeout(resolve, backoffTime));
          }
        }
      }

      if (text) break;
    }

    if (!text) {
      throw lastError || new Error("Gagal mendapatkan ide dari model AI yang tersedia.");
    }

    const ideaData = JSON.parse(text);
    res.json(ideaData);
  } catch (error: any) {
    console.error("Error generating idea:", error);
    res.status(500).json({
      error: error.message || "Gagal membuat ide konten. Silakan coba lagi.",
    });
  }
});

// Serve frontend assets
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
