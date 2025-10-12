import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface LandingScreenProps {
  onStartSetup: (isOnline: boolean) => void;
}

const LandingScreen = ({ onStartSetup }: LandingScreenProps) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 md:p-10">
      <div className="max-w-6xl w-full">
        <div className="text-center mb-10 animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 drop-shadow-lg animate-float">
            🎯 Image Tambola
          </h1>
          <p className="text-xl md:text-2xl text-white/95 font-medium drop-shadow-md">
            The classic game reimagined with pictures!
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          <Card className="p-8 shadow-card hover:shadow-glow transition-all duration-500 hover:-translate-y-2 bg-gradient-card border-2 border-white/20">
            <div className="text-center">
              <div className="text-7xl mb-6 animate-float">📱</div>
              <h2 className="text-3xl font-bold mb-4 text-game-purple">
                Play Offline
              </h2>
              <p className="text-muted-foreground mb-6 text-lg">
                Play on a single device with custom images or default emojis
              </p>
              <Button
                onClick={() => onStartSetup(false)}
                className="bg-gradient-to-r from-game-purple to-game-pink hover:from-game-pink hover:to-game-purple text-white font-bold px-10 py-7 text-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                Setup Offline
              </Button>
            </div>
          </Card>

          <Card className="p-8 shadow-card hover:shadow-glow transition-all duration-500 hover:-translate-y-2 bg-gradient-card border-2 border-white/20">
            <div className="text-center">
              <div className="text-7xl mb-6 animate-float">🌐</div>
              <h2 className="text-3xl font-bold mb-4 text-game-coral">
                Host Online Game
              </h2>
              <p className="text-muted-foreground mb-6 text-lg">
                Create a game and share the code with others to play together
              </p>
              <Button
                onClick={() => onStartSetup(true)}
                className="bg-gradient-to-r from-game-coral to-game-pink hover:from-game-pink hover:to-game-coral text-white font-bold px-10 py-7 text-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                Host Game
              </Button>
            </div>
          </Card>

          <Card className="p-8 shadow-card opacity-75 bg-gradient-card border-2 border-white/10">
            <div className="text-center">
              <div className="text-7xl mb-6">👥</div>
              <h2 className="text-3xl font-bold mb-4 text-game-teal">
                Join Game
              </h2>
              <p className="text-muted-foreground mb-6 text-lg">
                Enter a game code to join an existing online game
                <br />
                <span className="text-sm italic">(Coming Soon!)</span>
              </p>
              <Button
                disabled
                className="bg-gradient-to-r from-game-teal to-game-purple text-white font-bold px-10 py-7 text-lg opacity-50"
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
