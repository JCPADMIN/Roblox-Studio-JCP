import * as THREE from 'three';

export interface PhysicsBody {
  id: string;
  position: THREE.Vector3;
  velocity: THREE.Vector3;
  mass: number;
  elasticity: number;
  friction: number;
  anchored: boolean;
}

const GRAVITY = -15;
const GROUND_Y = 0;

export class PhysicsEngine {
  private bodies: Map<string, PhysicsBody> = new Map();
  private static readonly GROUND_LEVEL = 0;

  addBody(
    id: string,
    position: [number, number, number],
    mass: number,
    elasticity: number,
    friction: number,
    anchored: boolean,
    velocity: [number, number, number] = [0, 0, 0]
  ) {
    this.bodies.set(id, {
      id,
      position: new THREE.Vector3(...position),
      velocity: new THREE.Vector3(...velocity),
      mass: Math.max(0.1, mass),
      elasticity: Math.max(0, Math.min(1, elasticity)),
      friction: Math.max(0, Math.min(1, friction)),
      anchored,
    });
  }

  removeBody(id: string) {
    this.bodies.delete(id);
  }

  updateBody(
    id: string,
    updates: {
      position?: [number, number, number];
      velocity?: [number, number, number];
      mass?: number;
      elasticity?: number;
      friction?: number;
      anchored?: boolean;
    }
  ) {
    const body = this.bodies.get(id);
    if (!body) return;

    if (updates.position) body.position.set(...updates.position);
    if (updates.velocity) body.velocity.set(...updates.velocity);
    if (updates.mass !== undefined) body.mass = Math.max(0.1, updates.mass);
    if (updates.elasticity !== undefined) body.elasticity = Math.max(0, Math.min(1, updates.elasticity));
    if (updates.friction !== undefined) body.friction = Math.max(0, Math.min(1, updates.friction));
    if (updates.anchored !== undefined) body.anchored = updates.anchored;
  }

  getBody(id: string): PhysicsBody | undefined {
    return this.bodies.get(id);
  }

  getAllBodies(): PhysicsBody[] {
    const result: PhysicsBody[] = [];
    this.bodies.forEach(body => result.push(body));
    return result;
  }

  step(deltaTime: number, objects: Array<{ id: string; scale: [number, number, number] }>) {
    const dt = Math.min(deltaTime, 0.016); // Cap at 60fps

    // Update velocities and positions
    const bodyArray: PhysicsBody[] = [];
    this.bodies.forEach(body => bodyArray.push(body));
    for (const body of bodyArray) {
      if (body.anchored) continue;

      // Apply gravity
      body.velocity.y += GRAVITY * dt;

      // Apply friction
      body.velocity.x *= (1 - body.friction * 0.05);
      body.velocity.z *= (1 - body.friction * 0.05);

      // Update position
      body.position.x += body.velocity.x * dt;
      body.position.y += body.velocity.y * dt;
      body.position.z += body.velocity.z * dt;

      // Ground collision
      const obj = objects.find(o => o.id === body.id);
      const bottomY = obj ? body.position.y - (obj.scale[1] / 2) : body.position.y;
      
      if (bottomY <= PhysicsEngine.GROUND_LEVEL) {
        body.position.y = PhysicsEngine.GROUND_LEVEL + (obj?.scale[1] ?? 1) / 2;
        body.velocity.y *= -body.elasticity;

        // Stop sliding if very slow
        if (Math.abs(body.velocity.y) < 0.1) {
          body.velocity.y = 0;
        }
      }
    }

    // Simple collision detection and response
    const bodyArray: PhysicsBody[] = [];
    this.bodies.forEach(body => bodyArray.push(body));
    for (let i = 0; i < bodyArray.length; i++) {
      for (let j = i + 1; j < bodyArray.length; j++) {
        this.resolveCollision(bodyArray[i], bodyArray[j], objects);
      }
    }
  }

  private resolveCollision(
    body1: PhysicsBody,
    body2: PhysicsBody,
    objects: Array<{ id: string; scale: [number, number, number] }>
  ) {
    const obj1 = objects.find(o => o.id === body1.id);
    const obj2 = objects.find(o => o.id === body2.id);

    if (!obj1 || !obj2) return;

    const halfSize1 = new THREE.Vector3(obj1.scale[0] / 2, obj1.scale[1] / 2, obj1.scale[2] / 2);
    const halfSize2 = new THREE.Vector3(obj2.scale[0] / 2, obj2.scale[1] / 2, obj2.scale[2] / 2);

    const delta = body2.position.clone().sub(body1.position);
    const overlapX = (halfSize1.x + halfSize2.x) - Math.abs(delta.x);
    const overlapY = (halfSize1.y + halfSize2.y) - Math.abs(delta.y);
    const overlapZ = (halfSize1.z + halfSize2.z) - Math.abs(delta.z);

    if (overlapX > 0 && overlapY > 0 && overlapZ > 0) {
      // Find minimum overlap axis
      const minOverlap = Math.min(overlapX, overlapY, overlapZ);

      if (minOverlap === overlapY) {
        // Collision on Y axis
        const normal = delta.y > 0 ? 1 : -1;
        const separation = (overlapY / 2 + 0.01) * normal;

        if (!body1.anchored && !body2.anchored) {
          body1.position.y -= separation * 0.5;
          body2.position.y += separation * 0.5;
          
          const relVel = body2.velocity.y - body1.velocity.y;
          const restitution = Math.sqrt(body1.elasticity * body2.elasticity);
          const newVel = relVel * restitution;
          
          body1.velocity.y -= newVel * 0.5;
          body2.velocity.y += newVel * 0.5;
        } else if (!body1.anchored) {
          body1.position.y -= separation;
          body1.velocity.y = Math.abs(body1.velocity.y) * body1.elasticity * -normal;
        } else if (!body2.anchored) {
          body2.position.y += separation;
          body2.velocity.y = Math.abs(body2.velocity.y) * body2.elasticity * normal;
        }
      } else if (minOverlap === overlapX) {
        // Collision on X axis
        const normal = delta.x > 0 ? 1 : -1;
        const separation = (overlapX / 2 + 0.01) * normal;

        if (!body1.anchored && !body2.anchored) {
          body1.position.x -= separation * 0.5;
          body2.position.x += separation * 0.5;
          const relVel = body2.velocity.x - body1.velocity.x;
          const newVel = relVel * 0.8;
          body1.velocity.x -= newVel * 0.5;
          body2.velocity.x += newVel * 0.5;
        } else if (!body1.anchored) {
          body1.position.x -= separation;
          body1.velocity.x = Math.abs(body1.velocity.x) * 0.8 * -normal;
        } else if (!body2.anchored) {
          body2.position.x += separation;
          body2.velocity.x = Math.abs(body2.velocity.x) * 0.8 * normal;
        }
      } else {
        // Collision on Z axis
        const normal = delta.z > 0 ? 1 : -1;
        const separation = (overlapZ / 2 + 0.01) * normal;

        if (!body1.anchored && !body2.anchored) {
          body1.position.z -= separation * 0.5;
          body2.position.z += separation * 0.5;
          const relVel = body2.velocity.z - body1.velocity.z;
          const newVel = relVel * 0.8;
          body1.velocity.z -= newVel * 0.5;
          body2.velocity.z += newVel * 0.5;
        } else if (!body1.anchored) {
          body1.position.z -= separation;
          body1.velocity.z = Math.abs(body1.velocity.z) * 0.8 * -normal;
        } else if (!body2.anchored) {
          body2.position.z += separation;
          body2.velocity.z = Math.abs(body2.velocity.z) * 0.8 * normal;
        }
      }
    }
  }

  applyImpulse(id: string, impulse: [number, number, number]) {
    const body = this.bodies.get(id);
    if (body && !body.anchored) {
      body.velocity.x += impulse[0] / body.mass;
      body.velocity.y += impulse[1] / body.mass;
      body.velocity.z += impulse[2] / body.mass;
    }
  }

  clear() {
    this.bodies.clear();
  }
}
