import { useStudio } from "@/lib/stores/useStudio";
import { ChevronDown, ChevronRight, Box, FileJson, Users, Lightbulb, Database, Grid, User, Copy, Trash2, Edit2, Plus, Folder, Code, Zap } from "lucide-react";
import { useState, useRef, useEffect } from "react";

const SERVICES = [
  { id: "workspace", name: "Workspace", icon: Box, children: [] },
  { id: "players", name: "Players", icon: Users, children: [] },
  { id: "lighting", name: "Lighting", icon: Lightbulb, children: [] },
  { id: "replicatedstorage", name: "ReplicatedStorage", icon: Database, children: [] },
  { id: "serverscriptservice", name: "ServerScriptService", icon: FileJson, children: [] },
  { id: "startergui", name: "StarterGui", icon: Grid, children: [] },
  { id: "starterpack", name: "StarterPack", icon: Box, children: [] },
  { 
    id: "starterplayer", 
    name: "StarterPlayer", 
    icon: User, 
    children: [
      { id: "startercharacterscripts", name: "StarterCharacterScripts", icon: FileJson },
      { id: "starterplayerscripts", name: "StarterPlayerScripts", icon: FileJson },
    ]
  },
];

export function Explorer() {
  const { objects, selectedObjectId, selectObject, addObject, deleteObject, duplicateObject, copyObject, updateObject, addServerScript } = useStudio();
  const [expandedServices, setExpandedServices] = useState(new Set(["workspace", "starterplayer"]));
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number; objectId: string } | null>(null);
  const [plusMenu, setPlusMenu] = useState<{ x: number; y: number; parentId: string; parentType: string } | null>(null);
  const [renamingId, setRenamingId] = useState<string | null>(null);
  const [renameValue, setRenameValue] = useState("");
  const plusMenuRef = useRef<HTMLDivElement>(null);

  const toggleService = (id: string) => {
    const newExpanded = new Set(expandedServices);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedServices(newExpanded);
  };

  const handleContextMenu = (e: React.MouseEvent, objectId: string) => {
    e.preventDefault();
    e.stopPropagation();
    setContextMenu({ x: e.clientX, y: e.clientY, objectId });
    selectObject(objectId);
  };

  const handleRenameStart = (objectId: string, currentName: string) => {
    setRenamingId(objectId);
    setRenameValue(currentName);
    setContextMenu(null);
  };

  const handleRenameEnd = (objectId: string) => {
    if (renameValue.trim()) {
      updateObject(objectId, { name: renameValue });
    }
    setRenamingId(null);
  };

  const handleDelete = (objectId: string) => {
    if (objectId !== "baseplate") {
      deleteObject(objectId);
      selectObject(null);
    }
    setContextMenu(null);
  };

  const handleDuplicate = (objectId: string) => {
    duplicateObject(objectId);
    setContextMenu(null);
  };

  const handleCopy = (objectId: string) => {
    copyObject(objectId);
    setContextMenu(null);
  };

  const handlePlusMenu = (e: React.MouseEvent, parentId: string, parentType: string) => {
    e.stopPropagation();
    setPlusMenu({ x: e.clientX, y: e.clientY, parentId, parentType });
  };

  const handleAddItem = (itemType: string) => {
    if (!plusMenu) return;
    
    switch(itemType) {
      case "cube":
      case "sphere":
      case "cylinder":
      case "model":
      case "folder":
        addObject(itemType as any, [0, 1, 0]);
        break;
      case "script":
      case "localscript":
      case "modulescript":
      case "promptscript":
      case "remoteevent":
      case "remotefunction":
        addServerScript(itemType === "script" ? "Script" : itemType === "localscript" ? "LocalScript" : itemType === "modulescript" ? "ModuleScript" : itemType === "promptscript" ? "ProximityPrompt" : itemType === "remoteevent" ? "RemoteEvent" : "RemoteFunction", "");
        break;
      case "billboardgui":
      case "surfacegui":
        addObject(itemType as any, [0, 1, 0]);
        break;
    }
    setPlusMenu(null);
  };

  return (
    <div className="w-56 bg-gray-800 border-r border-gray-700 flex flex-col overflow-hidden" onClick={() => setContextMenu(null)}>
      {/* Header */}
      <div className="p-3 border-b border-gray-700 bg-gray-900 flex items-center justify-between">
        <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Explorer</h2>
        <button 
          onClick={() => addObject("cube")}
          className="text-gray-400 hover:text-gray-300 text-lg transition hover:bg-gray-700 w-6 h-6 flex items-center justify-center rounded"
          title="Add new object"
        >
          +
        </button>
      </div>

      {/* Services list */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-2 space-y-1">
          {SERVICES.map((service) => {
            const isExpanded = expandedServices.has(service.id);
            const serviceObjects = service.id === "workspace" ? objects : [];
            const hasChildren = service.children && service.children.length > 0;
            const totalItems = serviceObjects.length + (hasChildren ? service.children.length : 0);
            const ServiceIcon = service.icon;

            return (
              <div key={service.id}>
                {/* Service header */}
                <div
                  onClick={() => toggleService(service.id)}
                  className="flex items-center gap-2 px-2 py-1.5 rounded cursor-pointer hover:bg-gray-700 transition group"
                >
                  {totalItems > 0 ? (
                    isExpanded ? (
                      <ChevronDown className="w-3.5 h-3.5 text-gray-500 flex-shrink-0" />
                    ) : (
                      <ChevronRight className="w-3.5 h-3.5 text-gray-500 flex-shrink-0" />
                    )
                  ) : (
                    <div className="w-3.5 h-3.5" />
                  )}
                  <ServiceIcon className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
                  <span className="text-xs text-gray-300 font-medium">{service.name}</span>
                  <button
                    onClick={(e) => handlePlusMenu(e, service.id, service.id)}
                    className="ml-auto opacity-0 group-hover:opacity-100 transition text-gray-400 hover:text-white"
                    title="Add item"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Objects in workspace */}
                {isExpanded && service.id === "workspace" && (
                  <div className="pl-6 space-y-1">
                    {objects.map((obj) => (
                      <div key={obj.id}>
                        {renamingId === obj.id ? (
                          <input
                            autoFocus
                            type="text"
                            value={renameValue}
                            onChange={(e) => setRenameValue(e.target.value)}
                            onBlur={() => handleRenameEnd(obj.id)}
                            onKeyDown={(e) => {
                              if (e.key === "Enter") handleRenameEnd(obj.id);
                              if (e.key === "Escape") setRenamingId(null);
                            }}
                            className="w-full px-2 py-1 text-xs bg-blue-600 text-white border-0 rounded outline-none"
                          />
                        ) : (
                          <div
                            onContextMenu={(e) => handleContextMenu(e, obj.id)}
                            onDoubleClick={() => handleRenameStart(obj.id, obj.name)}
                            onClick={() => selectObject(obj.id)}
                            className={`flex items-center gap-2 px-2 py-1.5 rounded cursor-pointer transition group ${
                              selectedObjectId === obj.id
                                ? "bg-blue-600 text-white"
                                : "text-gray-400 hover:bg-gray-700"
                            }`}
                          >
                            <Box className="w-3 h-3 flex-shrink-0" />
                            <span className="text-xs truncate">{obj.name}</span>
                            <button
                              onClick={(e) => handlePlusMenu(e, obj.id, "object")}
                              className="ml-auto opacity-0 group-hover:opacity-100 transition text-gray-400 hover:text-white"
                              title="Add child"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {/* Children items */}
                {isExpanded && hasChildren && (
                  <div className="pl-6 space-y-1">
                    {service.children.map((child) => (
                      <div
                        key={child.id}
                        className="flex items-center gap-2 px-2 py-1.5 rounded cursor-pointer text-gray-400 hover:bg-gray-700 transition group"
                      >
                        <child.icon className="w-3 h-3 flex-shrink-0" />
                        <span className="text-xs truncate">{child.name}</span>
                        <button
                          onClick={(e) => handlePlusMenu(e, child.id, child.id)}
                          className="ml-auto opacity-0 group-hover:opacity-100 transition text-gray-400 hover:text-white"
                          title="Add item"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Context Menu */}
      {contextMenu && (
        <div
          className="fixed bg-gray-800 border border-gray-700 rounded shadow-lg z-50 min-w-40"
          style={{ top: contextMenu.y, left: contextMenu.x }}
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={() => handleRenameStart(contextMenu.objectId, objects.find(o => o.id === contextMenu.objectId)?.name || "")}
            className="w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 transition flex items-center gap-2"
          >
            <Edit2 className="w-3.5 h-3.5" /> Rename
          </button>
          <button
            onClick={() => handleCopy(contextMenu.objectId)}
            className="w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 transition flex items-center gap-2"
          >
            <Copy className="w-3.5 h-3.5" /> Copy
          </button>
          <button
            onClick={() => handleDuplicate(contextMenu.objectId)}
            className="w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 transition flex items-center gap-2"
          >
            📋 Duplicate
          </button>
          <div className="border-t border-gray-700" />
          <button
            onClick={() => handleDelete(contextMenu.objectId)}
            className="w-full text-left px-4 py-2 text-sm text-red-400 hover:bg-gray-700 transition flex items-center gap-2"
          >
            <Trash2 className="w-3.5 h-3.5" /> Delete
          </button>
        </div>
      )}

      {/* Plus Menu */}
      {plusMenu && (
        <div
          ref={plusMenuRef}
          className="fixed bg-gray-800 border border-gray-700 rounded shadow-lg z-50 min-w-48 max-h-96 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-gray-800"
          style={{ top: plusMenu.y, left: plusMenu.x }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="text-xs text-gray-500 px-3 py-1.5 font-bold uppercase">Add</div>
          {plusMenu?.parentType !== "replicatedstorage" && plusMenu?.parentType !== "serverscriptservice" && (
            <>
              <button onClick={() => handleAddItem("cube")} className="w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 transition flex items-center gap-2">
                <Box className="w-3.5 h-3.5" /> Part
              </button>
              <button onClick={() => handleAddItem("model")} className="w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 transition flex items-center gap-2">
                <Box className="w-3.5 h-3.5" /> Model
              </button>
              <button onClick={() => handleAddItem("folder")} className="w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 transition flex items-center gap-2">
                <Folder className="w-3.5 h-3.5" /> Folder
              </button>
              <button onClick={() => handleAddItem("billboardgui")} className="w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 transition flex items-center gap-2">
                <Grid className="w-3.5 h-3.5" /> BillboardGui
              </button>
              <button onClick={() => handleAddItem("surfacegui")} className="w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 transition flex items-center gap-2">
                <Grid className="w-3.5 h-3.5" /> SurfaceGui
              </button>
              <div className="border-t border-gray-700" />
            </>
          )}
          <button onClick={() => handleAddItem("script")} className="w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 transition flex items-center gap-2">
            <Code className="w-3.5 h-3.5" /> Script
          </button>
          <button onClick={() => handleAddItem("localscript")} className="w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 transition flex items-center gap-2">
            <Code className="w-3.5 h-3.5" /> LocalScript
          </button>
          <button onClick={() => handleAddItem("modulescript")} className="w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 transition flex items-center gap-2">
            <Code className="w-3.5 h-3.5" /> ModuleScript
          </button>
          <button onClick={() => handleAddItem("promptscript")} className="w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 transition flex items-center gap-2">
            <Zap className="w-3.5 h-3.5" /> ProximityPrompt
          </button>
          <div className="border-t border-gray-700" />
          <button onClick={() => handleAddItem("remoteevent")} className="w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 transition flex items-center gap-2">
            <Zap className="w-3.5 h-3.5" /> RemoteEvent
          </button>
          <button onClick={() => handleAddItem("remotefunction")} className="w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 transition flex items-center gap-2">
            <Zap className="w-3.5 h-3.5" /> RemoteFunction
          </button>
        </div>
      )}
    </div>
  );
}
