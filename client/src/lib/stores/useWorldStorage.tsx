import { create } from "zustand";
import { World } from "./useStudio";
import { getLocalStorage, setLocalStorage } from "../utils";

const WORLDS_STORAGE_KEY = "roblox_studio_worlds";

interface WorldStorageState {
  worlds: World[];
  loadWorlds: () => void;
  saveWorld: (world: World) => void;
  deleteWorld: (id: string) => void;
  getWorld: (id: string) => World | undefined;
}

export const useWorldStorage = create<WorldStorageState>((set, get) => ({
  worlds: [],
  
  loadWorlds: () => {
    const stored = getLocalStorage(WORLDS_STORAGE_KEY);
    if (stored && Array.isArray(stored)) {
      set({ worlds: stored });
    }
  },
  
  saveWorld: (world) => {
    set((state) => {
      const existingIndex = state.worlds.findIndex((w) => w.id === world.id);
      let newWorlds: World[];
      
      if (existingIndex >= 0) {
        newWorlds = [...state.worlds];
        newWorlds[existingIndex] = world;
      } else {
        newWorlds = [...state.worlds, world];
      }
      
      setLocalStorage(WORLDS_STORAGE_KEY, newWorlds);
      return { worlds: newWorlds };
    });
  },
  
  deleteWorld: (id) => {
    set((state) => {
      const newWorlds = state.worlds.filter((w) => w.id !== id);
      setLocalStorage(WORLDS_STORAGE_KEY, newWorlds);
      return { worlds: newWorlds };
    });
  },
  
  getWorld: (id) => {
    return get().worlds.find((w) => w.id === id);
  }
}));
