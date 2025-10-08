import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface LandingScreenProps {
  onStartSetup: () => void;
}

const LandingScreen = ({ onStartSetup }: LandingScreenProps) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 md:p-10">
      <div className="max-w-6xl w-full">
        <div className="text-center mb-10">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            🎯 Image Tambola
          </h1>
          <p className="text-xl text-white/90">
            The classic game reimagined with pictures!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          <Card className="p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
            <div className="text-center">
              <div className="text-6xl mb-6">🎮</div>
              <h2 className="text-2xl font-bold mb-4 text-card-foreground">
                Start New Game
              </h2>
              <p className="text-muted-foreground mb-6">
                Create your own game with custom images or use the default emoji collection
              </p>
              <Button
                onClick={onStartSetup}
                className="bg-game-coral hover:bg-game-coral/90 text-white font-bold px-8 py-6 text-lg"
              >
                Setup Game
              </Button>
            </div>
          </Card>

          <Card className="p-8 opacity-75">
            <div className="text-center">
              <div className="text-6xl mb-6">👥</div>
              <h2 className="text-2xl font-bold mb-4 text-card-foreground">
                Join Game
              </h2>
              <p className="text-muted-foreground mb-6">
                Enter a game code to join an existing Tambola game.
                <br />
                <span className="text-sm italic">(Coming Soon!)</span>
              </p>
              <Button
                disabled
                className="bg-game-teal hover:bg-game-teal/90 text-white font-bold px-8 py-6 text-lg"
              >
                Join Game
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default LandingScreen;
