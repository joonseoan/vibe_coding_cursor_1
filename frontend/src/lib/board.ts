import type { Board, Card, Column } from "./types";

function cloneBoard(board: Board): Board {
  return {
    columns: board.columns.map((column) => ({
      ...column,
      cards: column.cards.map((card) => ({ ...card })),
    })),
  };
}

export function renameColumn(
  board: Board,
  columnId: string,
  title: string,
): Board {
  const next = cloneBoard(board);
  const column = next.columns.find((c) => c.id === columnId);
  if (column) {
    column.title = title;
  }
  return next;
}

export function addCard(
  board: Board,
  columnId: string,
  card: Card,
): Board {
  const next = cloneBoard(board);
  const column = next.columns.find((c) => c.id === columnId);
  if (column) {
    column.cards.push(card);
  }
  return next;
}

export function deleteCard(board: Board, cardId: string): Board {
  const next = cloneBoard(board);
  for (const column of next.columns) {
    column.cards = column.cards.filter((card) => card.id !== cardId);
  }
  return next;
}

export function findColumnByCardId(
  board: Board,
  cardId: string,
): Column | undefined {
  return board.columns.find((column) =>
    column.cards.some((card) => card.id === cardId),
  );
}

export function moveCard(
  board: Board,
  cardId: string,
  toColumnId: string,
  toIndex: number,
): Board {
  const next = cloneBoard(board);
  let moving: Card | undefined;

  for (const column of next.columns) {
    const index = column.cards.findIndex((card) => card.id === cardId);
    if (index !== -1) {
      [moving] = column.cards.splice(index, 1);
      break;
    }
  }

  if (!moving) {
    return board;
  }

  const target = next.columns.find((column) => column.id === toColumnId);
  if (!target) {
    return board;
  }

  const clampedIndex = Math.max(0, Math.min(toIndex, target.cards.length));
  target.cards.splice(clampedIndex, 0, moving);
  return next;
}
