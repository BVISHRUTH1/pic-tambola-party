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
                    "aspect-square rounded-lg transition-all duration-200 flex items-center justify-center text-center p-1",
                    isEmpty
                      ? "bg-muted cursor-not-allowed"
                      : isMarked
                      ? "bg-game-coral shadow-lg scale-95"
                      : "bg-white hover:bg-muted hover:scale-105 shadow-md cursor-pointer"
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
