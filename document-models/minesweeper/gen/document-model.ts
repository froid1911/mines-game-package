import type { DocumentModelGlobalState } from "document-model";

export const documentModel: DocumentModelGlobalState = {
  author: {
    name: "Powerhouse",
    website: "https://www.powerhouse.inc/",
  },
  description:
    "A classic Minesweeper game where players reveal cells on a grid while avoiding hidden mines",
  extension: "phms",
  id: "powerhouse/minesweeper",
  name: "Minesweeper",
  specifications: [
    {
      changeLog: [],
      modules: [
        {
          description: "Game lifecycle and interaction management",
          id: "game-module",
          name: "Game",
          operations: [
            {
              description:
                "Initialize a new game with specified dimensions and mine count",
              errors: [
                {
                  code: "INVALID_GRID_SIZE",
                  description: "Grid dimensions must be positive integers",
                  id: "invalid-grid-size-error",
                  name: "InvalidGridSizeError",
                  template: "",
                },
                {
                  code: "INVALID_MINE_COUNT",
                  description:
                    "Mine count must be less than total cells and greater than 0",
                  id: "invalid-mine-count-error",
                  name: "InvalidMineCountError",
                  template: "",
                },
              ],
              examples: [],
              id: "new-game-op",
              name: "NEW_GAME",
              reducer:
                "if (action.input.gridWidth <= 0 || action.input.gridHeight <= 0) {\n    throw new InvalidGridSizeError('Grid dimensions must be positive integers');\n}\n\nconst totalCells = action.input.gridWidth * action.input.gridHeight;\nif (action.input.mineCount <= 0 || action.input.mineCount >= totalCells) {\n    throw new InvalidMineCountError('Mine count must be greater than 0 and less than total cells');\n}\n\nstate.gridWidth = action.input.gridWidth;\nstate.gridHeight = action.input.gridHeight;\nstate.mineCount = action.input.mineCount;\nstate.cells = action.input.cells;\nstate.gameStatus = 'playing';\nstate.startTime = action.input.startTime;\nstate.endTime = null;\nstate.flagsPlaced = 0;",
              schema:
                "input NewGameInput {\n    gridWidth: Int!\n    gridHeight: Int!\n    mineCount: Int!\n    cells: [CellInput!]!\n    startTime: DateTime!\n}\n\ninput CellInput {\n    id: OID!\n    row: Int!\n    col: Int!\n    hasMine: Boolean!\n    isRevealed: Boolean!\n    isFlagged: Boolean!\n    adjacentMines: Int!\n}",
              scope: "global",
              template:
                "Initialize a new game with specified dimensions and mine count",
            },
            {
              description: "Reveal a cell at the specified coordinates",
              errors: [
                {
                  code: "CELL_NOT_FOUND",
                  description: "Cell with specified ID not found",
                  id: "cell-not-found-error",
                  name: "CellNotFoundError",
                  template: "",
                },
                {
                  code: "CELL_ALREADY_REVEALED",
                  description: "Cannot reveal a cell that is already revealed",
                  id: "cell-already-revealed-error",
                  name: "CellAlreadyRevealedError",
                  template: "",
                },
                {
                  code: "GAME_OVER",
                  description:
                    "Cannot perform action when game is already over",
                  id: "game-over-error",
                  name: "GameOverError",
                  template: "",
                },
              ],
              examples: [],
              id: "reveal-cell-op",
              name: "REVEAL_CELL",
              reducer:
                "if (state.gameStatus === 'won' || state.gameStatus === 'lost') {\n    throw new GameOverError('Cannot reveal cells when game is already over');\n}\n\nconst cellIndex = state.cells.findIndex(c => c.id === action.input.cellId);\nif (cellIndex === -1) {\n    throw new CellNotFoundError(`Cell with ID ${action.input.cellId} not found`);\n}\n\nconst cell = state.cells[cellIndex];\nif (cell.isRevealed) {\n    throw new CellAlreadyRevealedError('Cell is already revealed');\n}\n\n// Update all revealed cells\nfor (const revealedCell of action.input.revealedCells) {\n    const index = state.cells.findIndex(c => c.id === revealedCell.id);\n    if (index !== -1) {\n        state.cells[index].isRevealed = revealedCell.isRevealed;\n    }\n}\n\nstate.gameStatus = action.input.newGameStatus;\nif (action.input.endTime) {\n    state.endTime = action.input.endTime;\n}",
              schema:
                "input RevealCellInput {\n    cellId: OID!\n    revealedCells: [RevealedCellInput!]!\n    newGameStatus: String!\n    endTime: DateTime\n}\n\ninput RevealedCellInput {\n    id: OID!\n    isRevealed: Boolean!\n}",
              scope: "global",
              template: "Reveal a cell at the specified coordinates",
            },
            {
              description: "Flag or unflag a cell as a potential mine",
              errors: [
                {
                  code: "CELL_NOT_FOUND",
                  description: "Cell with specified ID not found",
                  id: "toggle-cell-not-found-error",
                  name: "CellNotFoundError",
                  template: "",
                },
                {
                  code: "CELL_ALREADY_REVEALED",
                  description: "Cannot flag a cell that is already revealed",
                  id: "toggle-cell-revealed-error",
                  name: "CellAlreadyRevealedError",
                  template: "",
                },
                {
                  code: "GAME_OVER",
                  description:
                    "Cannot perform action when game is already over",
                  id: "toggle-game-over-error",
                  name: "GameOverError",
                  template: "",
                },
              ],
              examples: [],
              id: "toggle-flag-op",
              name: "TOGGLE_FLAG",
              reducer:
                "if (state.gameStatus === 'won' || state.gameStatus === 'lost') {\n    throw new GameOverError('Cannot toggle flags when game is already over');\n}\n\nconst cellIndex = state.cells.findIndex(c => c.id === action.input.cellId);\nif (cellIndex === -1) {\n    throw new CellNotFoundError(`Cell with ID ${action.input.cellId} not found`);\n}\n\nconst cell = state.cells[cellIndex];\nif (cell.isRevealed) {\n    throw new CellAlreadyRevealedError('Cannot flag a cell that is already revealed');\n}\n\nstate.cells[cellIndex].isFlagged = action.input.isFlagged;\nstate.flagsPlaced = action.input.flagsPlaced;",
              schema:
                "input ToggleFlagInput {\n    cellId: OID!\n    isFlagged: Boolean!\n    flagsPlaced: Int!\n}",
              scope: "global",
              template: "Flag or unflag a cell as a potential mine",
            },
            {
              description: "Reset the current game to initial state",
              errors: [],
              examples: [],
              id: "reset-game-op",
              name: "RESET_GAME",
              reducer:
                "// Reset all cells to unrevealed and unflagged state\nfor (const cell of state.cells) {\n    cell.isRevealed = false;\n    cell.isFlagged = false;\n}\n\nstate.gameStatus = 'playing';\nstate.startTime = action.input.startTime;\nstate.endTime = null;\nstate.flagsPlaced = 0;",
              schema: "input ResetGameInput {\n    startTime: DateTime!\n}",
              scope: "global",
              template: "Reset the current game to initial state",
            },
          ],
        },
      ],
      state: {
        global: {
          examples: [],
          initialValue:
            '"{\\n    \\"gridWidth\\": 0,\\n    \\"gridHeight\\": 0,\\n    \\"mineCount\\": 0,\\n    \\"cells\\": [],\\n    \\"gameStatus\\": \\"not_started\\",\\n    \\"startTime\\": null,\\n    \\"endTime\\": null,\\n    \\"flagsPlaced\\": 0\\n}"',
          schema:
            "type Cell {\n    id: OID!\n    row: Int!\n    col: Int!\n    hasMine: Boolean!\n    isRevealed: Boolean!\n    isFlagged: Boolean!\n    adjacentMines: Int!\n}\n\ntype MinesweeperState {\n    gridWidth: Int!\n    gridHeight: Int!\n    mineCount: Int!\n    cells: [Cell!]!\n    gameStatus: String!\n    startTime: DateTime\n    endTime: DateTime\n    flagsPlaced: Int!\n}",
        },
        local: {
          examples: [],
          initialValue: '""',
          schema: "",
        },
      },
      version: 1,
    },
  ],
};
