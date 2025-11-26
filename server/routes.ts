import { Router, Express } from "express";
import { createServer } from "node:http";
import OpenAI from "openai";
import { MultiplayerManager } from "./multiplayer";

export async function registerRoutes(app: Express) {
  const server = createServer(app);
  const multiplayerManager = new MultiplayerManager(server);
  
  const router = Router();

  // Lazy-initialize OpenAI client only when API key is available
  let openai: OpenAI | null = null;
  const getOpenAIClient = () => {
    if (!openai && process.env.OPENAI_API_KEY) {
      openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    }
    return openai;
  };

  router.post("/api/ai-assist", async (req, res) => {
    try {
      const client = getOpenAIClient();
      if (!client) {
        return res.status(503).json({ error: "AI service not available. Please configure OPENAI_API_KEY." });
      }

      const { message, context, conversationHistory } = req.body;

      // Build system prompt with context
      const systemPrompt = `You are an expert game developer AI assistant helping users create games in a Roblox Studio clone.
You specialize in:
- Writing Lua game scripts for objects
- Game design and world building advice
- Debugging game logic issues
- Optimizing performance

Current game context:
${context.selectedObject ? `
Selected Object: ${context.selectedObject.name} (type: ${context.selectedObject.type})
Current Script: ${context.selectedObject.script || 'None'}
` : 'No object selected'}

Available objects: ${context.allObjects.map((o: any) => `${o.name} (${o.type})`).join(', ')}

When the user asks you to write code:
1. Provide Lua code
2. Include comments explaining what it does
3. Format code in markdown with \`\`\`lua blocks
4. Explain the game mechanics

Keep responses concise and practical.`;

      // Convert message history to OpenAI format
      const messages = [
        ...conversationHistory.map((msg: any) => ({
          role: msg.role,
          content: msg.content
        })),
        { role: "user" as const, content: message }
      ];

      const response = await client.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [{ role: "system" as const, content: systemPrompt }, ...messages],
        max_tokens: 1000,
      });

      const assistantMessage = response.choices[0].message.content || "";

      // Extract Lua code if present
      const codeMatch = assistantMessage.match(/```lua\n([\s\S]*?)\n```/);
      const code = codeMatch ? codeMatch[1] : null;

      res.json({
        response: assistantMessage,
        code: code,
      });
    } catch (error) {
      console.error("AI assist error:", error);
      res.status(500).json({ error: "Failed to process AI request" });
    }
  });

  router.get("/api/multiplayer/rooms", (req, res) => {
    res.json(multiplayerManager.getRooms());
  });

  app.use(router);

  return server;
}
