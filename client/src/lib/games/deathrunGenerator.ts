import { WorldObject } from '@/lib/stores/useStudio';

export function generateDeathrunGame(): WorldObject[] {
  const objects: WorldObject[] = [];

  // Baseplate - dark slate
  objects.push({
    id: 'baseplate',
    type: 'platform',
    position: [0, -1, 0] as [number, number, number],
    rotation: [0, 0, 0] as [number, number, number],
    scale: [60, 1, 60] as [number, number, number],
    color: '#2c3e50',
    name: 'Baseplate'
  });

  // Start area - mint green
  objects.push({
    id: 'start',
    type: 'platform',
    position: [0, 1, 0] as [number, number, number],
    rotation: [0, 0, 0] as [number, number, number],
    scale: [5, 0.5, 5] as [number, number, number],
    color: '#1abc9c',
    name: 'START'
  });

  let platformIndex = 0;

  // Trap corridor - safe(teal)/unsafe(coral)
  const trapCorridor = [
    { x: 5, z: 0, scale: [1.5, 0.5, 1.5], color: '#16a085' },
    { x: 7.5, z: 0, scale: [1.5, 0.5, 1.5], color: '#e74c3c' },
    { x: 10, z: 0, scale: [1.5, 0.5, 1.5], color: '#16a085' },
    { x: 12.5, z: 0, scale: [1.5, 0.5, 1.5], color: '#e74c3c' },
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

  // Spike pits - danger zone with safe center
  const spikePits = [
    { x: 14, z: 2, scale: [1.5, 0.2, 2], color: '#8b0000' },
    { x: 14, z: 0, scale: [1.2, 0.6, 1.2], color: '#f39c12' },
    { x: 14, z: -2, scale: [1.5, 0.2, 2], color: '#8b0000' },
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

  // Narrow beam section - slate gray
  const narrowBeams = [
    { x: 19, z: 0, scale: [0.8, 0.5, 3], color: '#34495e' },
    { x: 21, z: -1, scale: [0.8, 0.5, 3], color: '#34495e' },
    { x: 23, z: 1, scale: [0.8, 0.5, 3], color: '#34495e' },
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

  // Rising platforms - sky blue gradient
  const risingPlatforms = [
    { x: 25, z: 0, scale: [1.5, 0.5, 1.5], color: '#3498db', y: 2 },
    { x: 27, z: 0, scale: [1.5, 0.5, 1.5], color: '#2980b9', y: 3 },
    { x: 29, z: 0, scale: [1.5, 0.5, 1.5], color: '#21618c', y: 4 },
    { x: 31, z: 0, scale: [1.5, 0.5, 1.5], color: '#154360', y: 5 },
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

  // Final deadly gauntlet - copper
  const finalGauntlet = [
    { x: 33, z: 0, scale: [1.2, 0.5, 1.2], color: '#b8860b' },
    { x: 35, z: 1, scale: [1.2, 0.5, 1.2], color: '#b8860b' },
    { x: 37, z: 0, scale: [1.2, 0.5, 1.2], color: '#b8860b' },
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

  // Final safe zone - emerald
  objects.push({
    id: 'final_stretch',
    type: 'platform',
    position: [40, 6, 0] as [number, number, number],
    rotation: [0, 0, 0] as [number, number, number],
    scale: [6, 0.5, 6] as [number, number, number],
    color: '#27ae60',
    name: 'ESCAPED!'
  });

  // Finish marker - trophy
  objects.push({
    id: 'finish_marker',
    type: 'sphere',
    position: [40, 8, 0] as [number, number, number],
    rotation: [0, 0, 0] as [number, number, number],
    scale: [1.2, 1.2, 1.2] as [number, number, number],
    color: '#2ecc71',
    name: 'Victory!'
  });

  return objects;
}
