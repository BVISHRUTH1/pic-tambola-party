import { useState } from "react";
import LandingScreen from "@/components/game/LandingScreen";
import SetupScreen from "@/components/game/SetupScreen";
import GameScreen from "@/components/game/GameScreen";

export type GameImage = {
  emoji?: string;
  imageUrl?: string;
  desc: string;
};

export type GameMode = "landing" | "setup" | "playing";

const Index = () => {
  const [gameMode, setGameMode] = useState<GameMode>("landing");
  const [gameImages, setGameImages] = useState<GameImage[]>([]);

  const [isOnlineMode, setIsOnlineMode] = useState(false);

  const handleStartSetup = (isOnline: boolean) => {
    setIsOnlineMode(isOnline);
    setGameMode("setup");
  };

  const handleStartGame = (images: GameImage[]) => {
    setGameImages(images);
    setGameMode("playing");
  };

  const handleBackToLanding = () => {
    setGameMode("landing");
    setGameImages([]);
  };

  const handleBackToSetup = () => {
    setGameMode("setup");
  };

  return (
    <div className="min-h-screen bg-gradient-game">
      {gameMode === "landing" && <LandingScreen onStartSetup={handleStartSetup} />}
      {gameMode === "setup" && (
        <SetupScreen 
          onStartGame={handleStartGame} 
          onBack={handleBackToLanding}
          isOnlineMode={isOnlineMode}
        />
      )}
      {gameMode === "playing" && (
        <GameScreen
          gameImages={gameImages}
          onBack={handleBackToSetup}
          onReset={() => setGameMode("setup")}
        />
      )}
    </div>
  );
};

export default Index;
