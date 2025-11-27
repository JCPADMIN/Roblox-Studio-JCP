import { create } from "zustand";

export interface GameSettings {
  arrowRotationSpeed: number;
  cameraDistance: number;
  cameraHeight: number;
  mouseSensitivity: number;
  touchSensitivity: number;
  fov: number;
  carSteeringSensitivity: number;
}

interface GameSettingsState {
  settings: GameSettings;
  updateSetting: (key: keyof GameSettings, value: number) => void;
  resetSettings: () => void;
}

const defaultSettings: GameSettings = {
  arrowRotationSpeed: 0.1,
  cameraDistance: 5,
  cameraHeight: 2.5,
  mouseSensitivity: 0.005,
  touchSensitivity: 0.01,
  fov: 75,
  carSteeringSensitivity: 0.15,
};

export const useGameSettings = create<GameSettingsState>((set) => ({
  settings: defaultSettings,
  
  updateSetting: (key, value) => {
    set((state) => ({
      settings: { ...state.settings, [key]: value }
    }));
  },
  
  resetSettings: () => {
    set({ settings: defaultSettings });
  }
}));
