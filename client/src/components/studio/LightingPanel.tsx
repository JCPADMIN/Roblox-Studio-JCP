import { useStudio } from "@/lib/stores/useStudio";
import { Sun, Moon, Zap, Eye, Palette } from "lucide-react";

export function LightingPanel({ onClose }: { onClose: () => void }) {
  const { worldSettings, setWorldSettings } = useStudio();
  
  const handleSunPositionChange = (axis: number, value: string) => {
    const numValue = parseFloat(value) || 0;
    const newPosition = [...worldSettings.sunPosition] as [number, number, number];
    newPosition[axis] = numValue;
    setWorldSettings({ sunPosition: newPosition });
  };
  
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-slate-800 rounded-xl p-6 w-96 max-h-[90vh] overflow-auto shadow-xl border border-slate-700">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Sun className="w-6 h-6 text-yellow-400" />
            <h2 className="text-xl font-bold text-white">Lighting</h2>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white transition text-2xl leading-none"
          >
            ×
          </button>
        </div>
        
        <div className="space-y-6">
          {/* Ambient Light */}
          <div className="bg-slate-700/30 p-4 rounded-lg border border-slate-600">
            <label className="text-sm text-slate-400 mb-3 flex items-center justify-between">
              <span className="flex items-center gap-2">
                <Zap className="w-4 h-4" />
                Ambient Brightness
              </span>
              <span className="text-white font-mono">{(worldSettings.ambientIntensity * 100).toFixed(0)}%</span>
            </label>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={worldSettings.ambientIntensity}
              onChange={(e) => setWorldSettings({ ambientIntensity: parseFloat(e.target.value) })}
              className="w-full accent-cyan-500 cursor-pointer"
            />
            <p className="text-xs text-slate-500 mt-2">Overall scene brightness</p>
          </div>

          {/* Sun Light */}
          <div className="bg-slate-700/30 p-4 rounded-lg border border-slate-600">
            <label className="text-sm text-slate-400 mb-3 flex items-center justify-between">
              <span className="flex items-center gap-2">
                <Sun className="w-4 h-4 text-yellow-400" />
                Sun Intensity
              </span>
              <span className="text-yellow-300 font-mono">{(worldSettings.sunIntensity * 100).toFixed(0)}%</span>
            </label>
            <input
              type="range"
              min="0"
              max="3"
              step="0.1"
              value={worldSettings.sunIntensity}
              onChange={(e) => setWorldSettings({ sunIntensity: parseFloat(e.target.value) })}
              className="w-full accent-yellow-500 cursor-pointer"
            />
            <p className="text-xs text-slate-500 mt-2">Directional sunlight strength</p>
          </div>

          {/* Sun Position */}
          <div className="bg-slate-700/30 p-4 rounded-lg border border-slate-600">
            <label className="text-sm text-slate-400 mb-3 flex items-center gap-2">
              <Palette className="w-4 h-4" />
              Sun Position
            </label>
            <div className="space-y-2">
              {["X", "Y", "Z"].map((axis, i) => (
                <div key={axis}>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-xs text-slate-500">{axis} Axis</label>
                    <span className="text-xs text-slate-400 font-mono">{worldSettings.sunPosition[i].toFixed(0)}</span>
                  </div>
                  <input
                    type="range"
                    min="-200"
                    max="200"
                    step="10"
                    value={worldSettings.sunPosition[i]}
                    onChange={(e) => handleSunPositionChange(i, e.target.value)}
                    className="w-full accent-blue-500 cursor-pointer"
                  />
                </div>
              ))}
            </div>
            <p className="text-xs text-slate-500 mt-3">Direction of sunlight rays</p>
          </div>

          {/* Fog Settings */}
          <div className="bg-slate-700/30 p-4 rounded-lg border border-slate-600">
            <div className="flex items-center justify-between mb-3">
              <label className="text-sm text-slate-400 flex items-center gap-2">
                <Eye className="w-4 h-4" />
                Fog Effect
              </label>
              <button
                onClick={() => setWorldSettings({ fogEnabled: !worldSettings.fogEnabled })}
                className={`w-12 h-6 rounded-full transition flex items-center ${
                  worldSettings.fogEnabled ? "bg-cyan-600" : "bg-slate-600"
                }`}
              >
                <div
                  className={`w-5 h-5 bg-white rounded-full transition-transform ${
                    worldSettings.fogEnabled ? "translate-x-6" : "translate-x-0.5"
                  }`}
                />
              </button>
            </div>
            
            {worldSettings.fogEnabled && (
              <div className="mt-3 pt-3 border-t border-slate-600">
                <label className="text-xs text-slate-400 mb-2 flex items-center justify-between">
                  <span>Fog Distance</span>
                  <span className="text-cyan-300 font-mono">{worldSettings.fogDistance}m</span>
                </label>
                <input
                  type="range"
                  min="50"
                  max="500"
                  step="10"
                  value={worldSettings.fogDistance}
                  onChange={(e) => setWorldSettings({ fogDistance: parseInt(e.target.value) })}
                  className="w-full accent-cyan-500 cursor-pointer"
                />
                <p className="text-xs text-slate-500 mt-2">Visibility distance before fog</p>
              </div>
            )}
          </div>

          {/* Presets */}
          <div className="bg-slate-700/30 p-4 rounded-lg border border-slate-600">
            <label className="text-sm text-slate-400 mb-3 block">Presets</label>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setWorldSettings({
                  ambientIntensity: 0.5,
                  sunIntensity: 1.5,
                  sunPosition: [100, 100, 50],
                  fogEnabled: true,
                  fogDistance: 200
                })}
                className="px-3 py-2 bg-blue-600 hover:bg-blue-500 rounded text-xs text-white transition"
              >
                ☀️ Day
              </button>
              <button
                onClick={() => setWorldSettings({
                  ambientIntensity: 0.2,
                  sunIntensity: 2,
                  sunPosition: [100, 50, 100],
                  fogEnabled: false,
                  fogDistance: 200
                })}
                className="px-3 py-2 bg-orange-600 hover:bg-orange-500 rounded text-xs text-white transition"
              >
                🌅 Sunset
              </button>
              <button
                onClick={() => setWorldSettings({
                  ambientIntensity: 0.1,
                  sunIntensity: 0.3,
                  sunPosition: [50, 30, 50],
                  fogEnabled: true,
                  fogDistance: 150
                })}
                className="px-3 py-2 bg-indigo-600 hover:bg-indigo-500 rounded text-xs text-white transition"
              >
                🌙 Night
              </button>
              <button
                onClick={() => setWorldSettings({
                  ambientIntensity: 0.6,
                  sunIntensity: 1,
                  sunPosition: [80, 80, 80],
                  fogEnabled: false,
                  fogDistance: 200
                })}
                className="px-3 py-2 bg-purple-600 hover:bg-purple-500 rounded text-xs text-white transition"
              >
                ✨ Studio
              </button>
            </div>
          </div>
        </div>
        
        <div className="mt-6 pt-4 border-t border-slate-700">
          <button
            onClick={onClose}
            className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded-lg text-white transition font-medium"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
