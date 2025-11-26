import { WorldObject } from '@/lib/stores/useStudio';

export function generateSurvivalGame(): WorldObject[] {
  const objects: WorldObject[] = [
    // Baseplate
    {
      id: 'baseplate',
      type: 'platform',
      position: [0, -0.5, 0],
      rotation: [0, 0, 0],
      scale: [100, 1, 100],
      color: '#2d5a2d',
      name: 'Grass Ground'
    },
    // Spawn point
    {
      id: 'spawn',
      type: 'spawn',
      position: [0, 1, 0],
      rotation: [0, 0, 0],
      scale: [2, 0.1, 2],
      color: '#ffff00',
      name: 'Spawn Point'
    },
    // Forest - trees as tall cylinders
    {
      id: 'tree1',
      type: 'cylinder',
      position: [-20, 3, -30],
      rotation: [0, 0, 0],
      scale: [1.5, 6, 1.5],
      color: '#8B4513',
      name: 'Tree 1'
    },
    {
      id: 'tree2',
      type: 'cylinder',
      position: [-10, 3, -40],
      rotation: [0, 0, 0],
      scale: [1.5, 6, 1.5],
      color: '#8B4513',
      name: 'Tree 2'
    },
    {
      id: 'tree3',
      type: 'cylinder',
      position: [10, 3, -40],
      rotation: [0, 0, 0],
      scale: [1.5, 6, 1.5],
      color: '#8B4513',
      name: 'Tree 3'
    },
    {
      id: 'tree4',
      type: 'cylinder',
      position: [25, 3, -35],
      rotation: [0, 0, 0],
      scale: [1.5, 6, 1.5],
      color: '#8B4513',
      name: 'Tree 4'
    },
    // Food sources (mushrooms/berries as small spheres)
    {
      id: 'food1',
      type: 'sphere',
      position: [-18, 1, -28],
      rotation: [0, 0, 0],
      scale: [0.5, 0.5, 0.5],
      color: '#FF6347',
      name: 'Berry Bush 1'
    },
    {
      id: 'food2',
      type: 'sphere',
      position: [8, 1, -42],
      rotation: [0, 0, 0],
      scale: [0.5, 0.5, 0.5],
      color: '#FF6347',
      name: 'Berry Bush 2'
    },
    {
      id: 'food3',
      type: 'sphere',
      position: [22, 1, -32],
      rotation: [0, 0, 0],
      scale: [0.5, 0.5, 0.5],
      color: '#FF6347',
      name: 'Berry Bush 3'
    },
    // Water source (blue cube)
    {
      id: 'water',
      type: 'cube',
      position: [-35, 0.5, 20],
      rotation: [0, 0, 0],
      scale: [15, 0.5, 15],
      color: '#1E90FF',
      name: 'Water Source'
    },
    // Shelter (small house structure)
    {
      id: 'shelter',
      type: 'cube',
      position: [35, 2, 35],
      rotation: [0, 0, 0],
      scale: [8, 4, 8],
      color: '#8B7355',
      name: 'Shelter'
    },
    // Roof
    {
      id: 'roof',
      type: 'wedge',
      position: [35, 4.5, 35],
      rotation: [0, 0, 0],
      scale: [8.5, 2, 8.5],
      color: '#DC143C',
      name: 'Roof'
    },
    // Rocks/obstacles
    {
      id: 'rock1',
      type: 'cube',
      position: [-30, 0.8, 0],
      rotation: [0, 0, 0],
      scale: [3, 1.5, 3],
      color: '#808080',
      name: 'Rock 1'
    },
    {
      id: 'rock2',
      type: 'cube',
      position: [30, 0.8, 0],
      rotation: [0, 0, 0],
      scale: [3, 1.5, 3],
      color: '#808080',
      name: 'Rock 2'
    },
    // Enemy placeholder (red sphere) - to be replaced with actual enemies later
    {
      id: 'enemy1',
      type: 'sphere',
      position: [0, 1.5, -50],
      rotation: [0, 0, 0],
      scale: [1, 2, 1],
      color: '#FF0000',
      name: 'Enemy (Placeholder)'
    }
  ];

  return objects;
}
