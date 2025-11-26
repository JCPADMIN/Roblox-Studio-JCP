import { WorldObject } from './stores/useStudio';

export interface LuaObjectContext {
  position: [number, number, number];
  rotation: [number, number, number];
  scale: [number, number, number];
  velocity?: [number, number, number];
  id: string;
  type: string;
  name: string;
}

export class LuaEngine {
  private scripts: Map<string, string> = new Map();
  private contexts: Map<string, LuaObjectContext> = new Map();
  private deltaTime: number = 0;

  addScript(objectId: string, script: string) {
    this.scripts.set(objectId, script);
  }

  setDeltaTime(dt: number) {
    this.deltaTime = dt;
  }

  updateContext(objectId: string, context: LuaObjectContext) {
    this.contexts.set(objectId, { ...context });
  }

  getContext(objectId: string): LuaObjectContext | undefined {
    return this.contexts.get(objectId);
  }

  executeScript(objectId: string): Partial<WorldObject> | null {
    const script = this.scripts.get(objectId);
    if (!script || !script.trim()) return null;

    const context = this.contexts.get(objectId);
    if (!context) return null;

    try {
      // Simple script execution with basic variable substitution
      // Supports: object.position, object.rotation, object.scale, dt (deltaTime)
      const executeCode = `
        const object = {
          position: [${context.position[0]}, ${context.position[1]}, ${context.position[2]}],
          rotation: [${context.rotation[0]}, ${context.rotation[1]}, ${context.rotation[2]}],
          scale: [${context.scale[0]}, ${context.scale[1]}, ${context.scale[2]}],
          id: "${context.id}",
          type: "${context.type}",
          name: "${context.name}"
        };
        const dt = ${this.deltaTime};
        const math = Math;
        
        ${script}
        
        object
      `;

      // Use Function constructor for execution in isolated scope
      const result = new Function(executeCode)();

      // Return updated properties
      if (result) {
        const updates: Partial<WorldObject> = {};
        
        if (Array.isArray(result.position) && result.position.length === 3) {
          updates.position = result.position as [number, number, number];
        }
        if (Array.isArray(result.rotation) && result.rotation.length === 3) {
          updates.rotation = result.rotation as [number, number, number];
        }
        if (Array.isArray(result.scale) && result.scale.length === 3) {
          updates.scale = result.scale as [number, number, number];
        }
        if (result.color && typeof result.color === 'string') {
          updates.color = result.color;
        }

        return Object.keys(updates).length > 0 ? updates : null;
      }

      return null;
    } catch (error) {
      console.error(`Lua script error for object ${objectId}:`, error);
      return null;
    }
  }
}

export const luaEngine = new LuaEngine();
