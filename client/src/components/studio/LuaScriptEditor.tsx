import { useStudio } from "@/lib/stores/useStudio";
import { Code, Trash2, ChevronDown } from "lucide-react";
import { useState } from "react";

const LUAU_EXAMPLES = {
  rotate: `-- Rotate the object continuously
local speed = 45 -- degrees per second
object.rotation[2] = (object.rotation[2] or 0) + speed * dt
return object`,
  
  bounce: `-- Bounce up and down using sine wave
local amplitude = 2
local frequency = 1 -- cycles per second
object.position[2] = 5 + math.sin(tick() * frequency * 2 * math.pi) * amplitude
return object`,
  
  colorCycle: `-- Cycle through rainbow colors
local colors = {"#ff0000", "#ff7f00", "#ffff00", "#00ff00", "#0000ff", "#4b0082", "#9400d3"}
local index = math.floor((tick() % 7) * 1) + 1
object.color = colors[index]
return object`,
  
  grow: `-- Smoothly grow and shrink
local scale = 1 + math.sin(tick()) * 0.5
object.scale = {scale, scale, scale}
return object`,
  
  fade: `-- Fade transparency in and out
local transparency = 0.5 + math.sin(tick()) * 0.4
object.transparency = transparency
return object`,

  spin: `-- Spin on all axes
local spinSpeed = 90 -- degrees per second
object.rotation[1] = (object.rotation[1] or 0) + spinSpeed * dt
object.rotation[3] = (object.rotation[3] or 0) + spinSpeed * dt
return object`,
};

export function LuaScriptEditor() {
  const { objects, selectedObjectId, updateObject } = useStudio();
  const [showExamples, setShowExamples] = useState(false);
  
  const selectedObject = objects.find((obj) => obj.id === selectedObjectId);
  
  if (!selectedObject) return null;
  
  const handleScriptChange = (script: string) => {
    updateObject(selectedObject.id, { script });
  };
  
  const clearScript = () => {
    if (confirm("Clear this script?")) {
      updateObject(selectedObject.id, { script: "" });
    }
  };

  const insertExample = (exampleKey: keyof typeof LUAU_EXAMPLES) => {
    handleScriptChange(LUAU_EXAMPLES[exampleKey]);
    setShowExamples(false);
  };
  
  return (
    <div className="space-y-3 h-full flex flex-col">
      <div className="flex items-center gap-2 mb-2">
        <Code className="w-4 h-4 text-blue-400" />
        <h3 className="text-sm font-semibold text-gray-300">Luau Script</h3>
      </div>
      
      <div className="text-xs text-gray-400 bg-gray-700/30 px-3 py-2 rounded border border-gray-600 space-y-1">
        <p className="font-semibold text-gray-300">Available Variables:</p>
        <p>• <span className="text-blue-300">object</span> - Current object with position, rotation, scale, color</p>
        <p>• <span className="text-blue-300">dt</span> - Delta time in seconds</p>
        <p>• <span className="text-blue-300">tick()</span> - Current time in seconds</p>
        <p>• <span className="text-blue-300">math</span> - Lua math library (sin, cos, sqrt, etc.)</p>
      </div>
      
      <div className="flex-1 flex flex-col">
        <textarea
          value={selectedObject.script || ""}
          onChange={(e) => handleScriptChange(e.target.value)}
          placeholder="-- Write Luau code here&#10;-- Example:&#10;-- object.position[2] += 2 * dt&#10;-- return object"
          className="flex-1 px-3 py-2 bg-gray-900 border border-gray-600 rounded text-gray-300 text-xs font-mono focus:outline-none focus:border-blue-500 resize-none"
          spellCheck="false"
        />
      </div>
      
      <div className="space-y-2">
        <button
          onClick={() => setShowExamples(!showExamples)}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 rounded text-sm transition"
        >
          <ChevronDown className={`w-4 h-4 transition ${showExamples ? 'rotate-180' : ''}`} />
          Script Examples
        </button>

        {showExamples && (
          <div className="space-y-1.5 bg-gray-700/20 p-2 rounded border border-gray-600">
            {Object.entries(LUAU_EXAMPLES).map(([key, _]) => (
              <button
                key={key}
                onClick={() => insertExample(key as keyof typeof LUAU_EXAMPLES)}
                className="w-full text-left px-3 py-2 bg-gray-700/50 hover:bg-gray-600 text-gray-300 rounded text-xs transition"
              >
                → {key.charAt(0).toUpperCase() + key.slice(1)}
              </button>
            ))}
          </div>
        )}

        <button
          onClick={clearScript}
          disabled={!selectedObject.script}
          className={`w-full flex items-center justify-center gap-2 px-3 py-2 rounded text-sm transition ${
            selectedObject.script
              ? "bg-red-600/20 hover:bg-red-600/30 text-red-300"
              : "bg-red-600/10 text-red-400 opacity-50 cursor-not-allowed"
          }`}
        >
          <Trash2 className="w-4 h-4" />
          Clear
        </button>
      </div>
    </div>
  );
}
