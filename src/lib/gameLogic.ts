import { GameImage } from "@/pages/Index";

export const generateTicket = (images: GameImage[]): (GameImage | null)[][] => {
  const shuffled = [...images].sort(() => Math.random() - 0.5);
  const ticket: (GameImage | null)[][] = Array(3)
    .fill(null)
    .map(() => Array(9).fill(null));

  // Ensure at least one image per column (9 images)
  for (let col = 0; col < 9; col++) {
    if (shuffled.length > 0) {
      const row = Math.floor(Math.random() * 3);
      ticket[row][col] = shuffled.pop()!;
    }
  }

  // Fill 6 more random spots
  const emptySpots: [number, number][] = [];
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 9; col++) {
      if (ticket[row][col] === null) {
        emptySpots.push([row, col]);
      }
    }
  }

  const shuffledSpots = emptySpots.sort(() => Math.random() - 0.5);
  for (let i = 0; i < Math.min(6, shuffledSpots.length, shuffled.length); i++) {
    const [row, col] = shuffledSpots[i];
    ticket[row][col] = shuffled.pop()!;
  }

  return ticket;
};

export const checkWins = (
  ticket: (GameImage | null)[][],
  markedCells: Set<string>
): string[] => {
  const wins: string[] = [];

  // Count total cells with images
  let totalCells = 0;
  ticket.forEach((row) => {
    row.forEach((cell) => {
      if (cell !== null) totalCells++;
    });
  });

  // Check for full house
  if (markedCells.size === totalCells) {
    wins.push("Full House");
  }

  // Check for rows
  for (let row = 0; row < 3; row++) {
    let rowComplete = true;
    let rowHasItems = false;

    for (let col = 0; col < 9; col++) {
      if (ticket[row][col] !== null) {
        rowHasItems = true;
        if (!markedCells.has(`${row}-${col}`)) {
          rowComplete = false;
          break;
        }
      }
    }

    if (rowComplete && rowHasItems) {
      wins.push(`Row ${row + 1}`);
    }
  }

  return wins;
};
