import { useStudio } from "@/lib/stores/useStudio";
import { Settings, ChevronDown } from "lucide-react";
import { useState } from "react";

export function MenuBar() {
  const { setMode, toggleUIVisibility, uiVisibility, selectedObjectId, deleteObject, duplicateObject, copyObject, pasteObject, clipboard, selectObject } = useStudio();
  const [activeTab, setActiveTab] = useState("home");
  const [showFileMenu, setShowFileMenu] = useState(false);
  const [showEditMenu, setShowEditMenu] = useState(false);

  const handleNewWorld = () => {
    if (confirm("Create a new world? Any unsaved changes will be lost.")) {
      window.location.reload();
    }
    setShowFileMenu(false);
  };

  const handleCopy = () => {
    if (selectedObjectId) copyObject(selectedObjectId);
    setShowEditMenu(false);
  };

  const handlePaste = () => {
    if (clipboard) pasteObject();
    setShowEditMenu(false);
  };

  const handleDuplicate = () => {
    if (selectedObjectId) duplicateObject(selectedObjectId);
    setShowEditMenu(false);
  };

  const handleDelete = () => {
    if (selectedObjectId && selectedObjectId !== "baseplate") {
      deleteObject(selectedObjectId);
      selectObject(null);
    }
    setShowEditMenu(false);
  };

  return (
    <>
      <div className="h-10 bg-gray-950 border-b border-gray-700 flex items-center justify-between px-3 gap-2">
        {/* Left menus */}
        <div className="flex items-center gap-1">
          <div className="relative">
            <button
              onClick={() => setShowFileMenu(!showFileMenu)}
              className="px-3 py-1 text-sm text-gray-300 hover:bg-gray-800 rounded transition flex items-center gap-1"
            >
              File
              <ChevronDown className="w-3 h-3" />
            </button>
            {showFileMenu && (
              <div className="absolute top-full left-0 mt-1 bg-gray-800 border border-gray-700 rounded shadow-lg z-50 min-w-40">
                <button onClick={handleNewWorld} className="w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 transition">
                  New World
                </button>
              </div>
            )}
          </div>

          <div className="relative">
            <button
              onClick={() => setShowEditMenu(!showEditMenu)}
              className="px-3 py-1 text-sm text-gray-300 hover:bg-gray-800 rounded transition flex items-center gap-1"
            >
              Edit
              <ChevronDown className="w-3 h-3" />
            </button>
            {showEditMenu && (
              <div className="absolute top-full left-0 mt-1 bg-gray-800 border border-gray-700 rounded shadow-lg z-50 min-w-40">
                <button onClick={handleCopy} disabled={!selectedObjectId} className={`w-full text-left px-4 py-2 text-sm transition ${!selectedObjectId ? 'text-gray-500 cursor-not-allowed' : 'text-gray-300 hover:bg-gray-700'}`}>
                  Copy (Ctrl+C)
                </button>
                <button onClick={handlePaste} disabled={!clipboard} className={`w-full text-left px-4 py-2 text-sm transition ${!clipboard ? 'text-gray-500 cursor-not-allowed' : 'text-gray-300 hover:bg-gray-700'}`}>
                  Paste (Ctrl+V)
                </button>
                <button onClick={handleDuplicate} disabled={!selectedObjectId} className={`w-full text-left px-4 py-2 text-sm transition ${!selectedObjectId ? 'text-gray-500 cursor-not-allowed' : 'text-gray-300 hover:bg-gray-700'}`}>
                  Duplicate (Ctrl+D)
                </button>
                <div className="border-t border-gray-700" />
                <button onClick={handleDelete} disabled={!selectedObjectId || selectedObjectId === "baseplate"} className={`w-full text-left px-4 py-2 text-sm transition ${!selectedObjectId || selectedObjectId === "baseplate" ? 'text-gray-500 cursor-not-allowed' : 'text-red-400 hover:bg-gray-700'}`}>
                  Delete
                </button>
              </div>
            )}
          </div>

          {/* Settings icon */}
          <button className="ml-2 p-1 text-gray-400 hover:text-gray-300 transition">
            <Settings className="w-4 h-4" />
          </button>
        </div>

        {/* Center tabs */}
        <div className="flex items-center gap-1">
          {[
            { id: "home", label: "Home" },
            { id: "model", label: "Model" },
            { id: "script", label: "Script" },
            { id: "avatar", label: "Avatar" },
            { id: "test", label: "Test", onClick: () => setMode("play") },
            { id: "view", label: "View", onClick: () => toggleUIVisibility("explorer") },
            { id: "plugins", label: "Plugins" }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                tab.onClick?.();
              }}
              className={`px-4 py-1 text-sm rounded transition ${
                activeTab === tab.id
                  ? "text-blue-400 bg-blue-500/20 font-semibold"
                  : "text-gray-400 hover:bg-gray-800"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
