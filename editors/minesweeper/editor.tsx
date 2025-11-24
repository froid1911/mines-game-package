import { useSelectedMinesweeperDocument } from "../../document-models/minesweeper/hooks.js";
import {
  newGame,
  revealCell,
  toggleFlag,
  resetGame,
} from "../../document-models/minesweeper/gen/creators.js";
import { NewGameForm } from "./components/NewGameForm.js";
import { GameBoard } from "./components/GameBoard.js";
import { GameStatus } from "./components/GameStatus.js";
import { initializeGrid, getCellsToReveal } from "./components/game-logic.js";
import type { CellInput } from "../../document-models/minesweeper/gen/schema/types.js";

export default function Editor() {
  const [document, dispatch] = useSelectedMinesweeperDocument();

  if (!document || !dispatch) {
    return (
      <div className="py-8 px-8 text-center text-gray-600">
        <p>No Minesweeper document selected</p>
      </div>
    );
  }

  const state = document.state.global;

  const handleStartGame = (
    width: number,
    height: number,
    mineCount: number,
  ) => {
    const cells = initializeGrid(width, height, mineCount);
    const startTime = new Date().toISOString();

    dispatch(
      newGame({
        gridWidth: width,
        gridHeight: height,
        mineCount,
        cells,
        startTime,
      }),
    );
  };

  const handleRevealCell = (cellId: string) => {
    if (state.gameStatus !== "playing") return;

    const cell = state.cells.find((c) => c.id === cellId);
    if (!cell || cell.isRevealed || cell.isFlagged) return;

    // If clicked on a mine, game is lost
    if (cell.hasMine) {
      dispatch(
        revealCell({
          cellId,
          revealedCells: [{ id: cellId, isRevealed: true }],
          newGameStatus: "lost",
          endTime: new Date().toISOString(),
        }),
      );
      return;
    }

    // Get all cells to reveal (including flood fill for empty cells)
    const cellsToRevealIds = getCellsToReveal(
      state.cells as CellInput[],
      cell as CellInput,
      state.gridWidth,
      state.gridHeight,
    );

    const revealedCells = cellsToRevealIds.map((id) => ({
      id,
      isRevealed: true,
    }));

    // Check if player won
    const totalRevealedAfter =
      state.cells.filter((c) => c.isRevealed).length + revealedCells.length;
    const totalCells = state.gridWidth * state.gridHeight;
    const hasWon = totalRevealedAfter === totalCells - state.mineCount;

    dispatch(
      revealCell({
        cellId,
        revealedCells,
        newGameStatus: hasWon ? "won" : "playing",
        endTime: hasWon ? new Date().toISOString() : undefined,
      }),
    );
  };

  const handleToggleFlag = (cellId: string) => {
    if (state.gameStatus !== "playing") return;

    const cell = state.cells.find((c) => c.id === cellId);
    if (!cell || cell.isRevealed) return;

    const newFlagState = !cell.isFlagged;
    const newFlagsPlaced = newFlagState
      ? state.flagsPlaced + 1
      : state.flagsPlaced - 1;

    dispatch(
      toggleFlag({
        cellId,
        isFlagged: newFlagState,
        flagsPlaced: newFlagsPlaced,
      }),
    );
  };

  const handleReset = () => {
    const startTime = new Date().toISOString();
    dispatch(resetGame({ startTime }));
  };

  return (
    <div className="py-8 px-8 max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Minesweeper</h1>
        <p className="text-gray-600">
          Click to reveal cells, right-click to place flags. Avoid the mines!
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-6">
          <NewGameForm
            onStartGame={handleStartGame}
            disabled={state.gameStatus === "playing"}
          />

          {state.gameStatus !== "not_started" && (
            <GameStatus
              gameStatus={state.gameStatus}
              mineCount={state.mineCount}
              flagsPlaced={state.flagsPlaced}
              startTime={state.startTime}
              endTime={state.endTime}
              onReset={handleReset}
            />
          )}
        </div>

        <div className="lg:col-span-2">
          {state.cells.length > 0 ? (
            <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
              <GameBoard
                cells={state.cells}
                gridWidth={state.gridWidth}
                gridHeight={state.gridHeight}
                gameStatus={state.gameStatus}
                onRevealCell={handleRevealCell}
                onToggleFlag={handleToggleFlag}
              />
            </div>
          ) : (
            <div className="bg-gray-50 p-12 rounded-lg border border-gray-200 text-center">
              <p className="text-gray-600 text-lg">
                Start a new game to begin playing!
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
