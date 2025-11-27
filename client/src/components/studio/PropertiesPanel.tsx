import { useStudio } from "@/lib/stores/useStudio";
import { X, Move, RotateCcw, Maximize, Palette, Lock, Unlock, ChevronDown } from "lucide-react";
import { useState } from "react";
import { LuaScriptEditor } from "./LuaScriptEditor";
import { AssetImporter } from "./AssetImporter";
import { GuiBuilder } from "./GuiBuilder";

export function PropertiesPanel() {
  const { objects, selectedObjectId, updateObject, selectObject } = useStudio();
  const [activeTab, setActiveTab] = useState<"properties" | "script" | "assets" | "gui">("properties");
  const [expandedSections, setExpandedSections] = useState({
    transform: true,
    appearance: true,
    material: true,
    behavior: true,
    physics: false,
  });
  
  const selectedObject = objects.find((obj) => obj.id === selectedObjectId);
  
  if (!selectedObject || !selectedObject.position || !selectedObject.rotation || !selectedObject.scale) return null;
  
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

  const handleDescriptionChange = (description: string) => {
    updateObject(selectedObject.id, { name: `${selectedObject.type}_${description}` });
  };
  
  const handleToggleAnchored = () => {
    if (!isBaseplate) {
      updateObject(selectedObject.id, { 
        anchored: selectedObject.anchored !== undefined ? !selectedObject.anchored : false 
      });
    }
  };

  const handleTransparencyChange = (value: string) => {
    const numValue = Math.max(0, Math.min(1, parseFloat(value) || 0));
    updateObject(selectedObject.id, { transparency: numValue });
  };

  const handleReflectanceChange = (value: string) => {
    const numValue = Math.max(0, Math.min(1, parseFloat(value) || 0));
    updateObject(selectedObject.id, { reflectance: numValue });
  };

  const handleRoughnessChange = (value: string) => {
    const numValue = Math.max(0, Math.min(1, parseFloat(value) || 0.7));
    updateObject(selectedObject.id, { roughness: numValue });
  };

  const handleMetalnessChange = (value: string) => {
    const numValue = Math.max(0, Math.min(1, parseFloat(value) || 0));
    updateObject(selectedObject.id, { metalness: numValue });
  };

  const handleToggleCanCollide = () => {
    updateObject(selectedObject.id, { 
      canCollide: selectedObject.canCollide !== undefined ? !selectedObject.canCollide : true 
    });
  };

  const handleMassChange = (value: string) => {
    const numValue = Math.max(0.1, parseFloat(value) || 1);
    updateObject(selectedObject.id, { mass: numValue });
  };

  const handleElasticityChange = (value: string) => {
    const numValue = Math.max(0, Math.min(1, parseFloat(value) || 0.5));
    updateObject(selectedObject.id, { elasticity: numValue });
  };

  const handleFrictionChange = (value: string) => {
    const numValue = Math.max(0, Math.min(1, parseFloat(value) || 0.3));
    updateObject(selectedObject.id, { friction: numValue });
  };

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };
  
  return (
    <div className="w-80 bg-gray-800 border-l border-gray-700 p-3 overflow-auto flex flex-col">
      <div className="mb-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Properties</h2>
          <button
            onClick={() => selectObject(null)}
            className="p-1 text-gray-400 hover:text-white hover:bg-gray-700 rounded transition"
            title="Close properties"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="px-3 py-2 bg-gray-700/50 rounded border border-gray-600">
          <input
            type="text"
            value={selectedObject.name}
            onChange={(e) => handleNameChange(e.target.value)}
            className="w-full bg-gray-800 text-sm text-white font-semibold border-0 outline-none placeholder-gray-500"
          />
          <p className="text-xs text-gray-500 mt-1">{selectedObject.type.toUpperCase()}</p>
        </div>
      </div>
      
      <div className="flex gap-1 mb-3 border-b border-gray-700 overflow-x-auto">
        {[
          { id: "properties", label: "Properties" },
          { id: "script", label: "Script" },
          { id: "assets", label: "Assets" },
          { id: "gui", label: "GUI" }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => {
              setActiveTab(tab.id as any);
              console.log("Switched to", tab.id, "tab");
            }}
            className={`px-3 py-1.5 text-xs font-medium transition whitespace-nowrap rounded-t ${
              activeTab === tab.id
                ? "bg-blue-600 text-white"
                : "text-gray-400 hover:text-gray-300 hover:bg-gray-700"
            }`}
            title={`${tab.label} tab`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto space-y-3">
        {activeTab === "properties" && (
          <>
            {/* Transform Section */}
            <div className="bg-gray-700/30 rounded border border-gray-600">
              <button
                onClick={() => {
                  toggleSection("transform");
                  console.log("Transform section toggled");
                }}
                className="w-full flex items-center gap-2 px-3 py-2 hover:bg-gray-700 transition"
              >
                <ChevronDown className={`w-4 h-4 transition ${expandedSections.transform ? "" : "-rotate-90"}`} />
                <Move className="w-4 h-4 text-blue-400" />
                <span className="text-sm font-semibold text-gray-300">Transform</span>
              </button>
              
              {expandedSections.transform && (
                <div className="px-3 py-3 space-y-3 border-t border-gray-600">
                  {/* Position */}
                  <div>
                    <label className="text-xs font-semibold text-gray-300 block mb-1.5">Position</label>
                    <div className="grid grid-cols-3 gap-2">
                      {["X", "Y", "Z"].map((axis, i) => (
                        <div key={axis} className="space-y-1">
                          <label className="text-xs text-gray-500 block">{axis}</label>
                          <input
                            type="number"
                            value={selectedObject.position[i].toFixed(2)}
                            onChange={(e) => handlePositionChange(i, e.target.value)}
                            step="0.1"
                            className="w-full px-2 py-1 bg-gray-900 border border-gray-600 rounded text-white text-xs hover:border-gray-500 focus:border-blue-500 focus:outline-none transition"
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Rotation */}
                  <div>
                    <label className="text-xs font-semibold text-gray-300 block mb-1.5">Rotation</label>
                    <div className="grid grid-cols-3 gap-2">
                      {["X", "Y", "Z"].map((axis, i) => (
                        <div key={`rot-${axis}`} className="space-y-1">
                          <label className="text-xs text-gray-500 block">{axis}</label>
                          <input
                            type="number"
                            value={selectedObject.rotation[i].toFixed(1)}
                            onChange={(e) => handleRotationChange(i, e.target.value)}
                            step="1"
                            className="w-full px-2 py-1 bg-gray-900 border border-gray-600 rounded text-white text-xs hover:border-gray-500 focus:border-blue-500 focus:outline-none transition"
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Size */}
                  <div>
                    <label className="text-xs font-semibold text-gray-300 block mb-1.5">Size</label>
                    <div className="grid grid-cols-3 gap-2">
                      {["X", "Y", "Z"].map((axis, i) => (
                        <div key={`scale-${axis}`} className="space-y-1">
                          <label className="text-xs text-gray-500 block">{axis}</label>
                          <input
                            type="number"
                            value={Math.max(0.1, selectedObject.scale[i]).toFixed(2)}
                            onChange={(e) => handleScaleChange(i, e.target.value)}
                            step="0.1"
                            min="0.1"
                            className="w-full px-2 py-1 bg-gray-900 border border-gray-600 rounded text-white text-xs hover:border-gray-500 focus:border-blue-500 focus:outline-none transition"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Appearance Section */}
            <div className="bg-gray-700/30 rounded border border-gray-600">
              <button
                onClick={() => {
                  toggleSection("appearance");
                  console.log("Appearance section toggled");
                }}
                className="w-full flex items-center gap-2 px-3 py-2 hover:bg-gray-700 transition"
              >
                <ChevronDown className={`w-4 h-4 transition ${expandedSections.appearance ? "" : "-rotate-90"}`} />
                <Palette className="w-4 h-4 text-green-400" />
                <span className="text-sm font-semibold text-gray-300">Appearance</span>
              </button>
              
              {expandedSections.appearance && (
                <div className="px-3 py-3 space-y-2 border-t border-gray-600">
                  <div>
                    <label className="text-xs text-gray-500 block mb-1">Color</label>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={selectedObject.color}
                        onChange={(e) => handleColorChange(e.target.value)}
                        className="w-12 h-8 rounded cursor-pointer border border-gray-600"
                      />
                      <input
                        type="text"
                        value={selectedObject.color}
                        onChange={(e) => handleColorChange(e.target.value)}
                        className="flex-1 px-2 py-1 bg-gray-900 border border-gray-600 rounded text-white text-xs font-mono"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs text-gray-500 block mb-1">Type</label>
                    <p className="px-2 py-1 bg-gray-900/50 rounded text-white text-xs">{selectedObject.type.toUpperCase()}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Material Section */}
            <div className="bg-gray-700/30 rounded border border-gray-600">
              <button
                onClick={() => {
                  toggleSection("material");
                  console.log("Material section toggled");
                }}
                className="w-full flex items-center gap-2 px-3 py-2 hover:bg-gray-700 transition"
              >
                <ChevronDown className={`w-4 h-4 transition ${expandedSections.material ? "" : "-rotate-90"}`} />
                <Palette className="w-4 h-4 text-purple-400" />
                <span className="text-sm font-semibold text-gray-300">Material</span>
              </button>
              
              {expandedSections.material && (
                <div className="px-3 py-3 space-y-3 border-t border-gray-600">
                  <div>
                    <label className="text-xs text-gray-500 block mb-1">Transparency</label>
                    <div className="flex items-center gap-2">
                      <input
                        type="range"
                        min="0"
                        max="1"
                        step="0.1"
                        value={selectedObject.transparency ?? 0}
                        onChange={(e) => handleTransparencyChange(e.target.value)}
                        className="flex-1 h-2 bg-gray-700 rounded cursor-pointer"
                      />
                      <span className="text-xs text-gray-400 w-10 text-right">{((selectedObject.transparency ?? 0) * 100).toFixed(0)}%</span>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs text-gray-500 block mb-1">Reflectance</label>
                    <div className="flex items-center gap-2">
                      <input
                        type="range"
                        min="0"
                        max="1"
                        step="0.1"
                        value={selectedObject.reflectance ?? 0}
                        onChange={(e) => handleReflectanceChange(e.target.value)}
                        className="flex-1 h-2 bg-gray-700 rounded cursor-pointer"
                      />
                      <span className="text-xs text-gray-400 w-10 text-right">{((selectedObject.reflectance ?? 0) * 100).toFixed(0)}%</span>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs text-gray-500 block mb-1">Roughness</label>
                    <div className="flex items-center gap-2">
                      <input
                        type="range"
                        min="0"
                        max="1"
                        step="0.1"
                        value={selectedObject.roughness ?? 0.7}
                        onChange={(e) => handleRoughnessChange(e.target.value)}
                        className="flex-1 h-2 bg-gray-700 rounded cursor-pointer"
                      />
                      <span className="text-xs text-gray-400 w-10 text-right">{((selectedObject.roughness ?? 0.7) * 100).toFixed(0)}%</span>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs text-gray-500 block mb-1">Metalness</label>
                    <div className="flex items-center gap-2">
                      <input
                        type="range"
                        min="0"
                        max="1"
                        step="0.1"
                        value={selectedObject.metalness ?? 0}
                        onChange={(e) => handleMetalnessChange(e.target.value)}
                        className="flex-1 h-2 bg-gray-700 rounded cursor-pointer"
                      />
                      <span className="text-xs text-gray-400 w-10 text-right">{((selectedObject.metalness ?? 0) * 100).toFixed(0)}%</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Behavior Section */}
            <div className="bg-gray-700/30 rounded border border-gray-600">
              <button
                onClick={() => {
                  toggleSection("behavior");
                  console.log("Behavior section toggled");
                }}
                className="w-full flex items-center gap-2 px-3 py-2 hover:bg-gray-700 transition"
              >
                <ChevronDown className={`w-4 h-4 transition ${expandedSections.behavior ? "" : "-rotate-90"}`} />
                <Lock className="w-4 h-4 text-yellow-400" />
                <span className="text-sm font-semibold text-gray-300">Behavior</span>
              </button>
              
              {expandedSections.behavior && (
                <div className="px-3 py-3 space-y-2 border-t border-gray-600">
                  <button
                    onClick={handleToggleAnchored}
                    disabled={isBaseplate}
                    className={`w-full flex items-center gap-2 px-3 py-2 rounded text-sm font-semibold transition ${
                      selectedObject.anchored
                        ? "bg-blue-600/30 text-blue-300 hover:bg-blue-600/40"
                        : "bg-red-600/30 text-red-300 hover:bg-red-600/40"
                    } ${isBaseplate ? "opacity-50 cursor-not-allowed" : ""}`}
                  >
                    {selectedObject.anchored ? <Lock className="w-4 h-4" /> : <Unlock className="w-4 h-4" />}
                    {selectedObject.anchored ? "Anchored" : "Unanchored"}
                  </button>
                  <p className="text-xs text-gray-500">
                    {selectedObject.anchored ? "Object stays in place" : "Object falls with gravity"}
                  </p>

                  <button
                    onClick={handleToggleCanCollide}
                    className={`w-full flex items-center gap-2 px-3 py-2 rounded text-sm font-semibold transition ${
                      selectedObject.canCollide !== false
                        ? "bg-green-600/30 text-green-300 hover:bg-green-600/40"
                        : "bg-red-600/30 text-red-300 hover:bg-red-600/40"
                    }`}
                  >
                    {selectedObject.canCollide !== false ? <Lock className="w-4 h-4" /> : <Unlock className="w-4 h-4" />}
                    {selectedObject.canCollide !== false ? "Can Collide" : "No Collision"}
                  </button>
                  <p className="text-xs text-gray-500">
                    {selectedObject.canCollide !== false ? "Object blocks other objects" : "Passes through objects"}
                  </p>
                </div>
              )}
            </div>

            {/* Physics Section */}
            <div className="bg-gray-700/30 rounded border border-gray-600">
              <button
                onClick={() => toggleSection("physics")}
                className="w-full flex items-center gap-2 px-3 py-2 hover:bg-gray-700 transition"
              >
                <ChevronDown className={`w-4 h-4 transition ${expandedSections.physics ? "" : "-rotate-90"}`} />
                <Move className="w-4 h-4 text-cyan-400" />
                <span className="text-sm font-semibold text-gray-300">Physics</span>
              </button>
              
              {expandedSections.physics && !selectedObject.anchored && (
                <div className="px-3 py-3 space-y-3 border-t border-gray-600">
                  <div>
                    <label className="text-xs text-gray-500 block mb-1">Mass ({(selectedObject.mass ?? 1).toFixed(2)})</label>
                    <input
                      type="range"
                      min="0.1"
                      max="10"
                      step="0.1"
                      value={selectedObject.mass ?? 1}
                      onChange={(e) => handleMassChange(e.target.value)}
                      className="w-full h-2 bg-gray-700 rounded cursor-pointer"
                    />
                  </div>

                  <div>
                    <label className="text-xs text-gray-500 block mb-1">Elasticity ({((selectedObject.elasticity ?? 0.5) * 100).toFixed(0)}%)</label>
                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.1"
                      value={selectedObject.elasticity ?? 0.5}
                      onChange={(e) => handleElasticityChange(e.target.value)}
                      className="w-full h-2 bg-gray-700 rounded cursor-pointer"
                    />
                  </div>

                  <div>
                    <label className="text-xs text-gray-500 block mb-1">Friction ({((selectedObject.friction ?? 0.3) * 100).toFixed(0)}%)</label>
                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.1"
                      value={selectedObject.friction ?? 0.3}
                      onChange={(e) => handleFrictionChange(e.target.value)}
                      className="w-full h-2 bg-gray-700 rounded cursor-pointer"
                    />
                  </div>
                </div>
              )}
              {expandedSections.physics && selectedObject.anchored && (
                <div className="px-3 py-3 text-xs text-gray-400 border-t border-gray-600">
                  Physics disabled for anchored objects
                </div>
              )}
            </div>
          </>
        )}

        {activeTab === "script" && <LuaScriptEditor />}
        {activeTab === "assets" && <AssetImporter />}
        {activeTab === "gui" && (
          <div className="space-y-2 p-3">
            <button
              onClick={() => window.dispatchEvent(new CustomEvent("openGuiEditor"))}
              className="w-full px-3 py-2 bg-blue-900/50 text-blue-300 rounded hover:bg-blue-900"
            >
              Open Fullscreen GUI Editor
            </button>
            <GuiBuilder />
          </div>
        )}
      </div>
    </div>
  );
}
