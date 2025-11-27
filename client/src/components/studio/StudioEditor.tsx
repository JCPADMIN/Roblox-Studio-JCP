import { Canvas } from "@react-three/fiber";
import { Suspense, useEffect, useState } from "react";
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
import { ViewportHints } from "./ViewportHints";
import { GuiEditorFullscreen } from "./GuiEditorFullscreen";
import { LightingSettings } from "./LightingSettings";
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
  const [isGuiEditorOpen, setIsGuiEditorOpen] = useState(false);

  useEffect(() => {
    const handleOpenGuiEditor = () => setIsGuiEditorOpen(true);
    window.addEventListener("openGuiEditor", handleOpenGuiEditor);
    return () => window.removeEventListener("openGuiEditor", handleOpenGuiEditor);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // ESC: Close GUI editor
      if (e.key === "Escape" && isGuiEditorOpen) {
        e.preventDefault();
        setIsGuiEditorOpen(false);
        return;
      }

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
  }, [selectedObjectId, clipboard, selectObject, deleteObject, duplicateObject, copyObject, pasteObject, setTool, isGuiEditorOpen]);
  
  return (
    <div className="w-full h-full flex flex-col bg-gray-950">
      {isGuiEditorOpen && <GuiEditorFullscreen onClose={() => setIsGuiEditorOpen(false)} />}
      
      {!isGuiEditorOpen && (
        <>
          <MenuBar />
          <StudioToolbar />
          
          <div className="flex-1 flex overflow-hidden flex-col">
            <div className="flex-1 flex overflow-hidden bg-gray-900">
              {uiVisibility.explorer && <Explorer />}
              
              <div className="flex-1 relative overflow-hidden flex flex-col">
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
                      powerPreference: "default",
                      alpha: true
                    }}
                  >
                    <color attach="background" args={["#0a0a0a"]} />
                    <Suspense fallback={null}>
                      <StudioScene />
                    </Suspense>
                  </Canvas>
                </KeyboardControls>
                
                <ViewportHints />
              </div>
              
              <div className="flex flex-col border-l border-gray-700 w-80">
                {uiVisibility.toolbox && (
                  <div className="flex-1 overflow-hidden flex flex-col">
                    <div className="flex-1 overflow-y-auto border-b border-gray-700">
                      <StudioSidebar />
                    </div>
                    <div className="flex-1 overflow-hidden border-t border-gray-700">
                      <LightingSettings />
                    </div>
                  </div>
                )}
                {selectedObjectId && uiVisibility.properties && <PropertiesPanel />}
              </div>
            </div>
            
            <div className="border-t border-gray-700 bg-gray-900">
              <OutputPanel />
            </div>
            <StatusBar />
          </div>
          <AIAssistant />
        </>
      )}
    </div>
  );
}
