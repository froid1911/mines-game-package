// TODO: remove eslint-disable rules once refactor is done
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-argument */
import type { StateReducer } from "document-model";
import { isDocumentAction, createReducer } from "document-model/core";
import type { MinesweeperPHState } from "mines-game-package/document-models/minesweeper";

import { minesweeperGameOperations } from "../src/reducers/game.js";

import {
  NewGameInputSchema,
  RevealCellInputSchema,
  ToggleFlagInputSchema,
  ResetGameInputSchema,
} from "./schema/zod.js";

const stateReducer: StateReducer<MinesweeperPHState> = (
  state,
  action,
  dispatch,
) => {
  if (isDocumentAction(action)) {
    return state;
  }

  switch (action.type) {
    case "NEW_GAME":
      NewGameInputSchema().parse(action.input);
      minesweeperGameOperations.newGameOperation(
        (state as any)[action.scope],
        action as any,
        dispatch,
      );
      break;

    case "REVEAL_CELL":
      RevealCellInputSchema().parse(action.input);
      minesweeperGameOperations.revealCellOperation(
        (state as any)[action.scope],
        action as any,
        dispatch,
      );
      break;

    case "TOGGLE_FLAG":
      ToggleFlagInputSchema().parse(action.input);
      minesweeperGameOperations.toggleFlagOperation(
        (state as any)[action.scope],
        action as any,
        dispatch,
      );
      break;

    case "RESET_GAME":
      ResetGameInputSchema().parse(action.input);
      minesweeperGameOperations.resetGameOperation(
        (state as any)[action.scope],
        action as any,
        dispatch,
      );
      break;

    default:
      return state;
  }
};

export const reducer = createReducer<MinesweeperPHState>(stateReducer);
