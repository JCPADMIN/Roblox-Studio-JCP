import { useStudio } from "@/lib/stores/useStudio";
import { ChevronRight, ChevronDown, Box, Circle, Package, Eye, EyeOff, Code, LayoutGrid, Database, Trash2, Copy, Clipboard, Edit2 } from "lucide-react";
import { useState } from "react";
import { ServerScriptPanel, PlayerGuiPanel, ReplicatedStoragePanel } from "./ServicePanels";

export function Explorer() {
  const { objects, selectedObjectId, selectObject, selectedServiceTab, setSelectedServiceTab, deleteObject, copyObject, duplicateObject } = useStudio();
  const [expanded, setExpanded] = useState<Set<string>>(new Set(["workspace", "services"]));
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number; objId: string } | null>(null);
  const [renameMode, setRenameMode] = useState<string | null>(null);
  const [renameValue, setRenameValue] = useState("");
  const [hoveredObjId, setHoveredObjId] = useState<string | null>(null);

  const getIcon = (type: string) => {
    switch (type) {
      case "cube":
      case "platform":
      case "wedge":
      case "ramp":
      case "stairs":
      case "arch":
        return <Box className="w-3.5 h-3.5 flex-shrink-0" />;
      case "sphere":
      case "cone":
      case "spawn":
        return <Circle className="w-3.5 h-3.5 flex-shrink-0" />;
      case "cylinder":
      case "torus":
        return <Package className="w-3.5 h-3.5 flex-shrink-0" />;
      default:
        return <Box className="w-3.5 h-3.5 flex-shrink-0" />;
    }
  };
  
  const getTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      cube: "Part",
      sphere: "Sphere",
      cylinder: "Cylinder",
      platform: "Part",
      wedge: "Wedge",
      cone: "Cone",
      torus: "Torus",
      ramp: "Ramp",
      stairs: "Stairs",
      arch: "Arch",
      spawn: "SpawnLocation"
    };
    return labels[type] || type;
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
      <div className="p-3 border-b border-slate-700 bg-slate-900/50">
        <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Explorer</h2>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="p-2 space-y-1">
          {/* Workspace */}
          <div
            onClick={() => toggleExpanded("workspace")}
            className="flex items-center gap-2 px-2 py-1.5 rounded cursor-pointer hover:bg-slate-700/50 transition"
          >
            {expanded.has("workspace") ? (
              <ChevronDown className="w-3.5 h-3.5 text-slate-500 flex-shrink-0" />
            ) : (
              <ChevronRight className="w-3.5 h-3.5 text-slate-500 flex-shrink-0" />
            )}
            <Box className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
            <span className="text-sm text-slate-200 font-semibold">Workspace</span>
            <span className="text-xs text-slate-500 ml-auto">{objects.length}</span>
          </div>

          {expanded.has("workspace") && (
            <div className="ml-3 space-y-0.5">
              {objects.map((obj) => (
                <div
                  key={obj.id}
                  onContextMenu={(e) => {
                    e.preventDefault();
                    setContextMenu({ x: e.clientX, y: e.clientY, objId: obj.id });
                  }}
                  onClick={() => selectObject(obj.id)}
                  onMouseEnter={() => setHoveredObjId(obj.id)}
                  onMouseLeave={() => setHoveredObjId(null)}
                  className={`flex items-center gap-2 px-2 py-1.5 rounded cursor-pointer transition relative group ${
                    selectedObjectId === obj.id
                      ? "bg-blue-600/80 text-white"
                      : hoveredObjId === obj.id
                      ? "bg-slate-700 text-slate-100"
                      : "text-slate-400 hover:bg-slate-700/40 hover:text-slate-200"
                  }`}
                >
                  {getIcon(obj.type)}
                  
                  {/* Color square */}
                  <div
                    className="w-3 h-3 rounded-sm border border-slate-600 flex-shrink-0"
                    style={{ backgroundColor: obj.color }}
                    title={obj.color}
                  />
                  
                  {renameMode === obj.id ? (
                    <input
                      autoFocus
                      type="text"
                      value={renameValue}
                      onChange={(e) => setRenameValue(e.target.value)}
                      onBlur={() => setRenameMode(null)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          selectObject(obj.id);
                          setRenameMode(null);
                        } else if (e.key === "Escape") {
                          setRenameMode(null);
                        }
                      }}
                      className="flex-1 bg-slate-700 border border-blue-500 rounded px-2 py-0.5 text-xs text-white"
                    />
                  ) : (
                    <div className="flex-1 min-w-0">
                      <span className="text-xs truncate block">{obj.name}</span>
                      <span className="text-xs text-slate-500">{getTypeLabel(obj.type)}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {contextMenu && (
            <div
              className="fixed bg-slate-800 border border-slate-600 rounded-lg shadow-lg z-50"
              style={{ top: `${contextMenu.y}px`, left: `${contextMenu.x}px` }}
              onMouseLeave={() => setContextMenu(null)}
            >
              <button
                onClick={() => {
                  const obj = objects.find(o => o.id === contextMenu.objId);
                  if (obj) {
                    setRenameMode(contextMenu.objId);
                    setRenameValue(obj.name);
                  }
                  setContextMenu(null);
                }}
                className="w-full px-3 py-2 text-left text-sm text-slate-300 hover:bg-slate-700 flex items-center gap-2"
              >
                <Edit2 className="w-3 h-3" /> Rename
              </button>
              <button
                onClick={() => {
                  copyObject(contextMenu.objId);
                  setContextMenu(null);
                }}
                className="w-full px-3 py-2 text-left text-sm text-slate-300 hover:bg-slate-700 flex items-center gap-2"
              >
                <Copy className="w-3 h-3" /> Copy
              </button>
              <button
                onClick={() => {
                  duplicateObject(contextMenu.objId);
                  setContextMenu(null);
                }}
                className="w-full px-3 py-2 text-left text-sm text-slate-300 hover:bg-slate-700 flex items-center gap-2"
              >
                <Clipboard className="w-3 h-3" /> Duplicate
              </button>
              <div className="border-t border-slate-600" />
              <button
                onClick={() => {
                  if (contextMenu.objId !== "baseplate") {
                    deleteObject(contextMenu.objId);
                  }
                  setContextMenu(null);
                }}
                className="w-full px-3 py-2 text-left text-sm text-red-400 hover:bg-red-600/20 flex items-center gap-2"
              >
                <Trash2 className="w-3 h-3" /> Delete
              </button>
            </div>
          )}

          {/* Services Separator */}
          <div className="my-2 border-t border-slate-700/50" />
          
          {/* Services */}
          <div
            onClick={() => toggleExpanded("services")}
            className="flex items-center gap-2 px-2 py-1.5 rounded cursor-pointer hover:bg-slate-700/50 transition"
          >
            {expanded.has("services") ? (
              <ChevronDown className="w-3.5 h-3.5 text-slate-500 flex-shrink-0" />
            ) : (
              <ChevronRight className="w-3.5 h-3.5 text-slate-500 flex-shrink-0" />
            )}
            <Database className="w-3.5 h-3.5 text-purple-400 flex-shrink-0" />
            <span className="text-sm text-slate-200 font-semibold">Services</span>
          </div>

          {expanded.has("services") && (
            <div className="ml-3 space-y-1">
              {/* ServerScriptService */}
              <button
                onClick={() => setSelectedServiceTab(selectedServiceTab === "serverScripts" ? null : "serverScripts")}
                className={`w-full flex items-center gap-2 px-2 py-1.5 rounded cursor-pointer transition text-left text-xs ${
                  selectedServiceTab === "serverScripts"
                    ? "bg-blue-600/80 text-white"
                    : "text-slate-400 hover:bg-slate-700/40 hover:text-slate-200"
                }`}
              >
                <Code className="w-3.5 h-3.5 flex-shrink-0" />
                <span className="truncate">ServerScriptService</span>
              </button>

              {/* PlayerGui */}
              <button
                onClick={() => setSelectedServiceTab(selectedServiceTab === "playerGui" ? null : "playerGui")}
                className={`w-full flex items-center gap-2 px-2 py-1.5 rounded cursor-pointer transition text-left text-xs ${
                  selectedServiceTab === "playerGui"
                    ? "bg-green-600/80 text-white"
                    : "text-slate-400 hover:bg-slate-700/40 hover:text-slate-200"
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5 flex-shrink-0" />
                <span className="truncate">PlayerGui</span>
              </button>

              {/* ReplicatedStorage */}
              <button
                onClick={() => setSelectedServiceTab(selectedServiceTab === "replicatedStorage" ? null : "replicatedStorage")}
                className={`w-full flex items-center gap-2 px-2 py-1.5 rounded cursor-pointer transition text-left text-xs ${
                  selectedServiceTab === "replicatedStorage"
                    ? "bg-indigo-600/80 text-white"
                    : "text-slate-400 hover:bg-slate-700/40 hover:text-slate-200"
                }`}
              >
                <Database className="w-3.5 h-3.5 flex-shrink-0" />
                <span className="truncate">ReplicatedStorage</span>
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
