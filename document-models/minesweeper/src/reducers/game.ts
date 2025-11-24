import type { MinesweeperGameOperations } from "mines-game-package/document-models/minesweeper";
import {
  InvalidGridSizeError,
  InvalidMineCountError,
  CellNotFoundError,
  CellAlreadyRevealedError,
  GameOverError,
} from "../../gen/game/error.js";

export const minesweeperGameOperations: MinesweeperGameOperations = {
  newGameOperation(state, action) {
    if (action.input.gridWidth <= 0 || action.input.gridHeight <= 0) {
      throw new InvalidGridSizeError(
        "Grid dimensions must be positive integers",
      );
    }

    const totalCells = action.input.gridWidth * action.input.gridHeight;
    if (action.input.mineCount <= 0 || action.input.mineCount >= totalCells) {
      throw new InvalidMineCountError(
        "Mine count must be greater than 0 and less than total cells",
      );
    }

    state.gridWidth = action.input.gridWidth;
    state.gridHeight = action.input.gridHeight;
    state.mineCount = action.input.mineCount;
    state.cells = action.input.cells;
    state.gameStatus = "playing";
    state.startTime = action.input.startTime;
    state.endTime = null;
    state.flagsPlaced = 0;
  },
  revealCellOperation(state, action) {
    if (state.gameStatus === "won" || state.gameStatus === "lost") {
      throw new GameOverError("Cannot reveal cells when game is already over");
    }

    const cellIndex = state.cells.findIndex(
      (c) => c.id === action.input.cellId,
    );
    if (cellIndex === -1) {
      throw new CellNotFoundError(
        `Cell with ID ${action.input.cellId} not found`,
      );
    }

    const cell = state.cells[cellIndex];
    if (cell.isRevealed) {
      throw new CellAlreadyRevealedError("Cell is already revealed");
    }

    // Update all revealed cells
    for (const revealedCell of action.input.revealedCells) {
      const index = state.cells.findIndex((c) => c.id === revealedCell.id);
      if (index !== -1) {
        state.cells[index].isRevealed = revealedCell.isRevealed;
      }
    }

    state.gameStatus = action.input.newGameStatus;
    if (action.input.endTime) {
      state.endTime = action.input.endTime;
    }
  },
  toggleFlagOperation(state, action) {
    if (state.gameStatus === "won" || state.gameStatus === "lost") {
      throw new GameOverError("Cannot toggle flags when game is already over");
    }

    const cellIndex = state.cells.findIndex(
      (c) => c.id === action.input.cellId,
    );
    if (cellIndex === -1) {
      throw new CellNotFoundError(
        `Cell with ID ${action.input.cellId} not found`,
      );
    }

    const cell = state.cells[cellIndex];
    if (cell.isRevealed) {
      throw new CellAlreadyRevealedError(
        "Cannot flag a cell that is already revealed",
      );
    }

    state.cells[cellIndex].isFlagged = action.input.isFlagged;
    state.flagsPlaced = action.input.flagsPlaced;
  },
  resetGameOperation(state, action) {
    // Reset all cells to unrevealed and unflagged state
    for (const cell of state.cells) {
      cell.isRevealed = false;
      cell.isFlagged = false;
    }

    state.gameStatus = "playing";
    state.startTime = action.input.startTime;
    state.endTime = null;
    state.flagsPlaced = 0;
  },
};
