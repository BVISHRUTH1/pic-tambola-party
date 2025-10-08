import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { ArrowLeft } from "lucide-react";
import { GameImage } from "@/pages/Index";
import TicketGrid from "./TicketGrid";
import CallerDisplay from "./CallerDisplay";
import { generateTicket, checkWins } from "@/lib/gameLogic";
import { toast } from "sonner";

interface GameScreenProps {
  gameImages: GameImage[];
  onBack: () => void;
  onReset: () => void;
}

const GameScreen = ({ gameImages, onBack, onReset }: GameScreenProps) => {
  const [gameStarted, setGameStarted] = useState(false);
  const [autoMark, setAutoMark] = useState(false);
  const [availableItems, setAvailableItems] = useState<GameImage[]>([]);
  const [calledItems, setCalledItems] = useState<GameImage[]>([]);
  const [currentCall, setCurrentCall] = useState<GameImage | null>(null);
  const [ticket, setTicket] = useState<(GameImage | null)[][]>([]);
  const [markedCells, setMarkedCells] = useState<Set<string>>(new Set());
  const [wins, setWins] = useState<string[]>([]);

  useEffect(() => {
    resetGame();
  }, [gameImages]);

  const resetGame = () => {
    setGameStarted(false);
    setAvailableItems([...gameImages]);
    setCalledItems([]);
    setCurrentCall(null);
    setMarkedCells(new Set());
    setWins([]);
    setTicket(generateTicket(gameImages));
  };

  const startGame = () => {
    setGameStarted(true);
    toast.success("Game started! Click 'Next Call' to begin.");
  };

  const makeNextCall = () => {
    if (availableItems.length === 0) {
      toast.info("All items have been called!");
      return;
    }

    const randomIndex = Math.floor(Math.random() * availableItems.length);
    const newCall = availableItems[randomIndex];

    setCurrentCall(newCall);
    setCalledItems([...calledItems, newCall]);
    setAvailableItems(availableItems.filter((_, i) => i !== randomIndex));

    if (autoMark) {
      autoMarkTicket(newCall);
    }
  };

  const autoMarkTicket = (call: GameImage) => {
    const newMarked = new Set(markedCells);
    ticket.forEach((row, rowIdx) => {
      row.forEach((cell, colIdx) => {
        if (cell && cell.desc === call.desc) {
          newMarked.add(`${rowIdx}-${colIdx}`);
        }
      });
    });
    setMarkedCells(newMarked);
    checkForWins(newMarked);
  };

  const toggleCell = (rowIdx: number, colIdx: number) => {
    if (autoMark) return;

    const cellId = `${rowIdx}-${colIdx}`;
    const newMarked = new Set(markedCells);

    if (newMarked.has(cellId)) {
      newMarked.delete(cellId);
    } else {
      newMarked.add(cellId);
    }

    setMarkedCells(newMarked);
    checkForWins(newMarked);
  };

  const checkForWins = (marked: Set<string>) => {
    const detectedWins = checkWins(ticket, marked);
    if (detectedWins.length > 0 && detectedWins.length > wins.length) {
      setWins(detectedWins);
      toast.success(`🎉 Congratulations! You won: ${detectedWins.join(", ")}`);
    }
  };

  return (
    <div className="min-h-screen p-2 md:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-center justify-between mb-4 gap-4">
          <Button
            onClick={onBack}
            variant="secondary"
            className="bg-game-teal hover:bg-game-teal/90 text-white"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
          <h1 className="text-3xl md:text-4xl font-bold text-white">
            🎯 Image Tambola
          </h1>
          <div className="w-24" />
        </div>

        {/* Controls */}
        <Card className="p-4 mb-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              <Button
                onClick={startGame}
                disabled={gameStarted}
                className="bg-game-coral hover:bg-game-coral/90 text-white font-bold"
              >
                Start Game
              </Button>
              <Button
                onClick={makeNextCall}
                disabled={!gameStarted}
                className="bg-game-coral hover:bg-game-coral/90 text-white font-bold"
              >
                Next Call
              </Button>
              <Button
                onClick={resetGame}
                className="bg-game-teal hover:bg-game-teal/90 text-white font-bold"
              >
                Reset Game
              </Button>
            </div>

            <div className="flex items-center gap-2">
              <Switch
                id="auto-mark"
                checked={autoMark}
                onCheckedChange={setAutoMark}
              />
              <Label htmlFor="auto-mark" className="cursor-pointer font-semibold">
                Auto-mark
              </Label>
            </div>
          </div>
        </Card>

        {/* Status */}
        <Card className="p-3 mb-4 bg-white">
          <p className="text-center font-semibold">
            {!gameStarted
              ? "Click 'Start Game' to begin!"
              : currentCall
              ? `Called: ${currentCall.desc} | Remaining: ${availableItems.length}`
              : "Click 'Next Call' to continue"}
          </p>
        </Card>

        {/* Game Area */}
        <div className="grid lg:grid-cols-[1fr,400px] gap-4">
          {/* Ticket Section */}
          <Card className="p-4 md:p-6">
            <h2 className="text-2xl font-bold mb-4 text-center">🎫 Your Ticket</h2>
            <TicketGrid
              ticket={ticket}
              markedCells={markedCells}
              onToggleCell={toggleCell}
            />
            {wins.length > 0 && (
              <div className="mt-6 bg-game-success text-white p-4 rounded-lg text-center">
                <p className="text-xl font-bold">🎉 CONGRATULATIONS! 🎉</p>
                <p className="mt-2">You won: {wins.join(", ")}</p>
              </div>
            )}
          </Card>

          {/* Caller Section */}
          <CallerDisplay currentCall={currentCall} calledItems={calledItems} />
        </div>
      </div>
    </div>
  );
};

export default GameScreen;
