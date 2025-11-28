// Procedural city generator for drivable city mode
export interface BuildingData {
  position: [number, number, number];
  scale: [number, number, number];
  color: string;
  id: string;
}

export interface RoadData {
  position: [number, number, number];
  scale: [number, number, number];
  color: string;
}

export interface CityData {
  buildings: BuildingData[];
  roads: RoadData[];
}

export function generateCity(): CityData {
  const buildings: BuildingData[] = [];
  const roads: RoadData[] = [];
  
  // Generate grid roads
  const gridSize = 8;
  const roadSpacing = 15;
  const roadWidth = 8;
  const roadColor = "#444444";
  
  // Horizontal roads
  for (let i = -gridSize; i <= gridSize; i++) {
    roads.push({
      position: [0, 0, i * roadSpacing],
      scale: [gridSize * roadSpacing * 2, 0.2, roadWidth],
      color: roadColor
    });
  }
  
  // Vertical roads
  for (let i = -gridSize; i <= gridSize; i++) {
    roads.push({
      position: [i * roadSpacing, 0, 0],
      scale: [roadWidth, 0.2, gridSize * roadSpacing * 2],
      color: roadColor
    });
  }
  
  // Generate buildings in a grid pattern
  const buildingColors = ["#FF6B6B", "#4ECDC4", "#45B7D1", "#FFA07A", "#98D8C8", "#F7DC6F", "#BB8FCE"];
  
  for (let x = -gridSize; x <= gridSize; x++) {
    for (let z = -gridSize; z <= gridSize; z++) {
      // Skip roads (every other block)
      if (x % 2 === 0 || z % 2 === 0) continue;
      
      const posX = x * roadSpacing;
      const posZ = z * roadSpacing;
      const buildingSize = roadSpacing - 2;
      const height = 3 + Math.random() * 4;
      
      // Random color for variety
      const color = buildingColors[Math.floor(Math.random() * buildingColors.length)];
      
      buildings.push({
        id: `building_${x}_${z}`,
        position: [posX, height / 2, posZ],
        scale: [buildingSize, height, buildingSize],
        color
      });
    }
  }
  
  return { buildings, roads };
}
