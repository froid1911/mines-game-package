/**
 * This is a scaffold file meant for customization:
 * - change it by adding new tests or modifying the existing ones
 */

import { describe, it, expect } from "vitest";
import { generateMock } from "@powerhousedao/codegen";
import {
  reducer,
  utils,
  isMinesweeperDocument,
  newGame,
  NewGameInputSchema,
  revealCell,
  RevealCellInputSchema,
  toggleFlag,
  ToggleFlagInputSchema,
  resetGame,
  ResetGameInputSchema,
} from "mines-game-package/document-models/minesweeper";

describe("Game Operations", () => {
  it("should handle newGame operation", () => {
    const document = utils.createDocument();
    const input = generateMock(NewGameInputSchema());

    const updatedDocument = reducer(document, newGame(input));

    expect(isMinesweeperDocument(updatedDocument)).toBe(true);
    expect(updatedDocument.operations.global).toHaveLength(1);
    expect(updatedDocument.operations.global[0].action.type).toBe("NEW_GAME");
    expect(updatedDocument.operations.global[0].action.input).toStrictEqual(
      input,
    );
    expect(updatedDocument.operations.global[0].index).toEqual(0);
  });
  it("should handle revealCell operation", () => {
    const document = utils.createDocument();
    const input = generateMock(RevealCellInputSchema());

    const updatedDocument = reducer(document, revealCell(input));

    expect(isMinesweeperDocument(updatedDocument)).toBe(true);
    expect(updatedDocument.operations.global).toHaveLength(1);
    expect(updatedDocument.operations.global[0].action.type).toBe(
      "REVEAL_CELL",
    );
    expect(updatedDocument.operations.global[0].action.input).toStrictEqual(
      input,
    );
    expect(updatedDocument.operations.global[0].index).toEqual(0);
  });
  it("should handle toggleFlag operation", () => {
    const document = utils.createDocument();
    const input = generateMock(ToggleFlagInputSchema());

    const updatedDocument = reducer(document, toggleFlag(input));

    expect(isMinesweeperDocument(updatedDocument)).toBe(true);
    expect(updatedDocument.operations.global).toHaveLength(1);
    expect(updatedDocument.operations.global[0].action.type).toBe(
      "TOGGLE_FLAG",
    );
    expect(updatedDocument.operations.global[0].action.input).toStrictEqual(
      input,
    );
    expect(updatedDocument.operations.global[0].index).toEqual(0);
  });
  it("should handle resetGame operation", () => {
    const document = utils.createDocument();
    const input = generateMock(ResetGameInputSchema());

    const updatedDocument = reducer(document, resetGame(input));

    expect(isMinesweeperDocument(updatedDocument)).toBe(true);
    expect(updatedDocument.operations.global).toHaveLength(1);
    expect(updatedDocument.operations.global[0].action.type).toBe("RESET_GAME");
    expect(updatedDocument.operations.global[0].action.input).toStrictEqual(
      input,
    );
    expect(updatedDocument.operations.global[0].index).toEqual(0);
  });
});
