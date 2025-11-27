import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { KeyboardControls } from "@react-three/drei";
import { StudioScene } from "./StudioScene";
import { StudioToolbar } from "./StudioToolbar";
import { StudioSidebar } from "./StudioSidebar";
import { PropertiesPanel } from "./PropertiesPanel";
import { Explorer } from "./Explorer";
import { AIAssistant } from "./AIAssistant";
import { MenuBar } from "./MenuBar";
import { useStudio } from "@/lib/stores/useStudio";

const controls = [
  { name: "forward", keys: ["KeyW", "ArrowUp"] },
  { name: "backward", keys: ["KeyS", "ArrowDown"] },
  { name: "left", keys: ["KeyA", "ArrowLeft"] },
  { name: "right", keys: ["KeyD", "ArrowRight"] },
  { name: "up", keys: ["KeyE"] },
  { name: "down", keys: ["KeyQ"] },
  { name: "delete", keys: ["Delete", "Backspace"] },
  { name: "duplicate", keys: ["KeyD"] },
];

export function StudioEditor() {
  const { selectedObjectId, uiVisibility } = useStudio();
  
  return (
    <div className="w-full h-full flex flex-col bg-slate-900">
      <MenuBar />
      <StudioToolbar />
      
      <div className="flex-1 flex overflow-hidden">
        {uiVisibility.explorer && <Explorer />}
        {uiVisibility.toolbox && <StudioSidebar />}
        
        <div className="flex-1 relative">
          <KeyboardControls map={controls}>
            <Canvas
              shadows
              camera={{
                position: [15, 15, 15],
                fov: 60,
                near: 0.1,
                far: 1000
              }}
              gl={{
                antialias: true,
                powerPreference: "default"
              }}
            >
              <color attach="background" args={["#1a1a2e"]} />
              <Suspense fallback={null}>
                <StudioScene />
              </Suspense>
            </Canvas>
          </KeyboardControls>
          
          <div className="absolute bottom-4 left-4 bg-black/50 backdrop-blur-sm px-3 py-2 rounded-lg text-white/70 text-sm">
            <p>Right-click + drag to rotate | Scroll to zoom | Middle-click to pan</p>
          </div>
        </div>
        
        {selectedObjectId && uiVisibility.properties && <PropertiesPanel />}
      </div>
      <AIAssistant />
    </div>
  );
}
