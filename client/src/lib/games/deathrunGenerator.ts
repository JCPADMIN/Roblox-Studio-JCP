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

  // Trap corridor - alternating safe/unsafe platforms with wider spacing
  const trapCorridor = [
    { x: 5, z: 0, scale: [1.5, 0.5, 1.5], color: '#44FF44' },
    { x: 7.5, z: 0, scale: [1.5, 0.5, 1.5], color: '#FF4444' },
    { x: 10, z: 0, scale: [1.5, 0.5, 1.5], color: '#44FF44' },
    { x: 12.5, z: 0, scale: [1.5, 0.5, 1.5], color: '#FF4444' },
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

  // Spike pits with safe platform in middle
  const spikePits = [
    { x: 14, z: 2, scale: [1.5, 0.2, 2], color: '#8B0000' },
    { x: 14, z: 0, scale: [1.2, 0.6, 1.2], color: '#FFD700' }, // Safe platform
    { x: 14, z: -2, scale: [1.5, 0.2, 2], color: '#8B0000' },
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

  // Final deadly gauntlet - tight corridor
  const finalGauntlet = [
    { x: 33, z: 0, scale: [1.2, 0.5, 1.2], color: '#FF6600' },
    { x: 35, z: 1, scale: [1.2, 0.5, 1.2], color: '#FF6600' },
    { x: 37, z: 0, scale: [1.2, 0.5, 1.2], color: '#FF6600' },
  ];

  finalGauntlet.forEach((obs: any) => {
    objects.push({
      id: `final_${platformIndex++}`,
      type: 'platform',
      position: [obs.x, 5, obs.z] as [number, number, number],
      rotation: [0, 0, 0] as [number, number, number],
      scale: obs.scale as [number, number, number],
      color: obs.color,
      name: `Final Stretch`
    });
  });

  // Final safe zone
  objects.push({
    id: 'final_stretch',
    type: 'platform',
    position: [40, 6, 0] as [number, number, number],
    rotation: [0, 0, 0] as [number, number, number],
    scale: [6, 0.5, 6] as [number, number, number],
    color: '#00FF00',
    name: 'ESCAPED!'
  });

  // Finish marker
  objects.push({
    id: 'finish_marker',
    type: 'sphere',
    position: [40, 8, 0] as [number, number, number],
    rotation: [0, 0, 0] as [number, number, number],
    scale: [1, 1, 1] as [number, number, number],
    color: '#00FF00',
    name: 'Victory!'
  });

  return objects;
}
