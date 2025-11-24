import { createAction } from "document-model/core";
import {
  NewGameInputSchema,
  RevealCellInputSchema,
  ToggleFlagInputSchema,
  ResetGameInputSchema,
} from "../schema/zod.js";
import type {
  NewGameInput,
  RevealCellInput,
  ToggleFlagInput,
  ResetGameInput,
} from "../types.js";
import type {
  NewGameAction,
  RevealCellAction,
  ToggleFlagAction,
  ResetGameAction,
} from "./actions.js";

export const newGame = (input: NewGameInput) =>
  createAction<NewGameAction>(
    "NEW_GAME",
    { ...input },
    undefined,
    NewGameInputSchema,
    "global",
  );

export const revealCell = (input: RevealCellInput) =>
  createAction<RevealCellAction>(
    "REVEAL_CELL",
    { ...input },
    undefined,
    RevealCellInputSchema,
    "global",
  );

export const toggleFlag = (input: ToggleFlagInput) =>
  createAction<ToggleFlagAction>(
    "TOGGLE_FLAG",
    { ...input },
    undefined,
    ToggleFlagInputSchema,
    "global",
  );

export const resetGame = (input: ResetGameInput) =>
  createAction<ResetGameAction>(
    "RESET_GAME",
    { ...input },
    undefined,
    ResetGameInputSchema,
    "global",
  );
