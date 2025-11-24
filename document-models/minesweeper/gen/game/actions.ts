import { type Action } from "document-model";
import type {
  NewGameInput,
  RevealCellInput,
  ToggleFlagInput,
  ResetGameInput,
} from "../types.js";

export type NewGameAction = Action & { type: "NEW_GAME"; input: NewGameInput };
export type RevealCellAction = Action & {
  type: "REVEAL_CELL";
  input: RevealCellInput;
};
export type ToggleFlagAction = Action & {
  type: "TOGGLE_FLAG";
  input: ToggleFlagInput;
};
export type ResetGameAction = Action & {
  type: "RESET_GAME";
  input: ResetGameInput;
};

export type MinesweeperGameAction =
  | NewGameAction
  | RevealCellAction
  | ToggleFlagAction
  | ResetGameAction;
