import { type SignalDispatch } from "document-model";
import {
  type NewGameAction,
  type RevealCellAction,
  type ToggleFlagAction,
  type ResetGameAction,
} from "./actions.js";
import { type MinesweeperState } from "../types.js";

export interface MinesweeperGameOperations {
  newGameOperation: (
    state: MinesweeperState,
    action: NewGameAction,
    dispatch?: SignalDispatch,
  ) => void;
  revealCellOperation: (
    state: MinesweeperState,
    action: RevealCellAction,
    dispatch?: SignalDispatch,
  ) => void;
  toggleFlagOperation: (
    state: MinesweeperState,
    action: ToggleFlagAction,
    dispatch?: SignalDispatch,
  ) => void;
  resetGameOperation: (
    state: MinesweeperState,
    action: ResetGameAction,
    dispatch?: SignalDispatch,
  ) => void;
}
