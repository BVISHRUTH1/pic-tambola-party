import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { ArrowLeft } from "lucide-react";
import { GameImage } from "@/pages/Index";
import ImageUpload from "./ImageUpload";
import { defaultEmojis } from "@/lib/defaultEmojis";
import { toast } from "sonner";

interface SetupScreenProps {
  onStartGame: (images: GameImage[]) => void;
  onBack: () => void;
  isOnlineMode: boolean;
}

const SetupScreen = ({ onStartGame, onBack, isOnlineMode }: SetupScreenProps) => {
  const [mode, setMode] = useState<"default" | "custom">("default");
  const [customImages, setCustomImages] = useState<GameImage[]>([]);

  const canStart = mode === "default" || customImages.length >= 15;

  const handleStartGame = () => {
    if (!canStart) {
      toast.error("Please upload at least 15 images to start the game");
      return;
    }

    const images = mode === "default" ? defaultEmojis : customImages;
    onStartGame(images);
  };

  return (
    <div className="min-h-screen p-4 md:p-10">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center mb-8">
          <Button
            onClick={onBack}
            className="bg-gradient-to-r from-game-teal to-game-purple hover:from-game-purple hover:to-game-teal text-white shadow-md hover:shadow-lg transition-all duration-300"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
          <h1 className="text-3xl md:text-4xl font-bold text-white ml-auto mr-auto">
            🎮 Setup Your Game
          </h1>
          <div className="w-24" /> {/* Spacer for centering */}
        </div>

        <Card className="p-6 md:p-8 shadow-card bg-gradient-card border-2 border-white/20">
          <div className="mb-8">
            <h2 className="text-3xl font-bold mb-4 flex items-center gap-2 text-game-purple">
              📸 Game Images
            </h2>

            <RadioGroup value={mode} onValueChange={(v) => setMode(v as "default" | "custom")}>
              <div className="flex items-center space-x-2 mb-3">
                <RadioGroupItem value="default" id="default" />
                <Label htmlFor="default" className="text-lg font-semibold cursor-pointer">
                  🎯 Default Emojis
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="custom" id="custom" />
                <Label htmlFor="custom" className="text-lg font-semibold cursor-pointer">
                  📁 Custom Images
                </Label>
              </div>
            </RadioGroup>
          </div>

          {mode === "custom" && (
            <ImageUpload images={customImages} onImagesChange={setCustomImages} />
          )}

          <div className="mt-8 text-center">
            <Button
              onClick={handleStartGame}
              disabled={!canStart}
              className="bg-gradient-to-r from-game-coral to-game-orange hover:from-game-orange hover:to-game-coral text-white font-bold px-14 py-7 text-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:hover:scale-100"
            >
              {!canStart && mode === "custom"
                ? `🚀 Need ${15 - customImages.length} more images`
                : "🚀 Start Game"}
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default SetupScreen;
