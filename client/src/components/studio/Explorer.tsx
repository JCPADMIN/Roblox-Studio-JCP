import { useStudio } from "@/lib/stores/useStudio";
import { ChevronDown, ChevronRight, Box, FileJson, Users, Lightbulb, Database, Grid, User, Copy, Trash2, Edit2 } from "lucide-react";
import { useState } from "react";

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
  const { objects, selectedObjectId, selectObject, addObject, deleteObject, duplicateObject, copyObject, updateObject } = useStudio();
  const [expandedServices, setExpandedServices] = useState(new Set(["workspace", "starterplayer"]));
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number; objectId: string } | null>(null);
  const [renamingId, setRenamingId] = useState<string | null>(null);
  const [renameValue, setRenameValue] = useState("");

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
                            className={`flex items-center gap-2 px-2 py-1.5 rounded cursor-pointer transition ${
                              selectedObjectId === obj.id
                                ? "bg-blue-600 text-white"
                                : "text-gray-400 hover:bg-gray-700"
                            }`}
                          >
                            <Box className="w-3 h-3 flex-shrink-0" />
                            <span className="text-xs truncate">{obj.name}</span>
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
                        className="flex items-center gap-2 px-2 py-1.5 rounded cursor-pointer text-gray-400 hover:bg-gray-700 transition"
                      >
                        <child.icon className="w-3 h-3 flex-shrink-0" />
                        <span className="text-xs truncate">{child.name}</span>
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
    </div>
  );
}
