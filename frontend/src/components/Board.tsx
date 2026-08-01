"use client";

import { useEffect, useState } from "react";
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  KeyboardSensor,
  TouchSensor,
  closestCorners,
  defaultDropAnimationSideEffects,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragOverEvent,
  type DragStartEvent,
  type DropAnimation,
} from "@dnd-kit/core";
import { sortableKeyboardCoordinates } from "@dnd-kit/sortable";
import { Column } from "./Column";
import { CardPreview } from "./Card";
import {
  addCard,
  deleteCard,
  findColumnByCardId,
  moveCard,
  renameColumn,
} from "@/lib/board";
import { initialBoard } from "@/lib/dummy-data";
import type { Board as BoardType, Card as CardType } from "@/lib/types";

function findColumnId(board: BoardType, id: string): string | undefined {
  if (board.columns.some((column) => column.id === id)) {
    return id;
  }
  return findColumnByCardId(board, id)?.id;
}

function findCard(board: BoardType, cardId: string): CardType | undefined {
  for (const column of board.columns) {
    const card = column.cards.find((item) => item.id === cardId);
    if (card) return card;
  }
  return undefined;
}

const dropAnimation: DropAnimation = {
  duration: 220,
  easing: "cubic-bezier(0.22, 1, 0.36, 1)",
  sideEffects: defaultDropAnimationSideEffects({
    styles: {
      active: {
        opacity: "0.4",
      },
    },
  }),
};

function BoardSkeleton() {
  return (
    <div
      data-testid="board"
      className="board-scroll flex gap-3 overflow-x-auto pb-4 sm:gap-4"
      aria-hidden
    >
      {Array.from({ length: 5 }).map((_, index) => (
        <div
          key={index}
          className="column-snap h-[28rem] w-[min(85vw,20rem)] shrink-0 rounded-2xl border border-secondary/15 bg-white/50 sm:w-72 md:w-80"
        />
      ))}
    </div>
  );
}

export function Board() {
  const [mounted, setMounted] = useState(false);
  const [board, setBoard] = useState<BoardType>(initialBoard);
  const [activeCard, setActiveCard] = useState<CardType | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 8 },
    }),
    useSensor(TouchSensor, {
      activationConstraint: { delay: 160, tolerance: 8 },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  function handleRename(columnId: string, title: string) {
    setBoard((current) => renameColumn(current, columnId, title));
  }

  function handleAddCard(columnId: string, title: string, details: string) {
    setBoard((current) =>
      addCard(current, columnId, {
        id: `card-${crypto.randomUUID()}`,
        title,
        details,
      }),
    );
  }

  function handleDeleteCard(cardId: string) {
    setBoard((current) => deleteCard(current, cardId));
  }

  function handleDragStart(event: DragStartEvent) {
    setActiveCard(findCard(board, String(event.active.id)) ?? null);
  }

  function handleDragOver(event: DragOverEvent) {
    const { active, over } = event;
    if (!over) return;

    const activeId = String(active.id);
    const overId = String(over.id);

    setBoard((current) => {
      const fromColumnId = findColumnId(current, activeId);
      const toColumnId = findColumnId(current, overId);

      if (!fromColumnId || !toColumnId || fromColumnId === toColumnId) {
        return current;
      }

      const toColumn = current.columns.find(
        (column) => column.id === toColumnId,
      );
      if (!toColumn) return current;

      const overIndex =
        overId === toColumnId
          ? toColumn.cards.length
          : toColumn.cards.findIndex((card) => card.id === overId);

      const insertIndex = overIndex < 0 ? toColumn.cards.length : overIndex;
      return moveCard(current, activeId, toColumnId, insertIndex);
    });
  }

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    setActiveCard(null);

    if (!over) return;

    const activeId = String(active.id);
    const overId = String(over.id);

    setBoard((current) => {
      const columnId = findColumnId(current, activeId);
      if (!columnId) return current;

      const column = current.columns.find((item) => item.id === columnId);
      if (!column) return current;

      const oldIndex = column.cards.findIndex((card) => card.id === activeId);
      const newIndex =
        overId === columnId
          ? column.cards.length - 1
          : column.cards.findIndex((card) => card.id === overId);

      if (oldIndex < 0 || newIndex < 0 || oldIndex === newIndex) {
        return current;
      }

      return moveCard(current, activeId, columnId, newIndex);
    });
  }

  if (!mounted) {
    return <BoardSkeleton />;
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
      onDragCancel={() => setActiveCard(null)}
    >
      <div
        data-testid="board"
        className="board-scroll flex max-h-[calc(100dvh-10rem)] gap-3 overflow-x-auto overflow-y-hidden pb-4 sm:gap-4 md:max-h-[calc(100dvh-11rem)]"
      >
        {board.columns.map((column, index) => (
          <Column
            key={column.id}
            column={column}
            index={index}
            onRename={handleRename}
            onAddCard={handleAddCard}
            onDeleteCard={handleDeleteCard}
          />
        ))}
      </div>
      <DragOverlay dropAnimation={dropAnimation}>
        {activeCard ? <CardPreview card={activeCard} /> : null}
      </DragOverlay>
    </DndContext>
  );
}
