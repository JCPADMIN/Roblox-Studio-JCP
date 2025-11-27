import { WorldObject } from '@/lib/stores/useStudio';

export function generateSurvivalGame(): WorldObject[] {
  const objects: WorldObject[] = [
    {id: 'baseplate', type: 'platform', position: [0, -0.5, 0], rotation: [0, 0, 0], scale: [150, 1, 150], color: '#264653', name: 'Grass Ground', anchored: true},
    {id: 'spawn', type: 'spawn', position: [0, 1, 0], rotation: [0, 0, 0], scale: [2, 0.1, 2], color: '#e9c46a', name: 'Spawn Point', anchored: true},
    // Forest - rich brown trees
    {id: 'tree1', type: 'cylinder', position: [-20, 3, -30], rotation: [0, 0, 0], scale: [1.5, 6, 1.5], color: '#8b6f47', name: 'Tree 1', anchored: true},
    {id: 'tree2', type: 'cylinder', position: [-10, 3, -40], rotation: [0, 0, 0], scale: [1.5, 6, 1.5], color: '#8b6f47', name: 'Tree 2', anchored: true},
    {id: 'tree3', type: 'cylinder', position: [10, 3, -40], rotation: [0, 0, 0], scale: [1.5, 6, 1.5], color: '#8b6f47', name: 'Tree 3', anchored: true},
    {id: 'tree4', type: 'cylinder', position: [25, 3, -35], rotation: [0, 0, 0], scale: [1.5, 6, 1.5], color: '#8b6f47', name: 'Tree 4', anchored: true},
    {id: 'tree5', type: 'cylinder', position: [-35, 3, -20], rotation: [0, 0, 0], scale: [1.2, 5, 1.2], color: '#6f5437', name: 'Tree 5', anchored: true},
    {id: 'tree6', type: 'cylinder', position: [40, 3, 20], rotation: [0, 0, 0], scale: [1.2, 5, 1.2], color: '#6f5437', name: 'Tree 6', anchored: true},
    // Food sources - berry bushes (green spheres with red appearance)
    {id: 'food1', type: 'sphere', position: [-18, 1, -28], rotation: [0, 0, 0], scale: [0.8, 0.8, 0.8], color: '#2d5a2d', name: 'Berry Bush 1', anchored: true},
    {id: 'food2', type: 'sphere', position: [8, 1, -42], rotation: [0, 0, 0], scale: [0.8, 0.8, 0.8], color: '#2d5a2d', name: 'Berry Bush 2', anchored: true},
    {id: 'food3', type: 'sphere', position: [22, 1, -32], rotation: [0, 0, 0], scale: [0.8, 0.8, 0.8], color: '#2d5a2d', name: 'Berry Bush 3', anchored: true},
    {id: 'food4', type: 'sphere', position: [-25, 1, 5], rotation: [0, 0, 0], scale: [0.8, 0.8, 0.8], color: '#2d5a2d', name: 'Berry Bush 4', anchored: true},
    {id: 'food5', type: 'sphere', position: [15, 1, 25], rotation: [0, 0, 0], scale: [0.8, 0.8, 0.8], color: '#2d5a2d', name: 'Berry Bush 5', anchored: true},
    // Water sources - deep blue
    {id: 'water', type: 'cube', position: [-35, 0.5, 20], rotation: [0, 0, 0], scale: [15, 0.5, 15], color: '#2a5f7f', name: 'Water Source', anchored: true},
    {id: 'water2', type: 'cube', position: [35, 0.5, -25], rotation: [0, 0, 0], scale: [12, 0.5, 12], color: '#2d5a7b', name: 'Pond', anchored: true},
    // Shelter - warm wood (main walls)
    {id: 'shelter_left', type: 'cube', position: [31, 2, 35], rotation: [0, 0, 0], scale: [1, 4, 8], color: '#9d7f6c', name: 'Shelter Left Wall', anchored: true},
    {id: 'shelter_right', type: 'cube', position: [39, 2, 35], rotation: [0, 0, 0], scale: [1, 4, 8], color: '#9d7f6c', name: 'Shelter Right Wall', anchored: true},
    {id: 'shelter_back', type: 'cube', position: [35, 2, 31], rotation: [0, 0, 0], scale: [8, 4, 1], color: '#9d7f6c', name: 'Shelter Back Wall', anchored: true},
    {id: 'roof', type: 'wedge', position: [35, 4.5, 35], rotation: [0, 0, 0], scale: [8.5, 2, 8.5], color: '#7d5d52', name: 'Roof', anchored: true},
    // Door entrance to shelter - large visible frames (open front, no blocking door)
    {id: 'door_frame_left', type: 'cube', position: [30.5, 2, 37.5], rotation: [0, 0, 0], scale: [0.5, 3.5, 0.8], color: '#5d3e2f', name: 'Door Frame Left', anchored: true},
    {id: 'door_frame_right', type: 'cube', position: [39.5, 2, 37.5], rotation: [0, 0, 0], scale: [0.5, 3.5, 0.8], color: '#5d3e2f', name: 'Door Frame Right', anchored: true},
    {id: 'door_top', type: 'cube', position: [35, 3.9, 37.5], rotation: [0, 0, 0], scale: [9.5, 0.5, 0.8], color: '#5d3e2f', name: 'Door Top', anchored: true},
    {id: 'door_bottom', type: 'cube', position: [35, 0.5, 37.5], rotation: [0, 0, 0], scale: [9.5, 0.5, 0.8], color: '#5d3e2f', name: 'Door Bottom', anchored: true},
    // Bed inside shelter - wooden bed (moved back, smaller)
    {id: 'bed', type: 'cube', position: [35, 1.5, 30], rotation: [0, 0, 0], scale: [2.5, 1, 3.5], color: '#6b4423', name: 'Bed', anchored: true},
    {id: 'bed_pillow', type: 'cube', position: [35, 2, 28.5], rotation: [0, 0, 0], scale: [2.5, 0.6, 0.8], color: '#f5deb3', name: 'Pillow', anchored: true},
    // Rocks and boulders - slate gray
    {id: 'rock1', type: 'cube', position: [-30, 0.8, 0], rotation: [0, 0, 0], scale: [3, 1.5, 3], color: '#5a6c7d', name: 'Rock 1', anchored: true},
    {id: 'rock2', type: 'cube', position: [30, 0.8, 0], rotation: [0, 0, 0], scale: [3, 1.5, 3], color: '#5a6c7d', name: 'Rock 2', anchored: true},
    {id: 'rock3', type: 'cube', position: [0, 0.6, -50], rotation: [0, 0, 0], scale: [5, 2, 3], color: '#4a5c6d', name: 'Large Boulder', anchored: true},
    // Enemies - look like players but hostile
    {id: 'enemy1', type: 'spawn', position: [20, 1, 15], rotation: [0, 0, 0], scale: [0.3, 0.3, 0.3], color: '#ff0000', name: 'Enemy1', anchored: true},
    {id: 'enemy2', type: 'spawn', position: [-25, 1, -20], rotation: [0, 0, 0], scale: [0.3, 0.3, 0.3], color: '#ff0000', name: 'Enemy2', anchored: true},
    {id: 'enemy3', type: 'spawn', position: [10, 1, -50], rotation: [0, 0, 0], scale: [0.3, 0.3, 0.3], color: '#ff0000', name: 'Enemy3', anchored: true}
  ];
  return objects;
}
