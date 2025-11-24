export type Maybe<T> = T | null;
export type InputMaybe<T> = T | null | undefined;
export type Exact<T extends { [key: string]: unknown }> = {
  [K in keyof T]: T[K];
};
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & {
  [SubKey in K]?: Maybe<T[SubKey]>;
};
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & {
  [SubKey in K]: Maybe<T[SubKey]>;
};
export type MakeEmpty<
  T extends { [key: string]: unknown },
  K extends keyof T,
> = { [_ in K]?: never };
export type Incremental<T> =
  | T
  | {
      [P in keyof T]?: P extends " $fragmentName" | "__typename" ? T[P] : never;
    };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string };
  String: { input: string; output: string };
  Boolean: { input: boolean; output: boolean };
  Int: { input: number; output: number };
  Float: { input: number; output: number };
  Amount: {
    input: { unit?: string; value?: number };
    output: { unit?: string; value?: number };
  };
  Amount_Crypto: {
    input: { unit: string; value: string };
    output: { unit: string; value: string };
  };
  Amount_Currency: {
    input: { unit: string; value: string };
    output: { unit: string; value: string };
  };
  Amount_Fiat: {
    input: { unit: string; value: number };
    output: { unit: string; value: number };
  };
  Amount_Money: { input: number; output: number };
  Amount_Percentage: { input: number; output: number };
  Amount_Tokens: { input: number; output: number };
  Currency: { input: string; output: string };
  Date: { input: string; output: string };
  DateTime: { input: string; output: string };
  EmailAddress: { input: string; output: string };
  EthereumAddress: { input: string; output: string };
  OID: { input: string; output: string };
  OLabel: { input: string; output: string };
  PHID: { input: string; output: string };
  URL: { input: string; output: string };
  Upload: { input: File; output: File };
};

export type Cell = {
  adjacentMines: Scalars["Int"]["output"];
  col: Scalars["Int"]["output"];
  hasMine: Scalars["Boolean"]["output"];
  id: Scalars["OID"]["output"];
  isFlagged: Scalars["Boolean"]["output"];
  isRevealed: Scalars["Boolean"]["output"];
  row: Scalars["Int"]["output"];
};

export type CellInput = {
  adjacentMines: Scalars["Int"]["input"];
  col: Scalars["Int"]["input"];
  hasMine: Scalars["Boolean"]["input"];
  id: Scalars["OID"]["input"];
  isFlagged: Scalars["Boolean"]["input"];
  isRevealed: Scalars["Boolean"]["input"];
  row: Scalars["Int"]["input"];
};

export type MinesweeperState = {
  cells: Array<Cell>;
  endTime: Maybe<Scalars["DateTime"]["output"]>;
  flagsPlaced: Scalars["Int"]["output"];
  gameStatus: Scalars["String"]["output"];
  gridHeight: Scalars["Int"]["output"];
  gridWidth: Scalars["Int"]["output"];
  mineCount: Scalars["Int"]["output"];
  startTime: Maybe<Scalars["DateTime"]["output"]>;
};

export type NewGameInput = {
  cells: Array<CellInput>;
  gridHeight: Scalars["Int"]["input"];
  gridWidth: Scalars["Int"]["input"];
  mineCount: Scalars["Int"]["input"];
  startTime: Scalars["DateTime"]["input"];
};

export type ResetGameInput = {
  startTime: Scalars["DateTime"]["input"];
};

export type RevealCellInput = {
  cellId: Scalars["OID"]["input"];
  endTime?: InputMaybe<Scalars["DateTime"]["input"]>;
  newGameStatus: Scalars["String"]["input"];
  revealedCells: Array<RevealedCellInput>;
};

export type RevealedCellInput = {
  id: Scalars["OID"]["input"];
  isRevealed: Scalars["Boolean"]["input"];
};

export type ToggleFlagInput = {
  cellId: Scalars["OID"]["input"];
  flagsPlaced: Scalars["Int"]["input"];
  isFlagged: Scalars["Boolean"]["input"];
};
