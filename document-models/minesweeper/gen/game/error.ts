export type ErrorCode =
  | "InvalidGridSizeError"
  | "InvalidMineCountError"
  | "CellNotFoundError"
  | "CellAlreadyRevealedError"
  | "GameOverError";

export interface ReducerError {
  errorCode: ErrorCode;
}

export class InvalidGridSizeError extends Error implements ReducerError {
  errorCode = "InvalidGridSizeError" as ErrorCode;
  constructor(message = "InvalidGridSizeError") {
    super(message);
  }
}

export class InvalidMineCountError extends Error implements ReducerError {
  errorCode = "InvalidMineCountError" as ErrorCode;
  constructor(message = "InvalidMineCountError") {
    super(message);
  }
}

export class CellNotFoundError extends Error implements ReducerError {
  errorCode = "CellNotFoundError" as ErrorCode;
  constructor(message = "CellNotFoundError") {
    super(message);
  }
}

export class CellAlreadyRevealedError extends Error implements ReducerError {
  errorCode = "CellAlreadyRevealedError" as ErrorCode;
  constructor(message = "CellAlreadyRevealedError") {
    super(message);
  }
}

export class GameOverError extends Error implements ReducerError {
  errorCode = "GameOverError" as ErrorCode;
  constructor(message = "GameOverError") {
    super(message);
  }
}

export const errors = {
  NewGame: {
    InvalidGridSizeError,
    InvalidMineCountError,
  },
  RevealCell: {
    CellNotFoundError,
    CellAlreadyRevealedError,
    GameOverError,
  },
  ToggleFlag: {
    CellNotFoundError,
    CellAlreadyRevealedError,
    GameOverError,
  },
};
