import { create } from 'zustand';

export type TrackType = 'circular' | 'figure8' | 'street';

interface LeaderboardEntry {
  trackType: TrackType;
  lapTime: number;
  score: number;
  timestamp: number;
}

interface CarGameState {
  speed: number;
  lapCount: number;
  checkpointsPassed: number;
  lapTime: number;
  nitro: number;
  score: number;
  trackType: TrackType;
  bestTimes: Record<TrackType, LeaderboardEntry | null>;
  setSpeed: (speed: number) => void;
  setLapCount: (count: number) => void;
  setCheckpointsPassed: (count: number) => void;
  setLapTime: (time: number) => void;
  setNitro: (nitro: number) => void;
  setScore: (score: number) => void;
  setTrackType: (track: TrackType) => void;
  saveBestTime: (track: TrackType, lapTime: number, score: number) => void;
  reset: () => void;
}

export const useCarGame = create<CarGameState>((set) => ({
  speed: 0,
  lapCount: 0,
  checkpointsPassed: 0,
  lapTime: 0,
  nitro: 100,
  score: 0,
  trackType: 'circular',
  bestTimes: { circular: null, figure8: null, street: null },
  setSpeed: (speed) => set({ speed }),
  setLapCount: (count) => set({ lapCount: count }),
  setCheckpointsPassed: (count) => set({ checkpointsPassed: count }),
  setLapTime: (time) => set({ lapTime: time }),
  setNitro: (nitro) => set({ nitro: Math.max(0, Math.min(100, nitro)) }),
  setScore: (score) => set({ score }),
  setTrackType: (track) => set({ trackType: track }),
  saveBestTime: (track, lapTime, score) => set((state) => {
    const current = state.bestTimes[track];
    if (!current || lapTime < current.lapTime) {
      return {
        bestTimes: {
          ...state.bestTimes,
          [track]: { trackType: track, lapTime, score, timestamp: Date.now() },
        },
      };
    }
    return state;
  }),
  reset: () => set({ speed: 0, lapCount: 0, checkpointsPassed: 0, lapTime: 0, nitro: 100, score: 0 }),
}));
