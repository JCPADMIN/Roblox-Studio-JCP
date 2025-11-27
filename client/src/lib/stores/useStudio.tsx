import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";

export type AppMode = "home" | "studio" | "play" | "gallery" | "games" | "profile";
export type Tool = "select" | "move" | "rotate" | "scale" | "add";
export type ObjectType = "cube" | "sphere" | "cylinder" | "platform" | "wedge" | "ramp" | "stairs" | "arch" | "spawn" | "torus" | "cone" | "model" | "folder" | "seat" | "driverSeat" | "wheel" | "engine" | "door";

export interface ImportedAsset {
  id: string;
  type: "mesh" | "audio";
  name: string;
  url: string;
  dataUrl?: string;
}

export interface WorldObject {
  id: string;
  type: ObjectType;
  position: [number, number, number];
  rotation: [number, number, number];
  scale: [number, number, number];
  color: string;
  name: string;
  script?: string;
  meshAssetId?: string;
  audioAssets?: string[];
  anchored?: boolean;
  model?: string;
  transparency?: number;
  reflectance?: number;
  roughness?: number;
  metalness?: number;
  canCollide?: boolean;
  vehicleType?: string;
  isOccupied?: boolean;
  occupiedBy?: string;
  velocity?: [number, number, number];
  mass?: number;
  elasticity?: number;
  friction?: number;
}

export interface ServerScript {
  id: string;
  name: string;
  code: string;
  enabled: boolean;
}

export interface GuiElement {
  id: string;
  name: string;
  type: "TextLabel" | "TextButton" | "Frame" | "ImageLabel";
  position: [number, number];
  size: [number, number];
  properties: Record<string, any>;
}

export interface ReplicatedData {
  id: string;
  key: string;
  value: any;
  type: "string" | "number" | "boolean" | "object";
}

export type SkyboxType = "day" | "sunset" | "night" | "dawn";

export interface WorldSettings {
  skybox: SkyboxType;
  ambientIntensity: number;
  sunIntensity: number;
  sunPosition: [number, number, number];
  fogEnabled: boolean;
  fogDistance: number;
  backgroundColor: string;
}

export interface World {
  id: string;
  name: string;
  description: string;
  objects: WorldObject[];
  settings: WorldSettings;
  createdAt: number;
  updatedAt: number;
  thumbnail?: string;
  owner: string;
  collaborators: string[];
  shareId?: string;
  isPublic?: boolean;
}

const defaultSettings: WorldSettings = {
  skybox: "day",
  ambientIntensity: 0.5,
  sunIntensity: 1.5,
  sunPosition: [100, 100, 50],
  fogEnabled: true,
  fogDistance: 200,
  backgroundColor: "#87CEEB"
};

interface UIVisibility {
  explorer: boolean;
  toolbox: boolean;
  properties: boolean;
  quickTips: boolean;
  currentToolUI: boolean;
  cameraInstructions: boolean;
  toolShortcuts: boolean;
}

interface StudioState {
  mode: AppMode;
  currentTool: Tool;
  selectedObjectId: string | null;
  selectedGuiElementId: string | null;
  objects: WorldObject[];
  currentWorld: World | null;
  objectToAdd: ObjectType;
  gridSnap: boolean;
  gridSize: number;
  worldSettings: WorldSettings;
  clipboard: WorldObject | null;
  importedAssets: ImportedAsset[];
  serverScripts: ServerScript[];
  playerGui: GuiElement[];
  replicatedStorage: ReplicatedData[];
  selectedServiceTab: "serverScripts" | "playerGui" | "replicatedStorage" | null;
  uiVisibility: UIVisibility;
  seatedOnChairId: string | null;
  
  setMode: (mode: AppMode) => void;
  setTool: (tool: Tool) => void;
  selectObject: (id: string | null) => void;
  addObject: (type: ObjectType, position?: [number, number, number]) => void;
  updateObject: (id: string, updates: Partial<WorldObject>) => void;
  deleteObject: (id: string) => void;
  duplicateObject: (id: string) => void;
  copyObject: (id: string) => void;
  pasteObject: () => void;
  setObjects: (objects: WorldObject[]) => void;
  setObjectToAdd: (type: ObjectType) => void;
  setGridSnap: (snap: boolean) => void;
  setGridSize: (size: number) => void;
  setWorldSettings: (settings: Partial<WorldSettings>) => void;
  updateWorldSettings: (settings: Partial<WorldSettings>) => void;
  newWorld: () => void;
  loadWorld: (world: World) => void;
  setCurrentWorld: (world: World) => void;
  getCurrentWorld: () => World;
  clearAll: () => void;
  exportWorldAsJson: () => string;
  importWorldFromJson: (json: string) => boolean;
  addImportedAsset: (asset: ImportedAsset) => void;
  removeImportedAsset: (id: string) => void;
  addServerScript: (name: string, code: string) => void;
  updateServerScript: (id: string, updates: Partial<ServerScript>) => void;
  deleteServerScript: (id: string) => void;
  addGuiElement: (element: Omit<GuiElement, "id">) => void;
  updateGuiElement: (id: string, updates: Partial<GuiElement>) => void;
  deleteGuiElement: (id: string) => void;
  addReplicatedData: (key: string, value: any) => void;
  updateReplicatedData: (id: string, value: any) => void;
  deleteReplicatedData: (id: string) => void;
  setSelectedServiceTab: (tab: "serverScripts" | "playerGui" | "replicatedStorage" | null) => void;
  selectGuiElement: (id: string | null) => void;
  toggleUIVisibility: (panel: keyof UIVisibility) => void;
  setUIVisibility: (visibility: Partial<UIVisibility>) => void;
  addPropGroup: (parts: Array<{ type: ObjectType; position: [number, number, number]; scale: [number, number, number]; color: string; name: string }>) => void;
  setSeat: (chairId: string | null) => void;
  generateShareId: () => string;
  setWorldPublic: (isPublic: boolean) => void;
}

const generateId = () => Math.random().toString(36).substring(2, 15);

const defaultObjects: WorldObject[] = [
  {
    id: "baseplate",
    type: "platform",
    position: [0, -0.5, 0],
    rotation: [0, 0, 0],
    scale: [50, 1, 50],
    color: "#2d5a2d",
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
    worldSettings: { ...defaultSettings },
    clipboard: null,
    importedAssets: [],
    serverScripts: [],
    playerGui: [],
    replicatedStorage: [],
    selectedServiceTab: null,
    selectedGuiElementId: null,
    seatedOnChairId: null,
    uiVisibility: {
      explorer: true,
      toolbox: true,
      properties: true,
      quickTips: true,
      currentToolUI: true,
      cameraInstructions: true,
      toolShortcuts: true
    },
    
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
        wedge: [2, 2, 2],
        ramp: [4, 2, 6],
        stairs: [4, 3, 6],
        arch: [4, 4, 1],
        spawn: [1, 0.1, 1],
        torus: [2, 2, 2],
        cone: [2, 3, 2],
        model: [2, 2, 2],
        folder: [1, 1, 1],
        seat: [1, 1, 1],
        driverSeat: [1, 1, 1],
        wheel: [1.2, 0.6, 1.2],
        engine: [1.2, 1, 1.5],
        door: [0.8, 1.5, 0.2]
      };
      
      const newObject: WorldObject = {
        id: generateId(),
        type,
        position: finalPosition,
        rotation: [0, 0, 0],
        scale: defaultScales[type],
        color: type === "spawn" ? "#ffff00" : "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0'),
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
        position: [obj.position[0] + 2, obj.position[1], obj.position[2] + 2] as [number, number, number],
        name: `${obj.name} (copy)`
      };
      
      set((state) => ({
        objects: [...state.objects, newObject],
        selectedObjectId: newObject.id
      }));
    },
    
    copyObject: (id) => {
      const obj = get().objects.find((o) => o.id === id);
      if (!obj || id === "baseplate") return;
      
      set({
        clipboard: {
          ...obj,
          position: [...obj.position] as [number, number, number],
          rotation: [...obj.rotation] as [number, number, number],
          scale: [...obj.scale] as [number, number, number]
        }
      });
    },
    
    pasteObject: () => {
      const { clipboard } = get();
      if (!clipboard) return;
      
      const newObject: WorldObject = {
        ...clipboard,
        id: generateId(),
        position: [clipboard.position[0] + 2, clipboard.position[1], clipboard.position[2] + 2] as [number, number, number],
        name: `${clipboard.name} (paste)`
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
    
    setWorldSettings: (settings) => {
      set((state) => ({
        worldSettings: { ...state.worldSettings, ...settings }
      }));
    },

    updateWorldSettings: (settings) => {
      set((state) => ({
        worldSettings: { ...state.worldSettings, ...settings }
      }));
    },
    
    newWorld: () => {
      const shareId = `world_${Math.random().toString(36).substring(2, 12)}`;
      set({
        objects: [...defaultObjects],
        selectedObjectId: null,
        currentWorld: {
          id: generateId(),
          name: "Untitled World",
          description: "",
          objects: [...defaultObjects],
          settings: { ...defaultSettings },
          createdAt: Date.now(),
          updatedAt: Date.now(),
          owner: "Player",
          collaborators: [],
          shareId,
          isPublic: false
        },
        currentTool: "select",
        worldSettings: { ...defaultSettings }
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
        mode: "studio",
        worldSettings: world.settings || { ...defaultSettings }
      });
    },
    
    setCurrentWorld: (world) => {
      set({ currentWorld: world });
    },
    
    getCurrentWorld: () => {
      const { objects, currentWorld, worldSettings } = get();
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
        settings: { ...worldSettings },
        createdAt: currentWorld?.createdAt || Date.now(),
        updatedAt: Date.now(),
        owner: currentWorld?.owner || "Player",
        collaborators: currentWorld?.collaborators || [],
        shareId: currentWorld?.shareId || `world_${Math.random().toString(36).substring(2, 12)}`,
        isPublic: currentWorld?.isPublic || false
      };
    },
    
    clearAll: () => {
      set({
        objects: [...defaultObjects],
        selectedObjectId: null
      });
    },
    
    exportWorldAsJson: () => {
      try {
        const world = get().getCurrentWorld();
        const exportData = {
          version: 1,
          ...world
        };
        return btoa(encodeURIComponent(JSON.stringify(exportData)));
      } catch {
        return "";
      }
    },
    
    importWorldFromJson: (encoded: string) => {
      try {
        const json = decodeURIComponent(atob(encoded.trim()));
        const data = JSON.parse(json);
        
        if (!data.objects || !Array.isArray(data.objects)) {
          return false;
        }
        
        const validatedObjects = data.objects.filter((obj: any) => 
          obj && 
          typeof obj.id === 'string' &&
          typeof obj.type === 'string' &&
          Array.isArray(obj.position) && obj.position.length === 3 &&
          Array.isArray(obj.rotation) && obj.rotation.length === 3 &&
          Array.isArray(obj.scale) && obj.scale.length === 3 &&
          typeof obj.color === 'string' &&
          typeof obj.name === 'string'
        );
        
        if (validatedObjects.length === 0) {
          return false;
        }
        
        const world: World = {
          id: data.id || generateId(),
          name: data.name || "Imported World",
          description: data.description || "",
          objects: validatedObjects,
          settings: data.settings || { ...defaultSettings },
          createdAt: data.createdAt || Date.now(),
          updatedAt: Date.now(),
          owner: data.owner || "Player",
          collaborators: data.collaborators || [],
          shareId: data.shareId || `world_${Math.random().toString(36).substring(2, 12)}`,
          isPublic: data.isPublic || false
        };
        
        get().loadWorld(world);
        return true;
      } catch {
        return false;
      }
    },
    
    addImportedAsset: (asset) => {
      set((state) => ({
        importedAssets: [...state.importedAssets, asset]
      }));
    },
    
    removeImportedAsset: (id) => {
      set((state) => ({
        importedAssets: state.importedAssets.filter(a => a.id !== id)
      }));
    },

    addServerScript: (name, code) => {
      const newScript: ServerScript = {
        id: generateId(),
        name,
        code,
        enabled: true
      };
      set((state) => ({
        serverScripts: [...state.serverScripts, newScript]
      }));
    },

    updateServerScript: (id, updates) => {
      set((state) => ({
        serverScripts: state.serverScripts.map((s) =>
          s.id === id ? { ...s, ...updates } : s
        )
      }));
    },

    deleteServerScript: (id) => {
      set((state) => ({
        serverScripts: state.serverScripts.filter((s) => s.id !== id)
      }));
    },

    addGuiElement: (element) => {
      const newElement: GuiElement = {
        ...element,
        id: generateId()
      };
      set((state) => ({
        playerGui: [...state.playerGui, newElement]
      }));
    },

    updateGuiElement: (id, updates) => {
      set((state) => ({
        playerGui: state.playerGui.map((g) =>
          g.id === id ? { ...g, ...updates } : g
        )
      }));
    },

    deleteGuiElement: (id) => {
      set((state) => ({
        playerGui: state.playerGui.filter((g) => g.id !== id)
      }));
    },

    addReplicatedData: (key, value) => {
      const newData: ReplicatedData = {
        id: generateId(),
        key,
        value,
        type: typeof value === 'object' ? 'object' : (typeof value as any)
      };
      set((state) => ({
        replicatedStorage: [...state.replicatedStorage, newData]
      }));
    },

    updateReplicatedData: (id, value) => {
      set((state) => ({
        replicatedStorage: state.replicatedStorage.map((r) =>
          r.id === id ? { ...r, value, type: typeof value === 'object' ? 'object' : (typeof value as any) } : r
        )
      }));
    },

    deleteReplicatedData: (id) => {
      set((state) => ({
        replicatedStorage: state.replicatedStorage.filter((r) => r.id !== id)
      }));
    },

    setSelectedServiceTab: (tab) => {
      set({ selectedServiceTab: tab });
    },

    selectGuiElement: (id) => set({ selectedGuiElementId: id }),
    
    toggleUIVisibility: (panel) => set((state) => ({
      uiVisibility: {
        ...state.uiVisibility,
        [panel]: !state.uiVisibility[panel]
      }
    })),
    
    setUIVisibility: (visibility) => set((state) => ({
      uiVisibility: { ...state.uiVisibility, ...visibility }
    })),

    addPropGroup: (parts) => {
      const newObjects = parts.map(part => ({
        id: generateId(),
        type: part.type,
        position: part.position,
        rotation: [0, 0, 0] as [number, number, number],
        scale: part.scale,
        color: part.color,
        name: part.name,
        anchored: true
      }));
      
      set((state) => ({
        objects: [...state.objects, ...newObjects],
        selectedObjectId: newObjects[0]?.id || null,
        currentTool: "select"
      }));
    },

    setSeat: (chairId) => set({ seatedOnChairId: chairId }),
    
    generateShareId: () => {
      const shareId = `world_${Math.random().toString(36).substring(2, 12)}`;
      set((state) => ({
        currentWorld: state.currentWorld 
          ? { ...state.currentWorld, shareId }
          : null
      }));
      return shareId;
    },

    setWorldPublic: (isPublic) => {
      set((state) => ({
        currentWorld: state.currentWorld 
          ? { ...state.currentWorld, isPublic }
          : null
      }));
    }
  }))
);
