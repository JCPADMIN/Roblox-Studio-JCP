import { WebSocketServer, WebSocket } from 'ws';
import { Server as HttpServer } from 'http';

export interface Player {
  id: string;
  name: string;
  position: [number, number, number];
  rotation: [number, number, number];
  health: number;
}

export interface GameRoom {
  id: string;
  name: string;
  players: Map<string, { ws: WebSocket; player: Player }>;
  worldData: any;
  createdAt: number;
}

export class MultiplayerManager {
  private wss: WebSocketServer;
  private rooms: Map<string, GameRoom> = new Map();
  private playerToRoom: Map<string, string> = new Map();

  constructor(server: HttpServer) {
    this.wss = new WebSocketServer({ server, path: '/ws' });
    this.wss.on('connection', (ws) => this.handleConnection(ws));
  }

  private handleConnection(ws: WebSocket) {
    let playerId = '';
    let roomId = '';

    ws.on('message', (data) => {
      try {
        const message = JSON.parse(data.toString());
        this.handleMessage(ws, message, (id, room) => {
          playerId = id;
          roomId = room;
        });
      } catch (e) {
        console.error('WS message error:', e);
      }
    });

    ws.on('close', () => {
      if (roomId && playerId) {
        this.removePlayerFromRoom(roomId, playerId);
      }
    });
  }

  private handleMessage(ws: WebSocket, msg: any, setIds: (id: string, room: string) => void) {
    switch (msg.type) {
      case 'join':
        this.handleJoin(ws, msg, setIds);
        break;
      case 'move':
        this.handleMove(ws, msg);
        break;
      case 'chat':
        this.handleChat(ws, msg);
        break;
      case 'fire':
        this.handleFire(ws, msg);
        break;
    }
  }

  private handleJoin(ws: WebSocket, msg: any, setIds: (id: string, room: string) => void) {
    const roomId = msg.roomId || 'default';
    const playerId = msg.playerId || `player_${Date.now()}`;
    const playerName = msg.playerName || 'Player';

    if (!this.rooms.has(roomId)) {
      this.rooms.set(roomId, {
        id: roomId,
        name: msg.roomName || 'Game Room',
        players: new Map(),
        worldData: msg.worldData,
        createdAt: Date.now()
      });
    }

    const room = this.rooms.get(roomId)!;
    room.players.set(playerId, {
      ws,
      player: {
        id: playerId,
        name: playerName,
        position: [0, 2, 0],
        rotation: [0, 0, 0],
        health: 100
      }
    });

    this.playerToRoom.set(playerId, roomId);
    setIds(playerId, roomId);

    // Send current players to new player
    const players = Array.from(room.players.values()).map(p => p.player);
    ws.send(JSON.stringify({ type: 'init', players, roomId, playerId }));

    // Notify others
    this.broadcast(roomId, {
      type: 'player_join',
      player: room.players.get(playerId)!.player
    }, playerId);
  }

  private handleMove(ws: WebSocket, msg: any) {
    const roomId = Array.from(this.playerToRoom.entries()).find(([_, r]) => r === msg.roomId)?.[1];
    if (!roomId) return;

    const room = this.rooms.get(roomId);
    if (!room) return;

    const entry = Array.from(room.players.entries()).find(([_, p]) => p.ws === ws);
    if (entry) {
      entry[1].player.position = msg.position;
      entry[1].player.rotation = msg.rotation;
      entry[1].player.health = msg.health;

      this.broadcast(roomId, {
        type: 'player_move',
        playerId: entry[0],
        position: msg.position,
        rotation: msg.rotation,
        health: msg.health
      }, entry[0]);
    }
  }

  private handleChat(ws: WebSocket, msg: any) {
    const roomId = Array.from(this.playerToRoom.entries()).find(([_, r]) => r === msg.roomId)?.[1];
    if (!roomId) return;

    const room = this.rooms.get(roomId);
    if (!room) return;

    const entry = Array.from(room.players.entries()).find(([_, p]) => p.ws === ws);
    if (entry) {
      this.broadcast(roomId, {
        type: 'chat',
        playerId: entry[0],
        playerName: entry[1].player.name,
        message: msg.message,
        timestamp: Date.now()
      });
    }
  }

  private handleFire(ws: WebSocket, msg: any) {
    const roomId = Array.from(this.playerToRoom.entries()).find(([_, r]) => r === msg.roomId)?.[1];
    if (!roomId) return;

    const entry = Array.from(this.rooms.get(roomId)!.players.entries()).find(([_, p]) => p.ws === ws);
    if (entry) {
      this.broadcast(roomId, {
        type: 'projectile',
        playerId: entry[0],
        position: msg.position,
        direction: msg.direction
      }, entry[0]);
    }
  }

  private broadcast(roomId: string, message: any, excludePlayerId?: string) {
    const room = this.rooms.get(roomId);
    if (!room) return;

    const data = JSON.stringify(message);
    room.players.forEach((entry, playerId) => {
      if (excludePlayerId && playerId === excludePlayerId) return;
      if (entry.ws.readyState === WebSocket.OPEN) {
        entry.ws.send(data);
      }
    });
  }

  private removePlayerFromRoom(roomId: string, playerId: string) {
    const room = this.rooms.get(roomId);
    if (room) {
      room.players.delete(playerId);
      this.broadcast(roomId, { type: 'player_left', playerId });

      if (room.players.size === 0) {
        this.rooms.delete(roomId);
      }
    }
    this.playerToRoom.delete(playerId);
  }

  getRooms() {
    return Array.from(this.rooms.values()).map(r => ({
      id: r.id,
      name: r.name,
      playerCount: r.players.size,
      createdAt: r.createdAt
    }));
  }
}
