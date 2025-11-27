import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";

export type AppMode = "home" | "studio" | "play" | "gallery" | "games" | "profile";
export type Tool = "select" | "move" | "rotate" | "scale" | "add";
export type ObjectType = "cube" | "sphere" | "cylinder" | "platform" | "wedge" | "ramp" | "stairs" | "arch" | "spawn" | "torus" | "cone" | "model" | "folder" | "seat" | "driverSeat" | "wheel" | "engine" | "door" | "car";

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

export interface SavedVersion {
  id: string;
  worldId: string;
  name: string;
  description: string;
  data: string;
  savedAt: number;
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

interface HistoryState {
  objects: WorldObject[];
  worldSettings: WorldSettings;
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
  savedVersions: SavedVersion[];
  history: HistoryState[];
  historyIndex: number;
  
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
  importWorldFromJson: (encoded: string) => boolean;
  addImportedAsset: (asset: ImportedAsset) => void;
  removeImportedAsset: (id: string) => void;
  addServerScript: (name: string, code: string) => void;
  removeServerScript: (id: string) => void;
  updateServerScript: (id: string, code: string) => void;
  addGuiElement: (element: Omit<GuiElement, "id">) => void;
  updateGuiElement: (id: string, updates: Partial<GuiElement>) => void;
  deleteGuiElement: (id: string) => void;
  selectGuiElement: (id: string | null) => void;
  addReplicatedData: (key: string, value: any, type: ReplicatedData["type"]) => void;
  removeReplicatedData: (id: string) => void;
  setSelectedServiceTab: (tab: "serverScripts" | "playerGui" | "replicatedStorage" | null) => void;
  toggleUIVisibility: (panel: keyof UIVisibility) => void;
  setUIVisibility: (visibility: Partial<UIVisibility>) => void;
  addPropGroup: (parts: Array<{ type: ObjectType; position: [number, number, number]; scale: [number, number, number]; color: string; name: string }>) => void;
  setSeat: (chairId: string | null) => void;
  generateShareId: () => string;
  setWorldPublic: (isPublic: boolean) => void;
  saveVersion: (name: string, description: string) => void;
  loadVersion: (versionId: string) => boolean;
  deleteVersion: (versionId: string) => void;
  getSavedVersions: () => SavedVersion[];
  undo: () => void;
  redo: () => void;
  canUndo: () => boolean;
  canRedo: () => boolean;
}

const generateId = () => Math.random().toString(36).substring(2, 15);

const defaultObjects: WorldObject[] = [
  {
    id: "baseplate",
    type: "platform",
    position: [0, -5, 0],
    rotation: [0, 0, 0],
    scale: [256, 10, 256],
    color: "#2DBE2D",
    name: "Baseplate",
    anchored: true
  }
];

export const useStudio = create<StudioState>()(
  subscribeWithSelector((set, get) => ({
    mode: "studio",
    currentTool: "select",
    selectedObjectId: null,
    selectedGuiElementId: null,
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
    uiVisibility: {
      explorer: true,
      toolbox: true,
      properties: true,
      quickTips: true,
      currentToolUI: true,
      cameraInstructions: true,
      toolShortcuts: true
    },
    seatedOnChairId: null,
    savedVersions: JSON.parse(localStorage.getItem('studioSavedVersions') || '[]'),
    history: [{ objects: [...defaultObjects], worldSettings: { ...defaultSettings } }],
    historyIndex: 0,

    setMode: (mode) => set({ mode }),
    
    setTool: (tool) => set({ currentTool: tool }),
    
    selectObject: (id) => set({ selectedObjectId: id }),
    
    addObject: (type, position) => {
      // If no position provided, calculate Roblox Studio-like spawn position
      let spawnPos = position || [0, 5, 0];
      
      if (!position) {
        get().objects;
        // Count non-baseplate objects to offset new spawns
        const objectCount = get().objects.filter(o => o.id !== "baseplate").length;
        // Spread objects in a grid pattern around the origin to avoid stacking
        const gridSize = Math.ceil(Math.sqrt(objectCount + 1));
        const row = objectCount % gridSize;
        const col = Math.floor(objectCount / gridSize);
        
        spawnPos = [
          (row - gridSize / 2) * 4, // Spread along X axis
          5, // Always 5 units above ground
          (col - gridSize / 2) * 4  // Spread along Z axis
        ];
      }
      
      const newObject: WorldObject = {
        id: generateId(),
        type,
        position: spawnPos as [number, number, number],
        rotation: [0, 0, 0],
        scale: type === "car" ? [2, 1.5, 2.5] : [2, 2, 2],
        color: type === "car" ? "#FF0000" : "#4CAF50",
        name: `${type.charAt(0).toUpperCase() + type.slice(1)}_${Date.now()}`
      };
      set((state) => ({
        objects: [...state.objects, newObject],
        selectedObjectId: newObject.id
      }));
    },
    
    updateObject: (id, updates) => {
      set((state) => {
        const newObjects = state.objects.map(obj =>
          obj.id === id ? { ...obj, ...updates } : obj
        );
        const newHistory = state.history.slice(0, state.historyIndex + 1);
        newHistory.push({ objects: newObjects, worldSettings: state.worldSettings });
        return {
          objects: newObjects,
          history: newHistory,
          historyIndex: newHistory.length - 1
        };
      });
    },
    
    deleteObject: (id) => {
      set((state) => {
        const newObjects = state.objects.filter(obj => obj.id !== id);
        const newHistory = state.history.slice(0, state.historyIndex + 1);
        newHistory.push({ objects: newObjects, worldSettings: state.worldSettings });
        return {
          objects: newObjects,
          selectedObjectId: state.selectedObjectId === id ? null : state.selectedObjectId,
          history: newHistory,
          historyIndex: newHistory.length - 1
        };
      });
    },
    
    duplicateObject: (id) => {
      const obj = get().objects.find(o => o.id === id);
      if (obj) {
        const newObject = {
          ...obj,
          id: generateId(),
          position: [obj.position[0] + 3, obj.position[1], obj.position[2]] as [number, number, number]
        };
        set((state) => ({
          objects: [...state.objects, newObject],
          selectedObjectId: newObject.id
        }));
      }
    },
    
    copyObject: (id) => {
      const obj = get().objects.find(o => o.id === id);
      if (obj) set({ clipboard: obj });
    },
    
    pasteObject: () => {
      const { clipboard } = get();
      if (clipboard) {
        const newObject = {
          ...clipboard,
          id: generateId(),
          position: [clipboard.position[0] + 3, clipboard.position[1], clipboard.position[2]] as [number, number, number]
        };
        set((state) => ({
          objects: [...state.objects, newObject],
          selectedObjectId: newObject.id
        }));
      }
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

    removeServerScript: (id) => {
      set((state) => ({
        serverScripts: state.serverScripts.filter(s => s.id !== id)
      }));
    },

    updateServerScript: (id, code) => {
      set((state) => ({
        serverScripts: state.serverScripts.map(s =>
          s.id === id ? { ...s, code } : s
        )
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
        playerGui: state.playerGui.map(e =>
          e.id === id ? { ...e, ...updates } : e
        )
      }));
    },

    deleteGuiElement: (id) => {
      set((state) => ({
        playerGui: state.playerGui.filter(e => e.id !== id)
      }));
    },

    selectGuiElement: (id) => set({ selectedGuiElementId: id }),

    addReplicatedData: (key, value, type) => {
      const newData: ReplicatedData = {
        id: generateId(),
        key,
        value,
        type
      };
      set((state) => ({
        replicatedStorage: [...state.replicatedStorage, newData]
      }));
    },

    removeReplicatedData: (id) => {
      set((state) => ({
        replicatedStorage: state.replicatedStorage.filter(d => d.id !== id)
      }));
    },

    setSelectedServiceTab: (tab) => set({ selectedServiceTab: tab }),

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
    },

    saveVersion: (name, description) => {
      const world = get().getCurrentWorld();
      const data = get().exportWorldAsJson();
      const version: SavedVersion = {
        id: generateId(),
        worldId: world.id,
        name,
        description,
        data,
        savedAt: Date.now()
      };
      
      set((state) => {
        const newVersions = [...state.savedVersions, version];
        localStorage.setItem('studioSavedVersions', JSON.stringify(newVersions));
        return { savedVersions: newVersions };
      });
    },

    loadVersion: (versionId) => {
      const version = get().savedVersions.find(v => v.id === versionId);
      if (version) {
        return get().importWorldFromJson(version.data);
      }
      return false;
    },

    deleteVersion: (versionId) => {
      set((state) => {
        const newVersions = state.savedVersions.filter(v => v.id !== versionId);
        localStorage.setItem('studioSavedVersions', JSON.stringify(newVersions));
        return { savedVersions: newVersions };
      });
    },

    getSavedVersions: () => {
      return get().savedVersions;
    },

    undo: () => {
      const { history, historyIndex } = get();
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1;
        const previousState = history[newIndex];
        set({
          objects: previousState.objects,
          worldSettings: previousState.worldSettings,
          historyIndex: newIndex
        });
      }
    },

    redo: () => {
      const { history, historyIndex } = get();
      if (historyIndex < history.length - 1) {
        const newIndex = historyIndex + 1;
        const nextState = history[newIndex];
        set({
          objects: nextState.objects,
          worldSettings: nextState.worldSettings,
          historyIndex: newIndex
        });
      }
    },

    canUndo: () => get().historyIndex > 0,
    canRedo: () => get().historyIndex < get().history.length - 1
  }))
);
