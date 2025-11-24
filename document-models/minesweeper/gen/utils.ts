import type { DocumentModelUtils } from "document-model";
import {
  baseCreateDocument,
  baseSaveToFileHandle,
  baseLoadFromInput,
  defaultBaseState,
  generateId,
} from "document-model/core";
import type { MinesweeperGlobalState, MinesweeperLocalState } from "./types.js";
import type { MinesweeperPHState } from "./types.js";
import { reducer } from "./reducer.js";
import { minesweeperDocumentType } from "./document-type.js";
import {
  isMinesweeperDocument,
  assertIsMinesweeperDocument,
  isMinesweeperState,
  assertIsMinesweeperState,
} from "./document-schema.js";

export const initialGlobalState: MinesweeperGlobalState = {
  gridWidth: 0,
  gridHeight: 0,
  mineCount: 0,
  cells: [],
  gameStatus: "not_started",
  startTime: null,
  endTime: null,
  flagsPlaced: 0,
};
export const initialLocalState: MinesweeperLocalState = {};

export const utils: DocumentModelUtils<MinesweeperPHState> = {
  fileExtension: "phms",
  createState(state) {
    return {
      ...defaultBaseState(),
      global: { ...initialGlobalState, ...state?.global },
      local: { ...initialLocalState, ...state?.local },
    };
  },
  createDocument(state) {
    const document = baseCreateDocument(utils.createState, state);

    document.header.documentType = minesweeperDocumentType;

    // for backwards compatibility, but this is NOT a valid signed document id
    document.header.id = generateId();

    return document;
  },
  saveToFileHandle(document, input) {
    return baseSaveToFileHandle(document, input);
  },
  loadFromInput(input) {
    return baseLoadFromInput(input, reducer);
  },
  isStateOfType(state) {
    return isMinesweeperState(state);
  },
  assertIsStateOfType(state) {
    return assertIsMinesweeperState(state);
  },
  isDocumentOfType(document) {
    return isMinesweeperDocument(document);
  },
  assertIsDocumentOfType(document) {
    return assertIsMinesweeperDocument(document);
  },
};

export const createDocument = utils.createDocument;
export const createState = utils.createState;
export const saveToFileHandle = utils.saveToFileHandle;
export const loadFromInput = utils.loadFromInput;
export const isStateOfType = utils.isStateOfType;
export const assertIsStateOfType = utils.assertIsStateOfType;
export const isDocumentOfType = utils.isDocumentOfType;
export const assertIsDocumentOfType = utils.assertIsDocumentOfType;
