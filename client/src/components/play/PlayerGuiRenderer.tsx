import { usePlayerGui } from "@/lib/stores/usePlayerGui";
import { useState, useRef } from "react";

export function PlayerGuiRenderer() {
  const { elements, updateElement } = usePlayerGui();
  const [inputValues, setInputValues] = useState<Record<string, string>>({});
  const [dragging, setDragging] = useState<string | null>(null);
  const [resizing, setResizing] = useState<string | null>(null);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0, elemX: 0, elemY: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  if (elements.length === 0) return null;

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>, elementId: string, action: "move" | "resize") => {
    e.preventDefault();
    const el = elements.find(elem => elem.id === elementId);
    if (!el) return;

    if (action === "move") {
      setDragging(elementId);
      setDragStart({
        x: e.clientX,
        y: e.clientY,
        elemX: el.x,
        elemY: el.y
      });
    } else if (action === "resize") {
      setResizing(elementId);
      setDragStart({
        x: e.clientX,
        y: e.clientY,
        elemX: el.width,
        elemY: el.height
      });
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (dragging) {
      const el = elements.find(elem => elem.id === dragging);
      if (el && containerRef.current) {
        const deltaX = e.clientX - dragStart.x;
        const deltaY = e.clientY - dragStart.y;
        const rect = containerRef.current.getBoundingClientRect();
        
        const newX = Math.max(0, Math.min(dragStart.elemX + deltaX, rect.width - el.width));
        const newY = Math.max(0, Math.min(dragStart.elemY + deltaY, rect.height - el.height));
        
        updateElement(dragging, { x: newX, y: newY });
      }
    } else if (resizing) {
      const el = elements.find(elem => elem.id === resizing);
      if (el) {
        const deltaX = e.clientX - dragStart.x;
        const deltaY = e.clientY - dragStart.y;
        
        const newWidth = Math.max(40, dragStart.elemX + deltaX);
        const newHeight = Math.max(25, dragStart.elemY + deltaY);
        
        updateElement(resizing, { width: newWidth, height: newHeight });
      }
    }
  };

  const handleMouseUp = () => {
    setDragging(null);
    setResizing(null);
  };

  return (
    <div 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      className="absolute inset-0 pointer-events-none select-none"
    >
      {elements.filter(e => e.visible).map((el) => (
        <div
          key={el.id}
          onMouseDown={(e) => handleMouseDown(e, el.id, "move")}
          style={{
            position: "absolute",
            left: `${el.x}px`,
            top: `${el.y}px`,
            width: `${el.width}px`,
            height: `${el.height}px`,
            pointerEvents: "auto",
            cursor: dragging === el.id ? "grabbing" : "grab"
          }}
          className="group"
        >
          {el.type === "button" && (
            <button
              onClick={() => console.log(`Button clicked: ${el.text}`)}
              style={{
                width: "100%",
                height: "100%",
                backgroundColor: el.backgroundColor,
                color: el.textColor,
                fontSize: `${el.fontSize}px`,
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
                fontWeight: "500",
                pointerEvents: "auto"
              }}
              className="hover:opacity-80 transition"
            >
              {el.text}
            </button>
          )}

          {el.type === "label" && (
            <div
              style={{
                width: "100%",
                height: "100%",
                backgroundColor: el.backgroundColor,
                color: el.textColor,
                fontSize: `${el.fontSize}px`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "4px",
                padding: "8px",
                boxSizing: "border-box",
                pointerEvents: "none"
              }}
            >
              {el.text}
            </div>
          )}

          {el.type === "textbox" && (
            <input
              type="text"
              value={inputValues[el.id] || ""}
              onChange={(e) => setInputValues({ ...inputValues, [el.id]: e.target.value })}
              onClick={(e) => e.stopPropagation()}
              placeholder={el.text}
              style={{
                width: "100%",
                height: "100%",
                backgroundColor: el.backgroundColor,
                color: el.textColor,
                fontSize: `${el.fontSize}px`,
                border: "2px solid rgba(255,255,255,0.3)",
                borderRadius: "4px",
                padding: "8px",
                boxSizing: "border-box",
                pointerEvents: "auto"
              }}
              className="placeholder-gray-400"
            />
          )}

          {el.type === "frame" && (
            <div
              style={{
                width: "100%",
                height: "100%",
                backgroundColor: el.backgroundColor,
                borderRadius: "4px",
                border: "1px solid rgba(255,255,255,0.2)",
                padding: "8px",
                boxSizing: "border-box",
                pointerEvents: "none"
              }}
            >
              {el.text && (
                <div style={{ color: el.textColor, fontSize: `${el.fontSize}px`, fontWeight: "bold" }}>
                  {el.text}
                </div>
              )}
            </div>
          )}

          {/* Resize handle */}
          <div
            onMouseDown={(e) => {
              e.stopPropagation();
              handleMouseDown(e, el.id, "resize");
            }}
            style={{
              position: "absolute",
              bottom: "0",
              right: "0",
              width: "12px",
              height: "12px",
              backgroundColor: "#3b82f6",
              cursor: resizing === el.id ? "nwse-resize" : "nwse-resize",
              pointerEvents: "auto",
              opacity: 0.6
            }}
            className="hover:opacity-100 transition group-hover:opacity-100"
          />
        </div>
      ))}
    </div>
  );
}
