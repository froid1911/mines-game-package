import type { Cell } from "../../../document-models/minesweeper/gen/schema/types.js";

interface GameCellProps {
  cell: Cell;
  onReveal: (cellId: string) => void;
  onFlag: (cellId: string) => void;
  gameOver: boolean;
}

const ADJACENT_MINE_COLORS: Record<number, string> = {
  1: "text-blue-600",
  2: "text-green-600",
  3: "text-red-600",
  4: "text-purple-700",
  5: "text-orange-700",
  6: "text-teal-600",
  7: "text-black",
  8: "text-gray-600",
};

export function GameCell({ cell, onReveal, onFlag, gameOver }: GameCellProps) {
  const handleClick = () => {
    if (!cell.isRevealed && !cell.isFlagged && !gameOver) {
      onReveal(cell.id);
    }
  };

  const handleRightClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!cell.isRevealed && !gameOver) {
      onFlag(cell.id);
    }
  };

  const getCellContent = () => {
    if (!cell.isRevealed) {
      if (cell.isFlagged) {
        return <span className="text-red-600 font-bold">🚩</span>;
      }
      return null;
    }

    if (cell.hasMine) {
      return <span className="text-xl">💣</span>;
    }

    if (cell.adjacentMines === 0) {
      return null;
    }

    return (
      <span
        className={`font-bold ${ADJACENT_MINE_COLORS[cell.adjacentMines] || "text-gray-600"}`}
      >
        {cell.adjacentMines}
      </span>
    );
  };

  const getCellClassName = () => {
    const baseClasses =
      "w-8 h-8 border flex items-center justify-center text-sm font-semibold cursor-pointer select-none";

    if (!cell.isRevealed) {
      return `${baseClasses} bg-gray-300 hover:bg-gray-400 border-gray-400 shadow-sm`;
    }

    if (cell.hasMine) {
      return `${baseClasses} bg-red-200 border-red-300`;
    }

    return `${baseClasses} bg-gray-100 border-gray-300`;
  };

  return (
    <div
      className={getCellClassName()}
      onClick={handleClick}
      onContextMenu={handleRightClick}
      title={`Row: ${cell.row}, Col: ${cell.col}`}
    >
      {getCellContent()}
    </div>
  );
}
