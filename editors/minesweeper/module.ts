import type { EditorModule } from "document-model";
import { lazy } from "react";

/** Document editor module for the Todo List document type */
export const Minesweeper: EditorModule = {
  Component: lazy(() => import("./editor.js")),
  documentTypes: ["powerhouse/minesweeper"],
  config: {
    id: "minesweeper",
    name: "Minesweeper",
  },
};
