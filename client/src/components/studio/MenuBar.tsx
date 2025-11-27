import { useStudio } from "@/lib/stores/useStudio";
import { ChevronDown, File, Edit, Eye, Plus, Settings, HelpCircle, Play, Square } from "lucide-react";
import { useState } from "react";
import { WorldSettingsPanel } from "./WorldSettingsPanel";
import { KeyboardShortcutsPanel } from "./KeyboardShortcutsPanel";

export function MenuBar() {
  const { 
    addObject, 
    toggleUIVisibility, 
    uiVisibility,
    setMode,
    mode,
    selectedObjectId,
    deleteObject,
    duplicateObject,
    copyObject,
    pasteObject,
    clipboard,
    objects,
    selectObject,
    exportWorldAsJson,
    importWorldFromJson
  } = useStudio();
  
  const [showMenu, setShowMenu] = useState<string | null>(null);
  const [showWorldSettings, setShowWorldSettings] = useState(false);
  const [showShortcuts, setShowShortcuts] = useState(false);

  const handleNewWorld = () => {
    if (confirm("Create a new world? Any unsaved changes will be lost.")) {
      window.location.reload();
    }
  };

  const handlePlay = () => {
    setMode("play");
    setShowMenu(null);
  };

  const handleStop = () => {
    setMode("studio");
    setShowMenu(null);
  };

  const handleExport = () => {
    const code = exportWorldAsJson();
    const blob = new Blob([code], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `world-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    setShowMenu(null);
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
          importWorldFromJson(content);
          alert('World imported successfully!');
        };
        reader.readAsText(file);
      }
    };
    input.click();
    setShowMenu(null);
  };

  const handleSelectAll = () => {
    if (objects.length > 0) {
      selectObject(objects[0].id);
    }
    setShowMenu(null);
  };

  const handleCopy = () => {
    if (selectedObjectId) {
      copyObject(selectedObjectId);
    }
    setShowMenu(null);
  };

  const handlePaste = () => {
    if (clipboard) {
      pasteObject();
    }
    setShowMenu(null);
  };

  const handleDuplicate = () => {
    if (selectedObjectId) {
      duplicateObject(selectedObjectId);
    }
    setShowMenu(null);
  };

  const handleDelete = () => {
    if (selectedObjectId && selectedObjectId !== "baseplate") {
      deleteObject(selectedObjectId);
      selectObject(null);
    }
    setShowMenu(null);
  };

  return (
    <>
      <div className="h-8 bg-slate-900 border-b border-slate-700 flex items-center px-2 gap-1 text-sm text-slate-300">
        {/* File Menu */}
        <div className="relative">
          <button
            onClick={() => setShowMenu(showMenu === "file" ? null : "file")}
            className="px-3 py-1 rounded hover:bg-slate-800 transition flex items-center gap-1"
          >
            <span>File</span>
            <ChevronDown className="w-3 h-3" />
          </button>
          {showMenu === "file" && (
            <div className="absolute top-full left-0 bg-slate-800 border border-slate-700 rounded mt-0 z-50 min-w-48 shadow-lg">
              <button onClick={handleNewWorld} className="w-full text-left px-4 py-2 hover:bg-slate-700 flex items-center gap-2">
                <File className="w-4 h-4" /> New World
              </button>
              <button className="w-full text-left px-4 py-2 hover:bg-slate-700 flex items-center gap-2 opacity-50 cursor-not-allowed">
                <File className="w-4 h-4" /> Open World
              </button>
              <div className="border-t border-slate-600" />
              <button onClick={() => { setShowWorldSettings(true); setShowMenu(null); }} className="w-full text-left px-4 py-2 hover:bg-slate-700 flex items-center gap-2">
                📁 Save (Ctrl+S)
              </button>
              <button className="w-full text-left px-4 py-2 hover:bg-slate-700 flex items-center gap-2 opacity-50 cursor-not-allowed">
                📁 Save As
              </button>
              <div className="border-t border-slate-600" />
              <button onClick={handleExport} className="w-full text-left px-4 py-2 hover:bg-slate-700 flex items-center gap-2">
                📤 Export
              </button>
              <button onClick={handleImport} className="w-full text-left px-4 py-2 hover:bg-slate-700 flex items-center gap-2">
                📥 Import
              </button>
            </div>
          )}
        </div>

        {/* Edit Menu */}
        <div className="relative">
          <button
            onClick={() => setShowMenu(showMenu === "edit" ? null : "edit")}
            className="px-3 py-1 rounded hover:bg-slate-800 transition flex items-center gap-1"
          >
            <span>Edit</span>
            <ChevronDown className="w-3 h-3" />
          </button>
          {showMenu === "edit" && (
            <div className="absolute top-full left-0 bg-slate-800 border border-slate-700 rounded mt-0 z-50 min-w-48 shadow-lg">
              <button className="w-full text-left px-4 py-2 hover:bg-slate-700 flex items-center gap-2 opacity-50 cursor-not-allowed">
                ↶ Undo (Ctrl+Z)
              </button>
              <button className="w-full text-left px-4 py-2 hover:bg-slate-700 flex items-center gap-2 opacity-50 cursor-not-allowed">
                ↷ Redo (Ctrl+Y)
              </button>
              <div className="border-t border-slate-600" />
              <button className="w-full text-left px-4 py-2 hover:bg-slate-700 flex items-center gap-2 opacity-50 cursor-not-allowed">
                ✂️ Cut (Ctrl+X)
              </button>
              <button onClick={handleCopy} disabled={!selectedObjectId} className={`w-full text-left px-4 py-2 hover:bg-slate-700 flex items-center gap-2 ${!selectedObjectId ? 'opacity-50 cursor-not-allowed' : ''}`}>
                📋 Copy (Ctrl+C)
              </button>
              <button onClick={handlePaste} disabled={!clipboard} className={`w-full text-left px-4 py-2 hover:bg-slate-700 flex items-center gap-2 ${!clipboard ? 'opacity-50 cursor-not-allowed' : ''}`}>
                📌 Paste (Ctrl+V)
              </button>
              <button onClick={handleDuplicate} disabled={!selectedObjectId} className={`w-full text-left px-4 py-2 hover:bg-slate-700 flex items-center gap-2 ${!selectedObjectId ? 'opacity-50 cursor-not-allowed' : ''}`}>
                🔀 Duplicate (Ctrl+D)
              </button>
              <div className="border-t border-slate-600" />
              <button onClick={handleDelete} disabled={!selectedObjectId || selectedObjectId === "baseplate"} className={`w-full text-left px-4 py-2 hover:bg-slate-700 flex items-center gap-2 ${!selectedObjectId || selectedObjectId === "baseplate" ? 'opacity-50 cursor-not-allowed' : ''}`}>
                🗑️ Delete (Delete)
              </button>
              <button onClick={handleSelectAll} className="w-full text-left px-4 py-2 hover:bg-slate-700 flex items-center gap-2">
                ⬜ Select All (Ctrl+A)
              </button>
            </div>
          )}
        </div>

        {/* View Menu */}
        <div className="relative">
          <button
            onClick={() => setShowMenu(showMenu === "view" ? null : "view")}
            className="px-3 py-1 rounded hover:bg-slate-800 transition flex items-center gap-1"
          >
            <span>View</span>
            <ChevronDown className="w-3 h-3" />
          </button>
          {showMenu === "view" && (
            <div className="absolute top-full left-0 bg-slate-800 border border-slate-700 rounded mt-0 z-50 min-w-48 shadow-lg">
              <button
                onClick={() => {
                  toggleUIVisibility("explorer");
                  setShowMenu(null);
                }}
                className="w-full text-left px-4 py-2 hover:bg-slate-700 flex items-center gap-2"
              >
                {uiVisibility.explorer ? "✓" : " "} Explorer
              </button>
              <button
                onClick={() => {
                  toggleUIVisibility("toolbox");
                  setShowMenu(null);
                }}
                className="w-full text-left px-4 py-2 hover:bg-slate-700 flex items-center gap-2"
              >
                {uiVisibility.toolbox ? "✓" : " "} Toolbox
              </button>
              <button
                onClick={() => {
                  toggleUIVisibility("properties");
                  setShowMenu(null);
                }}
                className="w-full text-left px-4 py-2 hover:bg-slate-700 flex items-center gap-2"
              >
                {uiVisibility.properties ? "✓" : " "} Properties
              </button>
              <div className="border-t border-slate-600" />
              <button
                onClick={() => {
                  toggleUIVisibility("output");
                  setShowMenu(null);
                }}
                className="w-full text-left px-4 py-2 hover:bg-slate-700 flex items-center gap-2"
              >
                {uiVisibility.output ? "✓" : " "} Output
              </button>
              <button className="w-full text-left px-4 py-2 hover:bg-slate-700 flex items-center gap-2 opacity-50 cursor-not-allowed">
                ⌨️ Command Bar
              </button>
              <div className="border-t border-slate-600" />
              <button 
                onClick={() => {
                  if (document.documentElement.requestFullscreen) {
                    document.documentElement.requestFullscreen();
                  }
                  setShowMenu(null);
                }}
                className="w-full text-left px-4 py-2 hover:bg-slate-700 flex items-center gap-2"
              >
                🎮 Fullscreen
              </button>
            </div>
          )}
        </div>

        {/* Insert Menu */}
        <div className="relative">
          <button
            onClick={() => setShowMenu(showMenu === "insert" ? null : "insert")}
            className="px-3 py-1 rounded hover:bg-slate-800 transition flex items-center gap-1"
          >
            <span>Insert</span>
            <ChevronDown className="w-3 h-3" />
          </button>
          {showMenu === "insert" && (
            <div className="absolute top-full left-0 bg-slate-800 border border-slate-700 rounded mt-0 z-50 min-w-56 shadow-lg max-h-80 overflow-y-auto">
              <div className="sticky top-0 bg-slate-900 px-4 py-1 text-xs font-bold text-slate-400 uppercase">
                Primitives
              </div>
              <button
                onClick={() => {
                  addObject("cube");
                  setShowMenu(null);
                }}
                className="w-full text-left px-4 py-2 hover:bg-slate-700 text-sm"
              >
                📦 Part / Cube
              </button>
              <button
                onClick={() => {
                  addObject("sphere");
                  setShowMenu(null);
                }}
                className="w-full text-left px-4 py-2 hover:bg-slate-700 text-sm"
              >
                🔵 Sphere
              </button>
              <button
                onClick={() => {
                  addObject("wedge");
                  setShowMenu(null);
                }}
                className="w-full text-left px-4 py-2 hover:bg-slate-700 text-sm"
              >
                △ Wedge
              </button>
              <button
                onClick={() => {
                  addObject("cylinder");
                  setShowMenu(null);
                }}
                className="w-full text-left px-4 py-2 hover:bg-slate-700 text-sm"
              >
                🗿 Cylinder
              </button>
              <button
                onClick={() => {
                  addObject("cone");
                  setShowMenu(null);
                }}
                className="w-full text-left px-4 py-2 hover:bg-slate-700 text-sm"
              >
                🔺 Cone
              </button>
              <button
                onClick={() => {
                  addObject("platform");
                  setShowMenu(null);
                }}
                className="w-full text-left px-4 py-2 hover:bg-slate-700 text-sm"
              >
                ▭ Platform
              </button>
              <div className="border-t border-slate-600" />
              <div className="sticky top-8 bg-slate-900 px-4 py-1 text-xs font-bold text-slate-400 uppercase">
                Objects
              </div>
              <button
                onClick={() => {
                  addObject("spawn");
                  setShowMenu(null);
                }}
                className="w-full text-left px-4 py-2 hover:bg-slate-700 text-sm"
              >
                🎯 Spawn Location
              </button>
              <div className="border-t border-slate-600" />
              <div className="sticky top-16 bg-slate-900 px-4 py-1 text-xs font-bold text-slate-400 uppercase">
                Scripts
              </div>
              <button className="w-full text-left px-4 py-2 hover:bg-slate-700 text-sm">
                🎨 Script
              </button>
              <button className="w-full text-left px-4 py-2 hover:bg-slate-700 text-sm">
                🎭 LocalScript
              </button>
              <div className="border-t border-slate-600" />
              <div className="sticky top-24 bg-slate-900 px-4 py-1 text-xs font-bold text-slate-400 uppercase">
                Organization
              </div>
              <button className="w-full text-left px-4 py-2 hover:bg-slate-700 text-sm">
                🖼️ Model
              </button>
              <button className="w-full text-left px-4 py-2 hover:bg-slate-700 text-sm">
                🎯 Folder
              </button>
            </div>
          )}
        </div>

        {/* Test Menu */}
        <div className="relative">
          <button
            onClick={() => setShowMenu(showMenu === "test" ? null : "test")}
            className="px-3 py-1 rounded hover:bg-slate-800 transition flex items-center gap-1"
          >
            <span>Test</span>
            <ChevronDown className="w-3 h-3" />
          </button>
          {showMenu === "test" && (
            <div className="absolute top-full left-0 bg-slate-800 border border-slate-700 rounded mt-0 z-50 min-w-48 shadow-lg">
              <button
                onClick={handlePlay}
                className="w-full text-left px-4 py-2 hover:bg-slate-700 flex items-center gap-2"
              >
                <Play className="w-4 h-4" /> Play (F5)
              </button>
              <button
                onClick={handleStop}
                className={`w-full text-left px-4 py-2 hover:bg-slate-700 flex items-center gap-2 ${mode !== "play" ? "opacity-50 cursor-not-allowed" : ""}`}
              >
                <Square className="w-4 h-4" /> Stop
              </button>
              <div className="border-t border-slate-600" />
              <button className="w-full text-left px-4 py-2 hover:bg-slate-700 opacity-50 cursor-not-allowed">
                🎬 Pause (F6)
              </button>
              <button className="w-full text-left px-4 py-2 hover:bg-slate-700 opacity-50 cursor-not-allowed">
                ▶️ Resume (F6)
              </button>
            </div>
          )}
        </div>

        {/* Settings */}
        <button
          onClick={() => setShowWorldSettings(true)}
          className="ml-auto px-3 py-1 rounded hover:bg-slate-800 transition flex items-center gap-1"
        >
          <Settings className="w-4 h-4" /> Settings
        </button>

        {/* Help */}
        <button
          onClick={() => setShowShortcuts(true)}
          className="px-3 py-1 rounded hover:bg-slate-800 transition flex items-center gap-1"
        >
          <HelpCircle className="w-4 h-4" /> Help
        </button>
      </div>

      {showWorldSettings && (
        <WorldSettingsPanel onClose={() => setShowWorldSettings(false)} />
      )}

      {showShortcuts && (
        <KeyboardShortcutsPanel onClose={() => setShowShortcuts(false)} />
      )}

      {/* Close menu when clicking elsewhere */}
      {showMenu && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setShowMenu(null)}
        />
      )}
    </>
  );
}
