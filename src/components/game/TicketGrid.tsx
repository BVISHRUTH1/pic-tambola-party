import { GameImage } from "@/pages/Index";
import { cn } from "@/lib/utils";

interface TicketGridProps {
  ticket: (GameImage | null)[][];
  markedCells: Set<string>;
  onToggleCell: (row: number, col: number) => void;
}

const TicketGrid = ({ ticket, markedCells, onToggleCell }: TicketGridProps) => {
  return (
    <div className="overflow-x-auto">
      <div className="inline-block min-w-full">
        <div className="grid grid-cols-9 gap-1 md:gap-2">
          {ticket.map((row, rowIdx) =>
            row.map((cell, colIdx) => {
              const cellId = `${rowIdx}-${colIdx}`;
              const isMarked = markedCells.has(cellId);
              const isEmpty = cell === null;

              return (
                <button
                  key={cellId}
                  onClick={() => !isEmpty && onToggleCell(rowIdx, colIdx)}
                  disabled={isEmpty}
                  className={cn(
                    "aspect-square rounded-xl transition-all duration-300 flex items-center justify-center text-center p-1 border-2",
                    isEmpty
                      ? "bg-muted/50 cursor-not-allowed border-transparent"
                      : isMarked
                      ? "bg-gradient-to-br from-game-marked to-game-pink shadow-glow scale-95 border-white animate-pulse-glow"
                      : "bg-white hover:bg-gradient-to-br hover:from-white hover:to-purple-50 hover:scale-110 shadow-soft hover:shadow-card cursor-pointer border-game-purple/20 hover:border-game-purple/50"
                  )}
                >
                  {cell?.emoji && (
                    <span className="text-2xl md:text-4xl lg:text-5xl">{cell.emoji}</span>
                  )}
                  {cell?.imageUrl && (
                    <img
                      src={cell.imageUrl}
                      alt={cell.desc}
                      className="w-full h-full object-cover rounded"
                    />
                  )}
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

export default TicketGrid;
