import { WorldObject } from '@/lib/stores/useStudio';

export function generateObbyGame(): WorldObject[] {
  const objects: WorldObject[] = [];

  // Baseplate - polished stone
  objects.push({
    id: 'baseplate',
    type: 'platform',
    position: [0, -1, 0] as [number, number, number],
    rotation: [0, 0, 0] as [number, number, number],
    scale: [200, 1, 50] as [number, number, number],
    color: '#3a3a3a',
    name: 'Baseplate'
  });

  // Start platform - glowing emerald
  objects.push({
    id: `platform_start`,
    type: 'platform',
    position: [0, 1, 0] as [number, number, number],
    rotation: [0, 0, 0] as [number, number, number],
    scale: [6, 0.5, 6] as [number, number, number],
    color: '#1dd1a1',
    name: 'START',
    anchored: true
  });

  let platformIndex = 0;

  // Section 1: Easy warm-up - wide platforms
  const section1 = [
    { x: 3, z: 0, scale: [2.5, 0.5, 2.5], color: '#d4a574' },
    { x: 6, z: 0.5, scale: [2.5, 0.5, 2.5], color: '#d4a574' },
    { x: 9, z: 0, scale: [2.5, 0.5, 2.5], color: '#d4a574' },
    { x: 12, z: 0.5, scale: [2.5, 0.5, 2.5], color: '#d4a574' },
  ];
  section1.forEach((obs) => {
    objects.push({
      id: `plat_${platformIndex++}`,
      type: 'platform',
      position: [obs.x, 2, obs.z] as [number, number, number],
      rotation: [0, 0, 0] as [number, number, number],
      scale: obs.scale as [number, number, number],
      color: obs.color,
      name: `Platform ${platformIndex}`,
    anchored: true
    });
  });

  // Section 2: Straight path with slight height increase
  const section2 = [
    { x: 15, z: 0, y: 2.3, scale: [2, 0.5, 2], color: '#74b9ff' },
    { x: 18, z: 0, y: 2.6, scale: [2, 0.5, 2], color: '#74b9ff' },
    { x: 21, z: 0, y: 2.9, scale: [2, 0.5, 2], color: '#74b9ff' },
    { x: 24, z: 0, y: 3.2, scale: [2, 0.5, 2], color: '#74b9ff' },
  ];
  section2.forEach((obs: any) => {
    objects.push({
      id: `plat_${platformIndex++}`,
      type: 'platform',
      position: [obs.x, obs.y, obs.z] as [number, number, number],
      rotation: [0, 0, 0] as [number, number, number],
      scale: obs.scale as [number, number, number],
      color: obs.color,
      name: `Platform ${platformIndex}`,
    anchored: true
    });
  });

  // Section 3: Zig-zag path - alternating left and right
  const section3 = [
    { x: 27, z: 2, y: 3.5, scale: [2, 0.5, 2], color: '#0984e3' },
    { x: 30, z: -2, y: 3.5, scale: [2, 0.5, 2], color: '#0984e3' },
    { x: 33, z: 2, y: 3.5, scale: [2, 0.5, 2], color: '#0984e3' },
    { x: 36, z: -2, y: 3.5, scale: [2, 0.5, 2], color: '#0984e3' },
    { x: 39, z: 2, y: 3.5, scale: [2, 0.5, 2], color: '#0984e3' },
  ];
  section3.forEach((obs: any) => {
    objects.push({
      id: `plat_${platformIndex++}`,
      type: 'platform',
      position: [obs.x, obs.y, obs.z] as [number, number, number],
      rotation: [0, 0, 0] as [number, number, number],
      scale: obs.scale as [number, number, number],
      color: obs.color,
      name: `Platform ${platformIndex}`,
    anchored: true
    });
  });

  // Section 4: Wide platform rest area
  objects.push({
    id: `plat_rest_1`,
    type: 'platform',
    position: [42, 3.5, 0] as [number, number, number],
    rotation: [0, 0, 0] as [number, number, number],
    scale: [5, 0.5, 5] as [number, number, number],
    color: '#00b894',
    name: 'Rest Area 1',
    anchored: true
  });

  // Section 5: Staircase climb - gradual height increase
  const section5 = [
    { x: 45, z: 0, y: 4.2, scale: [2, 0.5, 2], color: '#6c5ce7' },
    { x: 48, z: 0, y: 4.9, scale: [2, 0.5, 2], color: '#6c5ce7' },
    { x: 51, z: 0, y: 5.6, scale: [2, 0.5, 2], color: '#6c5ce7' },
    { x: 54, z: 0, y: 6.3, scale: [2, 0.5, 2], color: '#6c5ce7' },
    { x: 57, z: 0, y: 7, scale: [2, 0.5, 2], color: '#6c5ce7' },
  ];
  section5.forEach((obs: any) => {
    objects.push({
      id: `plat_${platformIndex++}`,
      type: 'platform',
      position: [obs.x, obs.y, obs.z] as [number, number, number],
      rotation: [0, 0, 0] as [number, number, number],
      scale: obs.scale as [number, number, number],
      color: obs.color,
      name: `Platform ${platformIndex}`,
    anchored: true
    });
  });

  // Section 6: Balance beam section - narrow but elevated
  const section6 = [
    { x: 60, z: 0, y: 7, scale: [1.5, 0.4, 2.5], color: '#a29bfe' },
    { x: 63, z: 0.3, y: 7, scale: [1.5, 0.4, 2.5], color: '#a29bfe' },
    { x: 66, z: -0.3, y: 7, scale: [1.5, 0.4, 2.5], color: '#a29bfe' },
    { x: 69, z: 0, y: 7, scale: [1.5, 0.4, 2.5], color: '#a29bfe' },
  ];
  section6.forEach((obs: any) => {
    objects.push({
      id: `plat_${platformIndex++}`,
      type: 'platform',
      position: [obs.x, obs.y, obs.z] as [number, number, number],
      rotation: [0, 0, 0] as [number, number, number],
      scale: obs.scale as [number, number, number],
      color: obs.color,
      name: `Platform ${platformIndex}`,
    anchored: true
    });
  });

  // Section 7: Speed run section - slightly elevated, slightly narrow
  const section7 = [
    { x: 72, z: 0, y: 6.5, scale: [2, 0.5, 1.5], color: '#fd79a8' },
    { x: 75, z: 0, y: 6.5, scale: [2, 0.5, 1.5], color: '#fd79a8' },
    { x: 78, z: 0, y: 6.5, scale: [2, 0.5, 1.5], color: '#fd79a8' },
    { x: 81, z: 0, y: 6.5, scale: [2, 0.5, 1.5], color: '#fd79a8' },
  ];
  section7.forEach((obs: any) => {
    objects.push({
      id: `plat_${platformIndex++}`,
      type: 'platform',
      position: [obs.x, obs.y, obs.z] as [number, number, number],
      rotation: [0, 0, 0] as [number, number, number],
      scale: obs.scale as [number, number, number],
      color: obs.color,
      name: `Platform ${platformIndex}`,
    anchored: true
    });
  });

  // Section 8: Wide platform rest area
  objects.push({
    id: `plat_rest_2`,
    type: 'platform',
    position: [84, 6.5, 0] as [number, number, number],
    rotation: [0, 0, 0] as [number, number, number],
    scale: [5, 0.5, 5] as [number, number, number],
    color: '#00b894',
    name: 'Rest Area 2',
    anchored: true
  });

  // Section 9: Diagonal descent - going down
  const section9 = [
    { x: 87, z: 1, y: 5.8, scale: [2, 0.5, 2], color: '#fdcb6e' },
    { x: 90, z: 2, y: 5.1, scale: [2, 0.5, 2], color: '#fdcb6e' },
    { x: 93, z: 3, y: 4.4, scale: [2, 0.5, 2], color: '#fdcb6e' },
    { x: 96, z: 4, y: 3.7, scale: [2, 0.5, 2], color: '#fdcb6e' },
  ];
  section9.forEach((obs: any) => {
    objects.push({
      id: `plat_${platformIndex++}`,
      type: 'platform',
      position: [obs.x, obs.y, obs.z] as [number, number, number],
      rotation: [0, 0, 0] as [number, number, number],
      scale: obs.scale as [number, number, number],
      color: obs.color,
      name: `Platform ${platformIndex}`,
    anchored: true
    });
  });

  // Section 10: Serpentine section - wiggly path
  const section10 = [
    { x: 99, z: 2, y: 3.7, scale: [2.2, 0.5, 2.2], color: '#55efc4' },
    { x: 102, z: -2, y: 3.7, scale: [2.2, 0.5, 2.2], color: '#55efc4' },
    { x: 105, z: 2, y: 3.7, scale: [2.2, 0.5, 2.2], color: '#55efc4' },
    { x: 108, z: -2, y: 3.7, scale: [2.2, 0.5, 2.2], color: '#55efc4' },
    { x: 111, z: 2, y: 3.7, scale: [2.2, 0.5, 2.2], color: '#55efc4' },
    { x: 114, z: -2, y: 3.7, scale: [2.2, 0.5, 2.2], color: '#55efc4' },
  ];
  section10.forEach((obs: any) => {
    objects.push({
      id: `plat_${platformIndex++}`,
      type: 'platform',
      position: [obs.x, obs.y, obs.z] as [number, number, number],
      rotation: [0, 0, 0] as [number, number, number],
      scale: obs.scale as [number, number, number],
      color: obs.color,
      name: `Platform ${platformIndex}`,
    anchored: true
    });
  });

  // Section 11: Final straight stretch
  const section11 = [
    { x: 117, z: 0, y: 3.5, scale: [2, 0.5, 2], color: '#fab1a0' },
    { x: 120, z: 0, y: 3.5, scale: [2, 0.5, 2], color: '#fab1a0' },
    { x: 123, z: 0, y: 3.5, scale: [2, 0.5, 2], color: '#fab1a0' },
    { x: 126, z: 0, y: 3.5, scale: [2, 0.5, 2], color: '#fab1a0' },
  ];
  section11.forEach((obs: any) => {
    objects.push({
      id: `plat_${platformIndex++}`,
      type: 'platform',
      position: [obs.x, obs.y, obs.z] as [number, number, number],
      rotation: [0, 0, 0] as [number, number, number],
      scale: obs.scale as [number, number, number],
      color: obs.color,
      name: `Platform ${platformIndex}`,
    anchored: true
    });
  });

  // Section 12: Final victory platform cluster
  objects.push({
    id: `plat_final_1`,
    type: 'platform',
    position: [129, 3.5, 0] as [number, number, number],
    rotation: [0, 0, 0] as [number, number, number],
    scale: [2, 0.5, 2] as [number, number, number],
    color: '#ff7675',
    name: 'Final Stretch 1'
  });

  objects.push({
    id: `plat_final_2`,
    type: 'platform',
    position: [132, 3.5, 0] as [number, number, number],
    rotation: [0, 0, 0] as [number, number, number],
    scale: [2, 0.5, 2] as [number, number, number],
    color: '#ff7675',
    name: 'Final Stretch 2'
  });

  // Finish platform - large and golden
  objects.push({
    id: 'finish_platform',
    type: 'platform',
    position: [136, 3.5, 0] as [number, number, number],
    rotation: [0, 0, 0] as [number, number, number],
    scale: [8, 0.5, 8] as [number, number, number],
    color: '#f39c12',
    name: 'FINISH'
  });

  // Finish marker - trophy sphere
  objects.push({
    id: 'finish_marker',
    type: 'sphere',
    position: [136, 6, 0] as [number, number, number],
    rotation: [0, 0, 0] as [number, number, number],
    scale: [1.5, 1.5, 1.5] as [number, number, number],
    color: '#f1c40f',
    name: 'Victory!'
  });

  return objects;
}
