import { useTutorial } from "@/lib/stores/useTutorial";
import { HelpCircle } from "lucide-react";

export function TutorialButton() {
  const { startTutorial } = useTutorial();

  return (
    <button
      onClick={startTutorial}
      className="fixed bottom-4 right-4 z-40 flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-lg shadow-2xl transition-all duration-200 hover:scale-105 font-medium"
      title="Start Tutorial"
    >
      <HelpCircle className="w-5 h-5" />
      <span className="hidden sm:inline">Help</span>
    </button>
  );
}
