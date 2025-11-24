import { z } from "zod";
import type {
  Cell,
  CellInput,
  MinesweeperState,
  NewGameInput,
  ResetGameInput,
  RevealCellInput,
  RevealedCellInput,
  ToggleFlagInput,
} from "./types.js";

type Properties<T> = Required<{
  [K in keyof T]: z.ZodType<T[K], any, T[K]>;
}>;

type definedNonNullAny = {};

export const isDefinedNonNullAny = (v: any): v is definedNonNullAny =>
  v !== undefined && v !== null;

export const definedNonNullAnySchema = z
  .any()
  .refine((v) => isDefinedNonNullAny(v));

export function CellSchema(): z.ZodObject<Properties<Cell>> {
  return z.object({
    __typename: z.literal("Cell").optional(),
    adjacentMines: z.number(),
    col: z.number(),
    hasMine: z.boolean(),
    id: z.string(),
    isFlagged: z.boolean(),
    isRevealed: z.boolean(),
    row: z.number(),
  });
}

export function CellInputSchema(): z.ZodObject<Properties<CellInput>> {
  return z.object({
    adjacentMines: z.number(),
    col: z.number(),
    hasMine: z.boolean(),
    id: z.string(),
    isFlagged: z.boolean(),
    isRevealed: z.boolean(),
    row: z.number(),
  });
}

export function MinesweeperStateSchema(): z.ZodObject<
  Properties<MinesweeperState>
> {
  return z.object({
    __typename: z.literal("MinesweeperState").optional(),
    cells: z.array(CellSchema()),
    endTime: z.string().datetime().nullable(),
    flagsPlaced: z.number(),
    gameStatus: z.string(),
    gridHeight: z.number(),
    gridWidth: z.number(),
    mineCount: z.number(),
    startTime: z.string().datetime().nullable(),
  });
}

export function NewGameInputSchema(): z.ZodObject<Properties<NewGameInput>> {
  return z.object({
    cells: z.array(z.lazy(() => CellInputSchema())),
    gridHeight: z.number(),
    gridWidth: z.number(),
    mineCount: z.number(),
    startTime: z.string().datetime(),
  });
}

export function ResetGameInputSchema(): z.ZodObject<
  Properties<ResetGameInput>
> {
  return z.object({
    startTime: z.string().datetime(),
  });
}

export function RevealCellInputSchema(): z.ZodObject<
  Properties<RevealCellInput>
> {
  return z.object({
    cellId: z.string(),
    endTime: z.string().datetime().nullish(),
    newGameStatus: z.string(),
    revealedCells: z.array(z.lazy(() => RevealedCellInputSchema())),
  });
}

export function RevealedCellInputSchema(): z.ZodObject<
  Properties<RevealedCellInput>
> {
  return z.object({
    id: z.string(),
    isRevealed: z.boolean(),
  });
}

export function ToggleFlagInputSchema(): z.ZodObject<
  Properties<ToggleFlagInput>
> {
  return z.object({
    cellId: z.string(),
    flagsPlaced: z.number(),
    isFlagged: z.boolean(),
  });
}
