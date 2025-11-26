import { usePlayerGui, GuiElementType } from "@/lib/stores/usePlayerGui";
import { Plus, Trash2, X, Move, Maximize2 } from "lucide-react";
import { useState, useRef } from "react";

export function GuiBuilder() {
  const { elements, selectedElementId, addElement, removeElement, updateElement, selectElement } = usePlayerGui();
  const [showPreview, setShowPreview] = useState(false);
  const [dragging, setDragging] = useState<string | null>(null);
  const [resizing, setResizing] = useState<string | null>(null);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const canvasRef = useRef<HTMLDivElement>(null);

  const selectedElement = elements.find(e => e.id === selectedElementId);
  const generateId = () => Math.random().toString(36).substring(2, 15);

  const addGuiElement = (type: GuiElementType) => {
    const id = generateId();
    addElement({
      id,
      type,
      text: type === "label" || type === "button" ? "New " + type : "",
      x: 10,
      y: 10 + elements.length * 40,
      width: 120,
      height: 30,
      backgroundColor: "#2563eb",
      textColor: "#ffffff",
      fontSize: 14,
      visible: true
    });
  };

  const handleCanvasMouseDown = (e: React.MouseEvent<HTMLDivElement>, elementId: string, action: "move" | "resize") => {
    e.stopPropagation();
    const el = elements.find(el => el.id === elementId);
    if (!el) return;

    selectElement(elementId);

    if (action === "move") {
      setDragging(elementId);
      setDragOffset({
        x: e.clientX - el.x,
        y: e.clientY - el.y
      });
    } else if (action === "resize") {
      setResizing(elementId);
      setDragOffset({
        x: e.clientX,
        y: e.clientY
      });
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (dragging) {
      const el = elements.find(el => el.id === dragging);
      if (el && canvasRef.current) {
        const rect = canvasRef.current.getBoundingClientRect();
        const newX = Math.max(0, Math.min(e.clientX - rect.left - dragOffset.x, rect.width - el.width));
        const newY = Math.max(0, Math.min(e.clientY - rect.top - dragOffset.y, rect.height - el.height));
        updateElement(dragging, { x: newX, y: newY });
      }
    } else if (resizing) {
      const el = elements.find(el => el.id === resizing);
      if (el && canvasRef.current) {
        const rect = canvasRef.current.getBoundingClientRect();
        const newWidth = Math.max(30, e.clientX - rect.left - el.x);
        const newHeight = Math.max(20, e.clientY - rect.top - el.y);
        updateElement(resizing, { width: newWidth, height: newHeight });
      }
    }
  };

  const handleMouseUp = () => {
    setDragging(null);
    setResizing(null);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-slate-300">PlayerGui Elements</h3>
        <button
          onClick={() => setShowPreview(!showPreview)}
          className="text-xs px-2 py-1 bg-blue-900/30 text-blue-300 rounded hover:bg-blue-900/50"
        >
          {showPreview ? "Editor" : "Preview"}
        </button>
      </div>

      {!showPreview ? (
        <>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => addGuiElement("button")}
              className="px-2 py-2 bg-blue-900/30 text-blue-300 text-xs rounded hover:bg-blue-900/50"
            >
              + Button
            </button>
            <button
              onClick={() => addGuiElement("label")}
              className="px-2 py-2 bg-purple-900/30 text-purple-300 text-xs rounded hover:bg-purple-900/50"
            >
              + Label
            </button>
            <button
              onClick={() => addGuiElement("textbox")}
              className="px-2 py-2 bg-green-900/30 text-green-300 text-xs rounded hover:bg-green-900/50"
            >
              + Textbox
            </button>
            <button
              onClick={() => addGuiElement("frame")}
              className="px-2 py-2 bg-orange-900/30 text-orange-300 text-xs rounded hover:bg-orange-900/50"
            >
              + Frame
            </button>
          </div>

          {elements.length > 0 && (
            <div className="border-t border-slate-700 pt-3 space-y-2">
              <h4 className="text-xs font-semibold text-slate-400">Elements ({elements.length})</h4>
              <div className="max-h-40 overflow-y-auto space-y-1">
                {elements.map((el) => (
                  <div
                    key={el.id}
                    onClick={() => selectElement(el.id)}
                    className={`flex items-center justify-between px-2 py-1.5 rounded cursor-pointer text-xs transition ${
                      selectedElementId === el.id
                        ? "bg-blue-900/40 border border-blue-500"
                        : "bg-slate-700 hover:bg-slate-600"
                    }`}
                  >
                    <span className="text-slate-200 truncate">{el.type}: {el.text || "unnamed"}</span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        removeElement(el.id);
                      }}
                      className="text-slate-500 hover:text-red-400"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {selectedElement && (
            <div className="border-t border-slate-700 pt-3 space-y-2">
              <h4 className="text-xs font-semibold text-slate-400">Properties</h4>
              
              <div>
                <label className="text-xs text-slate-500">Text</label>
                <input
                  type="text"
                  value={selectedElement.text}
                  onChange={(e) => updateElement(selectedElement.id, { text: e.target.value })}
                  className="w-full px-2 py-1 bg-slate-900 border border-slate-600 rounded text-white text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs text-slate-500">X</label>
                  <input
                    type="number"
                    value={Math.round(selectedElement.x)}
                    onChange={(e) => updateElement(selectedElement.id, { x: parseInt(e.target.value) })}
                    className="w-full px-2 py-1 bg-slate-900 border border-slate-600 rounded text-white text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-500">Y</label>
                  <input
                    type="number"
                    value={Math.round(selectedElement.y)}
                    onChange={(e) => updateElement(selectedElement.id, { y: parseInt(e.target.value) })}
                    className="w-full px-2 py-1 bg-slate-900 border border-slate-600 rounded text-white text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs text-slate-500">Width</label>
                  <input
                    type="number"
                    value={Math.round(selectedElement.width)}
                    onChange={(e) => updateElement(selectedElement.id, { width: parseInt(e.target.value) })}
                    className="w-full px-2 py-1 bg-slate-900 border border-slate-600 rounded text-white text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-500">Height</label>
                  <input
                    type="number"
                    value={Math.round(selectedElement.height)}
                    onChange={(e) => updateElement(selectedElement.id, { height: parseInt(e.target.value) })}
                    className="w-full px-2 py-1 bg-slate-900 border border-slate-600 rounded text-white text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs text-slate-500">Background Color</label>
                <div className="flex gap-2">
                  <input
                    type="color"
                    value={selectedElement.backgroundColor}
                    onChange={(e) => updateElement(selectedElement.id, { backgroundColor: e.target.value })}
                    className="w-10 h-8 rounded cursor-pointer"
                  />
                  <input
                    type="text"
                    value={selectedElement.backgroundColor}
                    onChange={(e) => updateElement(selectedElement.id, { backgroundColor: e.target.value })}
                    className="flex-1 px-2 py-1 bg-slate-900 border border-slate-600 rounded text-white text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs text-slate-500">Text Color</label>
                <div className="flex gap-2">
                  <input
                    type="color"
                    value={selectedElement.textColor}
                    onChange={(e) => updateElement(selectedElement.id, { textColor: e.target.value })}
                    className="w-10 h-8 rounded cursor-pointer"
                  />
                  <input
                    type="text"
                    value={selectedElement.textColor}
                    onChange={(e) => updateElement(selectedElement.id, { textColor: e.target.value })}
                    className="flex-1 px-2 py-1 bg-slate-900 border border-slate-600 rounded text-white text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs text-slate-500">Font Size</label>
                <input
                  type="number"
                  value={selectedElement.fontSize}
                  onChange={(e) => updateElement(selectedElement.id, { fontSize: parseInt(e.target.value) })}
                  className="w-full px-2 py-1 bg-slate-900 border border-slate-600 rounded text-white text-xs"
                />
              </div>

              <button
                onClick={() => removeElement(selectedElement.id)}
                className="w-full px-2 py-1.5 bg-red-900/30 text-red-300 text-xs rounded hover:bg-red-900/50"
              >
                Delete Element
              </button>
            </div>
          )}
        </>
      ) : (
        <div 
          ref={canvasRef}
          onMouseMove={handleCanvasMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          className="border-2 border-slate-600 rounded bg-black/50 p-4 relative cursor-default select-none" 
          style={{ width: "100%", height: "300px" }}
        >
          {elements.filter(e => e.visible).map((el) => (
            <div
              key={el.id}
              onMouseDown={(e) => handleCanvasMouseDown(e, el.id, "move")}
              style={{
                position: "absolute",
                left: `${el.x}px`,
                top: `${el.y}px`,
                width: `${el.width}px`,
                height: `${el.height}px`,
                backgroundColor: el.backgroundColor,
                color: el.textColor,
                fontSize: `${el.fontSize}px`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: dragging === el.id ? "grabbing" : "grab",
                borderRadius: "4px",
                border: selectedElementId === el.id ? "2px solid #3b82f6" : "1px solid rgba(255,255,255,0.2)",
                userSelect: "none",
                overflow: "hidden"
              }}
              className="group"
            >
              <div className="pointer-events-none text-center truncate px-2">{el.text}</div>
              
              {selectedElementId === el.id && (
                <div
                  onMouseDown={(e) => handleCanvasMouseDown(e, el.id, "resize")}
                  style={{
                    position: "absolute",
                    bottom: "0",
                    right: "0",
                    width: "12px",
                    height: "12px",
                    backgroundColor: "#3b82f6",
                    cursor: resizing === el.id ? "nwse-resize" : "nwse-resize"
                  }}
                  className="opacity-0 group-hover:opacity-100 transition"
                />
              )}
            </div>
          ))}
          
          {elements.filter(e => e.visible).length === 0 && (
            <div className="absolute inset-0 flex items-center justify-center text-slate-500 text-sm">
              Click "Editor" to add elements
            </div>
          )}
        </div>
      )}
    </div>
  );

  function handleCanvasMouseMove(e: React.MouseEvent<HTMLDivElement>): void {
    handleMouseMove(e);
  }
}
