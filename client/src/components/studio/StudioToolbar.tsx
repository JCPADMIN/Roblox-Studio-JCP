import { useStudio } from "@/lib/stores/useStudio";
import { useWorldStorage } from "@/lib/stores/useWorldStorage";
import {
  Home,
  Play,
  Save,
  MousePointer,
  Move,
  RotateCcw,
  Maximize,
  Plus,
  Trash2,
  Copy,
  FileText,
  Grid3X3,
  Gamepad2
} from "lucide-react";
import { useState } from "react";

export function StudioToolbar() {
  const {
    setMode,
    currentTool,
    setTool,
    selectedObjectId,
    deleteObject,
    duplicateObject,
    getCurrentWorld,
    gridSnap,
    setGridSnap
  } = useStudio();
  const { saveWorld } = useWorldStorage();
  const [worldName, setWorldName] = useState("Untitled World");
  const [showSaveDialog, setShowSaveDialog] = useState(false);
  
  const handleSave = () => {
    const world = getCurrentWorld();
    world.name = worldName;
    saveWorld(world);
    setShowSaveDialog(false);
  };
  
  const handlePlay = () => {
    setMode("play");
  };
  
  const tools = [
    { id: "select", icon: MousePointer, label: "Select (V)" },
    { id: "move", icon: Move, label: "Move (G)" },
    { id: "rotate", icon: RotateCcw, label: "Rotate (R)" },
    { id: "scale", icon: Maximize, label: "Scale (S)" },
    { id: "add", icon: Plus, label: "Add Object (A)" }
  ];
  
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
        
        {selectedObjectId && selectedObjectId !== "baseplate" && (
          <>
            <div className="h-6 w-px bg-slate-600" />
            
            <button
              onClick={() => duplicateObject(selectedObjectId)}
              className="p-2 rounded-md text-slate-400 hover:bg-slate-700 hover:text-white transition"
              title="Duplicate (Ctrl+D)"
            >
              <Copy className="w-5 h-5" />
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
      </div>
      
      <div className="flex items-center gap-3">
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
    </div>
  );
}
