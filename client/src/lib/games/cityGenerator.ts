// Procedural city generator for drivable city mode
export interface BuildingData {
  position: [number, number, number];
  scale: [number, number, number];
  color: string;
  id: string;
  windowsPerSide: number;
  windowColor: string;
  doorColor: string;
  roofColor: string;
  hasBalconies: boolean;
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
  const roadColor = "#2a2a2a";
  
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
  
  // Pre-generate random values for buildings to avoid Math.random() in render
  const randomValues = new Map<string, number>();
  const getRandomValue = (key: string): number => {
    if (!randomValues.has(key)) {
      randomValues.set(key, Math.random());
    }
    return randomValues.get(key)!;
  };
  
  // Realistic building colors
  const buildingColorSets = [
    { main: "#D4A574", window: "#4A90E2", door: "#8B4513", roof: "#6B5344" }, // Beige/tan
    { main: "#A0826D", window: "#87CEEB", door: "#654321", roof: "#5C4033" }, // Brown
    { main: "#C0C0C0", window: "#4A90E2", door: "#696969", roof: "#505050" }, // Gray
    { main: "#E8D5C4", window: "#5B9BD5", door: "#A0522D", roof: "#8B7355" }, // Light tan
    { main: "#B8B4A6", window: "#4A90E2", door: "#5C4033", roof: "#464646" }, // Taupe
    { main: "#D2B48C", window: "#87CEEB", door: "#8B4513", roof: "#6B5344" }, // Tan
    { main: "#9E9E9E", window: "#87CEEB", door: "#696969", roof: "#505050" }, // Stone
    { main: "#CD853F", window: "#4A90E2", door: "#654321", roof: "#5C4033" }, // Peru
  ];
  
  // Generate buildings in a grid pattern
  for (let x = -gridSize; x <= gridSize; x++) {
    for (let z = -gridSize; z <= gridSize; z++) {
      // Skip roads (every other block)
      if (x % 2 === 0 || z % 2 === 0) continue;
      
      const key = `${x}_${z}`;
      const heightRand = getRandomValue(`height_${key}`);
      const colorRand = getRandomValue(`color_${key}`);
      const balconyRand = getRandomValue(`balcony_${key}`);
      
      const posX = x * roadSpacing;
      const posZ = z * roadSpacing;
      const buildingSize = roadSpacing - 2;
      
      // Varied heights (5-15 units)
      const height = 5 + heightRand * 10;
      
      // Windows per side based on building size and height
      const windowsPerSide = Math.floor(2 + heightRand * 3);
      
      // Pick realistic color set
      const colorSet = buildingColorSets[Math.floor(colorRand * buildingColorSets.length)];
      
      buildings.push({
        id: `building_${x}_${z}`,
        position: [posX, height / 2, posZ],
        scale: [buildingSize, height, buildingSize],
        color: colorSet.main,
        windowColor: colorSet.window,
        doorColor: colorSet.door,
        roofColor: colorSet.roof,
        windowsPerSide,
        hasBalconies: balconyRand > 0.6
      });
    }
  }
  
  return { buildings, roads };
}
