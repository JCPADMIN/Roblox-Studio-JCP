import { WorldObject } from '@/lib/stores/useStudio';

export function generateObbyGame(): WorldObject[] {
  const objects: WorldObject[] = [];

  // Baseplate
  objects.push({
    id: 'baseplate',
    type: 'platform',
    position: [0, -1, 0] as [number, number, number],
    rotation: [0, 0, 0] as [number, number, number],
    scale: [50, 1, 50] as [number, number, number],
    color: '#1a5f1a',
    name: 'Baseplate'
  });

  // Start platform
  objects.push({
    id: `platform_start`,
    type: 'platform',
    position: [0, 1, 0] as [number, number, number],
    rotation: [0, 0, 0] as [number, number, number],
    scale: [4, 0.5, 4] as [number, number, number],
    color: '#4CAF50',
    name: 'START'
  });

  let platformIndex = 0;

  // Section 1: Simple platforms (warm up)
  const section1 = [
    { x: 2, z: 0, scale: [1.5, 0.5, 1.5], color: '#FF9800' },
    { x: 4, z: 1, scale: [1.5, 0.5, 1.5], color: '#FF9800' },
    { x: 6, z: 0, scale: [1.5, 0.5, 1.5], color: '#FF9800' },
  ];

  section1.forEach((obs) => {
    objects.push({
      id: `plat_${platformIndex++}`,
      type: 'platform',
      position: [obs.x, 2, obs.z] as [number, number, number],
      rotation: [0, 0, 0] as [number, number, number],
      scale: obs.scale as [number, number, number],
      color: obs.color,
      name: `Platform ${platformIndex}`
    });
  });

  // Section 2: Narrow platforms
  const section2 = [
    { x: 8, z: 2, scale: [1, 0.5, 1], color: '#2196F3' },
    { x: 10, z: 0, scale: [1, 0.5, 1], color: '#2196F3' },
    { x: 12, z: 2, scale: [1, 0.5, 1], color: '#2196F3' },
    { x: 14, z: 1, scale: [1, 0.5, 1], color: '#2196F3' },
  ];

  section2.forEach((obs) => {
    objects.push({
      id: `plat_${platformIndex++}`,
      type: 'platform',
      position: [obs.x, 2, obs.z] as [number, number, number],
      rotation: [0, 0, 0] as [number, number, number],
      scale: obs.scale as [number, number, number],
      color: obs.color,
      name: `Platform ${platformIndex}`
    });
  });

  // Section 3: Jumping challenge
  const section3 = [
    { x: 16, z: 0, y: 3, scale: [1.2, 0.5, 1.2], color: '#9C27B0' },
    { x: 18, z: 1, y: 4, scale: [1, 0.5, 1], color: '#9C27B0' },
    { x: 20, z: -1, y: 3.5, scale: [1, 0.5, 1], color: '#9C27B0' },
    { x: 22, z: 0, y: 4, scale: [1.2, 0.5, 1.2], color: '#9C27B0' },
  ];

  section3.forEach((obs: any) => {
    objects.push({
      id: `plat_${platformIndex++}`,
      type: 'platform',
      position: [obs.x, obs.y, obs.z] as [number, number, number],
      rotation: [0, 0, 0] as [number, number, number],
      scale: obs.scale as [number, number, number],
      color: obs.color,
      name: `Platform ${platformIndex}`
    });
  });

  // Section 4: Parkour
  const section4 = [
    { x: 24, z: 2, y: 3.5, scale: [1.5, 0.4, 0.8], color: '#00BCD4' },
    { x: 26, z: 0, y: 4, scale: [0.8, 0.4, 1.5], color: '#00BCD4' },
    { x: 28, z: -2, y: 3.5, scale: [1.5, 0.4, 0.8], color: '#00BCD4' },
    { x: 30, z: 0, y: 4, scale: [1, 0.4, 1], color: '#00BCD4' },
  ];

  section4.forEach((obs: any) => {
    objects.push({
      id: `plat_${platformIndex++}`,
      type: 'platform',
      position: [obs.x, obs.y, obs.z] as [number, number, number],
      rotation: [0, 0, 0] as [number, number, number],
      scale: obs.scale as [number, number, number],
      color: obs.color,
      name: `Platform ${platformIndex}`
    });
  });

  // Section 5: Final climb
  const section5 = [
    { x: 32, z: 1, y: 4.5, scale: [1.2, 0.4, 1.2], color: '#E91E63' },
    { x: 34, z: -1, y: 5, scale: [1, 0.4, 1], color: '#E91E63' },
    { x: 36, z: 0, y: 5.5, scale: [1.2, 0.4, 1.2], color: '#E91E63' },
    { x: 38, z: 1, y: 6, scale: [1, 0.4, 1], color: '#E91E63' },
  ];

  section5.forEach((obs: any) => {
    objects.push({
      id: `plat_${platformIndex++}`,
      type: 'platform',
      position: [obs.x, obs.y, obs.z] as [number, number, number],
      rotation: [0, 0, 0] as [number, number, number],
      scale: obs.scale as [number, number, number],
      color: obs.color,
      name: `Platform ${platformIndex}`
    });
  });

  // Finish platform
  objects.push({
    id: 'finish_platform',
    type: 'platform',
    position: [42, 6.5, 0] as [number, number, number],
    rotation: [0, 0, 0] as [number, number, number],
    scale: [5, 0.5, 5] as [number, number, number],
    color: '#FFD700',
    name: 'FINISH'
  });

  // Finish marker
  objects.push({
    id: 'finish_marker',
    type: 'sphere',
    position: [42, 8, 0] as [number, number, number],
    rotation: [0, 0, 0] as [number, number, number],
    scale: [0.8, 0.8, 0.8] as [number, number, number],
    color: '#FFD700',
    name: 'Finish Marker'
  });

  return objects;
}
