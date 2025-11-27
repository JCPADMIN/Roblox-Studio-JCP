import { useStudio } from "@/lib/stores/useStudio";
import { ChevronRight, ChevronDown, Box, Circle, Package, Eye, Code, LayoutGrid, Database, Trash2, Copy, Clipboard, Edit2 } from "lucide-react";
import { useState } from "react";
import { ServerScriptPanel, PlayerGuiPanel, ReplicatedStoragePanel } from "./ServicePanels";

export function Explorer() {
  const { objects, selectedObjectId, selectObject, selectedServiceTab, setSelectedServiceTab, deleteObject, copyObject, duplicateObject } = useStudio();
  const [expanded, setExpanded] = useState<Set<string>>(new Set(["workspace", "services"]));
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number; objId: string } | null>(null);
  const [renameMode, setRenameMode] = useState<string | null>(null);
  const [renameValue, setRenameValue] = useState("");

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
                  onContextMenu={(e) => {
                    e.preventDefault();
                    setContextMenu({ x: e.clientX, y: e.clientY, objId: obj.id });
                  }}
                  onClick={() => selectObject(obj.id)}
                  className={`flex items-center gap-2 px-2 py-1.5 rounded cursor-pointer transition relative ${
                    selectedObjectId === obj.id
                      ? "bg-blue-600 text-white"
                      : "text-slate-400 hover:bg-slate-700/50 hover:text-slate-200"
                  }`}
                >
                  {getIcon(obj.type)}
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
                      className="flex-1 bg-slate-700 border border-blue-500 rounded px-2 py-1 text-sm text-white"
                    />
                  ) : (
                    <span className="text-sm flex-1 truncate">{obj.name}</span>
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
