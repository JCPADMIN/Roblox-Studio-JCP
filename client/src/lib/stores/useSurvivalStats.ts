import { create } from 'zustand';

interface SurvivalStats {
  health: number;
  maxHealth: number;
  food: number;
  maxFood: number;
  stamina: number;
  maxStamina: number;
}

interface SurvivalState extends SurvivalStats {
  updateHealth: (amount: number) => void;
  updateFood: (amount: number) => void;
  updateStamina: (amount: number) => void;
  sleep: () => void;
  reset: () => void;
}

const defaultStats: SurvivalStats = {
  health: 100,
  maxHealth: 100,
  food: 80,
  maxFood: 100,
  stamina: 100,
  maxStamina: 100,
};

export const useSurvivalStats = create<SurvivalState>((set, get) => ({
  ...defaultStats,
  
  updateHealth: (amount) => {
    const { maxHealth } = get();
    set((state) => ({
      health: Math.max(0, Math.min(maxHealth, state.health + amount))
    }));
  },
  
  updateFood: (amount) => {
    const { maxFood } = get();
    set((state) => ({
      food: Math.max(0, Math.min(maxFood, state.food + amount))
    }));
  },
  
  updateStamina: (amount) => {
    const { maxStamina } = get();
    set((state) => ({
      stamina: Math.max(0, Math.min(maxStamina, state.stamina + amount))
    }));
  },

  sleep: () => {
    set(() => ({
      health: defaultStats.maxHealth,
      food: defaultStats.maxFood,
      stamina: defaultStats.maxStamina
    }));
  },
  
  reset: () => {
    set(defaultStats);
  },
}));
