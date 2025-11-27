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

      // Build enhanced system prompt that supports prop generation and world modifications
      const systemPrompt = `You are an expert game developer AI assistant for a Roblox Studio clone.
You specialize in:
- Generating detailed game scenes and props
- Writing Lua game scripts for objects
- Game design and world building advice
- Debugging and optimizing game logic
- Creating immersive environments with lighting

IMPORTANT: You can help users even without an object selected. Generate full scenes, props, and suggestions.

Current game context:
${context.selectedObject ? `Selected Object: ${context.selectedObject.name} (type: ${context.selectedObject.type})
Current Script: ${context.selectedObject.script || 'None'}` : 'No object selected - can still help with scene generation!'}

World has ${context.totalObjects} objects.
Available objects: ${context.allObjects.map((o: any) => `${o.name} (${o.type})`).join(', ')}

AVAILABLE COMMANDS (use these in your responses):
When suggesting object creation, include: [CREATE_OBJECT: type, x, y, z, color, name]
When suggesting lighting changes, include: [UPDATE_LIGHTING: ambient_intensity, sun_intensity, skybox]

RESPONSE FORMAT:
1. Friendly explanation of what you're doing
2. If creating objects, include the [CREATE_OBJECT] tags with values
3. If writing code, format as \`\`\`lua blocks
4. Be creative and suggest multiple options

Examples:
- [CREATE_OBJECT: cube, 5, 2, 0, #FF0000, Red Box]
- [CREATE_OBJECT: sphere, -5, 3, 5, #0000FF, Blue Sphere]
- [UPDATE_LIGHTING: 0.8, 2.0, sunset]

Keep responses concise, creative, and practical.`;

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
        max_tokens: 1500,
      });

      const assistantMessage = response.choices[0].message.content || "";
      const commands: any[] = [];

      // Parse CREATE_OBJECT commands: [CREATE_OBJECT: type, x, y, z, #color, name]
      const objectRegex = /\[CREATE_OBJECT:\s*(\w+),\s*([-\d.]+),\s*([-\d.]+),\s*([-\d.]+),\s*(#[0-9A-Fa-f]{6}),\s*([^\]]+)\]/g;
      let match;
      while ((match = objectRegex.exec(assistantMessage)) !== null) {
        commands.push({
          type: 'addObject',
          objectType: match[1] as any,
          position: [parseFloat(match[2]), parseFloat(match[3]), parseFloat(match[4])] as [number, number, number],
          color: match[5],
          name: match[6].trim()
        });
      }

      // Parse UPDATE_LIGHTING commands: [UPDATE_LIGHTING: ambient, sun, skybox]
      const lightingRegex = /\[UPDATE_LIGHTING:\s*([\d.]+),\s*([\d.]+),\s*(\w+)\]/g;
      while ((match = lightingRegex.exec(assistantMessage)) !== null) {
        commands.push({
          type: 'updateLighting',
          settings: {
            ambientIntensity: parseFloat(match[1]),
            sunIntensity: parseFloat(match[2]),
            skybox: match[3]
          }
        });
      }

      // Extract Lua code if present
      const codeMatch = assistantMessage.match(/```lua\n([\s\S]*?)\n```/);
      const code = codeMatch ? codeMatch[1] : null;

      res.json({
        response: assistantMessage,
        code: code,
        commands: commands.length > 0 ? commands : undefined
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
