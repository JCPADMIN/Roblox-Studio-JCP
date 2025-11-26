import { useStudio } from "@/lib/stores/useStudio";
import { Code, Trash2, ChevronDown } from "lucide-react";
import { useState } from "react";

const EXAMPLE_SCRIPTS = {
  rotate: `// Spin the object
object.rotation[1] += 45 * dt;
return object;`,
  
  bounce: `// Bounce up and down
object.position[1] = 5 + math.sin(Date.now() / 1000) * 2;
return object;`,
  
  colorCycle: `// Cycle through colors
const colors = ["#ff0000", "#00ff00", "#0000ff", "#ffff00"];
const index = math.floor((Date.now() / 1000) * 2) % colors.length;
object.color = colors[index];
return object;`,
  
  grow: `// Gradually grow
const scale = 1 + math.sin(Date.now() / 1000) * 0.5;
object.scale = [scale, scale, scale];
return object;`,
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
    updateObject(selectedObject.id, { script: "" });
  };

  const insertExample = (exampleKey: keyof typeof EXAMPLE_SCRIPTS) => {
    handleScriptChange(EXAMPLE_SCRIPTS[exampleKey]);
    setShowExamples(false);
  };
  
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 mb-2">
        <Code className="w-4 h-4" />
        <h3 className="text-sm font-semibold text-slate-300">Script</h3>
      </div>
      
      <div className="text-xs text-slate-400 bg-slate-900/50 px-2 py-2 rounded border border-slate-700 space-y-1">
        <p>• Modify: object.position, object.rotation, object.scale, object.color</p>
        <p>• Time: dt (delta time in seconds), Date.now() (milliseconds)</p>
        <p>• Math: math.sin(), math.cos(), math.sqrt(), etc.</p>
      </div>
      
      <textarea
        value={selectedObject.script || ""}
        onChange={(e) => handleScriptChange(e.target.value)}
        placeholder="// Write JavaScript code using the object variable&#10;// Example:&#10;// object.position[1] += 2 * dt;&#10;// return object;"
        className="w-full h-32 px-3 py-2 bg-slate-900 border border-slate-600 rounded-lg text-white text-xs font-mono focus:outline-none focus:border-blue-500 resize-none"
      />
      
      <div className="space-y-2">
        <button
          onClick={() => setShowExamples(!showExamples)}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 bg-blue-900/20 hover:bg-blue-900/40 text-blue-300 rounded-lg text-sm transition"
        >
          <ChevronDown className={`w-4 h-4 transition ${showExamples ? 'rotate-180' : ''}`} />
          Examples
        </button>

        {showExamples && (
          <div className="space-y-1.5">
            {Object.entries(EXAMPLE_SCRIPTS).map(([key, _]) => (
              <button
                key={key}
                onClick={() => insertExample(key as keyof typeof EXAMPLE_SCRIPTS)}
                className="w-full text-left px-3 py-1.5 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded text-xs transition"
              >
                {key.charAt(0).toUpperCase() + key.slice(1)}
              </button>
            ))}
          </div>
        )}
        
        <button
          onClick={clearScript}
          disabled={!selectedObject.script}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 bg-red-900/20 hover:bg-red-900/40 text-red-300 rounded-lg text-sm transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Trash2 className="w-4 h-4" />
          Clear Script
        </button>
      </div>
    </div>
  );
}
