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
    mode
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
  };

  const handleStop = () => {
    setMode("studio");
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
              <button className="w-full text-left px-4 py-2 hover:bg-slate-700 flex items-center gap-2">
                <File className="w-4 h-4" /> Open World
              </button>
              <div className="border-t border-slate-600" />
              <button className="w-full text-left px-4 py-2 hover:bg-slate-700 flex items-center gap-2">
                📁 Save (Ctrl+S)
              </button>
              <button className="w-full text-left px-4 py-2 hover:bg-slate-700 flex items-center gap-2">
                📁 Save As
              </button>
              <div className="border-t border-slate-600" />
              <button className="w-full text-left px-4 py-2 hover:bg-slate-700 flex items-center gap-2">
                📤 Export
              </button>
              <button className="w-full text-left px-4 py-2 hover:bg-slate-700 flex items-center gap-2">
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
              <button className="w-full text-left px-4 py-2 hover:bg-slate-700 flex items-center gap-2">
                ↶ Undo (Ctrl+Z)
              </button>
              <button className="w-full text-left px-4 py-2 hover:bg-slate-700 flex items-center gap-2">
                ↷ Redo (Ctrl+Y)
              </button>
              <div className="border-t border-slate-600" />
              <button className="w-full text-left px-4 py-2 hover:bg-slate-700 flex items-center gap-2">
                ✂️ Cut (Ctrl+X)
              </button>
              <button className="w-full text-left px-4 py-2 hover:bg-slate-700 flex items-center gap-2">
                📋 Copy (Ctrl+C)
              </button>
              <button className="w-full text-left px-4 py-2 hover:bg-slate-700 flex items-center gap-2">
                📌 Paste (Ctrl+V)
              </button>
              <button className="w-full text-left px-4 py-2 hover:bg-slate-700 flex items-center gap-2">
                🔀 Duplicate (Ctrl+D)
              </button>
              <div className="border-t border-slate-600" />
              <button className="w-full text-left px-4 py-2 hover:bg-slate-700 flex items-center gap-2">
                🗑️ Delete (Delete)
              </button>
              <button className="w-full text-left px-4 py-2 hover:bg-slate-700 flex items-center gap-2">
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
              <button className="w-full text-left px-4 py-2 hover:bg-slate-700 flex items-center gap-2">
                📊 Output
              </button>
              <button className="w-full text-left px-4 py-2 hover:bg-slate-700 flex items-center gap-2">
                ⌨️ Command Bar
              </button>
              <div className="border-t border-slate-600" />
              <button className="w-full text-left px-4 py-2 hover:bg-slate-700 flex items-center gap-2">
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
                onClick={() => {
                  handlePlay();
                  setShowMenu(null);
                }}
                className="w-full text-left px-4 py-2 hover:bg-slate-700 flex items-center gap-2"
              >
                <Play className="w-4 h-4" /> Play (F5)
              </button>
              <button
                onClick={() => {
                  handleStop();
                  setShowMenu(null);
                }}
                className="w-full text-left px-4 py-2 hover:bg-slate-700 flex items-center gap-2"
              >
                <Square className="w-4 h-4" /> Stop
              </button>
              <div className="border-t border-slate-600" />
              <button className="w-full text-left px-4 py-2 hover:bg-slate-700">
                🎬 Pause (F6)
              </button>
              <button className="w-full text-left px-4 py-2 hover:bg-slate-700">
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
