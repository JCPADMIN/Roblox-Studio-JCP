import { useStudio } from "@/lib/stores/useStudio";
import { Code, Trash2 } from "lucide-react";

export function LuaScriptEditor() {
  const { objects, selectedObjectId, updateObject } = useStudio();
  
  const selectedObject = objects.find((obj) => obj.id === selectedObjectId);
  
  if (!selectedObject) return null;
  
  const handleScriptChange = (script: string) => {
    updateObject(selectedObject.id, { script });
  };
  
  const clearScript = () => {
    updateObject(selectedObject.id, { script: "" });
  };
  
  return (
    <div className="space-y-3 border-t border-slate-700 pt-4">
      <div className="flex items-center gap-2 mb-2">
        <Code className="w-4 h-4" />
        <h3 className="text-sm font-semibold text-slate-300">Lua Script</h3>
      </div>
      
      <textarea
        value={selectedObject.script || ""}
        onChange={(e) => handleScriptChange(e.target.value)}
        placeholder="-- Lua script for this object&#10;-- Available: object.position, object.velocity&#10;-- Example:&#10;-- function onUpdate(dt)&#10;--   object.position.y = object.position.y + 1 * dt&#10;-- end"
        className="w-full h-32 px-3 py-2 bg-slate-900 border border-slate-600 rounded-lg text-white text-xs font-mono focus:outline-none focus:border-blue-500 resize-none"
      />
      
      <button
        onClick={clearScript}
        disabled={!selectedObject.script}
        className="w-full flex items-center justify-center gap-2 px-3 py-2 bg-red-900/20 hover:bg-red-900/40 text-red-300 rounded-lg text-sm transition disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <Trash2 className="w-4 h-4" />
        Clear Script
      </button>
    </div>
  );
}
