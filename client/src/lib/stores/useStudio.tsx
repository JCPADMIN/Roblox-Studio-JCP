import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";

export type AppMode = "home" | "studio" | "play" | "gallery";
export type Tool = "select" | "move" | "rotate" | "scale" | "add";
export type ObjectType = "cube" | "sphere" | "cylinder" | "platform" | "wedge";

export interface WorldObject {
  id: string;
  type: ObjectType;
  position: [number, number, number];
  rotation: [number, number, number];
  scale: [number, number, number];
  color: string;
  name: string;
}

export interface World {
  id: string;
  name: string;
  description: string;
  objects: WorldObject[];
  createdAt: number;
  updatedAt: number;
  thumbnail?: string;
}

interface StudioState {
  mode: AppMode;
  currentTool: Tool;
  selectedObjectId: string | null;
  objects: WorldObject[];
  currentWorld: World | null;
  objectToAdd: ObjectType;
  gridSnap: boolean;
  gridSize: number;
  
  setMode: (mode: AppMode) => void;
  setTool: (tool: Tool) => void;
  selectObject: (id: string | null) => void;
  addObject: (type: ObjectType, position?: [number, number, number]) => void;
  updateObject: (id: string, updates: Partial<WorldObject>) => void;
  deleteObject: (id: string) => void;
  duplicateObject: (id: string) => void;
  setObjects: (objects: WorldObject[]) => void;
  setObjectToAdd: (type: ObjectType) => void;
  setGridSnap: (snap: boolean) => void;
  setGridSize: (size: number) => void;
  newWorld: () => void;
  loadWorld: (world: World) => void;
  getCurrentWorld: () => World;
  clearAll: () => void;
}

const generateId = () => Math.random().toString(36).substring(2, 15);

const defaultObjects: WorldObject[] = [
  {
    id: "baseplate",
    type: "platform",
    position: [0, -0.5, 0],
    rotation: [0, 0, 0],
    scale: [50, 1, 50],
    color: "#3d8c40",
    name: "Baseplate"
  }
];

export const useStudio = create<StudioState>()(
  subscribeWithSelector((set, get) => ({
    mode: "home",
    currentTool: "select",
    selectedObjectId: null,
    objects: [...defaultObjects],
    currentWorld: null,
    objectToAdd: "cube",
    gridSnap: true,
    gridSize: 1,
    
    setMode: (mode) => set({ mode, selectedObjectId: null }),
    
    setTool: (tool) => set({ currentTool: tool }),
    
    selectObject: (id) => set({ selectedObjectId: id }),
    
    addObject: (type, position = [0, 1, 0]) => {
      const { gridSnap, gridSize } = get();
      let finalPosition = position;
      
      if (gridSnap) {
        finalPosition = [
          Math.round(position[0] / gridSize) * gridSize,
          Math.round(position[1] / gridSize) * gridSize,
          Math.round(position[2] / gridSize) * gridSize
        ];
      }
      
      const defaultScales: Record<ObjectType, [number, number, number]> = {
        cube: [2, 2, 2],
        sphere: [2, 2, 2],
        cylinder: [2, 3, 2],
        platform: [4, 0.5, 4],
        wedge: [2, 2, 2]
      };
      
      const newObject: WorldObject = {
        id: generateId(),
        type,
        position: finalPosition,
        rotation: [0, 0, 0],
        scale: defaultScales[type],
        color: "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0'),
        name: `${type.charAt(0).toUpperCase() + type.slice(1)} ${get().objects.length}`
      };
      
      set((state) => ({
        objects: [...state.objects, newObject],
        selectedObjectId: newObject.id,
        currentTool: "select"
      }));
    },
    
    updateObject: (id, updates) => {
      set((state) => ({
        objects: state.objects.map((obj) =>
          obj.id === id ? { ...obj, ...updates } : obj
        )
      }));
    },
    
    deleteObject: (id) => {
      if (id === "baseplate") return;
      set((state) => ({
        objects: state.objects.filter((obj) => obj.id !== id),
        selectedObjectId: state.selectedObjectId === id ? null : state.selectedObjectId
      }));
    },
    
    duplicateObject: (id) => {
      const obj = get().objects.find((o) => o.id === id);
      if (!obj || id === "baseplate") return;
      
      const newObject: WorldObject = {
        ...obj,
        id: generateId(),
        position: [obj.position[0] + 2, obj.position[1], obj.position[2] + 2],
        name: `${obj.name} (copy)`
      };
      
      set((state) => ({
        objects: [...state.objects, newObject],
        selectedObjectId: newObject.id
      }));
    },
    
    setObjects: (objects) => set({ objects }),
    
    setObjectToAdd: (type) => set({ objectToAdd: type }),
    
    setGridSnap: (snap) => set({ gridSnap: snap }),
    
    setGridSize: (size) => set({ gridSize: size }),
    
    newWorld: () => {
      set({
        objects: [...defaultObjects],
        selectedObjectId: null,
        currentWorld: null,
        currentTool: "select"
      });
    },
    
    loadWorld: (world) => {
      const clonedObjects = world.objects.map(obj => ({
        ...obj,
        position: [...obj.position] as [number, number, number],
        rotation: [...obj.rotation] as [number, number, number],
        scale: [...obj.scale] as [number, number, number]
      }));
      
      set({
        objects: clonedObjects,
        currentWorld: { ...world, objects: clonedObjects },
        selectedObjectId: null,
        currentTool: "select",
        mode: "studio"
      });
    },
    
    getCurrentWorld: () => {
      const { objects, currentWorld } = get();
      const clonedObjects = objects.map(obj => ({
        ...obj,
        position: [...obj.position] as [number, number, number],
        rotation: [...obj.rotation] as [number, number, number],
        scale: [...obj.scale] as [number, number, number]
      }));
      
      return {
        id: currentWorld?.id || generateId(),
        name: currentWorld?.name || "Untitled World",
        description: currentWorld?.description || "",
        objects: clonedObjects,
        createdAt: currentWorld?.createdAt || Date.now(),
        updatedAt: Date.now()
      };
    },
    
    clearAll: () => {
      set({
        objects: [...defaultObjects],
        selectedObjectId: null
      });
    }
  }))
);
