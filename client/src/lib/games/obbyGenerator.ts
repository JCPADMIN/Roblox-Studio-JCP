import { WorldObject } from '@/lib/stores/useStudio';

export function generateObbyGame(): WorldObject[] {
  const objects: WorldObject[] = [];
  let yOffset = 0;

  // Baseplate
  objects.push({
    id: 'baseplate',
    type: 'platform',
    position: [0, -0.5, 0] as [number, number, number],
    rotation: [0, 0, 0] as [number, number, number],
    scale: [30, 1, 30] as [number, number, number],
    color: '#2d5016',
    name: 'Baseplate'
  });

  // Start platform
  objects.push({
    id: `platform_0`,
    type: 'platform',
    position: [0, yOffset, 0] as [number, number, number],
    rotation: [0, 0, 0] as [number, number, number],
    scale: [3, 0.5, 3] as [number, number, number],
    color: '#4CAF50',
    name: 'Start'
  });

  // Simple obstacles
  const obstacles: Array<{ x: number; z: number; type: 'platform'; scale: [number, number, number]; color: string }> = [
    { x: 5, z: 0, type: 'platform', scale: [1, 0.5, 3], color: '#FF9800' },
    { x: 8, z: 2, type: 'platform', scale: [1, 0.5, 1], color: '#2196F3' },
    { x: 10, z: -2, type: 'platform', scale: [1, 0.5, 1], color: '#9C27B0' },
    { x: 12, z: 0, type: 'platform', scale: [2, 0.5, 2], color: '#00BCD4' },
    { x: 15, z: 2, type: 'platform', scale: [1, 0.5, 1], color: '#E91E63' },
    { x: 17, z: -1, type: 'platform', scale: [1, 0.5, 1], color: '#FFC107' },
    { x: 19, z: 1, type: 'platform', scale: [1.5, 0.5, 1.5], color: '#4CAF50' },
  ];

  obstacles.forEach((obs, i) => {
    objects.push({
      id: `obstacle_${i}`,
      type: obs.type,
      position: [obs.x, yOffset + 2, obs.z] as [number, number, number],
      rotation: [0, 0, 0] as [number, number, number],
      scale: obs.scale,
      color: obs.color,
      name: `Obstacle ${i + 1}`
    });
  });

  // Finish platform
  objects.push({
    id: 'finish_platform',
    type: 'platform',
    position: [22, yOffset + 2, 0] as [number, number, number],
    rotation: [0, 0, 0] as [number, number, number],
    scale: [3, 0.5, 3] as [number, number, number],
    color: '#FFD700',
    name: 'Finish',
    script: `
-- Finish trigger
game.onTouched(function(player)
  print("Player finished obby!")
  game.fire({x: 0, y: 10, z: 0}, {x: 0, y: -1, z: 0})
end)
    `
  });

  // Decorative elements
  objects.push({
    id: 'finish_marker',
    type: 'sphere',
    position: [22, yOffset + 4, 0] as [number, number, number],
    rotation: [0, 0, 0] as [number, number, number],
    scale: [0.5, 0.5, 0.5] as [number, number, number],
    color: '#FFD700',
    name: 'Finish Marker'
  });

  return objects;
}
