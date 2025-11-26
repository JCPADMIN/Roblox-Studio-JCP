import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface PlayerAvatar {
  // Basic Colors
  skinColor: string;
  shirtColor: string;
  pantsColor: string;
  shoesColor: string;
  
  // Hair & Face
  hairType: 'short' | 'long' | 'curly' | 'spiky' | 'bald';
  hairColor: string;
  eyeColor: string;
  skinTone: 'light' | 'medium' | 'dark' | 'tan';
  
  // Accessories
  hatType: 'none' | 'cap' | 'crown' | 'visor' | 'beanie' | 'tophat';
  hatColor: string;
  glassesType: 'none' | 'round' | 'square' | 'aviator' | 'sunglasses';
  glassesColor: string;
  scarfColor: string;
  shoulderpadType: 'none' | 'small' | 'medium' | 'large';
  shoulderpadColor: string;
  
  // Body
  bodyType: 'slim' | 'normal' | 'athletic' | 'bulky';
  armsColor: string;
  
  // Advanced
  pattern: 'none' | 'stripes' | 'dots' | 'plaid';
  patternColor: string;
}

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

// Roblox noob/bacon avatar
const BACON_AVATAR: PlayerAvatar = {
  skinColor: '#f4a460',
  shirtColor: '#ffff00',
  pantsColor: '#0000ff',
  shoesColor: '#8B4513',
  hairType: 'short',
  hairColor: '#8B7355',
  eyeColor: '#000000',
  skinTone: 'tan',
  hatType: 'none',
  hatColor: '#ff0000',
  glassesType: 'none',
  glassesColor: '#000000',
  scarfColor: '#ff0000',
  shoulderpadType: 'none',
  shoulderpadColor: '#808080',
  bodyType: 'normal',
  armsColor: '#f4a460',
  pattern: 'none',
  patternColor: '#000000'
};

interface ProfileState {
  profile: PlayerProfile | null;
  setProfile: (profile: PlayerProfile) => void;
  updateAvatar: (avatar: PlayerAvatar) => void;
  addExperience: (amount: number) => void;
  recordGameStats: (won: boolean) => void;
  createProfile: (username: string) => void;
  loadProfile: () => void;
  clearProfile: () => void;
}

const generateId = () => Math.random().toString(36).substring(2, 15);

const profilePersist = {
  name: 'player_profile',
  storage: typeof window !== 'undefined' ? {
    getItem: (key: string) => {
      const value = localStorage.getItem(key);
      return value ? JSON.parse(value) : null;
    },
    setItem: (key: string, value: any) => {
      localStorage.setItem(key, JSON.stringify(value));
    },
    removeItem: (key: string) => {
      localStorage.removeItem(key);
    }
  } : undefined
};

export const useProfile = create<ProfileState>()(
  persist(
    (set, get) => ({
      profile: null,

      setProfile: (profile) => set({ profile }),

      updateAvatar: (avatar) => {
        set(s => {
          if (!s.profile) return s;
          const updated = { ...s.profile, avatar };
          return { profile: updated };
        });
      },

      addExperience: (amount) => {
        set(s => {
          if (!s.profile) return s;
          const newExp = s.profile.experience + amount;
          const newLevel = Math.floor(newExp / 100) + 1;
          const updated = { ...s.profile, experience: newExp, level: newLevel };
          return { profile: updated };
        });
      },

      recordGameStats: (won) => {
        set(s => {
          if (!s.profile) return s;
          const updated = {
            ...s.profile,
            gamesPlayed: s.profile.gamesPlayed + 1,
            wins: s.profile.wins + (won ? 1 : 0)
          };
          return { profile: updated };
        });
      },

      createProfile: (username) => {
        const profile: PlayerProfile = {
          id: generateId(),
          username,
          level: 1,
          experience: 0,
          avatar: BACON_AVATAR,
          createdAt: Date.now(),
          gamesPlayed: 0,
          wins: 0
        };
        set({ profile });
      },

      loadProfile: () => {
        const saved = localStorage.getItem('player_profile');
        if (saved) {
          try {
            const parsed = JSON.parse(saved);
            if (parsed.profile) {
              set({ profile: parsed.profile });
            }
          } catch (e) {
            console.error('Failed to load profile:', e);
          }
        }
      },

      clearProfile: () => {
        set({ profile: null });
        localStorage.removeItem('player_profile');
      }
    }),
    profilePersist as any
  )
);
