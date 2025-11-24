import type { BaseSubgraph } from "@powerhousedao/reactor-api";
import { addFile } from "document-drive";
import { setName } from "document-model";
import {
  actions,
  minesweeperDocumentType,
} from "mines-game-package/document-models/minesweeper";

import type {
  MinesweeperDocument,
  NewGameInput,
  RevealCellInput,
  ToggleFlagInput,
  ResetGameInput,
} from "mines-game-package/document-models/minesweeper";

export const getResolvers = (
  subgraph: BaseSubgraph,
): Record<string, unknown> => {
  const reactor = subgraph.reactor;

  return {
    Query: {
      Minesweeper: async () => {
        return {
          getDocument: async (args: { docId: string; driveId: string }) => {
            const { docId, driveId } = args;

            if (!docId) {
              throw new Error("Document id is required");
            }

            if (driveId) {
              const docIds = await reactor.getDocuments(driveId);
              if (!docIds.includes(docId)) {
                throw new Error(
                  `Document with id ${docId} is not part of ${driveId}`,
                );
              }
            }

            const doc = await reactor.getDocument<MinesweeperDocument>(docId);
            return {
              driveId: driveId,
              ...doc,
              ...doc.header,
              created: doc.header.createdAtUtcIso,
              lastModified: doc.header.lastModifiedAtUtcIso,
              state: doc.state.global,
              stateJSON: doc.state.global,
              revision: doc.header?.revision?.global ?? 0,
            };
          },
          getDocuments: async (args: { driveId: string }) => {
            const { driveId } = args;
            const docsIds = await reactor.getDocuments(driveId);
            const docs = await Promise.all(
              docsIds.map(async (docId) => {
                const doc =
                  await reactor.getDocument<MinesweeperDocument>(docId);
                return {
                  driveId: driveId,
                  ...doc,
                  ...doc.header,
                  created: doc.header.createdAtUtcIso,
                  lastModified: doc.header.lastModifiedAtUtcIso,
                  state: doc.state.global,
                  stateJSON: doc.state.global,
                  revision: doc.header?.revision?.global ?? 0,
                };
              }),
            );

            return docs.filter(
              (doc) => doc.header.documentType === minesweeperDocumentType,
            );
          },
        };
      },
    },
    Mutation: {
      Minesweeper_createDocument: async (
        _: unknown,
        args: { name: string; driveId?: string },
      ) => {
        const { driveId, name } = args;
        const document = await reactor.addDocument(minesweeperDocumentType);

        if (driveId) {
          await reactor.addAction(
            driveId,
            addFile({
              name,
              id: document.header.id,
              documentType: minesweeperDocumentType,
            }),
          );
        }

        if (name) {
          await reactor.addAction(document.header.id, setName(name));
        }

        return document.header.id;
      },

      Minesweeper_newGame: async (
        _: unknown,
        args: { docId: string; input: NewGameInput },
      ) => {
        const { docId, input } = args;
        const doc = await reactor.getDocument<MinesweeperDocument>(docId);
        if (!doc) {
          throw new Error("Document not found");
        }

        const result = await reactor.addAction(docId, actions.newGame(input));

        if (result.status !== "SUCCESS") {
          throw new Error(result.error?.message ?? "Failed to newGame");
        }

        return true;
      },

      Minesweeper_revealCell: async (
        _: unknown,
        args: { docId: string; input: RevealCellInput },
      ) => {
        const { docId, input } = args;
        const doc = await reactor.getDocument<MinesweeperDocument>(docId);
        if (!doc) {
          throw new Error("Document not found");
        }

        const result = await reactor.addAction(
          docId,
          actions.revealCell(input),
        );

        if (result.status !== "SUCCESS") {
          throw new Error(result.error?.message ?? "Failed to revealCell");
        }

        return true;
      },

      Minesweeper_toggleFlag: async (
        _: unknown,
        args: { docId: string; input: ToggleFlagInput },
      ) => {
        const { docId, input } = args;
        const doc = await reactor.getDocument<MinesweeperDocument>(docId);
        if (!doc) {
          throw new Error("Document not found");
        }

        const result = await reactor.addAction(
          docId,
          actions.toggleFlag(input),
        );

        if (result.status !== "SUCCESS") {
          throw new Error(result.error?.message ?? "Failed to toggleFlag");
        }

        return true;
      },

      Minesweeper_resetGame: async (
        _: unknown,
        args: { docId: string; input: ResetGameInput },
      ) => {
        const { docId, input } = args;
        const doc = await reactor.getDocument<MinesweeperDocument>(docId);
        if (!doc) {
          throw new Error("Document not found");
        }

        const result = await reactor.addAction(docId, actions.resetGame(input));

        if (result.status !== "SUCCESS") {
          throw new Error(result.error?.message ?? "Failed to resetGame");
        }

        return true;
      },
    },
  };
};
