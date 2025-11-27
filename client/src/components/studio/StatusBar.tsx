import { useStudio } from "@/lib/stores/useStudio";
import { RotateCcw } from "lucide-react";

export function StatusBar() {
  const { objects, selectedObjectId, currentTool, mode } = useStudio();
  const selectedObject = objects.find((o) => o.id === selectedObjectId);

  const getToolName = (tool: string) => {
    const names: Record<string, string> = {
      select: "Selection",
      add: "Add",
      move: "Move",
      rotate: "Rotate",
      scale: "Scale",
      draw: "Draw",
    };
    return names[tool] || tool;
  };

  return (
    <div className="h-6 bg-slate-900 border-t border-slate-700 flex items-center px-3 text-xs text-slate-400 gap-4">
      <div className="flex items-center gap-2">
        <span>Tool:</span>
        <span className="text-slate-300 font-semibold">
          {getToolName(currentTool)}
        </span>
      </div>

      <div className="w-px h-4 bg-slate-700" />

      {selectedObject && (
        <>
          <div className="flex items-center gap-2">
            <span>Selected:</span>
            <span className="text-slate-300 font-semibold">
              {selectedObject.name}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span>Position:</span>
            <span className="text-slate-300 font-mono">
              ({selectedObject.position[0].toFixed(1)},
              {selectedObject.position[1].toFixed(1)},
              {selectedObject.position[2].toFixed(1)})
            </span>
          </div>

          <div className="w-px h-4 bg-slate-700" />

          <div className="flex items-center gap-2">
            <span>Size:</span>
            <span className="text-slate-300 font-mono">
              {(selectedObject.scale[0] * 2).toFixed(1)} ×
              {(selectedObject.scale[1] * 2).toFixed(1)} ×
              {(selectedObject.scale[2] * 2).toFixed(1)}
            </span>
          </div>
        </>
      )}

      <div className="ml-auto flex items-center gap-2">
        <span className="text-slate-500">Mode:</span>
        <span className="text-slate-300 font-semibold uppercase">
          {mode === "studio" ? "Edit" : "Play"}
        </span>
      </div>

      <div className="w-px h-4 bg-slate-700" />

      <div className="text-slate-500">
        Objects: <span className="text-slate-300 font-semibold">{objects.length}</span>
      </div>
    </div>
  );
}
