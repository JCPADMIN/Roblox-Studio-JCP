import { WorldObject } from './stores/useStudio';

export interface GameObject extends WorldObject {
  health?: number;
  maxHealth?: number;
  isDamaged?: boolean;
  lastDamagedAt?: number;
}

export interface Projectile {
  id: string;
  position: [number, number, number];
  direction: [number, number, number];
  speed: number;
  damage: number;
  radius: number;
  createdAt: number;
  ownerId: string;
}

export class GameMechanics {
  private projectiles: Map<string, Projectile> = new Map();
  private objectHealth: Map<string, number> = new Map();
  private eventListeners: Map<string, Function[]> = new Map();

  // Projectile system
  fireProjectile(position: [number, number, number], direction: [number, number, number], speed: number = 50, damage: number = 10, ownerId: string = 'player'): Projectile {
    const projectile: Projectile = {
      id: `proj-${Date.now()}-${Math.random()}`,
      position,
      direction: this.normalizeVector(direction),
      speed,
      damage,
      radius: 0.3,
      createdAt: Date.now(),
      ownerId
    };
    this.projectiles.set(projectile.id, projectile);
    return projectile;
  }

  getProjectiles(): Projectile[] {
    return Array.from(this.projectiles.values());
  }

  removeProjectile(id: string) {
    this.projectiles.delete(id);
  }

  // Health system
  setHealth(objectId: string, health: number, maxHealth: number = 100) {
    this.objectHealth.set(`${objectId}-max`, maxHealth);
    this.objectHealth.set(objectId, Math.max(0, Math.min(health, maxHealth)));
  }

  getHealth(objectId: string): { current: number; max: number } {
    const current = this.objectHealth.get(objectId) || 100;
    const max = this.objectHealth.get(`${objectId}-max`) || 100;
    return { current, max };
  }

  takeDamage(objectId: string, damage: number): number {
    const current = this.objectHealth.get(objectId) ?? 100;
    const max = this.objectHealth.get(`${objectId}-max`) ?? 100;
    const newHealth = Math.max(0, current - damage);
    this.objectHealth.set(objectId, newHealth);
    this.emit('damage', { objectId, damage, newHealth, isDead: newHealth === 0 });
    return newHealth;
  }

  heal(objectId: string, amount: number): number {
    const current = this.objectHealth.get(objectId) ?? 100;
    const max = this.objectHealth.get(`${objectId}-max`) ?? 100;
    const newHealth = Math.min(max, current + amount);
    this.objectHealth.set(objectId, newHealth);
    return newHealth;
  }

  isDead(objectId: string): boolean {
    return (this.objectHealth.get(objectId) ?? 100) === 0;
  }

  // Event system
  on(event: string, listener: Function) {
    if (!this.eventListeners.has(event)) {
      this.eventListeners.set(event, []);
    }
    this.eventListeners.get(event)!.push(listener);
  }

  emit(event: string, data?: any) {
    const listeners = this.eventListeners.get(event) || [];
    listeners.forEach(listener => {
      try {
        listener(data);
      } catch (e) {
        console.error(`Event listener error for ${event}:`, e);
      }
    });
  }

  // Raycast detection
  raycast(origin: [number, number, number], direction: [number, number, number], maxDistance: number = 1000): { distance: number; objectId: string } | null {
    // Returns closest object hit by raycast
    return null; // Placeholder - will be enhanced
  }

  // Distance detection
  getDistance(pos1: [number, number, number], pos2: [number, number, number]): number {
    return Math.sqrt(
      (pos2[0] - pos1[0]) ** 2 +
      (pos2[1] - pos1[1]) ** 2 +
      (pos2[2] - pos1[2]) ** 2
    );
  }

  private normalizeVector(vec: [number, number, number]): [number, number, number] {
    const len = Math.sqrt(vec[0] ** 2 + vec[1] ** 2 + vec[2] ** 2);
    if (len === 0) return [0, 0, 1];
    return [vec[0] / len, vec[1] / len, vec[2] / len];
  }

  updateProjectiles(deltaTime: number, objects: WorldObject[], onCollision: (projectile: Projectile, object: WorldObject) => void) {
    const toRemove: string[] = [];

    this.projectiles.forEach((proj) => {
      // Update position
      proj.position[0] += proj.direction[0] * proj.speed * deltaTime;
      proj.position[1] += proj.direction[1] * proj.speed * deltaTime;
      proj.position[2] += proj.direction[2] * proj.speed * deltaTime;

      // Check collision with objects
      for (const obj of objects) {
        if (obj.id === proj.ownerId) continue; // Don't hit owner

        const dist = this.getDistance(proj.position, obj.position);
        if (dist < (proj.radius + 0.5)) {
          onCollision(proj, obj);
          toRemove.push(proj.id);
          break;
        }
      }

      // Remove if too old
      if (Date.now() - proj.createdAt > 10000) {
        toRemove.push(proj.id);
      }
    });

    toRemove.forEach(id => this.projectiles.delete(id));
  }
}

export const gameMechanics = new GameMechanics();
