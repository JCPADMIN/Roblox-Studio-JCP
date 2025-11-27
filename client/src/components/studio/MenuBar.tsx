import { useStudio } from "@/lib/stores/useStudio";
import { ChevronDown, Eye, EyeOff, Share2, RotateCcw, RotateCw } from "lucide-react";
import { useState } from "react";
import { ShareDialog } from "./ShareDialog";
import { SaveAsDialog } from "./SaveAsDialog";

export function MenuBar() {
  const { 
    setMode, 
    toggleUIVisibility, 
    setUIVisibility,
    selectedObjectId, 
    deleteObject, 
    duplicateObject, 
    copyObject, 
    pasteObject, 
    clipboard, 
    selectObject,
    newWorld,
    exportWorldAsJson,
    importWorldFromJson,
    uiVisibility,
    currentWorld,
    setWorldPublic,
    generateShareId,
    saveVersion,
    getSavedVersions,
    loadVersion,
    deleteVersion,
    undo,
    redo,
    canUndo,
    canRedo
  } = useStudio();
  const [activeTab, setActiveTab] = useState("home");
  const [showFileMenu, setShowFileMenu] = useState(false);
  const [showEditMenu, setShowEditMenu] = useState(false);
  const [showViewMenu, setShowViewMenu] = useState(false);
  const [showShareDialog, setShowShareDialog] = useState(false);
  const [showSaveAsDialog, setShowSaveAsDialog] = useState(false);

  const handleNewWorld = () => {
    if (confirm("Create a new world? Any unsaved changes will be lost.")) {
      newWorld();
    }
    setShowFileMenu(false);
  };

  const handleSave = () => {
    const data = exportWorldAsJson();
    const blob = new Blob([data], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `world-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    setShowFileMenu(false);
  };

  const handleImport = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.txt';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          const content = event.target?.result as string;
          try {
            importWorldFromJson(content);
            alert('World imported successfully!');
          } catch (err) {
            alert('Failed to import world');
          }
        };
        reader.readAsText(file);
      }
    };
    input.click();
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

  const handleSaveAs = (name: string, description: string) => {
    saveVersion(name, description);
    alert(`World saved as "${name}"`);
    setShowSaveAsDialog(false);
    setShowFileMenu(false);
  };

  return (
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
                📄 New
              </button>
              <button onClick={handleSave} className="w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 transition">
                💾 Save (Ctrl+S)
              </button>
              <button onClick={() => { setShowSaveAsDialog(true); setShowFileMenu(false); }} className="w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 transition">
                💾 Save As
              </button>
              <button onClick={handleImport} className="w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 transition">
                📂 Open
              </button>
              <div className="border-t border-gray-700" />
              <button disabled className="w-full text-left px-4 py-2 text-sm text-gray-500 cursor-not-allowed opacity-50">
                ⬆️ Export
              </button>
              <button disabled className="w-full text-left px-4 py-2 text-sm text-gray-500 cursor-not-allowed opacity-50">
                ⬇️ Import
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
              <button onClick={() => { undo(); setShowEditMenu(false); }} disabled={!canUndo()} className={`w-full text-left px-4 py-2 text-sm transition ${!canUndo() ? 'text-gray-500 cursor-not-allowed opacity-50' : 'text-gray-300 hover:bg-gray-700'}`}>
                ↶ Undo (Ctrl+Z)
              </button>
              <button onClick={() => { redo(); setShowEditMenu(false); }} disabled={!canRedo()} className={`w-full text-left px-4 py-2 text-sm transition ${!canRedo() ? 'text-gray-500 cursor-not-allowed opacity-50' : 'text-gray-300 hover:bg-gray-700'}`}>
                ↷ Redo (Ctrl+Y)
              </button>
              <div className="border-t border-gray-700" />
              <button onClick={handleCopy} disabled={!selectedObjectId} className={`w-full text-left px-4 py-2 text-sm transition ${!selectedObjectId ? 'text-gray-500 cursor-not-allowed opacity-50' : 'text-gray-300 hover:bg-gray-700'}`}>
                📋 Copy (Ctrl+C)
              </button>
              <button onClick={handlePaste} disabled={!clipboard} className={`w-full text-left px-4 py-2 text-sm transition ${!clipboard ? 'text-gray-500 cursor-not-allowed opacity-50' : 'text-gray-300 hover:bg-gray-700'}`}>
                📌 Paste (Ctrl+V)
              </button>
              <button onClick={handleDuplicate} disabled={!selectedObjectId} className={`w-full text-left px-4 py-2 text-sm transition ${!selectedObjectId ? 'text-gray-500 cursor-not-allowed opacity-50' : 'text-gray-300 hover:bg-gray-700'}`}>
                🔀 Duplicate (Ctrl+D)
              </button>
              <div className="border-t border-gray-700" />
              <button onClick={handleDelete} disabled={!selectedObjectId || selectedObjectId === "baseplate"} className={`w-full text-left px-4 py-2 text-sm transition ${!selectedObjectId || selectedObjectId === "baseplate" ? 'text-gray-500 cursor-not-allowed opacity-50' : 'text-red-400 hover:bg-gray-700'}`}>
                🗑️ Delete
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Center tabs */}
      <div className="flex items-center gap-1">
        {[
          { id: "home", label: "Home" },
          { id: "model", label: "Model" },
          { id: "script", label: "Script" },
          { id: "avatar", label: "Avatar" },
          { id: "test", label: "Test", onClick: () => setMode("play") },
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

        {/* View Tab with Dropdown */}
        <div className="relative">
          <button
            onClick={() => {
              setActiveTab("view");
              setShowViewMenu(!showViewMenu);
            }}
            className={`px-4 py-1 text-sm rounded transition flex items-center gap-1 ${
              activeTab === "view"
                ? "text-blue-400 bg-blue-500/20 font-semibold"
                : "text-gray-400 hover:bg-gray-800"
            }`}
          >
            View
            <ChevronDown className={`w-3 h-3 transition ${showViewMenu ? "rotate-180" : ""}`} />
          </button>

          {showViewMenu && (
            <div className="absolute top-full left-0 mt-1 bg-gray-800 border border-gray-700 rounded shadow-lg z-50 min-w-48">
              <div className="text-xs text-gray-500 px-4 py-1 font-bold mt-2">PANELS</div>
              <button
                onClick={() => {
                  toggleUIVisibility("explorer");
                  setShowViewMenu(false);
                }}
                className="w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 transition flex items-center gap-2"
              >
                {uiVisibility.explorer ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4 opacity-50" />}
                Explorer {uiVisibility.explorer ? "✓" : ""}
              </button>
              <button
                onClick={() => {
                  toggleUIVisibility("toolbox");
                  setShowViewMenu(false);
                }}
                className="w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 transition flex items-center gap-2"
              >
                {uiVisibility.toolbox ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4 opacity-50" />}
                Toolbox {uiVisibility.toolbox ? "✓" : ""}
              </button>
              <button
                onClick={() => {
                  toggleUIVisibility("properties");
                  setShowViewMenu(false);
                }}
                className="w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 transition flex items-center gap-2"
              >
                {uiVisibility.properties ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4 opacity-50" />}
                Properties {uiVisibility.properties ? "✓" : ""}
              </button>
              <div className="border-t border-gray-700" />
              <div className="text-xs text-gray-500 px-4 py-1 font-bold mt-2">VIEWPORT HINTS</div>
              <button
                onClick={() => {
                  toggleUIVisibility("cameraInstructions");
                  setShowViewMenu(false);
                }}
                className="w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 transition flex items-center gap-2"
              >
                {uiVisibility.cameraInstructions ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4 opacity-50" />}
                Camera Instructions {uiVisibility.cameraInstructions ? "✓" : ""}
              </button>
              <button
                onClick={() => {
                  toggleUIVisibility("toolShortcuts");
                  setShowViewMenu(false);
                }}
                className="w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 transition flex items-center gap-2"
              >
                {uiVisibility.toolShortcuts ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4 opacity-50" />}
                Tool Shortcuts {uiVisibility.toolShortcuts ? "✓" : ""}
              </button>
              <button
                onClick={() => {
                  toggleUIVisibility("currentToolUI");
                  setShowViewMenu(false);
                }}
                className="w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 transition flex items-center gap-2"
              >
                {uiVisibility.currentToolUI ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4 opacity-50" />}
                Current Tool {uiVisibility.currentToolUI ? "✓" : ""}
              </button>
              <button
                onClick={() => {
                  toggleUIVisibility("quickTips");
                  setShowViewMenu(false);
                }}
                className="w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 transition flex items-center gap-2"
              >
                {uiVisibility.quickTips ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4 opacity-50" />}
                Quick Tips {uiVisibility.quickTips ? "✓" : ""}
              </button>
              <div className="border-t border-gray-700" />
              <button
                onClick={() => {
                  setUIVisibility({ explorer: true, toolbox: true, properties: true, quickTips: true, currentToolUI: true, cameraInstructions: true, toolShortcuts: true });
                  setShowViewMenu(false);
                }}
                className="w-full text-left px-4 py-2 text-sm text-blue-300 hover:bg-gray-700 transition"
              >
                Show All
              </button>
              <button
                onClick={() => {
                  setUIVisibility({ explorer: false, toolbox: false, properties: false, quickTips: false, currentToolUI: false, cameraInstructions: false, toolShortcuts: false });
                  setShowViewMenu(false);
                }}
                className="w-full text-left px-4 py-2 text-sm text-gray-400 hover:bg-gray-700 transition"
              >
                Hide All
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Share Button */}
      <button
        onClick={() => setShowShareDialog(true)}
        className="ml-auto px-3 py-1 text-sm text-gray-300 hover:bg-gray-800 rounded transition flex items-center gap-1"
        title="Share world"
      >
        <Share2 className="w-4 h-4" />
        Share
      </button>

      {/* Share Dialog */}
      <ShareDialog
        isOpen={showShareDialog}
        onClose={() => setShowShareDialog(false)}
        worldName={currentWorld?.name || "My World"}
        shareId={currentWorld?.shareId || "world_unknown"}
        isPublic={currentWorld?.isPublic || false}
        onTogglePublic={setWorldPublic}
      />

      {/* Save As Dialog */}
      <SaveAsDialog
        isOpen={showSaveAsDialog}
        onClose={() => setShowSaveAsDialog(false)}
        onSave={handleSaveAs}
        defaultName={currentWorld?.name || "My World"}
      />
    </div>
  );
}
