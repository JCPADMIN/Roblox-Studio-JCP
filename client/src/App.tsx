import { useStudio } from "./lib/stores/useStudio";
import { HomePage } from "./components/home/HomePage";
import { StudioEditor } from "./components/studio/StudioEditor";
import { PlayMode } from "./components/play/PlayMode";
import { GalleryPage } from "./components/gallery/GalleryPage";
import { GamesHub } from "./components/games/GamesHub";
import { ProfilePage } from "./components/profile/ProfilePage";
import { TutorialOverlay } from "./components/tutorial/TutorialOverlay";
import { TutorialButton } from "./components/tutorial/TutorialButton";
import "@fontsource/inter";

function App() {
  const { mode } = useStudio();

  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative', overflow: 'hidden' }}>
      {mode === "home" && <HomePage />}
      {mode === "studio" && <StudioEditor />}
      {mode === "play" && <PlayMode />}
      {mode === "gallery" && <GalleryPage />}
      {mode === "games" && <GamesHub />}
      {mode === "profile" && <ProfilePage />}
      
      <TutorialButton />
      <TutorialOverlay />
    </div>
  );
}

export default App;
