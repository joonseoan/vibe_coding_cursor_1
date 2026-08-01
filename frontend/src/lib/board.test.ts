import { describe, expect, it } from "vitest";
import {
  addCard,
  deleteCard,
  findColumnByCardId,
  moveCard,
  renameColumn,
} from "./board";
import { initialBoard } from "./dummy-data";
import type { Board } from "./types";

function sampleBoard(): Board {
  return {
    columns: initialBoard.columns.map((column) => ({
      ...column,
      cards: column.cards.map((card) => ({ ...card })),
    })),
  };
}

describe("renameColumn", () => {
  it("renames the matching column", () => {
    const board = sampleBoard();
    const next = renameColumn(board, "col-backlog", "Ideas");
    expect(next.columns[0].title).toBe("Ideas");
    expect(board.columns[0].title).toBe("Backlog");
  });

  it("leaves other columns unchanged when id is unknown", () => {
    const board = sampleBoard();
    const next = renameColumn(board, "missing", "Nope");
    expect(next.columns.map((c) => c.title)).toEqual(
      board.columns.map((c) => c.title),
    );
  });
});

describe("addCard", () => {
  it("appends a card to the target column", () => {
    const board = sampleBoard();
    const next = addCard(board, "col-ready", {
      id: "card-new",
      title: "New task",
      details: "Details here",
    });
    expect(next.columns[1].cards).toHaveLength(2);
    expect(next.columns[1].cards.at(-1)).toEqual({
      id: "card-new",
      title: "New task",
      details: "Details here",
    });
  });
});

describe("deleteCard", () => {
  it("removes a card from any column", () => {
    const board = sampleBoard();
    const next = deleteCard(board, "card-4");
    expect(findColumnByCardId(next, "card-4")).toBeUndefined();
    expect(next.columns[2].cards.map((c) => c.id)).not.toContain("card-4");
  });
});

describe("moveCard", () => {
  it("moves a card to another column at the given index", () => {
    const board = sampleBoard();
    const next = moveCard(board, "card-1", "col-done", 0);
    expect(findColumnByCardId(next, "card-1")?.id).toBe("col-done");
    expect(next.columns[4].cards[0].id).toBe("card-1");
    expect(next.columns[0].cards.map((c) => c.id)).not.toContain("card-1");
  });

  it("reorders a card within the same column", () => {
    const board = sampleBoard();
    const next = moveCard(board, "card-1", "col-backlog", 1);
    expect(next.columns[0].cards.map((c) => c.id)).toEqual([
      "card-2",
      "card-1",
    ]);
  });

  it("returns the original board when card is missing", () => {
    const board = sampleBoard();
    const next = moveCard(board, "missing", "col-done", 0);
    expect(next).toBe(board);
  });
});
