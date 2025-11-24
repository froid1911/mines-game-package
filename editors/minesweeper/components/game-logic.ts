import { generateId } from "document-model/core";
import type { CellInput } from "../../../document-models/minesweeper/gen/schema/types.js";

export interface CellPosition {
  row: number;
  col: number;
}

/**
 * Initialize a grid with mines randomly placed
 */
export function initializeGrid(
  width: number,
  height: number,
  mineCount: number,
): CellInput[] {
  const cells: CellInput[] = [];
  const totalCells = width * height;

  // Create all cells initially without mines
  for (let row = 0; row < height; row++) {
    for (let col = 0; col < width; col++) {
      cells.push({
        id: generateId(),
        row,
        col,
        hasMine: false,
        isRevealed: false,
        isFlagged: false,
        adjacentMines: 0,
      });
    }
  }

  // Randomly place mines
  const minePositions = new Set<number>();
  while (minePositions.size < mineCount) {
    const position = Math.floor(Math.random() * totalCells);
    minePositions.add(position);
  }

  minePositions.forEach((position) => {
    cells[position].hasMine = true;
  });

  // Calculate adjacent mine counts for each cell
  cells.forEach((cell) => {
    if (!cell.hasMine) {
      cell.adjacentMines = countAdjacentMines(
        cells,
        cell.row,
        cell.col,
        width,
        height,
      );
    }
  });

  return cells;
}

/**
 * Count mines adjacent to a cell
 */
function countAdjacentMines(
  cells: CellInput[],
  row: number,
  col: number,
  width: number,
  height: number,
): number {
  let count = 0;
  const neighbors = getNeighbors(row, col, width, height);

  neighbors.forEach(({ row: nRow, col: nCol }) => {
    const index = nRow * width + nCol;
    if (cells[index]?.hasMine) {
      count++;
    }
  });

  return count;
}

/**
 * Get all neighbor positions for a cell
 */
function getNeighbors(
  row: number,
  col: number,
  width: number,
  height: number,
): CellPosition[] {
  const neighbors: CellPosition[] = [];
  const directions = [
    [-1, -1],
    [-1, 0],
    [-1, 1],
    [0, -1],
    [0, 1],
    [1, -1],
    [1, 0],
    [1, 1],
  ];

  directions.forEach(([dRow, dCol]) => {
    const newRow = row + dRow;
    const newCol = col + dCol;
    if (newRow >= 0 && newRow < height && newCol >= 0 && newCol < width) {
      neighbors.push({ row: newRow, col: newCol });
    }
  });

  return neighbors;
}

/**
 * Get cells that should be revealed when clicking a cell with no adjacent mines
 */
export function getCellsToReveal(
  cells: CellInput[],
  clickedCell: CellInput,
  width: number,
  height: number,
): string[] {
  const cellsToReveal = new Set<string>();
  const queue: CellInput[] = [clickedCell];
  const visited = new Set<string>();

  while (queue.length > 0) {
    const cell = queue.shift()!;
    if (visited.has(cell.id)) continue;

    visited.add(cell.id);
    cellsToReveal.add(cell.id);

    // If cell has adjacent mines, stop expanding
    if (cell.adjacentMines > 0) continue;

    // Add unvisited neighbors to queue
    const neighbors = getNeighbors(cell.row, cell.col, width, height);
    neighbors.forEach(({ row, col }) => {
      const neighborCell = cells.find((c) => c.row === row && c.col === col);
      if (neighborCell && !neighborCell.isRevealed && !neighborCell.isFlagged) {
        queue.push(neighborCell);
      }
    });
  }

  return Array.from(cellsToReveal);
}
