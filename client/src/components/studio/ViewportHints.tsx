export function ViewportHints() {
  return (
    <div className="absolute inset-0 pointer-events-none">
      {/* Top Left: Controls Info */}
      <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-sm px-4 py-3 rounded-lg text-white/80 text-sm font-mono space-y-1 border border-slate-600/50">
        <div className="text-slate-300 font-bold mb-2">Editor Controls</div>
        <div><span className="text-cyan-400">Right-click</span> + Drag: Rotate</div>
        <div><span className="text-cyan-400">Middle-click</span> + Drag: Pan</div>
        <div><span className="text-cyan-400">Scroll</span>: Zoom</div>
        <div className="mt-2 pt-2 border-t border-slate-600">
          <div className="text-slate-400 text-xs">Free Camera Mode:</div>
          <div><span className="text-green-400">W/A/S/D</span>: Move</div>
          <div><span className="text-green-400">Space/Shift</span>: Up/Down</div>
        </div>
      </div>

      {/* Bottom Right: Tips */}
      <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-sm px-4 py-2 rounded-lg text-white/60 text-xs space-y-1 border border-slate-600/50">
        <div>💡 <span className="text-slate-300">Double-click</span> objects to focus</div>
        <div>💡 <span className="text-slate-300">Q/W/E/R</span> to switch tools</div>
        <div>💡 <span className="text-slate-300">Ctrl+S</span> to save your world</div>
      </div>

      {/* Top Right: Stats */}
      <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm px-4 py-2 rounded-lg text-white/60 text-xs font-mono space-y-0.5 border border-slate-600/50">
        <div>FPS: 60</div>
        <div>Resolution: 1920x1080</div>
      </div>
    </div>
  );
}
