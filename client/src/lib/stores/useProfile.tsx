import { create } from 'zustand';

export interface PlayerProfile {
  id: string;
  username: string;
  level: number;
  experience: number;
  avatar: PlayerAvatar;
  createdAt: number;
  gamesPlayed: number;
  wins: number;
}

export interface PlayerAvatar {
  skinColor: string;
  hatColor: string;
  shirtColor: string;
  pantsColor: string;
  hatType: 'none' | 'cap' | 'crown' | 'visor';
}

interface ProfileState {
  profile: PlayerProfile | null;
  setProfile: (profile: PlayerProfile) => void;
  updateAvatar: (avatar: PlayerAvatar) => void;
  addExperience: (amount: number) => void;
  recordGameStats: (won: boolean) => void;
  createProfile: (username: string) => void;
}

const generateId = () => Math.random().toString(36).substring(2, 15);

export const useProfile = create<ProfileState>((set) => ({
  profile: null,

  setProfile: (profile) => set({ profile }),

  updateAvatar: (avatar) => {
    set(s => {
      if (!s.profile) return s;
      return {
        profile: {
          ...s.profile,
          avatar
        }
      };
    });
  },

  addExperience: (amount) => {
    set(s => {
      if (!s.profile) return s;
      const newExp = s.profile.experience + amount;
      const newLevel = Math.floor(newExp / 100) + 1;
      return {
        profile: {
          ...s.profile,
          experience: newExp,
          level: newLevel
        }
      };
    });
  },

  recordGameStats: (won) => {
    set(s => {
      if (!s.profile) return s;
      return {
        profile: {
          ...s.profile,
          gamesPlayed: s.profile.gamesPlayed + 1,
          wins: s.profile.wins + (won ? 1 : 0)
        }
      };
    });
  },

  createProfile: (username) => {
    const profile: PlayerProfile = {
      id: generateId(),
      username,
      level: 1,
      experience: 0,
      avatar: {
        skinColor: '#f4a460',
        hatColor: '#4169e1',
        shirtColor: '#ff6347',
        pantsColor: '#4169e1',
        hatType: 'cap'
      },
      createdAt: Date.now(),
      gamesPlayed: 0,
      wins: 0
    };
    set({ profile });
  }
}));
