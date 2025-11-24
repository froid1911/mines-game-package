/**
 * Factory methods for creating MinesweeperDocument instances
 */
import type { PHAuthState, PHDocumentState, PHBaseState } from "document-model";
import { createBaseState, defaultBaseState } from "document-model/core";
import type {
  MinesweeperDocument,
  MinesweeperLocalState,
  MinesweeperGlobalState,
  MinesweeperPHState,
} from "./types.js";
import { createDocument } from "./utils.js";

export function defaultGlobalState(): MinesweeperGlobalState {
  return {
    gridWidth: 0,
    gridHeight: 0,
    mineCount: 0,
    cells: [],
    gameStatus: "not_started",
    startTime: null,
    endTime: null,
    flagsPlaced: 0,
  };
}

export function defaultLocalState(): MinesweeperLocalState {
  return {};
}

export function defaultPHState(): MinesweeperPHState {
  return {
    ...defaultBaseState(),
    global: defaultGlobalState(),
    local: defaultLocalState(),
  };
}

export function createGlobalState(
  state?: Partial<MinesweeperGlobalState>,
): MinesweeperGlobalState {
  return {
    ...defaultGlobalState(),
    ...(state || {}),
  } as MinesweeperGlobalState;
}

export function createLocalState(
  state?: Partial<MinesweeperLocalState>,
): MinesweeperLocalState {
  return {
    ...defaultLocalState(),
    ...(state || {}),
  } as MinesweeperLocalState;
}

export function createState(
  baseState?: Partial<PHBaseState>,
  globalState?: Partial<MinesweeperGlobalState>,
  localState?: Partial<MinesweeperLocalState>,
): MinesweeperPHState {
  return {
    ...createBaseState(baseState?.auth, baseState?.document),
    global: createGlobalState(globalState),
    local: createLocalState(localState),
  };
}

/**
 * Creates a MinesweeperDocument with custom global and local state
 * This properly handles the PHBaseState requirements while allowing
 * document-specific state to be set.
 */
export function createMinesweeperDocument(
  state?: Partial<{
    auth?: Partial<PHAuthState>;
    document?: Partial<PHDocumentState>;
    global?: Partial<MinesweeperGlobalState>;
    local?: Partial<MinesweeperLocalState>;
  }>,
): MinesweeperDocument {
  const document = createDocument(
    state
      ? createState(
          createBaseState(state.auth, state.document),
          state.global,
          state.local,
        )
      : undefined,
  );

  return document;
}
