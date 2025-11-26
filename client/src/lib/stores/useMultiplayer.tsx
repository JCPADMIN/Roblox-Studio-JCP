import { create } from 'zustand';

export interface RemotePlayer {
  id: string;
  name: string;
  position: [number, number, number];
  rotation: [number, number, number];
  health: number;
}

export interface ChatMessage {
  id: string;
  playerId: string;
  playerName: string;
  message: string;
  timestamp: number;
}

interface MultiplayerState {
  isMultiplayer: boolean;
  roomId: string | null;
  playerId: string | null;
  playerName: string;
  remotePlayers: RemotePlayer[];
  chatMessages: ChatMessage[];
  ws: WebSocket | null;
  
  setMultiplayer: (enabled: boolean) => void;
  setPlayerName: (name: string) => void;
  joinRoom: (roomId: string, worldData: any) => Promise<void>;
  leaveRoom: () => void;
  addRemotePlayer: (player: RemotePlayer) => void;
  updateRemotePlayer: (playerId: string, updates: Partial<RemotePlayer>) => void;
  removeRemotePlayer: (playerId: string) => void;
  addChatMessage: (message: ChatMessage) => void;
  sendChat: (message: string) => void;
  sendPlayerUpdate: (position: [number, number, number], rotation: [number, number, number], health: number) => void;
  sendFire: (position: [number, number, number], direction: [number, number, number]) => void;
}

export const useMultiplayer = create<MultiplayerState>((set, get) => ({
  isMultiplayer: false,
  roomId: null,
  playerId: null,
  playerName: 'Player',
  remotePlayers: [],
  chatMessages: [],
  ws: null,

  setMultiplayer: (enabled) => set({ isMultiplayer: enabled }),
  
  setPlayerName: (name) => set({ playerName: name }),

  joinRoom: async (roomId, worldData) => {
    const state = get();
    const playerId = `player_${Date.now()}`;
    
    // Use proper protocol: wss for HTTPS, ws for HTTP
    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    const ws = new WebSocket(`${protocol}//${window.location.host}/ws`);
    
    ws.onopen = () => {
      ws.send(JSON.stringify({
        type: 'join',
        roomId,
        playerId,
        playerName: state.playerName,
        worldData
      }));
    };

    ws.onmessage = (event) => {
      const msg = JSON.parse(event.data);
      
      switch (msg.type) {
        case 'init':
          set({ roomId, playerId, remotePlayers: msg.players || [] });
          break;
        case 'player_join':
          set(s => ({ remotePlayers: [...s.remotePlayers, msg.player] }));
          break;
        case 'player_move':
          set(s => ({
            remotePlayers: s.remotePlayers.map(p =>
              p.id === msg.playerId
                ? { ...p, position: msg.position, rotation: msg.rotation, health: msg.health }
                : p
            )
          }));
          break;
        case 'player_left':
          set(s => ({ remotePlayers: s.remotePlayers.filter(p => p.id !== msg.playerId) }));
          break;
        case 'chat':
          set(s => ({
            chatMessages: [...s.chatMessages, {
              id: `msg_${Date.now()}`,
              playerId: msg.playerId,
              playerName: msg.playerName,
              message: msg.message,
              timestamp: msg.timestamp
            }]
          }));
          break;
      }
    };

    set({ ws });
  },

  leaveRoom: () => {
    const state = get();
    if (state.ws) {
      state.ws.close();
    }
    set({
      isMultiplayer: false,
      roomId: null,
      playerId: null,
      remotePlayers: [],
      chatMessages: [],
      ws: null
    });
  },

  addRemotePlayer: (player) => {
    set(s => ({ remotePlayers: [...s.remotePlayers, player] }));
  },

  updateRemotePlayer: (playerId, updates) => {
    set(s => ({
      remotePlayers: s.remotePlayers.map(p =>
        p.id === playerId ? { ...p, ...updates } : p
      )
    }));
  },

  removeRemotePlayer: (playerId) => {
    set(s => ({ remotePlayers: s.remotePlayers.filter(p => p.id !== playerId) }));
  },

  addChatMessage: (message) => {
    set(s => ({ chatMessages: [...s.chatMessages, message] }));
  },

  sendChat: (message) => {
    const state = get();
    if (state.ws && state.roomId && state.isMultiplayer) {
      state.ws.send(JSON.stringify({
        type: 'chat',
        roomId: state.roomId,
        message
      }));
    }
  },

  sendPlayerUpdate: (position, rotation, health) => {
    const state = get();
    if (state.ws && state.roomId) {
      state.ws.send(JSON.stringify({
        type: 'move',
        roomId: state.roomId,
        position,
        rotation,
        health
      }));
    }
  },

  sendFire: (position, direction) => {
    const state = get();
    if (state.ws && state.roomId) {
      state.ws.send(JSON.stringify({
        type: 'fire',
        roomId: state.roomId,
        position,
        direction
      }));
    }
  }
}));
