import { WorldObject } from '@/lib/stores/useStudio';

export function generateRacingGame(): WorldObject[] {
  const objects: WorldObject[] = [];

  // Baseplate - grass field
  objects.push({
    id: 'baseplate',
    type: 'platform',
    position: [0, -1, 0] as [number, number, number],
    rotation: [0, 0, 0] as [number, number, number],
    scale: [150, 1, 150] as [number, number, number],
    color: '#2d5016',
    name: 'Racing Track Ground',
    anchored: true
  });

  // Starting line
  objects.push({
    id: 'start_line',
    type: 'cube',
    position: [0, 0.1, -25],
    rotation: [0, 0, 0],
    scale: [3, 0.2, 1],
    color: '#FFFFFF',
    name: 'Start Line',
    anchored: true
  } as any);

  // Track markers (inner circle)
  const TRACK_RADIUS = 25;
  const MARKER_COUNT = 16;
  
  for (let i = 0; i < MARKER_COUNT; i++) {
    const angle = (i / MARKER_COUNT) * Math.PI * 2;
    const x = Math.cos(angle) * TRACK_RADIUS;
    const z = Math.sin(angle) * TRACK_RADIUS;
    
    objects.push({
      id: `track_marker_${i}`,
      type: 'cube',
      position: [x, 0.05, z],
      rotation: [0, 0, 0],
      scale: [0.5, 0.1, 0.5],
      color: '#FFFF00',
      name: `Track Marker ${i}`,
      anchored: true
    } as any);
  }

  // Pit stop area
  objects.push({
    id: 'pit_stop',
    type: 'platform',
    position: [35, 0.1, 0],
    rotation: [0, 0, 0],
    scale: [8, 0.2, 6],
    color: '#FF6B6B',
    name: 'Pit Stop',
    anchored: true
  });

  // Pit stop sign
  objects.push({
    id: 'pit_sign',
    type: 'cube',
    position: [40, 2, 0],
    rotation: [0, 0, 0],
    scale: [1, 3, 0.2],
    color: '#FF0000',
    name: 'Pit Stop Sign',
    anchored: true
  } as any);

  // Spectator stands
  objects.push({
    id: 'stand_left',
    type: 'platform',
    position: [-40, 0.1, 0],
    rotation: [0, 0, 0],
    scale: [6, 0.2, 8],
    color: '#4444FF',
    name: 'Left Grandstand',
    anchored: true
  });

  objects.push({
    id: 'stand_right',
    type: 'platform',
    position: [40, 0.1, -35],
    rotation: [0, 0, 0],
    scale: [6, 0.2, 8],
    color: '#4444FF',
    name: 'Right Grandstand',
    anchored: true
  });

  // Finish line
  objects.push({
    id: 'finish_line',
    type: 'cube',
    position: [0, 0.1, 25],
    rotation: [0, 0, 0],
    scale: [3, 0.2, 1],
    color: '#00FF00',
    name: 'Finish Line',
    anchored: true
  } as any);

  // Tree decorations around track
  const treePositions = [
    [-50, 2, -50], [-50, 2, 0], [-50, 2, 50],
    [50, 2, -50], [50, 2, 0], [50, 2, 50],
    [0, 2, -60], [0, 2, 60]
  ];

  treePositions.forEach((pos, idx) => {
    objects.push({
      id: `tree_${idx}`,
      type: 'cylinder',
      position: pos as [number, number, number],
      rotation: [0, 0, 0] as [number, number, number],
      scale: [1.5, 8, 1.5] as [number, number, number],
      color: '#8B4513',
      name: `Tree ${idx}`,
      anchored: true
    });
  });

  return objects;
}
