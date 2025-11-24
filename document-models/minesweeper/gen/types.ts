import type { PHDocument, PHBaseState } from "document-model";
import type { MinesweeperAction } from "./actions.js";
import type { MinesweeperState as MinesweeperGlobalState } from "./schema/types.js";

type MinesweeperLocalState = Record<PropertyKey, never>;
type MinesweeperPHState = PHBaseState & {
  global: MinesweeperGlobalState;
  local: MinesweeperLocalState;
};
type MinesweeperDocument = PHDocument<MinesweeperPHState>;

export * from "./schema/types.js";

export type {
  MinesweeperGlobalState,
  MinesweeperLocalState,
  MinesweeperPHState,
  MinesweeperAction,
  MinesweeperDocument,
};
