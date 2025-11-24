import { gql } from "graphql-tag";
import type { DocumentNode } from "graphql";

export const schema: DocumentNode = gql`
  """
  Queries: Minesweeper Document
  """
  type MinesweeperQueries {
    getDocument(docId: PHID!, driveId: PHID): Minesweeper
    getDocuments(driveId: String!): [Minesweeper!]
  }

  type Query {
    Minesweeper: MinesweeperQueries
  }

  """
  Mutations: Minesweeper
  """
  type Mutation {
    Minesweeper_createDocument(name: String!, driveId: String): String

    Minesweeper_newGame(
      driveId: String
      docId: PHID
      input: Minesweeper_NewGameInput
    ): Int
    Minesweeper_revealCell(
      driveId: String
      docId: PHID
      input: Minesweeper_RevealCellInput
    ): Int
    Minesweeper_toggleFlag(
      driveId: String
      docId: PHID
      input: Minesweeper_ToggleFlagInput
    ): Int
    Minesweeper_resetGame(
      driveId: String
      docId: PHID
      input: Minesweeper_ResetGameInput
    ): Int
  }

  """
  Module: Game
  """
  input Minesweeper_NewGameInput {
    gridWidth: Int!
    gridHeight: Int!
    mineCount: Int!
    cells: [Minesweeper_CellInput!]!
    startTime: DateTime!
  }

  input Minesweeper_CellInput {
    id: OID!
    row: Int!
    col: Int!
    hasMine: Boolean!
    isRevealed: Boolean!
    isFlagged: Boolean!
    adjacentMines: Int!
  }
  input Minesweeper_RevealCellInput {
    cellId: OID!
    revealedCells: [Minesweeper_RevealedCellInput!]!
    newGameStatus: String!
    endTime: DateTime
  }

  input Minesweeper_RevealedCellInput {
    id: OID!
    isRevealed: Boolean!
  }
  input Minesweeper_ToggleFlagInput {
    cellId: OID!
    isFlagged: Boolean!
    flagsPlaced: Int!
  }
  input Minesweeper_ResetGameInput {
    startTime: DateTime!
  }
`;
