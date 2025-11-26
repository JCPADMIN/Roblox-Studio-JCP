import { create } from 'zustand';

interface EmoteState {
  activeEmote: string | null;
  emoteStartTime: number;
  startEmote: (emoteId: string) => void;
  stopEmote: () => void;
  getEmoteProgress: () => number;
}

export const useEmote = create<EmoteState>((set, get) => ({
  activeEmote: null,
  emoteStartTime: 0,

  startEmote: (emoteId: string) => {
    set({
      activeEmote: emoteId,
      emoteStartTime: Date.now(),
    });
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
}));
