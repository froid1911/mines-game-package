import type { DocumentModelModule } from "document-model";
import { Minesweeper } from "./minesweeper/module.js";

export const documentModels: DocumentModelModule<any>[] = [Minesweeper];
