import {
  BaseDocumentHeaderSchema,
  BaseDocumentStateSchema,
} from "document-model";
import { z } from "zod";
import { minesweeperDocumentType } from "./document-type.js";
import { MinesweeperStateSchema } from "./schema/zod.js";
import type { MinesweeperDocument, MinesweeperPHState } from "./types.js";

/** Schema for validating the header object of a Minesweeper document */
export const MinesweeperDocumentHeaderSchema = BaseDocumentHeaderSchema.extend({
  documentType: z.literal(minesweeperDocumentType),
});

/** Schema for validating the state object of a Minesweeper document */
export const MinesweeperPHStateSchema = BaseDocumentStateSchema.extend({
  global: MinesweeperStateSchema(),
});

export const MinesweeperDocumentSchema = z.object({
  header: MinesweeperDocumentHeaderSchema,
  state: MinesweeperPHStateSchema,
  initialState: MinesweeperPHStateSchema,
});

/** Simple helper function to check if a state object is a Minesweeper document state object */
export function isMinesweeperState(
  state: unknown,
): state is MinesweeperPHState {
  return MinesweeperPHStateSchema.safeParse(state).success;
}

/** Simple helper function to assert that a document state object is a Minesweeper document state object */
export function assertIsMinesweeperState(
  state: unknown,
): asserts state is MinesweeperPHState {
  MinesweeperPHStateSchema.parse(state);
}

/** Simple helper function to check if a document is a Minesweeper document */
export function isMinesweeperDocument(
  document: unknown,
): document is MinesweeperDocument {
  return MinesweeperDocumentSchema.safeParse(document).success;
}

/** Simple helper function to assert that a document is a Minesweeper document */
export function assertIsMinesweeperDocument(
  document: unknown,
): asserts document is MinesweeperDocument {
  MinesweeperDocumentSchema.parse(document);
}
