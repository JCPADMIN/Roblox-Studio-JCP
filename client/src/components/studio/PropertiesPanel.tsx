import { useStudio } from "@/lib/stores/useStudio";
import { X, Move, RotateCcw, Maximize, Palette, Lock, Unlock } from "lucide-react";
import { useState } from "react";
import { LuaScriptEditor } from "./LuaScriptEditor";
import { AssetImporter } from "./AssetImporter";
import { GuiBuilder } from "./GuiBuilder";

export function PropertiesPanel() {
  const { objects, selectedObjectId, updateObject, selectObject } = useStudio();
  const [activeTab, setActiveTab] = useState<"properties" | "script" | "assets" | "gui">("properties");
  
  const selectedObject = objects.find((obj) => obj.id === selectedObjectId);
  
  if (!selectedObject) return null;
  
  const isBaseplate = selectedObject.id === "baseplate";
  
  const handlePositionChange = (axis: number, value: string) => {
    const numValue = parseFloat(value) || 0;
    const newPosition = [...selectedObject.position] as [number, number, number];
    newPosition[axis] = numValue;
    updateObject(selectedObject.id, { position: newPosition });
  };
  
  const handleRotationChange = (axis: number, value: string) => {
    const numValue = parseFloat(value) || 0;
    const newRotation = [...selectedObject.rotation] as [number, number, number];
    newRotation[axis] = numValue;
    updateObject(selectedObject.id, { rotation: newRotation });
  };
  
  const handleScaleChange = (axis: number, value: string) => {
    const numValue = parseFloat(value) || 0.1;
    const newScale = [...selectedObject.scale] as [number, number, number];
    newScale[axis] = Math.max(0.1, numValue);
    updateObject(selectedObject.id, { scale: newScale });
  };
  
  const handleColorChange = (color: string) => {
    updateObject(selectedObject.id, { color });
  };
  
  const handleNameChange = (name: string) => {
    updateObject(selectedObject.id, { name });
  };
  
  const handleToggleAnchored = () => {
    if (!isBaseplate) {
      updateObject(selectedObject.id, { 
        anchored: selectedObject.anchored !== undefined ? !selectedObject.anchored : false 
      });
    }
  };
  
  return (
    <div className="w-72 bg-slate-800 border-l border-slate-700 p-4 overflow-auto">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-white">Inspector</h2>
        <button
          onClick={() => selectObject(null)}
          className="p-1 text-slate-400 hover:text-white transition"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
      
      <div className="flex gap-1 mb-4 border-b border-slate-700 overflow-x-auto">
        <button
          onClick={() => setActiveTab("properties")}
          className={`px-3 py-2 text-xs font-medium transition whitespace-nowrap ${
            activeTab === "properties"
              ? "text-blue-400 border-b-2 border-blue-400"
              : "text-slate-400 hover:text-slate-300"
          }`}
        >
          Props
        </button>
        <button
          onClick={() => setActiveTab("script")}
          className={`px-3 py-2 text-xs font-medium transition whitespace-nowrap ${
            activeTab === "script"
              ? "text-blue-400 border-b-2 border-blue-400"
              : "text-slate-400 hover:text-slate-300"
          }`}
        >
          Script
        </button>
        <button
          onClick={() => setActiveTab("assets")}
          className={`px-3 py-2 text-xs font-medium transition whitespace-nowrap ${
            activeTab === "assets"
              ? "text-blue-400 border-b-2 border-blue-400"
              : "text-slate-400 hover:text-slate-300"
          }`}
        >
          Assets
        </button>
        <button
          onClick={() => setActiveTab("gui")}
          className={`px-3 py-2 text-xs font-medium transition whitespace-nowrap ${
            activeTab === "gui"
              ? "text-blue-400 border-b-2 border-blue-400"
              : "text-slate-400 hover:text-slate-300"
          }`}
        >
          GUI
        </button>
      </div>
      
      <div className="space-y-4">
        {activeTab === "properties" && (
          <>
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Name</label>
                <input
                  type="text"
                  value={selectedObject.name}
                  onChange={(e) => handleNameChange(e.target.value)}
                  className="w-full px-2 py-1 bg-slate-900 border border-slate-600 rounded text-white text-sm focus:outline-none focus:border-blue-500"
                />
              </div>
              
              {!isBaseplate && (
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-2">Physics</label>
                  <button
                    onClick={handleToggleAnchored}
                    className={`w-full px-3 py-2 rounded text-sm transition flex items-center justify-between ${
                      selectedObject.anchored === false
                        ? "bg-yellow-600/20 text-yellow-400"
                        : "bg-slate-700 text-slate-300 hover:bg-slate-600"
                    }`}
                  >
                    <span>{selectedObject.anchored === false ? "Physics: ON" : "Physics: OFF"}</span>
                    {selectedObject.anchored === false ? <Unlock className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                  </button>
                </div>
              )}
            </div>
            <div>
              <label className="block text-sm text-slate-400 mb-1">Name</label>
              <input
                type="text"
                value={selectedObject.name}
                onChange={(e) => handleNameChange(e.target.value)}
                disabled={isBaseplate}
                className="w-full px-3 py-2 bg-slate-900 border border-slate-600 rounded-lg text-white text-sm focus:outline-none focus:border-blue-500 disabled:opacity-50"
              />
            </div>
            
            <div>
              <label className="text-sm text-slate-400 mb-2 flex items-center gap-2">
                <Move className="w-4 h-4" />
                Position
              </label>
              <div className="grid grid-cols-3 gap-2">
                {["X", "Y", "Z"].map((axis, i) => (
                  <div key={axis}>
                    <label className="text-xs text-slate-500">{axis}</label>
                    <input
                      type="number"
                      step="0.5"
                      value={selectedObject.position[i].toFixed(2)}
                      onChange={(e) => handlePositionChange(i, e.target.value)}
                      disabled={isBaseplate}
                      className="w-full px-2 py-1.5 bg-slate-900 border border-slate-600 rounded text-white text-sm focus:outline-none focus:border-blue-500 disabled:opacity-50"
                    />
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <label className="text-sm text-slate-400 mb-2 flex items-center gap-2">
                <RotateCcw className="w-4 h-4" />
                Rotation
              </label>
              <div className="grid grid-cols-3 gap-2">
                {["X", "Y", "Z"].map((axis, i) => (
                  <div key={axis}>
                    <label className="text-xs text-slate-500">{axis}</label>
                    <input
                      type="number"
                      step="15"
                      value={selectedObject.rotation[i].toFixed(0)}
                      onChange={(e) => handleRotationChange(i, e.target.value)}
                      disabled={isBaseplate}
                      className="w-full px-2 py-1.5 bg-slate-900 border border-slate-600 rounded text-white text-sm focus:outline-none focus:border-blue-500 disabled:opacity-50"
                    />
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <label className="text-sm text-slate-400 mb-2 flex items-center gap-2">
                <Maximize className="w-4 h-4" />
                Scale
              </label>
              <div className="grid grid-cols-3 gap-2">
                {["X", "Y", "Z"].map((axis, i) => (
                  <div key={axis}>
                    <label className="text-xs text-slate-500">{axis}</label>
                    <input
                      type="number"
                      step="0.5"
                      min="0.1"
                      value={selectedObject.scale[i].toFixed(2)}
                      onChange={(e) => handleScaleChange(i, e.target.value)}
                      disabled={isBaseplate}
                      className="w-full px-2 py-1.5 bg-slate-900 border border-slate-600 rounded text-white text-sm focus:outline-none focus:border-blue-500 disabled:opacity-50"
                    />
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <label className="text-sm text-slate-400 mb-2 flex items-center gap-2">
                <Palette className="w-4 h-4" />
                Color
              </label>
              <div className="flex gap-2">
                <input
                  type="color"
                  value={selectedObject.color}
                  onChange={(e) => handleColorChange(e.target.value)}
                  className="w-12 h-10 rounded cursor-pointer bg-transparent"
                />
                <input
                  type="text"
                  value={selectedObject.color}
                  onChange={(e) => handleColorChange(e.target.value)}
                  className="flex-1 px-3 py-2 bg-slate-900 border border-slate-600 rounded-lg text-white text-sm focus:outline-none focus:border-blue-500"
                />
              </div>
              
              <div className="grid grid-cols-8 gap-1 mt-2">
                {[
                  "#ff0000", "#ff8800", "#ffff00", "#00ff00",
                  "#00ffff", "#0088ff", "#8800ff", "#ff00ff",
                  "#ffffff", "#cccccc", "#888888", "#444444",
                  "#8B4513", "#228B22", "#4169E1", "#000000"
                ].map((color) => (
                  <button
                    key={color}
                    onClick={() => handleColorChange(color)}
                    className={`w-6 h-6 rounded border ${
                      selectedObject.color === color
                        ? "border-white ring-2 ring-blue-500"
                        : "border-slate-600"
                    }`}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>
            
            <div className="pt-4 border-t border-slate-700">
              <p className="text-xs text-slate-500">
                Type: {selectedObject.type.charAt(0).toUpperCase() + selectedObject.type.slice(1)}
              </p>
              <p className="text-xs text-slate-500">
                ID: {selectedObject.id}
              </p>
            </div>
          </>
        )}
        
        {activeTab === "script" && (
          <LuaScriptEditor />
        )}
        
        {activeTab === "assets" && (
          <AssetImporter />
        )}
        
        {activeTab === "gui" && (
          <GuiBuilder />
        )}
      </div>
    </div>
  );
}
