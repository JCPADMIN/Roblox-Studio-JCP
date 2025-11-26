# Roblox Studio Clone - Survival Game Edition

## Overview
A comprehensive 3D world builder with survival game mechanics. Users can create worlds in Studio mode, play survival games with health/food/stamina systems, and experience first-person/third-person gameplay on desktop and mobile.

## Recent Changes (Nov 26, 2025)
- **Survival Game Mode**: Full survival mechanics with health, food, stamina systems
  - Food depletes over time; health drops if hungry
  - Stamina regenerates when not sprinting
  - Visual health bars with color indicators (green/yellow/red)
  - Wilderness environment with trees, food sources, water, shelter, enemies (placeholder)
- **Touch Sensitivity Setting**: Added to Settings panel for mobile swipe camera control
  - Separate from mouse sensitivity for better mobile UX
  - Adjustable range: 0.002 - 0.03
- **Mobile Swipe Camera**: Full-screen swipe to look around, uses touchSensitivity setting
- **Movement Joystick**: Left-side virtual joystick for WASD movement on mobile
- **Responsive UI**: All game UI (health bars, timer, shop) scales for mobile/tablet/desktop

## Project Architecture

### Tech Stack
- **Frontend**: React, Three.js, React Three Fiber, Tailwind CSS
- **Backend**: Express.js
- **State Management**: Zustand
- **Build**: Vite
- **Audio**: HTML5 Audio API

### Directory Structure
```
client/src/
├── components/play/
│   ├── PlayMode.tsx       # Main play container
│   ├── PlayScene.tsx      # 3D scene with player/camera
│   ├── SurvivalUI.tsx     # Health/food/stamina bars
│   ├── MobileTouchControls.tsx  # Movement + swipe camera
│   ├── GameUI.tsx         # Timer and shop
│   ├── GameSettings.tsx   # Settings panel with touch sensitivity
├── lib/stores/
│   ├── useStudio.tsx      # World editor state
│   ├── useGameSettings.ts # Game settings (mouse, touch, camera, FOV)
│   ├── useSurvivalStats.ts # Health, food, stamina
│   ├── useMobileCamera.ts # Mobile touch look input
├── lib/games/
│   ├── survivalGenerator.ts # Survival world generation
│   ├── obbyGenerator.ts     # Obstacle course
│   ├── deathrunGenerator.ts # Death run
│   ├── coinCollectorGenerator.ts # Coin collector
```

### Games Available
1. **Obstacle Course** - Platform navigation game with Crab Rave music
2. **Death Run** - Survival game with deadly traps
3. **Coin Collector** - Sandbox coin collection
4. **Survival** 🏕️ - NEW: Wilderness survival with health/food/stamina mechanics

### Key Systems

#### Survival Mechanics
- **Health**: Decreases if food is low; max 100
- **Food**: Depletes over time; restores by collecting berries
- **Stamina**: Used for sprinting; regenerates when idle
- Visual bars with color coding

#### Mobile Controls
- **Movement**: Left-side virtual joystick (WASD)
- **Camera**: Full-screen swipe (uses touchSensitivity setting)
- **Jump**: Bottom-right button
- **Settings**: Adjustable touch sensitivity (0.002 - 0.03)

#### Game Settings (All Devices)
- Arrow Rotation Speed
- Mouse Sensitivity
- **Touch Sensitivity** (mobile swipe camera)
- Camera Distance
- Camera Height
- Field of View (FOV)

## User Preferences
- Dark theme by default
- Responsive design for all screen sizes (mobile/tablet/desktop)
- Settings apply across all devices

## Development Notes
- Survival game world includes trees, berries, water, shelter, placeholder enemy
- Swipe camera respects touchSensitivity setting from Settings menu
- Food consumption simulates survival pressure
- Health bars update in real-time
- WebSocket errors are harmless Vite HMR development-only messages
- Enemies placeholder - to be implemented with AI later

## Multi-Device Support
- **Mobile**: Full survival UI, movement joystick, swipe camera, touch sensitivity setting
- **Tablet**: Responsive buttons and bars
- **Desktop**: Full keyboard controls, mouse camera, traditional settings
