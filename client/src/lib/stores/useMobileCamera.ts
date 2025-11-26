import { create } from 'zustand';

interface MobileCameraState {
  lookX: number;
  lookY: number;
  setLookDelta: (x: number, y: number) => void;
  resetLook: () => void;
}

export const useMobileCamera = create<MobileCameraState>((set) => ({
  lookX: 0,
  lookY: 0,
  setLookDelta: (x, y) => set({ lookX: x, lookY: y }),
  resetLook: () => set({ lookX: 0, lookY: 0 }),
}));
