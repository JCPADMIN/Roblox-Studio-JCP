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
    <div className="h-6 bg-gray-900 border-t border-gray-700 flex items-center px-4 text-xs gap-6">
      {/* Tool */}
      <div className="flex items-center gap-2">
        <span className="text-slate-500">Tool:</span>
        <span className="text-slate-300 font-semibold">
          {getToolName(currentTool)}
        </span>
      </div>

      <div className="w-px h-3.5 bg-slate-700" />

      {/* Selection Info */}
      {selectedObject && (
        <>
          <div className="flex items-center gap-2">
            <span className="text-slate-500">Selected:</span>
            <span className="text-slate-200 font-semibold truncate max-w-xs">
              {selectedObject.name}
            </span>
          </div>

          {selectedObject.position && selectedObject.position.length === 3 && (
            <div className="flex items-center gap-2">
              <span className="text-slate-500">Pos:</span>
              <span className="text-slate-300 font-mono text-xs">
                ({selectedObject.position[0]?.toFixed(1) ?? '0'},
                {selectedObject.position[1]?.toFixed(1) ?? '0'},
                {selectedObject.position[2]?.toFixed(1) ?? '0'})
              </span>
            </div>
          )}

          {selectedObject.scale && selectedObject.scale.length === 3 && (
            <>
              <div className="w-px h-3.5 bg-slate-700" />

              <div className="flex items-center gap-2">
                <span className="text-slate-500">Size:</span>
                <span className="text-slate-300 font-mono text-xs">
                  {((selectedObject.scale[0] ?? 1) * 2).toFixed(1)} ×
                  {((selectedObject.scale[1] ?? 1) * 2).toFixed(1)} ×
                  {((selectedObject.scale[2] ?? 1) * 2).toFixed(1)}
                </span>
              </div>
            </>
          )}
        </>
      )}

      {/* Right side info */}
      <div className="ml-auto flex items-center gap-6">
        <div className="w-px h-3.5 bg-slate-700" />
        
        <div className="flex items-center gap-2">
          <span className="text-slate-500">Mode:</span>
          <span className="text-slate-300 font-semibold uppercase tracking-wider text-xs">
            {mode === "studio" ? "Edit" : "Play"}
          </span>
        </div>

        <div className="w-px h-3.5 bg-slate-700" />

        <div className="flex items-center gap-2">
          <span className="text-slate-500">Objects:</span>
          <span className="text-slate-300 font-semibold">{objects.length}</span>
        </div>
      </div>
    </div>
  );
}
