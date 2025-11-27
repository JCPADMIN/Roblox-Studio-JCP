import { create } from "zustand";

export type GuiElementType = "button" | "label" | "textbox" | "frame" | "image" | "checkbox" | "slider" | "scrollbar" | "textlabel";

export interface GuiElement {
  id: string;
  type: GuiElementType;
  text: string;
  x: number;
  y: number;
  width: number;
  height: number;
  backgroundColor: string;
  textColor: string;
  fontSize: number;
  onClick?: string;
  visible: boolean;
  zIndex?: number;
  rotation?: number;
  borderRadius?: number;
  borderWidth?: number;
  borderColor?: string;
}

interface PlayerGuiState {
  elements: GuiElement[];
  selectedElementId: string | null;
  
  addElement: (element: GuiElement) => void;
  removeElement: (id: string) => void;
  updateElement: (id: string, updates: Partial<GuiElement>) => void;
  selectElement: (id: string | null) => void;
  clearGui: () => void;
  getGui: () => GuiElement[];
}

export const usePlayerGui = create<PlayerGuiState>((set, get) => ({
  elements: [],
  selectedElementId: null,

  addElement: (element) => {
    set((state) => ({
      elements: [...state.elements, element],
      selectedElementId: element.id
    }));
  },

  removeElement: (id) => {
    set((state) => ({
      elements: state.elements.filter(e => e.id !== id),
      selectedElementId: state.selectedElementId === id ? null : state.selectedElementId
    }));
  },

  updateElement: (id, updates) => {
    set((state) => ({
      elements: state.elements.map(e => e.id === id ? { ...e, ...updates } : e)
    }));
  },

  selectElement: (id) => {
    set({ selectedElementId: id });
  },

  clearGui: () => {
    set({ elements: [], selectedElementId: null });
  },

  getGui: () => get().elements
}));
