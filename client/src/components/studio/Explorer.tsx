import { useStudio } from "@/lib/stores/useStudio";
import { ChevronRight, ChevronDown, Box, Circle, Package, Eye, Code, LayoutGrid, Database } from "lucide-react";
import { useState } from "react";
import { ServerScriptPanel, PlayerGuiPanel, ReplicatedStoragePanel } from "./ServicePanels";

export function Explorer() {
  const { objects, selectedObjectId, selectObject, selectedServiceTab, setSelectedServiceTab } = useStudio();
  const [expanded, setExpanded] = useState<Set<string>>(new Set(["workspace", "services"]));

  const getIcon = (type: string) => {
    switch (type) {
      case "cube":
      case "platform":
      case "wedge":
      case "ramp":
      case "stairs":
      case "arch":
        return <Box className="w-4 h-4" />;
      case "sphere":
      case "cone":
      case "spawn":
        return <Circle className="w-4 h-4" />;
      case "cylinder":
      case "torus":
        return <Package className="w-4 h-4" />;
      default:
        return <Box className="w-4 h-4" />;
    }
  };

  const toggleExpanded = (id: string) => {
    const newExpanded = new Set(expanded);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpanded(newExpanded);
  };

  return (
    <div className="w-64 bg-slate-800 border-r border-slate-700 overflow-hidden flex flex-col">
      <div className="p-3 border-b border-slate-700">
        <h2 className="text-sm font-bold text-slate-300 uppercase tracking-wider">Explorer</h2>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="p-2 space-y-1">
          {/* Workspace */}
          <div
            onClick={() => toggleExpanded("workspace")}
            className="flex items-center gap-1 px-2 py-1.5 rounded cursor-pointer hover:bg-slate-700/50"
          >
            {expanded.has("workspace") ? (
              <ChevronDown className="w-4 h-4 text-slate-400" />
            ) : (
              <ChevronRight className="w-4 h-4 text-slate-400" />
            )}
            <Box className="w-4 h-4 text-slate-400" />
            <span className="text-sm text-slate-300 font-semibold">Workspace</span>
          </div>

          {expanded.has("workspace") && (
            <div className="ml-2 space-y-0.5">
              {objects.map((obj) => (
                <div
                  key={obj.id}
                  onClick={() => selectObject(obj.id)}
                  className={`flex items-center gap-2 px-2 py-1.5 rounded cursor-pointer transition ${
                    selectedObjectId === obj.id
                      ? "bg-blue-600 text-white"
                      : "text-slate-400 hover:bg-slate-700/50 hover:text-slate-200"
                  }`}
                >
                  {getIcon(obj.type)}
                  <span className="text-sm flex-1 truncate">{obj.name}</span>
                  <Eye className="w-3 h-3 opacity-0 group-hover:opacity-100" />
                </div>
              ))}
            </div>
          )}

          {/* Services */}
          <div
            onClick={() => toggleExpanded("services")}
            className="flex items-center gap-1 px-2 py-1.5 rounded cursor-pointer hover:bg-slate-700/50 mt-2"
          >
            {expanded.has("services") ? (
              <ChevronDown className="w-4 h-4 text-slate-400" />
            ) : (
              <ChevronRight className="w-4 h-4 text-slate-400" />
            )}
            <Database className="w-4 h-4 text-purple-400" />
            <span className="text-sm text-slate-300 font-semibold">Services</span>
          </div>

          {expanded.has("services") && (
            <div className="ml-2 space-y-1">
              {/* ServerScriptService */}
              <button
                onClick={() => setSelectedServiceTab(selectedServiceTab === "serverScripts" ? null : "serverScripts")}
                className={`w-full flex items-center gap-2 px-2 py-1.5 rounded cursor-pointer transition text-left ${
                  selectedServiceTab === "serverScripts"
                    ? "bg-blue-600 text-white"
                    : "text-slate-400 hover:bg-slate-700/50 hover:text-slate-200"
                }`}
              >
                <Code className="w-4 h-4 flex-shrink-0" />
                <span className="text-sm truncate">ServerScriptService</span>
              </button>

              {/* PlayerGui */}
              <button
                onClick={() => setSelectedServiceTab(selectedServiceTab === "playerGui" ? null : "playerGui")}
                className={`w-full flex items-center gap-2 px-2 py-1.5 rounded cursor-pointer transition text-left ${
                  selectedServiceTab === "playerGui"
                    ? "bg-green-600 text-white"
                    : "text-slate-400 hover:bg-slate-700/50 hover:text-slate-200"
                }`}
              >
                <LayoutGrid className="w-4 h-4 flex-shrink-0" />
                <span className="text-sm truncate">PlayerGui</span>
              </button>

              {/* ReplicatedStorage */}
              <button
                onClick={() => setSelectedServiceTab(selectedServiceTab === "replicatedStorage" ? null : "replicatedStorage")}
                className={`w-full flex items-center gap-2 px-2 py-1.5 rounded cursor-pointer transition text-left ${
                  selectedServiceTab === "replicatedStorage"
                    ? "bg-indigo-600 text-white"
                    : "text-slate-400 hover:bg-slate-700/50 hover:text-slate-200"
                }`}
              >
                <Database className="w-4 h-4 flex-shrink-0" />
                <span className="text-sm truncate">ReplicatedStorage</span>
              </button>
            </div>
          )}

          {/* Service Panel Content */}
          {selectedServiceTab && (
            <div className="mt-3 p-3 bg-slate-700/40 border border-slate-600 rounded-lg max-h-48 overflow-y-auto">
              {selectedServiceTab === "serverScripts" && <ServerScriptPanel />}
              {selectedServiceTab === "playerGui" && <PlayerGuiPanel />}
              {selectedServiceTab === "replicatedStorage" && <ReplicatedStoragePanel />}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
