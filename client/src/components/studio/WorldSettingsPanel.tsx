import { useStudio, SkyboxType } from "@/lib/stores/useStudio";
import { Sun, Moon, Sunrise, CloudSun, Cloud, Eye } from "lucide-react";

const skyboxOptions: { type: SkyboxType; icon: any; label: string }[] = [
  { type: "day", icon: Sun, label: "Day" },
  { type: "sunset", icon: Sunrise, label: "Sunset" },
  { type: "dawn", icon: CloudSun, label: "Dawn" },
  { type: "night", icon: Moon, label: "Night" }
];

export function WorldSettingsPanel({ onClose }: { onClose: () => void }) {
  const { worldSettings, setWorldSettings } = useStudio();
  
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-slate-800 rounded-xl p-6 w-96 max-h-[80vh] overflow-auto shadow-xl border border-slate-700">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-white">World Settings</h2>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white transition"
          >
            ×
          </button>
        </div>
        
        <div className="space-y-6">
          <div>
            <label className="text-sm text-slate-400 mb-3 block">Skybox</label>
            <div className="grid grid-cols-4 gap-2">
              {skyboxOptions.map((option) => (
                <button
                  key={option.type}
                  onClick={() => setWorldSettings({ skybox: option.type })}
                  className={`p-3 rounded-lg flex flex-col items-center gap-1 transition ${
                    worldSettings.skybox === option.type
                      ? "bg-blue-600 text-white"
                      : "bg-slate-700 text-slate-300 hover:bg-slate-600"
                  }`}
                >
                  <option.icon className="w-5 h-5" />
                  <span className="text-xs">{option.label}</span>
                </button>
              ))}
            </div>
          </div>
          
          <div>
            <label className="text-sm text-slate-400 mb-2 flex items-center justify-between">
              <span>Ambient Light</span>
              <span className="text-white">{(worldSettings.ambientIntensity * 100).toFixed(0)}%</span>
            </label>
            <input
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={worldSettings.ambientIntensity}
              onChange={(e) => setWorldSettings({ ambientIntensity: parseFloat(e.target.value) })}
              className="w-full accent-blue-500"
            />
          </div>
          
          <div>
            <label className="text-sm text-slate-400 mb-2 flex items-center justify-between">
              <span>Sun Intensity</span>
              <span className="text-white">{(worldSettings.sunIntensity * 100).toFixed(0)}%</span>
            </label>
            <input
              type="range"
              min="0"
              max="3"
              step="0.1"
              value={worldSettings.sunIntensity}
              onChange={(e) => setWorldSettings({ sunIntensity: parseFloat(e.target.value) })}
              className="w-full accent-yellow-500"
            />
          </div>
          
          <div className="flex items-center justify-between">
            <label className="text-sm text-slate-400 flex items-center gap-2">
              <Cloud className="w-4 h-4" />
              Fog
            </label>
            <button
              onClick={() => setWorldSettings({ fogEnabled: !worldSettings.fogEnabled })}
              className={`w-12 h-6 rounded-full transition ${
                worldSettings.fogEnabled ? "bg-blue-600" : "bg-slate-600"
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
            <div>
              <label className="text-sm text-slate-400 mb-2 flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <Eye className="w-4 h-4" />
                  Fog Distance
                </span>
                <span className="text-white">{worldSettings.fogDistance}m</span>
              </label>
              <input
                type="range"
                min="50"
                max="500"
                step="10"
                value={worldSettings.fogDistance}
                onChange={(e) => setWorldSettings({ fogDistance: parseInt(e.target.value) })}
                className="w-full accent-blue-500"
              />
            </div>
          )}
        </div>
        
        <div className="mt-6 pt-4 border-t border-slate-700">
          <button
            onClick={onClose}
            className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded-lg text-white transition"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
