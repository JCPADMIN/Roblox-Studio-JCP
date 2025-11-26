import { create } from 'zustand';

interface Notification {
  id: string;
  amount: number;
  position: { x: number; y: number };
  createdAt: number;
}

interface EatingNotificationState {
  notifications: Notification[];
  addNotification: (amount: number, x: number, y: number) => void;
  removeNotification: (id: string) => void;
}

export const useEatingNotification = create<EatingNotificationState>((set) => ({
  notifications: [],
  
  addNotification: (amount, x, y) => {
    const id = Math.random().toString(36);
    set((state) => ({
      notifications: [...state.notifications, { id, amount, position: { x, y }, createdAt: Date.now() }]
    }));
    
    // Auto-remove after 1 second
    setTimeout(() => {
      set((state) => ({
        notifications: state.notifications.filter(n => n.id !== id)
      }));
    }, 1000);
  },
  
  removeNotification: (id) => {
    set((state) => ({
      notifications: state.notifications.filter(n => n.id !== id)
    }));
  },
}));
