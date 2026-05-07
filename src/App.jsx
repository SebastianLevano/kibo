import { GameplayScreen } from "./screens/GameplayScreen.jsx";
import { IntroScreen } from "./screens/IntroScreen.jsx";
import { MissionsScreen } from "./screens/MissionsScreen.jsx";
import { SplashScreen } from "./screens/SplashScreen.jsx";
import { useGameState } from "./hooks/useGameState.js";

export default function App() {
  const game = useGameState();

  return (
    <main className="app-shell">
      {game.screen === "splash" && <SplashScreen game={game} />}
      {game.screen === "intro" && <IntroScreen game={game} />}
      {game.screen === "missions" && <MissionsScreen game={game} />}
      {game.screen === "gameplay" && <GameplayScreen game={game} key={game.level} />}
    </main>
  );
}
