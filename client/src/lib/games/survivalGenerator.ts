import { WorldObject } from '@/lib/stores/useStudio';

export function generateSurvivalGame(): WorldObject[] {
  const objects: WorldObject[] = [
    {id: 'baseplate', type: 'platform', position: [0, -0.5, 0], rotation: [0, 0, 0], scale: [150, 1, 150], color: '#2d5a2d', name: 'Grass Ground', anchored: true},
    {id: 'spawn', type: 'spawn', position: [0, 1, 0], rotation: [0, 0, 0], scale: [2, 0.1, 2], color: '#ffff00', name: 'Spawn Point', anchored: true},
    // Forest - more trees
    {id: 'tree1', type: 'cylinder', position: [-20, 3, -30], rotation: [0, 0, 0], scale: [1.5, 6, 1.5], color: '#8B4513', name: 'Tree 1', anchored: true},
    {id: 'tree2', type: 'cylinder', position: [-10, 3, -40], rotation: [0, 0, 0], scale: [1.5, 6, 1.5], color: '#8B4513', name: 'Tree 2', anchored: true},
    {id: 'tree3', type: 'cylinder', position: [10, 3, -40], rotation: [0, 0, 0], scale: [1.5, 6, 1.5], color: '#8B4513', name: 'Tree 3', anchored: true},
    {id: 'tree4', type: 'cylinder', position: [25, 3, -35], rotation: [0, 0, 0], scale: [1.5, 6, 1.5], color: '#8B4513', name: 'Tree 4', anchored: true},
    {id: 'tree5', type: 'cylinder', position: [-35, 3, -20], rotation: [0, 0, 0], scale: [1.2, 5, 1.2], color: '#654321', name: 'Tree 5', anchored: true},
    {id: 'tree6', type: 'cylinder', position: [40, 3, 20], rotation: [0, 0, 0], scale: [1.2, 5, 1.2], color: '#654321', name: 'Tree 6', anchored: true},
    // Food sources - more scattered
    {id: 'food1', type: 'sphere', position: [-18, 1, -28], rotation: [0, 0, 0], scale: [0.5, 0.5, 0.5], color: '#FF6347', name: 'Berry Bush 1', anchored: true},
    {id: 'food2', type: 'sphere', position: [8, 1, -42], rotation: [0, 0, 0], scale: [0.5, 0.5, 0.5], color: '#FF6347', name: 'Berry Bush 2', anchored: true},
    {id: 'food3', type: 'sphere', position: [22, 1, -32], rotation: [0, 0, 0], scale: [0.5, 0.5, 0.5], color: '#FF6347', name: 'Berry Bush 3', anchored: true},
    {id: 'food4', type: 'sphere', position: [-25, 1, 5], rotation: [0, 0, 0], scale: [0.5, 0.5, 0.5], color: '#FF6347', name: 'Berry Bush 4', anchored: true},
    {id: 'food5', type: 'sphere', position: [15, 1, 25], rotation: [0, 0, 0], scale: [0.5, 0.5, 0.5], color: '#FF6347', name: 'Berry Bush 5', anchored: true},
    // Water sources
    {id: 'water', type: 'cube', position: [-35, 0.5, 20], rotation: [0, 0, 0], scale: [15, 0.5, 15], color: '#1E90FF', name: 'Water Source', anchored: true},
    {id: 'water2', type: 'cube', position: [35, 0.5, -25], rotation: [0, 0, 0], scale: [12, 0.5, 12], color: '#4169E1', name: 'Pond', anchored: true},
    // Shelter
    {id: 'shelter', type: 'cube', position: [35, 2, 35], rotation: [0, 0, 0], scale: [8, 4, 8], color: '#8B7355', name: 'Shelter', anchored: true},
    {id: 'roof', type: 'wedge', position: [35, 4.5, 35], rotation: [0, 0, 0], scale: [8.5, 2, 8.5], color: '#DC143C', name: 'Roof', anchored: true},
    // Rocks and boulders for cover
    {id: 'rock1', type: 'cube', position: [-30, 0.8, 0], rotation: [0, 0, 0], scale: [3, 1.5, 3], color: '#808080', name: 'Rock 1', anchored: true},
    {id: 'rock2', type: 'cube', position: [30, 0.8, 0], rotation: [0, 0, 0], scale: [3, 1.5, 3], color: '#808080', name: 'Rock 2', anchored: true},
    {id: 'rock3', type: 'cube', position: [0, 0.6, -50], rotation: [0, 0, 0], scale: [5, 2, 3], color: '#696969', name: 'Large Boulder', anchored: true},
    // Enemy placeholder
    {id: 'enemy1', type: 'sphere', position: [50, 1.5, -50], rotation: [0, 0, 0], scale: [1, 2, 1], color: '#FF0000', name: 'Enemy (Placeholder)', anchored: true}
  ];
  return objects;
}
