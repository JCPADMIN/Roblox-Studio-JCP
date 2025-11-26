import { WorldObject } from '@/lib/stores/useStudio';

export function generateDeathrunGame(): WorldObject[] {
  const objects: WorldObject[] = [];

  // Baseplate
  objects.push({
    id: 'baseplate',
    type: 'platform',
    position: [0, -1, 0] as [number, number, number],
    rotation: [0, 0, 0] as [number, number, number],
    scale: [60, 1, 60] as [number, number, number],
    color: '#1a1a2e',
    name: 'Baseplate'
  });

  // Start area
  objects.push({
    id: 'start',
    type: 'platform',
    position: [0, 1, 0] as [number, number, number],
    rotation: [0, 0, 0] as [number, number, number],
    scale: [5, 0.5, 5] as [number, number, number],
    color: '#00FF00',
    name: 'START'
  });

  let platformIndex = 0;

  // Trap corridor - alternating floor sections that fall
  const trapCorridor = [
    { x: 5, z: 0, scale: [1.5, 0.5, 1.5], color: '#FF4444' },
    { x: 7, z: 0, scale: [1.5, 0.5, 1.5], color: '#44FF44' },
    { x: 9, z: 0, scale: [1.5, 0.5, 1.5], color: '#FF4444' },
    { x: 11, z: 0, scale: [1.5, 0.5, 1.5], color: '#44FF44' },
  ];

  trapCorridor.forEach((obs) => {
    objects.push({
      id: `trap_${platformIndex++}`,
      type: 'platform',
      position: [obs.x, 1.5, obs.z] as [number, number, number],
      rotation: [0, 0, 0] as [number, number, number],
      scale: obs.scale as [number, number, number],
      color: obs.color,
      name: `Trap Section ${platformIndex}`
    });
  });

  // Spike pits (visual only - represented by tall thin platforms)
  const spikePits = [
    { x: 13, z: 0, scale: [2, 0.2, 2], color: '#8B0000' },
    { x: 15, z: 2, scale: [2, 0.2, 2], color: '#8B0000' },
    { x: 17, z: -2, scale: [2, 0.2, 2], color: '#8B0000' },
  ];

  spikePits.forEach((obs: any) => {
    objects.push({
      id: `spike_${platformIndex++}`,
      type: 'platform',
      position: [obs.x, 0.2, obs.z] as [number, number, number],
      rotation: [0, 0, 0] as [number, number, number],
      scale: obs.scale as [number, number, number],
      color: obs.color,
      name: `Spike Pit ${platformIndex}`
    });
  });

  // Narrow beam section
  const narrowBeams = [
    { x: 19, z: 0, scale: [0.8, 0.5, 3], color: '#FFD700' },
    { x: 21, z: -1, scale: [0.8, 0.5, 3], color: '#FFD700' },
    { x: 23, z: 1, scale: [0.8, 0.5, 3], color: '#FFD700' },
  ];

  narrowBeams.forEach((obs: any) => {
    objects.push({
      id: `beam_${platformIndex++}`,
      type: 'platform',
      position: [obs.x, 2, obs.z] as [number, number, number],
      rotation: [0, 0, 0] as [number, number, number],
      scale: obs.scale as [number, number, number],
      color: obs.color,
      name: `Narrow Beam ${platformIndex}`
    });
  });

  // Rising platforms section
  const risingPlatforms = [
    { x: 25, z: 0, scale: [1.5, 0.5, 1.5], color: '#00CCFF', y: 2 },
    { x: 27, z: 0, scale: [1.5, 0.5, 1.5], color: '#00CCFF', y: 3 },
    { x: 29, z: 0, scale: [1.5, 0.5, 1.5], color: '#00CCFF', y: 4 },
    { x: 31, z: 0, scale: [1.5, 0.5, 1.5], color: '#00CCFF', y: 5 },
  ];

  risingPlatforms.forEach((obs: any) => {
    objects.push({
      id: `rising_${platformIndex++}`,
      type: 'platform',
      position: [obs.x, obs.y, obs.z] as [number, number, number],
      rotation: [0, 0, 0] as [number, number, number],
      scale: obs.scale as [number, number, number],
      color: obs.color,
      name: `Rising Platform ${platformIndex}`
    });
  });

  // Final sprint to finish
  objects.push({
    id: 'final_stretch',
    type: 'platform',
    position: [35, 5.5, 0] as [number, number, number],
    rotation: [0, 0, 0] as [number, number, number],
    scale: [6, 0.5, 6] as [number, number, number],
    color: '#00FF00',
    name: 'FINISH'
  });

  // Finish marker
  objects.push({
    id: 'finish_marker',
    type: 'sphere',
    position: [35, 7, 0] as [number, number, number],
    rotation: [0, 0, 0] as [number, number, number],
    scale: [0.8, 0.8, 0.8] as [number, number, number],
    color: '#00FF00',
    name: 'Finish'
  });

  return objects;
}
