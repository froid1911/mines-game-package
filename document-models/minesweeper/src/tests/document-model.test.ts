/**
 * This is a scaffold file meant for customization:
 * - change it by adding new tests or modifying the existing ones
 */
/**
 * This is a scaffold file meant for customization:
 * - change it by adding new tests or modifying the existing ones
 */

import { describe, it, expect } from "vitest";
import {
  utils,
  initialGlobalState,
  initialLocalState,
  minesweeperDocumentType,
  isMinesweeperDocument,
  assertIsMinesweeperDocument,
  isMinesweeperState,
  assertIsMinesweeperState,
} from "mines-game-package/document-models/minesweeper";
import { ZodError } from "zod";

describe("Minesweeper Document Model", () => {
  it("should create a new Minesweeper document", () => {
    const document = utils.createDocument();

    expect(document).toBeDefined();
    expect(document.header.documentType).toBe(minesweeperDocumentType);
  });

  it("should create a new Minesweeper document with a valid initial state", () => {
    const document = utils.createDocument();
    expect(document.state.global).toStrictEqual(initialGlobalState);
    expect(document.state.local).toStrictEqual(initialLocalState);
    expect(isMinesweeperDocument(document)).toBe(true);
    expect(isMinesweeperState(document.state)).toBe(true);
  });
  it("should reject a document that is not a Minesweeper document", () => {
    const wrongDocumentType = utils.createDocument();
    wrongDocumentType.header.documentType = "the-wrong-thing-1234";
    try {
      expect(assertIsMinesweeperDocument(wrongDocumentType)).toThrow();
      expect(isMinesweeperDocument(wrongDocumentType)).toBe(false);
    } catch (error) {
      expect(error).toBeInstanceOf(ZodError);
    }
  });
  const wrongState = utils.createDocument();
  // @ts-expect-error - we are testing the error case
  wrongState.state.global = {
    ...{ notWhat: "you want" },
  };
  try {
    expect(isMinesweeperState(wrongState.state)).toBe(false);
    expect(assertIsMinesweeperState(wrongState.state)).toThrow();
    expect(isMinesweeperDocument(wrongState)).toBe(false);
    expect(assertIsMinesweeperDocument(wrongState)).toThrow();
  } catch (error) {
    expect(error).toBeInstanceOf(ZodError);
  }

  const wrongInitialState = utils.createDocument();
  // @ts-expect-error - we are testing the error case
  wrongInitialState.initialState.global = {
    ...{ notWhat: "you want" },
  };
  try {
    expect(isMinesweeperState(wrongInitialState.state)).toBe(false);
    expect(assertIsMinesweeperState(wrongInitialState.state)).toThrow();
    expect(isMinesweeperDocument(wrongInitialState)).toBe(false);
    expect(assertIsMinesweeperDocument(wrongInitialState)).toThrow();
  } catch (error) {
    expect(error).toBeInstanceOf(ZodError);
  }

  const missingIdInHeader = utils.createDocument();
  // @ts-expect-error - we are testing the error case
  delete missingIdInHeader.header.id;
  try {
    expect(isMinesweeperDocument(missingIdInHeader)).toBe(false);
    expect(assertIsMinesweeperDocument(missingIdInHeader)).toThrow();
  } catch (error) {
    expect(error).toBeInstanceOf(ZodError);
  }

  const missingNameInHeader = utils.createDocument();
  // @ts-expect-error - we are testing the error case
  delete missingNameInHeader.header.name;
  try {
    expect(isMinesweeperDocument(missingNameInHeader)).toBe(false);
    expect(assertIsMinesweeperDocument(missingNameInHeader)).toThrow();
  } catch (error) {
    expect(error).toBeInstanceOf(ZodError);
  }

  const missingCreatedAtUtcIsoInHeader = utils.createDocument();
  // @ts-expect-error - we are testing the error case
  delete missingCreatedAtUtcIsoInHeader.header.createdAtUtcIso;
  try {
    expect(isMinesweeperDocument(missingCreatedAtUtcIsoInHeader)).toBe(false);
    expect(
      assertIsMinesweeperDocument(missingCreatedAtUtcIsoInHeader),
    ).toThrow();
  } catch (error) {
    expect(error).toBeInstanceOf(ZodError);
  }

  const missingLastModifiedAtUtcIsoInHeader = utils.createDocument();
  // @ts-expect-error - we are testing the error case
  delete missingLastModifiedAtUtcIsoInHeader.header.lastModifiedAtUtcIso;
  try {
    expect(isMinesweeperDocument(missingLastModifiedAtUtcIsoInHeader)).toBe(
      false,
    );
    expect(
      assertIsMinesweeperDocument(missingLastModifiedAtUtcIsoInHeader),
    ).toThrow();
  } catch (error) {
    expect(error).toBeInstanceOf(ZodError);
  }
});
