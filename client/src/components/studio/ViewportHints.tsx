import { useStudio } from "@/lib/stores/useStudio";

export function ViewportHints() {
  const { currentTool, uiVisibility } = useStudio();

  const getToolHint = () => {
    const hints: Record<string, string> = {
      select: "Click to select objects • Right-click to deselect",
      move: "Drag red arrow to move • Use Gizmo arrows for precision",
      rotate: "Drag colored arc to rotate • Hold for smooth rotation",
      scale: "Drag corner handle to scale • Ctrl for proportional scaling",
      add: "Click on grid to place object • Right-click to cancel"
    };
    return hints[currentTool] || hints.select;
  };

  const getToolColor = () => {
    const colors: Record<string, string> = {
      select: "text-cyan-400",
      move: "text-red-400",
      rotate: "text-yellow-400",
      scale: "text-green-400",
      add: "text-blue-400"
    };
    return colors[currentTool] || "text-cyan-400";
  };

  return (
    <div className="absolute inset-0 pointer-events-none">
      {/* Top Left: Controls Info */}
      {uiVisibility.cameraInstructions && (
      <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-sm px-4 py-3 rounded-lg text-white/80 text-sm font-mono space-y-1 border border-slate-600/50">
        <div className="text-slate-300 font-bold mb-2">🎮 Camera Controls (Roblox Style)</div>
        <div><span className="text-cyan-400">Right-click</span> + Drag: Rotate view</div>
        <div><span className="text-cyan-400">Middle-click</span> + Drag: Pan camera</div>
        <div><span className="text-cyan-400">Scroll</span>: Zoom in/out</div>
        <div><span className="text-yellow-400">F</span>: Frame selected object</div>
        {uiVisibility.toolShortcuts && (
        <div className="mt-2 pt-2 border-t border-slate-600">
          <div className="text-slate-300 font-bold text-xs mb-1">⌨️ Tools</div>
          <div><span className="text-green-400">V</span> = Select | <span className="text-green-400">G</span> = Move</div>
          <div><span className="text-green-400">R</span> = Rotate | <span className="text-green-400">S</span> = Scale</div>
          <div><span className="text-green-400">A</span> = Add | <span className="text-green-400">Q</span> = Rotate (alt)</div>
        </div>
        )}
      </div>
      )}

      {/* Center Top: Current Tool */}
      {uiVisibility.currentToolUI && (
      <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-black/70 backdrop-blur-sm px-4 py-2 rounded-lg border border-slate-600/50">
        <div className="text-xs text-slate-400">Current Tool</div>
        <div className={`${getToolColor()} font-bold text-sm uppercase tracking-wider`}>
          {currentTool}
        </div>
        <div className="text-xs text-slate-400 mt-1 text-center">{getToolHint()}</div>
      </div>
      )}

      {/* Bottom Right: Tips */}
      {uiVisibility.quickTips && (
      <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-sm px-4 py-2 rounded-lg text-white/60 text-xs space-y-1 border border-slate-600/50">
        <div className="text-slate-300 font-bold mb-1">Quick Tips</div>
        <div>Ctrl+C/V/D: Copy/Paste/Duplicate</div>
        <div>Delete: Remove selected</div>
        <div>Ctrl+S: Save world</div>
        <div>Right-click: Context menu</div>
      </div>
      )}

      {/* Top Right: Stats */}
      <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm px-4 py-2 rounded-lg text-white/60 text-xs font-mono space-y-0.5 border border-slate-600/50">
        <div>Studio Editor</div>
        <div className="text-slate-500">Ready to build</div>
      </div>
    </div>
  );
}
