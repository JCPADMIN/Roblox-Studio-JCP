import { useTutorial } from "@/lib/stores/useTutorial";
import { HelpCircle } from "lucide-react";

export function TutorialButton() {
  const { startTutorial } = useTutorial();

  return (
    <button
      onClick={startTutorial}
      className="fixed bottom-4 right-4 z-40 flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-lg transition"
      title="Start Tutorial"
    >
      <HelpCircle className="w-5 h-5" />
      <span className="hidden sm:inline">Tutorial</span>
    </button>
  );
}
