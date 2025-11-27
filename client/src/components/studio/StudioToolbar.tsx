import { useStudio } from "@/lib/stores/useStudio";
import { Play, Home, AlertCircle, Pencil, Lightbulb, ChevronDown } from "lucide-react";
import { useState } from "react";

export function StudioToolbar() {
  const { addObject, setMode } = useStudio();
  const [showInsertMenu, setShowInsertMenu] = useState(false);

  const handleInsertShape = (type: string) => {
    console.log("Adding object:", type);
    addObject(type as any);
    setShowInsertMenu(false);
  };

  const handlePlay = () => {
    console.log("Switching to play mode");
    setMode("play");
  };

  return (
    <div className="h-12 bg-gray-900 border-b border-gray-700 flex items-center px-3 gap-3">
      {/* Icon buttons */}
      <button className="p-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition" title="Home">
        <Home className="w-4 h-4" />
      </button>
      <button className="p-2 text-yellow-400 hover:bg-gray-800 rounded transition" title="Anchor">
        ⚓
      </button>
      <button className="p-2 text-gray-400 hover:bg-gray-800 rounded transition" title="Edit">
        <Pencil className="w-4 h-4" />
      </button>
      <button className="p-2 text-gray-400 hover:bg-gray-800 rounded transition" title="Lighting">
        <Lightbulb className="w-4 h-4" />
      </button>

      {/* Insert dropdown */}
      <div className="relative">
        <button
          onClick={() => setShowInsertMenu(!showInsertMenu)}
          className="flex items-center gap-2 px-3 py-1 text-sm text-gray-300 hover:bg-gray-800 rounded transition"
        >
          Insert:
          <ChevronDown className="w-3 h-3" />
        </button>

        {showInsertMenu && (
          <div className="absolute top-full left-0 mt-1 bg-gray-800 border border-gray-700 rounded shadow-lg z-50 min-w-40">
            <button
              onClick={() => handleInsertShape("cube")}
              className="w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 transition"
            >
              Part
            </button>
            <button
              onClick={() => handleInsertShape("sphere")}
              className="w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 transition"
            >
              Sphere
            </button>
            <button
              onClick={() => handleInsertShape("cylinder")}
              className="w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 transition"
            >
              Cylinder
            </button>
            <button
              onClick={() => handleInsertShape("wedge")}
              className="w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 transition"
            >
              Wedge
            </button>
          </div>
        )}
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Play button */}
      <button
        onClick={handlePlay}
        className="flex items-center gap-2 px-4 py-1.5 bg-green-600 hover:bg-green-700 text-white text-sm rounded font-semibold transition"
      >
        <Play className="w-4 h-4 fill-current" />
        Play
      </button>
    </div>
  );
}
