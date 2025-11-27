import { useStudio } from "@/lib/stores/useStudio";
import { useWorldStorage } from "@/lib/stores/useWorldStorage";
import {
  Play,
  Save,
  MousePointer,
  Move,
  RotateCcw,
  Maximize,
  Plus,
  Trash2,
  Copy,
  Grid3X3,
  Gamepad2,
  Settings,
  Share2,
  Clipboard,
  Lock,
  Unlock,
  Palette,
  Eye,
  EyeOff,
  Undo2,
  Redo2
} from "lucide-react";
import { useState, useEffect } from "react";
import { WorldSettingsPanel } from "./WorldSettingsPanel";
import { LightingPanel } from "./LightingPanel";
import { Sun } from "lucide-react";

export function StudioToolbar() {
  const {
    setMode,
    currentTool,
    setTool,
    selectedObjectId,
    deleteObject,
    duplicateObject,
    copyObject,
    pasteObject,
    clipboard,
    getCurrentWorld,
    gridSnap,
    setGridSnap,
    exportWorldAsJson,
    updateObject,
    objects
  } = useStudio();
  const { saveWorld } = useWorldStorage();
  const [worldName, setWorldName] = useState("Untitled World");
  const [showSaveDialog, setShowSaveDialog] = useState(false);
  const [showSettingsPanel, setShowSettingsPanel] = useState(false);
  const [showLightingPanel, setShowLightingPanel] = useState(false);
  const [showShareDialog, setShowShareDialog] = useState(false);
  const [shareCode, setShareCode] = useState("");
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [selectedColor, setSelectedColor] = useState("#ffffff");
  
  const selectedObject = selectedObjectId ? objects.find(o => o.id === selectedObjectId) : null;
  
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      
      if (e.key === "v" || e.key === "V") {
        if (e.ctrlKey || e.metaKey) {
          e.preventDefault();
          pasteObject();
        } else {
          setTool("select");
        }
      }
      
      if (e.key === "g" || e.key === "G") {
        setTool("move");
      }
      
      if (e.key === "r" || e.key === "R") {
        setTool("rotate");
      }
      
      if (e.key === "s" || e.key === "S") {
        if (e.ctrlKey || e.metaKey) {
          e.preventDefault();
          setShowSaveDialog(true);
        } else {
          setTool("scale");
        }
      }
      
      if (e.key === "a" || e.key === "A") {
        setTool("add");
      }
      
      if ((e.key === "Delete" || e.key === "Backspace") && selectedObjectId) {
        deleteObject(selectedObjectId);
      }
      
      if ((e.key === "d" || e.key === "D") && (e.ctrlKey || e.metaKey) && selectedObjectId) {
        e.preventDefault();
        duplicateObject(selectedObjectId);
      }
      
      if ((e.key === "c" || e.key === "C") && (e.ctrlKey || e.metaKey) && selectedObjectId) {
        e.preventDefault();
        copyObject(selectedObjectId);
      }
    };
    
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [setTool, selectedObjectId, deleteObject, duplicateObject, copyObject, pasteObject]);
  
  const handleSave = () => {
    const world = getCurrentWorld();
    world.name = worldName;
    saveWorld(world);
    setShowSaveDialog(false);
  };
  
  const handlePlay = () => {
    setMode("play");
  };

  const handleShare = () => {
    const code = exportWorldAsJson();
    setShareCode(code);
    setShowShareDialog(true);
  };

  const copyShareCode = () => {
    navigator.clipboard.writeText(shareCode);
    alert("Share code copied to clipboard!");
  };
  
  const handleShare = () => {
    const code = exportWorldAsJson();
    setShareCode(code);
    setShowShareDialog(true);
  };
  
  const copyShareCode = () => {
    navigator.clipboard.writeText(shareCode);
  };
  
  const tools = [
    { id: "select", icon: MousePointer, label: "Select (V)" },
    { id: "move", icon: Move, label: "Move (G)" },
    { id: "rotate", icon: RotateCcw, label: "Rotate (R)" },
    { id: "scale", icon: Maximize, label: "Scale (S)" },
    { id: "add", icon: Plus, label: "Add (A)" }
  ];
  
  const handleToggleAnchored = () => {
    if (selectedObject && selectedObject.id !== "baseplate") {
      updateObject(selectedObject.id, { 
        anchored: selectedObject.anchored !== undefined ? !selectedObject.anchored : false 
      });
    }
  };
  
  const handleColorChange = (color: string) => {
    if (selectedObject) {
      updateObject(selectedObject.id, { color });
      setSelectedColor(color);
    }
  };
  
  return (
    <div className="bg-slate-800 border-b border-slate-700 px-4 py-2 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <button
          onClick={() => setMode("home")}
          className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-slate-700 transition"
        >
          <div className="w-8 h-8 bg-gradient-to-br from-red-500 to-red-700 rounded-lg flex items-center justify-center">
            <Gamepad2 className="w-5 h-5 text-white" />
          </div>
        </button>
        
        <div className="h-6 w-px bg-slate-600" />
        
        <div className="flex items-center gap-1 bg-slate-900 rounded-lg p-1">
          {tools.map((tool) => (
            <button
              key={tool.id}
              onClick={() => setTool(tool.id as any)}
              className={`p-2 rounded-md transition ${
                currentTool === tool.id
                  ? "bg-blue-600 text-white"
                  : "text-slate-400 hover:bg-slate-700 hover:text-white"
              }`}
              title={tool.label}
            >
              <tool.icon className="w-5 h-5" />
            </button>
          ))}
        </div>
        
        <div className="h-6 w-px bg-slate-600" />
        
        <button
          onClick={() => setGridSnap(!gridSnap)}
          className={`p-2 rounded-md transition flex items-center gap-2 ${
            gridSnap
              ? "bg-green-600/20 text-green-400"
              : "text-slate-400 hover:bg-slate-700"
          }`}
          title="Toggle Grid Snap"
        >
          <Grid3X3 className="w-5 h-5" />
          <span className="text-sm">Grid</span>
        </button>
        
        <button
          onClick={() => setShowSettingsPanel(true)}
          className="p-2 rounded-md text-slate-400 hover:bg-slate-700 hover:text-white transition"
          title="World Settings"
        >
          <Settings className="w-5 h-5" />
        </button>
        
        <button
          onClick={() => setShowLightingPanel(true)}
          className="p-2 rounded-md text-slate-400 hover:bg-slate-700 hover:text-white transition"
          title="Lighting Settings"
        >
          <Sun className="w-5 h-5" />
        </button>
        
        {selectedObjectId && selectedObjectId !== "baseplate" && (
          <>
            <div className="h-6 w-px bg-slate-600" />
            
            <button
              onClick={() => copyObject(selectedObjectId)}
              className="p-2 rounded-md text-slate-400 hover:bg-slate-700 hover:text-white transition"
              title="Copy (Ctrl+C)"
            >
              <Copy className="w-5 h-5" />
            </button>
            
            <button
              onClick={() => duplicateObject(selectedObjectId)}
              className="p-2 rounded-md text-slate-400 hover:bg-slate-700 hover:text-white transition"
              title="Duplicate (Ctrl+D)"
            >
              <Clipboard className="w-5 h-5" />
            </button>
            
            <div className="h-6 w-px bg-slate-600" />
            
            <div className="relative">
              <button
                onClick={() => setShowColorPicker(!showColorPicker)}
                className="p-2 rounded-md text-slate-400 hover:bg-slate-700 hover:text-white transition flex items-center gap-2"
                title="Change Color"
              >
                <Palette className="w-5 h-5" />
                <div className="w-4 h-4 rounded" style={{ backgroundColor: selectedObject?.color || "#ffffff" }} />
              </button>
              
              {showColorPicker && (
                <div className="absolute top-full mt-1 left-0 bg-slate-900 border border-slate-600 rounded-lg p-3 z-10">
                  <input
                    type="color"
                    value={selectedObject?.color || "#ffffff"}
                    onChange={(e) => handleColorChange(e.target.value)}
                    className="w-20 h-10 cursor-pointer rounded"
                  />
                </div>
              )}
            </div>
            
            <button
              onClick={handleToggleAnchored}
              className={`p-2 rounded-md transition ${
                selectedObject?.anchored === false
                  ? "bg-yellow-600/20 text-yellow-400"
                  : "text-slate-400 hover:bg-slate-700 hover:text-white"
              }`}
              title={`${selectedObject?.anchored === false ? "Anchored: OFF" : "Anchored: ON"}`}
            >
              {selectedObject?.anchored === false ? <Unlock className="w-5 h-5" /> : <Lock className="w-5 h-5" />}
            </button>
            
            <button
              onClick={() => deleteObject(selectedObjectId)}
              className="p-2 rounded-md text-slate-400 hover:bg-red-600/20 hover:text-red-400 transition"
              title="Delete (Del)"
            >
              <Trash2 className="w-5 h-5" />
            </button>
          </>
        )}
        
        {clipboard && (
          <button
            onClick={pasteObject}
            className="p-2 rounded-md text-green-400 hover:bg-green-600/20 transition"
            title="Paste (Ctrl+V)"
          >
            <Clipboard className="w-5 h-5" />
          </button>
        )}
      </div>
      
      <div className="flex items-center gap-3">
        <button
          onClick={() => {
            const code = exportWorldAsJson();
            setShareCode(code);
            setShowShareDialog(true);
          }}
          className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-500 rounded-lg transition text-white"
        >
          <Share2 className="w-4 h-4" />
          Share
        </button>
        
        <button
          onClick={() => setShowSaveDialog(true)}
          className="flex items-center gap-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg transition text-white"
        >
          <Save className="w-4 h-4" />
          Save
        </button>
        
        <button
          onClick={handlePlay}
          className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-500 rounded-lg transition text-white font-medium"
        >
          <Play className="w-4 h-4" />
          Play
        </button>
      </div>
      
      {showSaveDialog && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-slate-800 rounded-xl p-6 w-96 shadow-xl border border-slate-700">
            <h2 className="text-xl font-bold text-white mb-4">Save World</h2>
            <input
              type="text"
              value={worldName}
              onChange={(e) => setWorldName(e.target.value)}
              className="w-full px-4 py-3 bg-slate-900 border border-slate-600 rounded-lg text-white mb-4 focus:outline-none focus:border-blue-500"
              placeholder="World name..."
            />
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowSaveDialog(false)}
                className="px-4 py-2 text-slate-400 hover:text-white transition"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded-lg text-white transition"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
      
      {showSettingsPanel && (
        <WorldSettingsPanel onClose={() => setShowSettingsPanel(false)} />
      )}
      
      {showLightingPanel && (
        <LightingPanel onClose={() => setShowLightingPanel(false)} />
      )}
      
      {showShareDialog && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-slate-800 rounded-xl p-6 w-[500px] shadow-xl border border-slate-700">
            <h2 className="text-xl font-bold text-white mb-4">Share World</h2>
            <p className="text-slate-400 text-sm mb-4">
              Copy this code and share it with others. They can import it in the Gallery.
            </p>
            <div className="relative">
              <textarea
                value={shareCode}
                readOnly
                className="w-full px-4 py-3 bg-slate-900 border border-slate-600 rounded-lg text-white text-xs font-mono h-32 focus:outline-none resize-none"
              />
              <button
                onClick={copyShareCode}
                className="absolute top-2 right-2 px-3 py-1 bg-blue-600 hover:bg-blue-500 rounded text-white text-sm transition"
              >
                Copy
              </button>
            </div>
            <div className="flex justify-end gap-3 mt-4">
              <button
                onClick={() => setShowShareDialog(false)}
                className="px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-white transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
