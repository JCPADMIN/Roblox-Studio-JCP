import { create } from 'zustand';

interface EmoteState {
  activeEmote: string | null;
  emoteStartTime: number;
  startEmote: (emoteId: string, duration: number) => void;
  stopEmote: () => void;
  getEmoteProgress: () => number;
  checkAndClearExpiredEmote: () => void;
}

export const useEmote = create<EmoteState>((set, get) => ({
  activeEmote: null,
  emoteStartTime: 0,

  startEmote: (emoteId: string, duration: number) => {
    set({
      activeEmote: emoteId,
      emoteStartTime: Date.now(),
    });

    // Auto-clear emote after it finishes
    setTimeout(() => {
      const state = get();
      if (state.activeEmote === emoteId) {
        get().stopEmote();
      }
    }, duration * 1000 + 100);
  },

  stopEmote: () => {
    set({
      activeEmote: null,
      emoteStartTime: 0,
    });
  },

  getEmoteProgress: () => {
    const { activeEmote, emoteStartTime } = get();
    if (!activeEmote) return 0;

    const elapsed = (Date.now() - emoteStartTime) / 1000;
    return elapsed;
  },

  checkAndClearExpiredEmote: () => {
    const state = get();
    if (!state.activeEmote) return;

    const elapsed = (Date.now() - state.emoteStartTime) / 1000;
    // This is just a safety check, emotes should auto-clear via setTimeout
  },
}));
