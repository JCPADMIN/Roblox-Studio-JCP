import { usePlayerGui } from "@/lib/stores/usePlayerGui";
import { useState } from "react";

export function PlayerGuiRenderer() {
  const { elements } = usePlayerGui();
  const [inputValues, setInputValues] = useState<Record<string, string>>({});

  if (elements.length === 0) return null;

  const handleButtonClick = (elementId: string, onClick?: string) => {
    if (onClick) {
      console.log(`Button clicked: ${onClick}`);
    }
  };

  return (
    <div className="absolute inset-0 pointer-events-none">
      {elements.filter(e => e.visible).map((el) => (
        <div
          key={el.id}
          style={{
            position: "absolute",
            left: `${el.x}px`,
            top: `${el.y}px`,
            width: `${el.width}px`,
            height: `${el.height}px`,
            pointerEvents: "auto"
          }}
        >
          {el.type === "button" && (
            <button
              onClick={() => handleButtonClick(el.id, el.onClick)}
              style={{
                width: "100%",
                height: "100%",
                backgroundColor: el.backgroundColor,
                color: el.textColor,
                fontSize: `${el.fontSize}px`,
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
                fontWeight: "500"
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
                padding: "8px"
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
                boxSizing: "border-box"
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
                padding: "8px"
              }}
            >
              {el.text && (
                <div style={{ color: el.textColor, fontSize: `${el.fontSize}px`, fontWeight: "bold" }}>
                  {el.text}
                </div>
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
