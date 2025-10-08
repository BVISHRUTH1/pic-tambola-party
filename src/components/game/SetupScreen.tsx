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
}

const SetupScreen = ({ onStartGame, onBack }: SetupScreenProps) => {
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
            variant="secondary"
            className="bg-game-teal hover:bg-game-teal/90 text-white"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
          <h1 className="text-3xl md:text-4xl font-bold text-white ml-auto mr-auto">
            🎮 Setup Your Game
          </h1>
          <div className="w-24" /> {/* Spacer for centering */}
        </div>

        <Card className="p-6 md:p-8">
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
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
              className="bg-game-coral hover:bg-game-coral/90 text-white font-bold px-12 py-6 text-lg"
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
