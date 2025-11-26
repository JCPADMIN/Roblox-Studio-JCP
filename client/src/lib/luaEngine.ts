import { WorldObject } from './stores/useStudio';
import { createScriptContext } from './scriptingAPI';
import { gameMechanics } from './gameMechanics';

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
  private allObjects: WorldObject[] = [];
  private deltaTime: number = 0;
  private projectileCallback: (speed: number, damage: number) => void = () => {};

  addScript(objectId: string, script: string) {
    this.scripts.set(objectId, script);
  }

  setDeltaTime(dt: number) {
    this.deltaTime = dt;
  }

  updateContext(objectId: string, context: LuaObjectContext) {
    this.contexts.set(objectId, { ...context });
  }

  setAllObjects(objects: WorldObject[]) {
    this.allObjects = objects;
  }

  setProjectileCallback(callback: (speed: number, damage: number) => void) {
    this.projectileCallback = callback;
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
      const object: WorldObject = {
        id: context.id,
        type: context.type as any,
        position: [...context.position],
        rotation: [...context.rotation],
        scale: [...context.scale],
        color: "#FFFFFF",
        name: context.name,
      };

      // Create rich scripting context
      const scriptContext = createScriptContext(
        object,
        this.deltaTime,
        this.allObjects,
        (speed, damage) => this.projectileCallback(speed, damage)
      );

      const executeCode = `
        const object = scriptContext.object;
        const dt = scriptContext.dt;
        const world = scriptContext.world;
        const game = scriptContext.game;
        const math = Math;
        const print = scriptContext.print;
        
        ${script}
        
        object
      `;

      // Execute with full context
      const result = new Function('scriptContext', executeCode)(scriptContext);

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
      console.error(`Script error for object ${objectId}:`, error);
      return null;
    }
  }
}

export const luaEngine = new LuaEngine();
