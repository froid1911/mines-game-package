import type { DocumentModelModule } from "document-model";
import { createState } from "document-model";
import { defaultBaseState } from "document-model/core";
import type { MinesweeperPHState } from "mines-game-package/document-models/minesweeper";
import {
  actions,
  documentModel,
  reducer,
  utils,
} from "mines-game-package/document-models/minesweeper";

/** Document model module for the Todo List document type */
export const Minesweeper: DocumentModelModule<MinesweeperPHState> = {
  reducer,
  actions,
  utils,
  documentModel: createState(defaultBaseState(), documentModel),
};
