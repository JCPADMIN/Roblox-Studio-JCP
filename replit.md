# Roblox Studio Clone

## Overview
A simplified 3D world builder and player inspired by Roblox Studio. Users can create 3D worlds using basic primitives, manipulate objects, and then play/explore their creations in first-person mode.

## Recent Changes
- **Nov 26, 2025**: Multi-device responsive improvements and Crab Rave integration
  - Fixed Crab Rave background music for built-in games (Obstacle Course)
  - Added `setCurrentWorld` function to properly set world name for game detection
  - Made entire UI responsive for mobile, tablet, and desktop devices
  - Touch controls optimized for all screen sizes
  - Game UI (timer, shop, music button) scales appropriately on all devices
  - Buttons and spacing responsive with `sm:` breakpoints

## Project Architecture

### Tech Stack
- **Frontend**: React, Three.js, React Three Fiber, Tailwind CSS (responsive design)
- **Backend**: Express.js
- **State Management**: Zustand
- **Build**: Vite
- **Audio**: HTML5 Audio API with loop support

### Directory Structure
```
client/
├── src/
│   ├── components/
│   │   ├── home/         # Home page
│   │   ├── studio/       # 3D editor components
│   │   ├── play/         # Play mode components (mobile touch controls)
│   │   ├── games/        # Built-in games hub
│   │   ├── gallery/      # World gallery
│   │   └── ui/           # Shared UI components
│   ├── lib/
│   │   ├── stores/       # Zustand stores (useAudio, useStudio, etc)
│   │   └── utils.ts      # Utility functions
│   └── App.tsx           # Main app router
├── public/
│   ├── textures/         # Available textures
│   └── sounds/           # Audio files (background.mp3, crab-rave.mp3, etc)
server/
├── app.ts                # Express app setup
├── routes.ts             # API routes
└── storage.ts            # Storage interface
```

### Key Components

#### Stores (Zustand)
- `useStudio`: Main application state (mode, tool, objects, world, `setCurrentWorld`)
- `useAudio`: Audio management with background music support
- `useWorldStorage`: Local storage persistence for worlds
- `useGame`: Game phase management
- `useProfile`: Player profile data

#### Modes
1. **Home**: Landing page with quick actions
2. **Studio**: 3D editor for creating worlds
3. **Play**: First-person exploration with responsive UI and touch controls
4. **Games**: Built-in games hub (Obstacle Course plays Crab Rave)
5. **Gallery**: Browse and manage saved worlds
6. **Profile**: Player customization

### Object Types
- Cube, Sphere, Cylinder, Platform, Wedge, Ramp, Stairs, Arch, Spawn, Torus, Cone

### Tools
- Select, Move, Rotate, Scale, Add Object

### Controls
- **Desktop**: WASD to move, Space to jump, Shift to sprint, Mouse to look around, Right-click + drag to rotate camera
- **Mobile/Tablet**: On-screen touch buttons (responsive, appears on screens < 1024px wide)
- **Audio**: Music/Volume button and Shop accessible on all devices

## User Preferences
- Dark theme by default
- Grid snap enabled by default
- Responsive design for all screen sizes

## Development Notes
- Uses React Three Fiber for 3D rendering
- TransformControls from drei for object manipulation
- PointerLockControls for first-person camera
- Local storage for world persistence (no database required for MVP)
- Background music (Crab Rave) auto-plays for built-in games
- Touch controls use responsive Tailwind classes (`lg:hidden`, `sm:` breakpoints)
- Responsive UI uses mobile-first approach with scaling up for larger screens

## Multi-Device Compatibility
- **Mobile**: Touch controls visible, UI scales to fit screen, shop modal scrollable
- **Tablet**: Touch controls available with medium-sized buttons
- **Desktop**: Full keyboard controls, optimized UI layout
- Breakpoints: `sm:` (640px), `md:` (768px), `lg:` (1024px), `xl:` (1280px)

