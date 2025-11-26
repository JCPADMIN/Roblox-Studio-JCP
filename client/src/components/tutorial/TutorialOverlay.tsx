import { useTutorial } from "@/lib/stores/useTutorial";
import { ChevronRight, ChevronLeft, X } from "lucide-react";

export function TutorialOverlay() {
  const { isActive, currentStep, endTutorial, nextStep, previousStep } = useTutorial();

  if (!isActive) return null;

  const tutorials = {
    welcome: {
      title: "Welcome to Roblox Studio Clone",
      description: "Learn how to create amazing 3D worlds! This tutorial will guide you through the basics.",
      highlights: "Create objects, write scripts, design UIs, and play your creations.",
      action: "Let's get started!"
    },
    "create-object": {
      title: "Creating Objects",
      description: "Start by creating objects in your world.",
      highlights: "Go to Studio → Click the object type (Cube, Sphere, etc) in the left sidebar → Click in the canvas to place it.",
      action: "Create your first object"
    },
    "transform-object": {
      title: "Moving & Rotating Objects",
      description: "Modify your objects with Transform Controls.",
      highlights: "Select an object → Use the gizmo (move/rotate/scale icons) to transform it. Or edit Position/Rotation/Scale in the Properties panel on the right.",
      action: "Move and rotate an object"
    },
    "script-object": {
      title: "Adding Scripts",
      description: "Make objects interactive with scripts.",
      highlights: "Select an object → Click the 'Script' tab in the Inspector → Click 'Examples' to see ready-made scripts like Rotate, Bounce, and Color Cycle.",
      action: "Add a script to an object"
    },
    "add-gui": {
      title: "Creating Game UI",
      description: "Build menus and displays with GUI elements.",
      highlights: "In the Inspector, click the 'GUI' tab → Click '+ Button' to add UI elements → Drag to move, resize with the blue corner handle → Customize colors and text.",
      action: "Create a button"
    },
    "play-world": {
      title: "Playing Your World",
      description: "See your creation come to life!",
      highlights: "Click 'Play' in the top toolbar to enter first-person mode. Use WASD to move, Space to jump, mouse to look around. Press ESC to exit.",
      action: "Play your world"
    },
    "save-world": {
      title: "Saving Your World",
      description: "Save your creations for later.",
      highlights: "Click the world name at the top → Enter a name and description → Save. Your worlds appear in the Gallery where you can load them anytime.",
      action: "Save your world"
    },
    complete: {
      title: "Tutorial Complete!",
      description: "You're ready to build amazing worlds!",
      highlights: "Explore the full editor, experiment with different object types, combine scripts and GUI elements, and share your creations.",
      action: "Start Building!"
    }
  };

  const tutorial = tutorials[currentStep as keyof typeof tutorials];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md">
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl p-6 max-w-md w-full mx-4 border border-slate-700 shadow-2xl transform transition-all">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-white">{tutorial.title}</h2>
          <button
            onClick={endTutorial}
            className="p-1 text-slate-400 hover:text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-sm text-slate-300 mb-4">{tutorial.description}</p>

        <div className="bg-gradient-to-r from-blue-900/40 to-blue-800/40 border border-blue-500/40 rounded-lg p-4 mb-6 backdrop-blur-sm">
          <p className="text-sm text-blue-100 font-medium">{tutorial.highlights}</p>
        </div>

        <div className="flex items-center justify-between">
          <button
            onClick={previousStep}
            disabled={currentStep === "welcome"}
            className="flex items-center gap-1 px-3 py-2 text-sm rounded bg-slate-700 hover:bg-slate-600 text-white disabled:opacity-50 disabled:cursor-not-allowed transition"
          >
            <ChevronLeft className="w-4 h-4" />
            Back
          </button>

          <div className="flex gap-1">
            {tutorials && Object.keys(tutorials).map((step, idx) => (
              <div
                key={step}
                className={`w-2 h-2 rounded-full transition ${
                  step === currentStep
                    ? "bg-blue-500"
                    : "bg-slate-600"
                }`}
              />
            ))}
          </div>

          <button
            onClick={nextStep}
            disabled={currentStep === "complete"}
            className="flex items-center gap-1 px-3 py-2 text-sm rounded bg-blue-600 hover:bg-blue-700 text-white disabled:opacity-50 disabled:cursor-not-allowed transition"
          >
            {currentStep === "complete" ? "Done" : "Next"}
            {currentStep !== "complete" && <ChevronRight className="w-4 h-4" />}
          </button>
        </div>

        <p className="text-xs text-slate-500 mt-4 text-center">
          Step {Object.keys(tutorials).indexOf(currentStep) + 1} of {Object.keys(tutorials).length}
        </p>
      </div>
    </div>
  );
}
