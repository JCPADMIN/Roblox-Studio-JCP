# Roblox Studio Clone

## Overview
A simplified 3D world builder and player inspired by Roblox Studio. Users can create 3D worlds using basic primitives, manipulate objects, and then play/explore their creations in first-person mode.

## Recent Changes
- **Nov 26, 2025**: Initial implementation of Roblox Studio clone
  - Home page with navigation
  - Studio editor with 3D canvas, toolbox, and properties panel
  - Object manipulation (move, rotate, scale, color)
  - Play mode with first-person controls and collision detection
  - Gallery for saved worlds
  - Local storage persistence

## Project Architecture

### Tech Stack
- **Frontend**: React, Three.js, React Three Fiber, Tailwind CSS
- **Backend**: Express.js
- **State Management**: Zustand
- **Build**: Vite

### Directory Structure
```
client/
├── src/
│   ├── components/
│   │   ├── home/         # Home page
│   │   ├── studio/       # 3D editor components
│   │   ├── play/         # Play mode components
│   │   ├── gallery/      # World gallery
│   │   └── ui/           # Shared UI components
│   ├── lib/
│   │   ├── stores/       # Zustand stores
│   │   └── utils.ts      # Utility functions
│   └── App.tsx           # Main app router
├── public/
│   ├── textures/         # Available textures
│   └── sounds/           # Audio files
server/
├── app.ts                # Express app setup
├── routes.ts             # API routes
└── storage.ts            # Storage interface
```

### Key Components

#### Stores (Zustand)
- `useStudio`: Main application state (mode, tool, objects, world)
- `useWorldStorage`: Local storage persistence for worlds
- `useGame`: Game phase management
- `useAudio`: Audio management

#### Modes
1. **Home**: Landing page with quick actions
2. **Studio**: 3D editor for creating worlds
3. **Play**: First-person exploration of worlds
4. **Gallery**: Browse and manage saved worlds

### Object Types
- Cube, Sphere, Cylinder, Platform, Wedge

### Tools
- Select, Move, Rotate, Scale, Add Object

### Controls
- **Studio**: Right-click + drag to rotate camera, scroll to zoom, middle-click to pan
- **Play**: WASD to move, Space to jump, Shift to sprint, mouse to look around

## User Preferences
- Dark theme by default
- Grid snap enabled by default

## Development Notes
- Uses React Three Fiber for 3D rendering
- TransformControls from drei for object manipulation
- PointerLockControls for first-person camera
- Local storage for world persistence (no database required for MVP)
