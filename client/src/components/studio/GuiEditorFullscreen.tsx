import { usePlayerGui, GuiElementType } from "@/lib/stores/usePlayerGui";
import { X, Trash2, Copy, Move, Maximize2, Grid3x3, Plus, ChevronUp, ChevronDown } from "lucide-react";
import { useState, useRef, useEffect } from "react";

export function GuiEditorFullscreen({ onClose }: { onClose: () => void }) {
  const { elements, selectedElementId, addElement, removeElement, updateElement, selectElement } = usePlayerGui();
  const [dragging, setDragging] = useState<string | null>(null);
  const [resizing, setResizing] = useState<string | null>(null);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [resizeStart, setResizeStart] = useState({ x: 0, y: 0, w: 0, h: 0 });
  const [snapping, setSnapping] = useState(true);
  const canvasRef = useRef<HTMLDivElement>(null);
  const GRID_SIZE = 10;

  const selectedElement = elements.find(e => e.id === selectedElementId);

  const generateId = () => Math.random().toString(36).substring(2, 15);

  const addGuiElement = (type: GuiElementType) => {
    const id = generateId();
    const centerX = Math.max(100, (typeof window !== 'undefined' ? window.innerWidth : 1000) / 2 - 60);
    const centerY = Math.max(100, (typeof window !== 'undefined' ? window.innerHeight : 800) / 2 - 30);
    
    addElement({
      id,
      type,
      text: type === "label" || type === "button" ? "New " + type : "",
      x: Math.round(centerX / GRID_SIZE) * GRID_SIZE,
      y: Math.round(centerY / GRID_SIZE) * GRID_SIZE,
      width: 120,
      height: 40,
      backgroundColor: "#2563eb",
      textColor: "#ffffff",
      fontSize: 14,
      visible: true,
      borderRadius: 4,
      borderWidth: 1,
      borderColor: "rgba(255,255,255,0.2)"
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
      setResizeStart({
        x: e.clientX,
        y: e.clientY,
        w: el.width,
        h: el.height
      });
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (dragging) {
      const el = elements.find(el => el.id === dragging);
      if (el && canvasRef.current) {
        const rect = canvasRef.current.getBoundingClientRect();
        let newX = e.clientX - rect.left - dragOffset.x;
        let newY = e.clientY - rect.top - dragOffset.y;
        
        if (snapping) {
          newX = Math.round(newX / GRID_SIZE) * GRID_SIZE;
          newY = Math.round(newY / GRID_SIZE) * GRID_SIZE;
        }
        
        newX = Math.max(0, Math.min(newX, rect.width - el.width));
        newY = Math.max(0, Math.min(newY, rect.height - el.height));
        updateElement(dragging, { x: newX, y: newY });
      }
    } else if (resizing && selectedElement) {
      let newWidth = resizeStart.w + (e.clientX - resizeStart.x);
      let newHeight = resizeStart.h + (e.clientY - resizeStart.y);
      
      newWidth = Math.max(30, newWidth);
      newHeight = Math.max(20, newHeight);
      
      if (snapping) {
        newWidth = Math.round(newWidth / GRID_SIZE) * GRID_SIZE;
        newHeight = Math.round(newHeight / GRID_SIZE) * GRID_SIZE;
      }
      
      updateElement(selectedElementId!, { width: newWidth, height: newHeight });
    }
  };

  const handleMouseUp = () => {
    setDragging(null);
    setResizing(null);
  };

  const moveLayer = (elementId: string, direction: "up" | "down") => {
    const currentIndex = elements.findIndex(e => e.id === elementId);
    if (currentIndex === -1) return;

    const newElements = [...elements];
    if (direction === "up" && currentIndex < elements.length - 1) {
      [newElements[currentIndex], newElements[currentIndex + 1]] = [newElements[currentIndex + 1], newElements[currentIndex]];
    } else if (direction === "down" && currentIndex > 0) {
      [newElements[currentIndex], newElements[currentIndex - 1]] = [newElements[currentIndex - 1], newElements[currentIndex]];
    }
  };

  const duplicateElement = (elementId: string) => {
    const el = elements.find(e => e.id === elementId);
    if (!el) return;
    
    const newId = generateId();
    addElement({
      ...el,
      id: newId,
      x: el.x + 20,
      y: el.y + 20
    });
  };

  return (
    <div className="fixed inset-0 bg-slate-950 flex flex-col z-50">
      {/* Top Toolbar */}
      <div className="bg-slate-900 border-b border-slate-700 p-3 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <h2 className="text-white font-semibold text-lg">GUI Editor</h2>
          <label className="flex items-center gap-2 text-sm text-slate-300 cursor-pointer ml-4">
            <input type="checkbox" checked={snapping} onChange={(e) => setSnapping(e.target.checked)} className="w-4 h-4" />
            Snap to Grid ({GRID_SIZE}px)
          </label>
        </div>
        
        <div className="flex items-center gap-2">
          <button
            onClick={() => addGuiElement("button")}
            className="px-3 py-1.5 bg-blue-900/50 text-blue-300 text-sm rounded hover:bg-blue-900"
            title="Add Button"
          >
            + Button
          </button>
          <button
            onClick={() => addGuiElement("label")}
            className="px-3 py-1.5 bg-purple-900/50 text-purple-300 text-sm rounded hover:bg-purple-900"
            title="Add Label"
          >
            + Label
          </button>
          <button
            onClick={() => addGuiElement("textbox")}
            className="px-3 py-1.5 bg-green-900/50 text-green-300 text-sm rounded hover:bg-green-900"
            title="Add Textbox"
          >
            + Textbox
          </button>
          <button
            onClick={() => addGuiElement("frame")}
            className="px-3 py-1.5 bg-orange-900/50 text-orange-300 text-sm rounded hover:bg-orange-900"
            title="Add Frame"
          >
            + Frame
          </button>
          <button
            onClick={() => addGuiElement("image")}
            className="px-3 py-1.5 bg-pink-900/50 text-pink-300 text-sm rounded hover:bg-pink-900"
            title="Add Image"
          >
            + Image
          </button>
          
          <div className="w-px h-6 bg-slate-700 mx-2"></div>
          
          <button
            onClick={onClose}
            className="px-3 py-1.5 bg-red-900/50 text-red-300 text-sm rounded hover:bg-red-900"
            title="Close Editor"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden gap-4 p-4">
        {/* Canvas */}
        <div className="flex-1 flex flex-col">
          <div
            ref={canvasRef}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            className="flex-1 border-2 border-slate-600 rounded bg-gradient-to-br from-slate-900 to-black relative overflow-hidden"
            style={{
              backgroundImage: snapping ? `linear-gradient(0deg, rgba(100,116,139,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(100,116,139,0.1) 1px, transparent 1px)` : 'none',
              backgroundSize: snapping ? `${GRID_SIZE}px ${GRID_SIZE}px` : 'auto'
            }}
          >
            {/* Elements */}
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
                  borderRadius: `${el.borderRadius ?? 4}px`,
                  border: selectedElementId === el.id 
                    ? "3px solid #3b82f6" 
                    : `${el.borderWidth ?? 1}px solid ${el.borderColor ?? 'rgba(255,255,255,0.2)'}`,
                  userSelect: "none",
                  overflow: "hidden",
                  boxShadow: selectedElementId === el.id ? "0 0 20px rgba(59,130,246,0.5)" : 'none'
                }}
                className="group"
              >
                <div className="pointer-events-none text-center truncate px-2 w-full">{el.text}</div>

                {/* Resize handle */}
                {selectedElementId === el.id && (
                  <>
                    <div
                      onMouseDown={(e) => handleCanvasMouseDown(e, el.id, "resize")}
                      style={{
                        position: "absolute",
                        bottom: "-6px",
                        right: "-6px",
                        width: "12px",
                        height: "12px",
                        backgroundColor: "#3b82f6",
                        cursor: "nwse-resize",
                        borderRadius: "2px"
                      }}
                    />
                  </>
                )}
              </div>
            ))}

            {elements.filter(e => e.visible).length === 0 && (
              <div className="absolute inset-0 flex items-center justify-center text-slate-500 text-lg pointer-events-none">
                Click a button above to add GUI elements
              </div>
            )}
          </div>
        </div>

        {/* Properties Panel */}
        <div className="w-80 bg-slate-800/50 border border-slate-700 rounded p-4 overflow-y-auto space-y-4 max-h-full">
          <h3 className="font-semibold text-slate-200">Elements ({elements.length})</h3>
          
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {elements.map((el, idx) => (
              <div
                key={el.id}
                onClick={() => selectElement(el.id)}
                className={`p-3 rounded cursor-pointer text-sm transition ${
                  selectedElementId === el.id
                    ? "bg-blue-900/50 border border-blue-500"
                    : "bg-slate-700/50 hover:bg-slate-700"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-slate-200 font-mono">{el.type}</span>
                  <span className="text-slate-400 text-xs">{idx + 1}</span>
                </div>
                <div className="flex gap-1">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      duplicateElement(el.id);
                    }}
                    className="flex-1 px-2 py-1 text-xs bg-slate-600 hover:bg-slate-500 rounded"
                    title="Duplicate"
                  >
                    <Copy className="w-3 h-3 inline mr-1" /> Dup
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      removeElement(el.id);
                    }}
                    className="px-2 py-1 text-xs bg-red-900/50 text-red-300 hover:bg-red-900 rounded"
                    title="Delete"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {selectedElement && (
            <>
              <div className="border-t border-slate-600 pt-4">
                <h4 className="font-semibold text-slate-200 mb-3">Properties</h4>
                
                {/* Text */}
                <div className="mb-3">
                  <label className="text-xs text-slate-400 block mb-1">Text</label>
                  <input
                    type="text"
                    value={selectedElement.text}
                    onChange={(e) => updateElement(selectedElement.id, { text: e.target.value })}
                    className="w-full px-2 py-1.5 bg-slate-900 border border-slate-600 rounded text-white text-sm"
                  />
                </div>

                {/* Position */}
                <div className="grid grid-cols-2 gap-2 mb-3">
                  <div>
                    <label className="text-xs text-slate-400">X</label>
                    <input
                      type="number"
                      value={Math.round(selectedElement.x || 0)}
                      onChange={(e) => updateElement(selectedElement.id, { x: isNaN(parseInt(e.target.value)) ? 0 : parseInt(e.target.value) })}
                      className="w-full px-2 py-1 bg-slate-900 border border-slate-600 rounded text-white text-xs"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-slate-400">Y</label>
                    <input
                      type="number"
                      value={Math.round(selectedElement.y || 0)}
                      onChange={(e) => updateElement(selectedElement.id, { y: isNaN(parseInt(e.target.value)) ? 0 : parseInt(e.target.value) })}
                      className="w-full px-2 py-1 bg-slate-900 border border-slate-600 rounded text-white text-xs"
                    />
                  </div>
                </div>

                {/* Size */}
                <div className="grid grid-cols-2 gap-2 mb-3">
                  <div>
                    <label className="text-xs text-slate-400">W</label>
                    <input
                      type="number"
                      value={Math.round(selectedElement.width || 120)}
                      onChange={(e) => updateElement(selectedElement.id, { width: Math.max(30, isNaN(parseInt(e.target.value)) ? 120 : parseInt(e.target.value)) })}
                      className="w-full px-2 py-1 bg-slate-900 border border-slate-600 rounded text-white text-xs"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-slate-400">H</label>
                    <input
                      type="number"
                      value={Math.round(selectedElement.height || 40)}
                      onChange={(e) => updateElement(selectedElement.id, { height: Math.max(20, isNaN(parseInt(e.target.value)) ? 40 : parseInt(e.target.value)) })}
                      className="w-full px-2 py-1 bg-slate-900 border border-slate-600 rounded text-white text-xs"
                    />
                  </div>
                </div>

                {/* Colors */}
                <div className="mb-3">
                  <label className="text-xs text-slate-400 block mb-1">Background</label>
                  <div className="flex gap-2">
                    <input
                      type="color"
                      value={selectedElement.backgroundColor}
                      onChange={(e) => updateElement(selectedElement.id, { backgroundColor: e.target.value })}
                      className="w-12 h-8 rounded cursor-pointer"
                    />
                    <input
                      type="text"
                      value={selectedElement.backgroundColor}
                      onChange={(e) => updateElement(selectedElement.id, { backgroundColor: e.target.value })}
                      className="flex-1 px-2 py-1 bg-slate-900 border border-slate-600 rounded text-white text-xs"
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <label className="text-xs text-slate-400 block mb-1">Text Color</label>
                  <div className="flex gap-2">
                    <input
                      type="color"
                      value={selectedElement.textColor}
                      onChange={(e) => updateElement(selectedElement.id, { textColor: e.target.value })}
                      className="w-12 h-8 rounded cursor-pointer"
                    />
                    <input
                      type="text"
                      value={selectedElement.textColor}
                      onChange={(e) => updateElement(selectedElement.id, { textColor: e.target.value })}
                      className="flex-1 px-2 py-1 bg-slate-900 border border-slate-600 rounded text-white text-xs"
                    />
                  </div>
                </div>

                {/* Font Size */}
                <div className="mb-3">
                  <label className="text-xs text-slate-400">Font Size</label>
                  <input
                    type="number"
                    value={selectedElement.fontSize || 14}
                    onChange={(e) => updateElement(selectedElement.id, { fontSize: Math.max(8, isNaN(parseInt(e.target.value)) ? 14 : parseInt(e.target.value)) })}
                    className="w-full px-2 py-1 bg-slate-900 border border-slate-600 rounded text-white text-xs"
                  />
                </div>

                {/* Border Radius */}
                <div className="mb-3">
                  <label className="text-xs text-slate-400">Border Radius</label>
                  <input
                    type="number"
                    value={selectedElement.borderRadius ?? 4}
                    onChange={(e) => updateElement(selectedElement.id, { borderRadius: Math.max(0, isNaN(parseInt(e.target.value)) ? 4 : parseInt(e.target.value)) })}
                    className="w-full px-2 py-1 bg-slate-900 border border-slate-600 rounded text-white text-xs"
                  />
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
