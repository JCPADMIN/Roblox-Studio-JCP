import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { KeyboardControls } from "@react-three/drei";
import { PlayScene } from "./PlayScene";
import { PlayHUD } from "./PlayHUD";
import { PlayerGuiRenderer } from "./PlayerGuiRenderer";
import { MobileTouchControls } from "./MobileTouchControls";

const controls = [
  { name: "forward", keys: ["KeyW", "ArrowUp"] },
  { name: "backward", keys: ["KeyS", "ArrowDown"] },
  { name: "left", keys: ["KeyA", "ArrowLeft"] },
  { name: "right", keys: ["KeyD", "ArrowRight"] },
  { name: "jump", keys: ["Space"] },
  { name: "sprint", keys: ["ShiftLeft", "ShiftRight"] }
];

export function PlayMode() {
  return (
    <div className="w-full h-full relative">
      <KeyboardControls map={controls}>
        <Canvas
          shadows
          camera={{
            position: [0, 5, 10],
            fov: 75,
            near: 0.1,
            far: 1000
          }}
          gl={{
            antialias: true,
            powerPreference: "default"
          }}
        >
          <color attach="background" args={["#87CEEB"]} />
          <fog attach="fog" args={["#87CEEB", 50, 200]} />
          <Suspense fallback={null}>
            <PlayScene />
          </Suspense>
        </Canvas>
        <MobileTouchControls />
        <PlayerGuiRenderer />
        <PlayHUD />
      </KeyboardControls>
    </div>
  );
}
