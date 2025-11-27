import { Canvas } from "@react-three/fiber";
import { Suspense, useEffect } from "react";
import { KeyboardControls } from "@react-three/drei";
import { StudioScene } from "./StudioScene";
import { StudioToolbar } from "./StudioToolbar";
import { StudioSidebar } from "./StudioSidebar";
import { PropertiesPanel } from "./PropertiesPanel";
import { Explorer } from "./Explorer";
import { AIAssistant } from "./AIAssistant";
import { MenuBar } from "./MenuBar";
import { OutputPanel } from "./OutputPanel";
import { StatusBar } from "./StatusBar";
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
  const { selectedObjectId, uiVisibility, selectObject, deleteObject, duplicateObject, copyObject, pasteObject, clipboard, setTool } = useStudio();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ctrl/Cmd + D: Duplicate
      if ((e.ctrlKey || e.metaKey) && e.key === "d" && selectedObjectId) {
        e.preventDefault();
        duplicateObject(selectedObjectId);
      }
      // Ctrl/Cmd + C: Copy
      if ((e.ctrlKey || e.metaKey) && e.key === "c" && selectedObjectId) {
        e.preventDefault();
        copyObject(selectedObjectId);
      }
      // Ctrl/Cmd + V: Paste
      if ((e.ctrlKey || e.metaKey) && e.key === "v" && clipboard) {
        e.preventDefault();
        pasteObject();
      }
      // Delete: Delete selected
      if ((e.key === "Delete" || e.key === "Backspace") && selectedObjectId && selectedObjectId !== "baseplate") {
        e.preventDefault();
        deleteObject(selectedObjectId);
        selectObject(null);
      }
      // Q: Rotate tool
      if (e.key === "q" || e.key === "Q") {
        e.preventDefault();
        setTool("rotate");
      }
      // W: Move tool
      if (e.key === "w" || e.key === "W") {
        e.preventDefault();
        setTool("move");
      }
      // E: Scale tool
      if (e.key === "e" || e.key === "E") {
        e.preventDefault();
        setTool("scale");
      }
      // R: Select tool
      if (e.key === "r" || e.key === "R") {
        e.preventDefault();
        setTool("select");
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedObjectId, clipboard, selectObject, deleteObject, duplicateObject, copyObject, pasteObject, setTool]);
  
  return (
    <div className="w-full h-full flex flex-col bg-slate-900">
      <MenuBar />
      <StudioToolbar />
      
      <div className="flex-1 flex overflow-hidden flex-col">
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
        
        <OutputPanel />
        <StatusBar />
      </div>
      <AIAssistant />
    </div>
  );
}
