import { create } from "zustand";

export type TutorialStep = 
  | "welcome"
  | "create-object"
  | "transform-object"
  | "script-object"
  | "add-gui"
  | "play-world"
  | "save-world"
  | "complete";

interface TutorialState {
  isActive: boolean;
  currentStep: TutorialStep;
  completedSteps: TutorialStep[];
  
  startTutorial: () => void;
  endTutorial: () => void;
  nextStep: () => void;
  previousStep: () => void;
  goToStep: (step: TutorialStep) => void;
  markStepComplete: (step: TutorialStep) => void;
}

const tutorialOrder: TutorialStep[] = [
  "welcome",
  "create-object",
  "transform-object",
  "script-object",
  "add-gui",
  "play-world",
  "save-world",
  "complete"
];

export const useTutorial = create<TutorialState>((set, get) => ({
  isActive: false,
  currentStep: "welcome",
  completedSteps: [],

  startTutorial: () => {
    set({ isActive: true, currentStep: "welcome", completedSteps: [] });
  },

  endTutorial: () => {
    set({ isActive: false });
  },

  nextStep: () => {
    const { currentStep } = get();
    const currentIndex = tutorialOrder.indexOf(currentStep);
    if (currentIndex < tutorialOrder.length - 1) {
      const nextStep = tutorialOrder[currentIndex + 1];
      set((state) => ({
        currentStep: nextStep,
        completedSteps: Array.from(new Set([...state.completedSteps, currentStep]))
      }));
    }
  },

  previousStep: () => {
    const { currentStep } = get();
    const currentIndex = tutorialOrder.indexOf(currentStep);
    if (currentIndex > 0) {
      set({ currentStep: tutorialOrder[currentIndex - 1] });
    }
  },

  goToStep: (step: TutorialStep) => {
    set({ currentStep: step });
  },

  markStepComplete: (step: TutorialStep) => {
    set((state) => ({
      completedSteps: Array.from(new Set([...state.completedSteps, step]))
    }));
  }
}));
