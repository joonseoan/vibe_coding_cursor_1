"use client";

import { useState } from "react";
import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { AddCardForm } from "./AddCardForm";
import { Card } from "./Card";
import type { Column as ColumnType } from "@/lib/types";

type ColumnProps = {
  column: ColumnType;
  index: number;
  onRename: (columnId: string, title: string) => void;
  onAddCard: (columnId: string, title: string, details: string) => void;
  onDeleteCard: (cardId: string) => void;
};

const columnTints = [
  "from-accent/25 via-secondary/10 to-transparent",
  "from-secondary/25 via-accent/10 to-transparent",
  "from-secondary/20 via-primary/10 to-transparent",
  "from-accent/20 via-secondary/15 to-transparent",
  "from-secondary/30 via-accent/15 to-transparent",
];

export function Column({
  column,
  index,
  onRename,
  onAddCard,
  onDeleteCard,
}: ColumnProps) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(column.title);
  const { setNodeRef, isOver } = useDroppable({ id: column.id });

  function commitRename() {
    const next = draft.trim();
    if (next && next !== column.title) {
      onRename(column.id, next);
    } else {
      setDraft(column.title);
    }
    setEditing(false);
  }

  return (
    <section
      data-testid={`column-${column.id}`}
      className="column-snap animate-fade-up relative flex w-[min(85vw,20rem)] shrink-0 flex-col overflow-hidden rounded-2xl border border-secondary/15 bg-white/70 p-3 shadow-[0_12px_40px_rgba(117,57,145,0.12)] backdrop-blur-md sm:w-72 md:w-80 md:p-3.5"
      style={{ animationDelay: `${index * 70}ms` }}
    >
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b ${columnTints[index % columnTints.length]}`}
      />

      <header className="relative mb-3 pb-3">
        <div className="accent-bar accent-bar-live mb-3 h-1 w-full rounded-full opacity-90" />
        {editing ? (
          <input
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onBlur={commitRename}
            onKeyDown={(event) => {
              if (event.key === "Enter") commitRename();
              if (event.key === "Escape") {
                setDraft(column.title);
                setEditing(false);
              }
            }}
            aria-label="Column title"
            data-testid={`column-title-input-${column.id}`}
            className="w-full rounded-lg border border-secondary/40 bg-surface px-2.5 py-1.5 font-display text-lg font-semibold text-navy outline-none ring-accent/40 focus:ring-2"
            autoFocus
          />
        ) : (
          <button
            type="button"
            onClick={() => {
              setDraft(column.title);
              setEditing(true);
            }}
            data-testid={`column-title-${column.id}`}
            className="w-full text-left font-display text-lg font-semibold text-navy transition-colors hover:text-secondary"
          >
            {column.title}
          </button>
        )}
        <p className="mt-1 text-xs font-medium tracking-[0.14em] text-secondary/80 uppercase">
          {column.cards.length}{" "}
          {column.cards.length === 1 ? "card" : "cards"}
        </p>
      </header>

      <div
        ref={setNodeRef}
        data-testid={`column-drop-${column.id}`}
        className={`relative flex min-h-28 flex-1 flex-col gap-2.5 overflow-y-auto rounded-xl p-1.5 transition-all duration-200 ${
          isOver
            ? "bg-secondary/10 ring-2 ring-accent/70 ring-offset-2 ring-offset-transparent"
            : "bg-secondary/[0.03]"
        }`}
      >
        <SortableContext
          items={column.cards.map((card) => card.id)}
          strategy={verticalListSortingStrategy}
        >
          {column.cards.map((card) => (
            <Card key={card.id} card={card} onDelete={onDeleteCard} />
          ))}
        </SortableContext>
      </div>

      <AddCardForm columnId={column.id} onAdd={onAddCard} />
    </section>
  );
}
