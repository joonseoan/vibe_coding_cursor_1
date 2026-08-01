"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import type { Card as CardType } from "@/lib/types";

type CardProps = {
  card: CardType;
  onDelete: (cardId: string) => void;
};

export function Card({ card, onDelete }: CardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: card.id,
    transition: {
      duration: 200,
      easing: "cubic-bezier(0.22, 1, 0.36, 1)",
    },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <article
      ref={setNodeRef}
      style={style}
      data-testid={`card-${card.id}`}
      className={`card-lift group relative overflow-hidden rounded-xl border border-secondary/10 bg-surface p-3.5 ${
        isDragging
          ? "z-10 scale-[0.98] opacity-35 shadow-none"
          : "shadow-[0_2px_10px_rgba(117,57,145,0.08)] hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-[0_10px_28px_rgba(117,57,145,0.16)]"
      }`}
    >
      <span
        aria-hidden
        className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-accent via-accent to-secondary"
      />
      <div className="flex items-start gap-2 pl-1.5">
        <button
          type="button"
          className="mt-0.5 cursor-grab touch-none rounded-md px-1.5 py-1 text-secondary/70 transition-colors hover:bg-secondary/10 hover:text-secondary active:cursor-grabbing"
          aria-label={`Drag ${card.title}`}
          data-testid={`drag-${card.id}`}
          {...attributes}
          {...listeners}
        >
          <span aria-hidden className="block text-[10px] leading-3 tracking-widest">
            ::
            <br />
            ::
          </span>
        </button>
        <div className="min-w-0 flex-1">
          <h3 className="text-sm font-semibold tracking-tight text-navy">
            {card.title}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-muted">
            {card.details}
          </p>
        </div>
        <button
          type="button"
          onClick={() => onDelete(card.id)}
          aria-label={`Delete ${card.title}`}
          data-testid={`delete-${card.id}`}
          className="rounded-md px-2 py-1 text-sm text-muted transition-colors hover:bg-accent/15 hover:text-navy"
        >
          x
        </button>
      </div>
    </article>
  );
}

type CardPreviewProps = {
  card: CardType;
};

export function CardPreview({ card }: CardPreviewProps) {
  return (
    <article className="drag-overlay-card relative w-[min(85vw,18rem)] overflow-hidden rounded-xl border border-accent/60 bg-surface p-3.5 sm:w-72">
      <span
        aria-hidden
        className="absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b from-accent to-secondary"
      />
      <div className="pl-2">
        <h3 className="text-sm font-semibold tracking-tight text-navy">
          {card.title}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-muted">{card.details}</p>
      </div>
    </article>
  );
}
