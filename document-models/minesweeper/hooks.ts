import type { DocumentDispatch } from "@powerhousedao/reactor-browser";
import {
  useDocumentsInSelectedDrive,
  useDocumentsInSelectedFolder,
  useDocumentById,
  useSelectedDocument,
} from "@powerhousedao/reactor-browser";
import type {
  MinesweeperDocument,
  MinesweeperAction,
} from "mines-game-package/document-models/minesweeper";
import { isMinesweeperDocument } from "./gen/document-schema.js";

/** Hook to get a Minesweeper document by its id */
export function useMinesweeperDocumentById(
  documentId: string | null | undefined,
):
  | [MinesweeperDocument, DocumentDispatch<MinesweeperAction>]
  | [undefined, undefined] {
  const [document, dispatch] = useDocumentById(documentId);
  if (!isMinesweeperDocument(document)) return [undefined, undefined];
  return [document, dispatch];
}

/** Hook to get the selected Minesweeper document */
export function useSelectedMinesweeperDocument():
  | [MinesweeperDocument, DocumentDispatch<MinesweeperAction>]
  | [undefined, undefined] {
  const [document, dispatch] = useSelectedDocument();
  if (!isMinesweeperDocument(document)) return [undefined, undefined];
  return [document, dispatch];
}

/** Hook to get all Minesweeper documents in the selected drive */
export function useMinesweeperDocumentsInSelectedDrive() {
  const documentsInSelectedDrive = useDocumentsInSelectedDrive();
  return documentsInSelectedDrive?.filter(isMinesweeperDocument);
}

/** Hook to get all Minesweeper documents in the selected folder */
export function useMinesweeperDocumentsInSelectedFolder() {
  const documentsInSelectedFolder = useDocumentsInSelectedFolder();
  return documentsInSelectedFolder?.filter(isMinesweeperDocument);
}
