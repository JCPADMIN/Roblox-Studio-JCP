import { WorldObject } from '@/lib/stores/useStudio';

export function generateCoinCollectorGame(): WorldObject[] {
  const objects: WorldObject[] = [];

  // Baseplate - dark forest
  objects.push({
    id: 'baseplate',
    type: 'platform',
    position: [0, -1, 0] as [number, number, number],
    rotation: [0, 0, 0] as [number, number, number],
    scale: [80, 1, 80] as [number, number, number],
    color: '#1b4332',
    name: 'Baseplate'
  });

  // Starting platform - mint
  objects.push({
    id: 'start',
    type: 'platform',
    position: [0, 1, 0] as [number, number, number],
    rotation: [0, 0, 0] as [number, number, number],
    scale: [6, 0.5, 6] as [number, number, number],
    color: '#52b788',
    name: 'Start'
  });

  let coinIndex = 0;
  let platformIndex = 0;

  // Scattered coins around the map
  const coinPositions = [
    { x: 5, y: 2, z: 3 },
    { x: 8, y: 3, z: -2 },
    { x: 12, y: 2, z: 5 },
    { x: 15, y: 3, z: 1 },
    { x: 20, y: 2, z: -4 },
    { x: 25, y: 3, z: 3 },
    { x: 28, y: 2, z: -3 },
    { x: 32, y: 3, z: 2 },
    { x: 35, y: 2, z: -5 },
    { x: 38, y: 3, z: 4 },
    { x: -5, y: 2, z: 3 },
    { x: -10, y: 3, z: -2 },
    { x: -15, y: 2, z: 5 },
    { x: -20, y: 3, z: 1 },
    { x: 5, y: 2, z: -8 },
    { x: 10, y: 2, z: 15 },
    { x: -8, y: 2, z: -15 },
    { x: 18, y: 2, z: 10 },
    { x: -25, y: 2, z: -10 },
    { x: 30, y: 3, z: 15 },
  ];

  coinPositions.forEach((coin) => {
    objects.push({
      id: `coin_${coinIndex++}`,
      type: 'sphere',
      position: [coin.x, coin.y, coin.z] as [number, number, number],
      rotation: [0, 0, 0] as [number, number, number],
      scale: [0.4, 0.4, 0.4] as [number, number, number],
      color: '#f4a261',
      name: `Coin ${coinIndex}`
    });
  });

  // Platform islands - sapphire blue
  const islands = [
    { x: 8, z: 3, scale: [3, 0.5, 3], color: '#3a86ff' },
    { x: 15, z: -3, scale: [3, 0.5, 3], color: '#3a86ff' },
    { x: 25, z: 5, scale: [3, 0.5, 3], color: '#3a86ff' },
    { x: 32, z: -4, scale: [3, 0.5, 3], color: '#3a86ff' },
    { x: -8, z: 3, scale: [3, 0.5, 3], color: '#3a86ff' },
    { x: -15, z: -3, scale: [3, 0.5, 3], color: '#3a86ff' },
    { x: 0, z: -15, scale: [4, 0.5, 4], color: '#8338ec' },
    { x: 0, z: 15, scale: [4, 0.5, 4], color: '#8338ec' },
  ];

  islands.forEach((island: any) => {
    objects.push({
      id: `island_${platformIndex++}`,
      type: 'platform',
      position: [island.x, 1.5, island.z] as [number, number, number],
      rotation: [0, 0, 0] as [number, number, number],
      scale: island.scale as [number, number, number],
      color: island.color,
      name: `Island ${platformIndex}`
    });
  });

  // Central plaza - coral rose
  objects.push({
    id: 'plaza',
    type: 'platform',
    position: [0, 0.5, -25] as [number, number, number],
    rotation: [0, 0, 0] as [number, number, number],
    scale: [15, 0.5, 15] as [number, number, number],
    color: '#e0aaff',
    name: 'Central Plaza'
  });

  // Towers - amber
  const towers = [
    { x: 20, z: 8, color: '#d4a574' },
    { x: -20, z: 8, color: '#d4a574' },
    { x: 20, z: -20, color: '#d4a574' },
    { x: -20, z: -20, color: '#d4a574' },
  ];

  towers.forEach((tower: any) => {
    for (let i = 0; i < 3; i++) {
      objects.push({
        id: `tower_${tower.x}_${tower.z}_${i}`,
        type: 'platform',
        position: [tower.x, 0.5 + i * 1.5, tower.z] as [number, number, number],
        rotation: [0, 0, 0] as [number, number, number],
        scale: [2, 0.4, 2] as [number, number, number],
        color: tower.color,
        name: `Tower Block`
      });
    }
  });

  // High-value coins on towers - copper gold
  const highCoins = [
    { x: 20, y: 5.5, z: 8 },
    { x: -20, y: 5.5, z: 8 },
    { x: 20, y: 5.5, z: -20 },
    { x: -20, y: 5.5, z: -20 },
  ];

  highCoins.forEach((coin) => {
    objects.push({
      id: `high_coin_${coinIndex++}`,
      type: 'sphere',
      position: [coin.x, coin.y, coin.z] as [number, number, number],
      rotation: [0, 0, 0] as [number, number, number],
      scale: [0.6, 0.6, 0.6] as [number, number, number],
      color: '#e9c46a',
      name: `High Value Coin`
    });
  });

  return objects;
}
