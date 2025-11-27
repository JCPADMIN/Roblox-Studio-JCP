import { useStudio, WorldObject } from "@/lib/stores/useStudio";
import { ChevronRight, ChevronDown, Box, Circle, Package, Eye, EyeOff, Code, LayoutGrid, Database, Trash2, Copy, Clipboard, Edit2, Plus } from "lucide-react";
import { useState } from "react";
import { ServerScriptPanel, PlayerGuiPanel, ReplicatedStoragePanel } from "./ServicePanels";

export function Explorer() {
  const { objects, selectedObjectId, selectObject, selectedServiceTab, setSelectedServiceTab, deleteObject, copyObject, duplicateObject, addObject, addServerScript, addGuiElement, addReplicatedData, updateObject } = useStudio();
  const [expanded, setExpanded] = useState<Set<string>>(new Set(["workspace", "services"]));
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number; objId: string } | null>(null);
  const [renameMode, setRenameMode] = useState<string | null>(null);
  const [renameValue, setRenameValue] = useState("");
  const [hoveredObjId, setHoveredObjId] = useState<string | null>(null);
  const [addMenu, setAddMenu] = useState<{ service: string; x: number; y: number } | null>(null);

  const getIcon = (type: string) => {
    switch (type) {
      case "cube":
      case "platform":
      case "wedge":
      case "ramp":
      case "stairs":
      case "arch":
      case "seat":
      case "driverSeat":
      case "door":
      case "engine":
        return <Box className="w-3.5 h-3.5 flex-shrink-0 text-amber-400" />;
      case "sphere":
      case "cone":
      case "spawn":
      case "wheel":
        return <Circle className="w-3.5 h-3.5 flex-shrink-0 text-cyan-400" />;
      case "cylinder":
      case "torus":
        return <Package className="w-3.5 h-3.5 flex-shrink-0 text-orange-400" />;
      case "model":
        return <Package className="w-3.5 h-3.5 flex-shrink-0 text-purple-400" />;
      case "folder":
        return <LayoutGrid className="w-3.5 h-3.5 flex-shrink-0 text-blue-400" />;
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
      spawn: "SpawnLocation",
      seat: "Seat",
      driverSeat: "DriverSeat",
      wheel: "Wheel",
      engine: "Engine",
      door: "Door",
      model: "Model",
      folder: "Folder"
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
            className="flex items-center gap-2 px-2 py-1.5 rounded cursor-pointer hover:bg-slate-700/50 transition group"
          >
            {expanded.has("workspace") ? (
              <ChevronDown className="w-3.5 h-3.5 text-slate-500 flex-shrink-0" />
            ) : (
              <ChevronRight className="w-3.5 h-3.5 text-slate-500 flex-shrink-0" />
            )}
            <Box className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
            <span className="text-sm text-slate-200 font-semibold">Workspace</span>
            <span className="text-xs text-slate-500 ml-auto">{objects.length}</span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setAddMenu({ service: "workspace", x: e.clientX, y: e.clientY });
              }}
              className="ml-1 opacity-0 group-hover:opacity-100 transition text-slate-400 hover:text-slate-200"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>

          {expanded.has("workspace") && (
            <div className="ml-3 space-y-0.5">
              {objects.map((obj) => (
                <div key={obj.id}>
                  <div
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
                    
                    {/* Plus button on hover - Roblox style */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setAddMenu({ service: `object_${obj.id}`, x: e.clientX, y: e.clientY });
                      }}
                      className="ml-auto opacity-0 group-hover:opacity-100 transition text-slate-400 hover:text-slate-200 flex-shrink-0"
                      title="Add child or script"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  
                  {/* Script under object */}
                  {obj.script && (
                    <div className="ml-6 py-1 px-2 rounded text-xs flex items-center gap-2 text-blue-300 hover:bg-slate-700/30 group">
                      <Code className="w-3 h-3" />
                      <span>Script</span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setAddMenu({ service: `script_${obj.id}`, x: e.clientX, y: e.clientY });
                        }}
                        className="ml-auto opacity-0 group-hover:opacity-100 transition text-slate-400 hover:text-slate-200"
                        title="Edit or delete script"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {addMenu && (
            <div
              className="fixed bg-slate-800 border border-slate-600 rounded-lg shadow-lg z-50 overflow-y-auto"
              style={{ top: `${addMenu.y}px`, left: `${addMenu.x}px`, maxHeight: '400px', maxWidth: '200px' }}
              onMouseLeave={() => setAddMenu(null)}
            >
              {(addMenu.service === "workspace" || addMenu.service.startsWith("object_")) && (
                <>
                  {addMenu.service.startsWith("object_") && (
                    <>
                      <button
                        onClick={() => {
                          const objId = addMenu.service.replace("object_", "");
                          const obj = objects.find(o => o.id === objId);
                          if (obj && !obj.script) {
                            updateObject(objId, { script: `-- Script for ${obj.name}\nprint('Hello from ' .. script.Parent.Name)` });
                          }
                          setAddMenu(null);
                        }}
                        className="w-full px-3 py-2 text-left text-sm text-slate-300 hover:bg-slate-700 flex items-center gap-2"
                      >
                        <Code className="w-3 h-3" /> Script
                      </button>
                      <div className="border-t border-slate-600" />
                    </>
                  )}
                  <button onClick={() => { addObject("cube"); setAddMenu(null); }} className="w-full px-3 py-2 text-left text-sm text-slate-300 hover:bg-slate-700 flex items-center gap-2">
                    <Box className="w-3 h-3" /> Cube
                  </button>
                  <button onClick={() => { addObject("sphere"); setAddMenu(null); }} className="w-full px-3 py-2 text-left text-sm text-slate-300 hover:bg-slate-700 flex items-center gap-2">
                    <Circle className="w-3 h-3" /> Sphere
                  </button>
                  <button onClick={() => { addObject("cylinder"); setAddMenu(null); }} className="w-full px-3 py-2 text-left text-sm text-slate-300 hover:bg-slate-700 flex items-center gap-2">
                    <Package className="w-3 h-3" /> Cylinder
                  </button>
                  <button onClick={() => { addObject("platform"); setAddMenu(null); }} className="w-full px-3 py-2 text-left text-sm text-slate-300 hover:bg-slate-700 flex items-center gap-2">
                    <Box className="w-3 h-3" /> Platform
                  </button>
                  <div className="border-t border-slate-600" />
                  <button onClick={() => { addObject("wedge"); setAddMenu(null); }} className="w-full px-3 py-2 text-left text-sm text-slate-300 hover:bg-slate-700 flex items-center gap-2">
                    <Box className="w-3 h-3" /> Wedge
                  </button>
                  <button onClick={() => { addObject("ramp"); setAddMenu(null); }} className="w-full px-3 py-2 text-left text-sm text-slate-300 hover:bg-slate-700 flex items-center gap-2">
                    <Box className="w-3 h-3" /> Ramp
                  </button>
                  <button onClick={() => { addObject("stairs"); setAddMenu(null); }} className="w-full px-3 py-2 text-left text-sm text-slate-300 hover:bg-slate-700 flex items-center gap-2">
                    <Box className="w-3 h-3" /> Stairs
                  </button>
                  <button onClick={() => { addObject("cone"); setAddMenu(null); }} className="w-full px-3 py-2 text-left text-sm text-slate-300 hover:bg-slate-700 flex items-center gap-2">
                    <Circle className="w-3 h-3" /> Cone
                  </button>
                  <button onClick={() => { addObject("torus"); setAddMenu(null); }} className="w-full px-3 py-2 text-left text-sm text-slate-300 hover:bg-slate-700 flex items-center gap-2">
                    <Package className="w-3 h-3" /> Torus
                  </button>
                  <button onClick={() => { addObject("arch"); setAddMenu(null); }} className="w-full px-3 py-2 text-left text-sm text-slate-300 hover:bg-slate-700 flex items-center gap-2">
                    <Box className="w-3 h-3" /> Arch
                  </button>
                  <button onClick={() => { addObject("spawn"); setAddMenu(null); }} className="w-full px-3 py-2 text-left text-sm text-slate-300 hover:bg-slate-700 flex items-center gap-2">
                    <Circle className="w-3 h-3" /> SpawnLocation
                  </button>
                  <div className="border-t border-slate-600" />
                  <button onClick={() => { addObject("driverSeat"); setAddMenu(null); }} className="w-full px-3 py-2 text-left text-sm text-slate-300 hover:bg-slate-700 flex items-center gap-2">
                    <Box className="w-3 h-3" /> Driver Seat
                  </button>
                  <button onClick={() => { addObject("seat"); setAddMenu(null); }} className="w-full px-3 py-2 text-left text-sm text-slate-300 hover:bg-slate-700 flex items-center gap-2">
                    <Box className="w-3 h-3" /> Seat
                  </button>
                  <button onClick={() => { addObject("wheel"); setAddMenu(null); }} className="w-full px-3 py-2 text-left text-sm text-slate-300 hover:bg-slate-700 flex items-center gap-2">
                    <Circle className="w-3 h-3" /> Wheel
                  </button>
                  <button onClick={() => { addObject("engine"); setAddMenu(null); }} className="w-full px-3 py-2 text-left text-sm text-slate-300 hover:bg-slate-700 flex items-center gap-2">
                    <Box className="w-3 h-3" /> Engine
                  </button>
                  <button onClick={() => { addObject("door"); setAddMenu(null); }} className="w-full px-3 py-2 text-left text-sm text-slate-300 hover:bg-slate-700 flex items-center gap-2">
                    <Box className="w-3 h-3" /> Door
                  </button>
                </>
              )}
              {addMenu.service === "serverScripts" && (
                <>
                  <button
                    onClick={() => {
                      addServerScript(`Script ${Date.now()}`, "-- Server Script\nprint('Hello from server!')");
                      setAddMenu(null);
                    }}
                    className="w-full px-3 py-2 text-left text-sm text-slate-300 hover:bg-slate-700 flex items-center gap-2"
                  >
                    <Code className="w-3 h-3" /> Script
                  </button>
                  <button
                    onClick={() => {
                      addServerScript(`LocalScript ${Date.now()}`, "-- Local Script\nprint('Hello from client!')");
                      setAddMenu(null);
                    }}
                    className="w-full px-3 py-2 text-left text-sm text-slate-300 hover:bg-slate-700 flex items-center gap-2"
                  >
                    <Code className="w-3 h-3" /> LocalScript
                  </button>
                  <button
                    onClick={() => {
                      addServerScript(`Module ${Date.now()}`, "-- Module\nlocal module = {}\nreturn module");
                      setAddMenu(null);
                    }}
                    className="w-full px-3 py-2 text-left text-sm text-slate-300 hover:bg-slate-700 flex items-center gap-2"
                  >
                    <Package className="w-3 h-3" /> ModuleScript
                  </button>
                </>
              )}
              {addMenu.service === "playerGui" && (
                <>
                  <button
                    onClick={() => {
                      addGuiElement({ name: `TextLabel_${Date.now()}`, type: "TextLabel", position: [0, 0], size: [200, 50], properties: { text: "Label", font: "Arial", fontSize: 14, textColor: "#ffffff", backgroundColor: "#333333" } });
                      setAddMenu(null);
                    }}
                    className="w-full px-3 py-2 text-left text-sm text-slate-300 hover:bg-slate-700 flex items-center gap-2"
                  >
                    <LayoutGrid className="w-3 h-3" /> TextLabel
                  </button>
                  <button
                    onClick={() => {
                      addGuiElement({ name: `TextButton_${Date.now()}`, type: "TextButton", position: [0, 0], size: [100, 40], properties: { text: "Button", font: "Arial", fontSize: 14, textColor: "#ffffff", backgroundColor: "#0066ff" } });
                      setAddMenu(null);
                    }}
                    className="w-full px-3 py-2 text-left text-sm text-slate-300 hover:bg-slate-700 flex items-center gap-2"
                  >
                    <LayoutGrid className="w-3 h-3" /> TextButton
                  </button>
                  <button
                    onClick={() => {
                      addGuiElement({ name: `Frame_${Date.now()}`, type: "Frame", position: [0, 0], size: [300, 300], properties: { backgroundColor: "#1e1e1e", borderSize: 1, borderColor: "#666666" } });
                      setAddMenu(null);
                    }}
                    className="w-full px-3 py-2 text-left text-sm text-slate-300 hover:bg-slate-700 flex items-center gap-2"
                  >
                    <LayoutGrid className="w-3 h-3" /> Frame
                  </button>
                  <button
                    onClick={() => {
                      addGuiElement({ name: `ImageLabel_${Date.now()}`, type: "ImageLabel", position: [0, 0], size: [100, 100], properties: { image: "", backgroundColor: "#222222" } });
                      setAddMenu(null);
                    }}
                    className="w-full px-3 py-2 text-left text-sm text-slate-300 hover:bg-slate-700 flex items-center gap-2"
                  >
                    <LayoutGrid className="w-3 h-3" /> ImageLabel
                  </button>
                </>
              )}
              {addMenu.service === "replicatedStorage" && (
                <>
                  <button
                    onClick={() => {
                      addReplicatedData(`RemoteEvent_${Date.now()}`, { eventType: "FireClient", enabled: true });
                      setAddMenu(null);
                    }}
                    className="w-full px-3 py-2 text-left text-sm text-slate-300 hover:bg-slate-700 flex items-center gap-2"
                  >
                    <Code className="w-3 h-3" /> RemoteEvent
                  </button>
                  <button
                    onClick={() => {
                      addReplicatedData(`RemoteFunction_${Date.now()}`, { functionType: "Invoke", enabled: true });
                      setAddMenu(null);
                    }}
                    className="w-full px-3 py-2 text-left text-sm text-slate-300 hover:bg-slate-700 flex items-center gap-2"
                  >
                    <Code className="w-3 h-3" /> RemoteFunction
                  </button>
                  <button
                    onClick={() => {
                      addReplicatedData(`ModuleScript_${Date.now()}`, { code: "local module = {}\nreturn module" });
                      setAddMenu(null);
                    }}
                    className="w-full px-3 py-2 text-left text-sm text-slate-300 hover:bg-slate-700 flex items-center gap-2"
                  >
                    <Package className="w-3 h-3" /> ModuleScript
                  </button>
                  <button
                    onClick={() => {
                      addReplicatedData(`Asset_${Date.now()}`, { assetType: "Model", url: "" });
                      setAddMenu(null);
                    }}
                    className="w-full px-3 py-2 text-left text-sm text-slate-300 hover:bg-slate-700 flex items-center gap-2"
                  >
                    <Box className="w-3 h-3" /> Asset
                  </button>
                </>
              )}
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
              <div className="flex items-center group">
                <button
                  onClick={() => setSelectedServiceTab(selectedServiceTab === "serverScripts" ? null : "serverScripts")}
                  className={`flex-1 flex items-center gap-2 px-2 py-1.5 rounded cursor-pointer transition text-left text-xs ${
                    selectedServiceTab === "serverScripts"
                      ? "bg-blue-600/80 text-white"
                      : "text-slate-400 hover:bg-slate-700/40 hover:text-slate-200"
                  }`}
                >
                  <Code className="w-3.5 h-3.5 flex-shrink-0" />
                  <span className="truncate">ServerScriptService</span>
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setAddMenu({ service: "serverScripts", x: e.clientX, y: e.clientY });
                  }}
                  className="opacity-0 group-hover:opacity-100 transition text-slate-400 hover:text-slate-200 p-1"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* PlayerGui */}
              <div className="flex items-center group">
                <button
                  onClick={() => setSelectedServiceTab(selectedServiceTab === "playerGui" ? null : "playerGui")}
                  className={`flex-1 flex items-center gap-2 px-2 py-1.5 rounded cursor-pointer transition text-left text-xs ${
                    selectedServiceTab === "playerGui"
                      ? "bg-green-600/80 text-white"
                      : "text-slate-400 hover:bg-slate-700/40 hover:text-slate-200"
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5 flex-shrink-0" />
                  <span className="truncate">PlayerGui</span>
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setAddMenu({ service: "playerGui", x: e.clientX, y: e.clientY });
                  }}
                  className="opacity-0 group-hover:opacity-100 transition text-slate-400 hover:text-slate-200 p-1"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* ReplicatedStorage */}
              <div className="flex items-center group">
                <button
                  onClick={() => setSelectedServiceTab(selectedServiceTab === "replicatedStorage" ? null : "replicatedStorage")}
                  className={`flex-1 flex items-center gap-2 px-2 py-1.5 rounded cursor-pointer transition text-left text-xs ${
                    selectedServiceTab === "replicatedStorage"
                      ? "bg-indigo-600/80 text-white"
                      : "text-slate-400 hover:bg-slate-700/40 hover:text-slate-200"
                  }`}
                >
                  <Database className="w-3.5 h-3.5 flex-shrink-0" />
                  <span className="truncate">ReplicatedStorage</span>
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setAddMenu({ service: "replicatedStorage", x: e.clientX, y: e.clientY });
                  }}
                  className="opacity-0 group-hover:opacity-100 transition text-slate-400 hover:text-slate-200 p-1"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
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
