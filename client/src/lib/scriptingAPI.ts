import { gameMechanics } from './gameMechanics';
import { WorldObject } from './stores/useStudio';

export interface ScriptContext {
  object: WorldObject;
  dt: number;
  world: {
    objects: WorldObject[];
    getObject: (id: string) => WorldObject | undefined;
    getDistance: (pos1: [number, number, number], pos2: [number, number, number]) => number;
  };
  game: {
    fire: (speed?: number, damage?: number) => void;
    takeDamage: (damage: number) => void;
    heal: (amount: number) => void;
    getHealth: () => { current: number; max: number };
    setHealth: (current: number, max?: number) => void;
    isDead: () => boolean;
    on: (event: string, callback: Function) => void;
    emit: (event: string, data?: any) => void;
  };
  math: typeof Math;
  print: (msg: any) => void;
}

export function createScriptContext(
  object: WorldObject,
  dt: number,
  allObjects: WorldObject[],
  onFire: (speed: number, damage: number) => void
): ScriptContext {
  return {
    object,
    dt,
    world: {
      objects: allObjects,
      getObject: (id: string) => allObjects.find(o => o.id === id),
      getDistance: (pos1, pos2) => gameMechanics.getDistance(pos1, pos2),
    },
    game: {
      fire: (speed = 50, damage = 10) => onFire(speed, damage),
      takeDamage: (damage: number) => {
        gameMechanics.takeDamage(object.id, damage);
      },
      heal: (amount: number) => {
        gameMechanics.heal(object.id, amount);
      },
      getHealth: () => gameMechanics.getHealth(object.id),
      setHealth: (current: number, max = 100) => {
        gameMechanics.setHealth(object.id, current, max);
      },
      isDead: () => gameMechanics.isDead(object.id),
      on: (event: string, callback: Function) => {
        gameMechanics.on(event, callback);
      },
      emit: (event: string, data?: any) => {
        gameMechanics.emit(event, data);
      },
    },
    math: Math,
    print: (msg: any) => console.log(`[${object.name}]`, msg),
  };
}
