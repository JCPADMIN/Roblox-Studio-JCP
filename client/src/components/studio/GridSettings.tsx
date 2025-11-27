import { useStudio } from "@/lib/stores/useStudio";
import { Grid3X3 } from "lucide-react";

export function GridSettings() {
  const { gridSnap, setGridSnap, gridSize, setGridSize } = useStudio();

  return (
    <div className="flex items-center gap-3 px-3 py-2 bg-slate-700/30 rounded border border-slate-600">
      <button
        onClick={() => setGridSnap(!gridSnap)}
        className={`flex items-center gap-2 px-3 py-1 rounded transition text-sm font-medium ${
          gridSnap
            ? "bg-green-600/30 text-green-400"
            : "bg-slate-700 text-slate-300 hover:bg-slate-600"
        }`}
      >
        <Grid3X3 className="w-4 h-4" />
        Grid Snap
      </button>

      {gridSnap && (
        <div className="flex items-center gap-2">
          <label className="text-xs text-slate-400">Size:</label>
          <select
            value={gridSize}
            onChange={(e) => setGridSize(parseFloat(e.target.value))}
            className="px-2 py-1 bg-slate-900 border border-slate-600 rounded text-xs text-white focus:outline-none focus:border-blue-500"
          >
            <option value={0.25}>0.25</option>
            <option value={0.5}>0.5</option>
            <option value={1}>1</option>
            <option value={2}>2</option>
            <option value={5}>5</option>
            <option value={10}>10</option>
          </select>
        </div>
      )}
    </div>
  );
}
