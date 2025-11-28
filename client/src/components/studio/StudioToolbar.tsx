import { useStudio } from "@/lib/stores/useStudio";
import { Play, Pause, MousePointer, Move, RotateCcw, Maximize2, Copy, Trash2, ChevronDown, Grid3X3, Lightbulb, Settings } from "lucide-react";
import { useState } from "react";

interface StudioToolbarProps {
  onLightingClick?: () => void;
}

export function StudioToolbar({ onLightingClick }: StudioToolbarProps) {
  const { addObject, setMode, setTool, currentTool, selectedObjectId, deleteObject, copyObject, pasteObject, clipboard } = useStudio();
  const [showInsertMenu, setShowInsertMenu] = useState(false);

  const handleToolClick = (tool: string) => {
    setTool(tool as any);
    console.log("Tool changed to:", tool);
  };

  const handleInsertShape = (type: string) => {
    console.log("Adding object:", type);
    addObject(type as any);
    setShowInsertMenu(false);
  };

  const handlePlay = () => {
    console.log("Switching to play mode");
    setMode("play");
  };

  const tools = [
    { id: "select", icon: MousePointer, label: "Select", key: "V" },
    { id: "move", icon: Move, label: "Move", key: "G" },
    { id: "rotate", icon: RotateCcw, label: "Rotate", key: "R" },
    { id: "scale", icon: Maximize2, label: "Scale", key: "S" },
  ];

  return (
    <div className="h-14 bg-gray-900 border-b border-gray-700 flex items-center px-2 gap-1">
      {/* Tool buttons */}
      <div className="flex items-center gap-1 border-r border-gray-700 pr-2">
        {tools.map((tool) => {
          const Icon = tool.icon;
          return (
            <button
              key={tool.id}
              onClick={() => handleToolClick(tool.id)}
              title={`${tool.label} (${tool.key})`}
              className={`p-2.5 rounded transition flex items-center justify-center ${
                currentTool === tool.id
                  ? "bg-blue-600 text-white"
                  : "text-gray-400 hover:bg-gray-800 hover:text-gray-300"
              }`}
            >
              <Icon className="w-4 h-4" />
            </button>
          );
        })}
      </div>

      {/* Edit tools */}
      <div className="flex items-center gap-1 border-r border-gray-700 px-2">
        <button
          onClick={() => copyObject(selectedObjectId || "")}
          disabled={!selectedObjectId}
          title="Copy (Ctrl+C)"
          className={`p-2.5 rounded transition ${
            selectedObjectId
              ? "text-gray-400 hover:bg-gray-800 hover:text-gray-300"
              : "text-gray-600 opacity-50 cursor-not-allowed"
          }`}
        >
          <Copy className="w-4 h-4" />
        </button>
        <button
          onClick={() => pasteObject()}
          disabled={!clipboard}
          title="Paste (Ctrl+V)"
          className={`p-2.5 rounded transition ${
            clipboard
              ? "text-gray-400 hover:bg-gray-800 hover:text-gray-300"
              : "text-gray-600 opacity-50 cursor-not-allowed"
          }`}
        >
          📋
        </button>
        <button
          onClick={() => deleteObject(selectedObjectId || "")}
          disabled={!selectedObjectId}
          title="Delete"
          className={`p-2.5 rounded transition ${
            selectedObjectId
              ? "text-red-400 hover:bg-red-900/20 hover:text-red-300"
              : "text-gray-600 opacity-50 cursor-not-allowed"
          }`}
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      {/* Insert menu */}
      <div className="relative">
        <button
          onClick={() => setShowInsertMenu(!showInsertMenu)}
          className="flex items-center gap-1 px-3 py-2 text-sm text-gray-300 hover:bg-gray-800 rounded transition"
          title="Insert objects"
        >
          <Grid3X3 className="w-4 h-4" />
          Insert
          <ChevronDown className="w-3 h-3" />
        </button>

        {showInsertMenu && (
          <div className="absolute top-full left-0 mt-1 bg-gray-800 border border-gray-700 rounded shadow-lg z-50 w-48 max-h-96 overflow-y-auto">
            <div className="px-3 py-2 text-xs font-bold text-gray-400 border-b border-gray-700">Basic Parts</div>
            {[
              { type: "cube", label: "Part" },
              { type: "sphere", label: "Sphere" },
              { type: "cylinder", label: "Cylinder" },
              { type: "wedge", label: "Wedge" },
              { type: "cone", label: "Cone" },
              { type: "pyramid", label: "🔺 Pyramid" },
              { type: "torus", label: "Torus" },
              { type: "platform", label: "Platform" },
              { type: "ramp", label: "Ramp" },
            ].map((item) => (
              <button
                key={item.type}
                onClick={() => handleInsertShape(item.type)}
                className="w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 transition"
              >
                {item.label}
              </button>
            ))}
            <div className="px-3 py-2 text-xs font-bold text-gray-400 border-t border-gray-700">Vehicles</div>
            {[
              { type: "car", label: "🚗 Car" },
            ].map((item) => (
              <button
                key={item.type}
                onClick={() => handleInsertShape(item.type)}
                className="w-full text-left px-4 py-2 text-sm text-green-400 hover:bg-green-900/30 transition font-semibold"
              >
                {item.label}
              </button>
            ))}
            <div className="px-3 py-2 text-xs font-bold text-gray-400 border-t border-gray-700">Structures</div>
            {[
              { type: "stairs", label: "Stairs" },
              { type: "arch", label: "Arch" },
            ].map((item) => (
              <button
                key={item.type}
                onClick={() => handleInsertShape(item.type)}
                className="w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 transition"
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Utility buttons */}
      <div className="flex items-center gap-1 border-l border-gray-700 pl-2">
        <button 
          onClick={onLightingClick}
          className="p-2.5 text-gray-400 hover:bg-yellow-900/30 hover:text-yellow-400 rounded transition" 
          title="Lighting Controls"
        >
          <Lightbulb className="w-4 h-4" />
        </button>
        <button className="p-2.5 text-gray-400 hover:bg-gray-800 rounded transition" title="Settings">
          <Settings className="w-4 h-4" />
        </button>
      </div>

      {/* Play button */}
      <button
        onClick={handlePlay}
        className="flex items-center gap-2 px-4 py-2 ml-2 bg-green-600 hover:bg-green-700 text-white text-sm rounded font-semibold transition"
        title="Play (F5)"
      >
        <Play className="w-4 h-4 fill-current" />
        Play
      </button>
    </div>
  );
}
