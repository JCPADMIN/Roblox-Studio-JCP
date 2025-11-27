import { create } from 'zustand';

interface CarGameState {
  speed: number;
  lapCount: number;
  checkpointsPassed: number;
  lapTime: number;
  setSpeed: (speed: number) => void;
  setLapCount: (count: number) => void;
  setCheckpointsPassed: (count: number) => void;
  setLapTime: (time: number) => void;
  reset: () => void;
}

export const useCarGame = create<CarGameState>((set) => ({
  speed: 0,
  lapCount: 0,
  checkpointsPassed: 0,
  lapTime: 0,
  setSpeed: (speed) => set({ speed }),
  setLapCount: (count) => set({ lapCount: count }),
  setCheckpointsPassed: (count) => set({ checkpointsPassed: count }),
  setLapTime: (time) => set({ lapTime: time }),
  reset: () => set({ speed: 0, lapCount: 0, checkpointsPassed: 0, lapTime: 0 }),
}));
