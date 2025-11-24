import type { Cell } from "../../../document-models/minesweeper/gen/schema/types.js";
import { GameCell } from "./GameCell.js";

interface GameBoardProps {
  cells: Cell[];
  gridWidth: number;
  gridHeight: number;
  gameStatus: string;
  onRevealCell: (cellId: string) => void;
  onToggleFlag: (cellId: string) => void;
}

export function GameBoard({
  cells,
  gridWidth,
  gridHeight,
  gameStatus,
  onRevealCell,
  onToggleFlag,
}: GameBoardProps) {
  if (cells.length === 0) {
    return null;
  }

  const gameOver = gameStatus === "won" || gameStatus === "lost";

  // Create a 2D array for easier rendering
  const grid: Cell[][] = [];
  for (let row = 0; row < gridHeight; row++) {
    grid[row] = [];
    for (let col = 0; col < gridWidth; col++) {
      const cell = cells.find((c) => c.row === row && c.col === col);
      if (cell) {
        grid[row][col] = cell;
      }
    }
  }

  return (
    <div className="flex justify-center">
      <div
        className="inline-grid gap-0 border-2 border-gray-400 bg-gray-400"
        style={{
          gridTemplateColumns: `repeat(${gridWidth}, minmax(0, 1fr))`,
        }}
      >
        {grid.map((row) =>
          row.map((cell) => (
            <GameCell
              key={cell.id}
              cell={cell}
              onReveal={onRevealCell}
              onFlag={onToggleFlag}
              gameOver={gameOver}
            />
          )),
        )}
      </div>
    </div>
  );
}
