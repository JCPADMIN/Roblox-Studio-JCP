import { create } from 'zustand';

interface CoinCollectionState {
  coinsCollected: number;
  collectedCoinIds: Set<string>;
  addCoin: () => void;
  collectCoin: (coinId: string) => void;
  reset: () => void;
}

export const useCoinCollection = create<CoinCollectionState>((set, get) => ({
  coinsCollected: 0,
  collectedCoinIds: new Set(),

  addCoin: () => {
    set({ coinsCollected: get().coinsCollected + 1 });
  },

  collectCoin: (coinId: string) => {
    const state = get();
    if (!state.collectedCoinIds.has(coinId)) {
      state.collectedCoinIds.add(coinId);
      set({ coinsCollected: state.coinsCollected + 1 });
    }
  },

  reset: () => {
    set({ coinsCollected: 0, collectedCoinIds: new Set() });
  },
}));
