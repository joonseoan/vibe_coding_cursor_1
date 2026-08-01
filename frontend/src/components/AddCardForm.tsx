"use client";

import { useState, type FormEvent } from "react";

type AddCardFormProps = {
  columnId: string;
  onAdd: (columnId: string, title: string, details: string) => void;
};

export function AddCardForm({ columnId, onAdd }: AddCardFormProps) {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");

  function reset() {
    setTitle("");
    setDetails("");
    setOpen(false);
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const trimmedTitle = title.trim();
    if (!trimmedTitle) return;
    onAdd(columnId, trimmedTitle, details.trim());
    reset();
  }

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        data-testid={`add-card-open-${columnId}`}
        className="relative mt-3 w-full rounded-xl border border-dashed border-secondary/35 bg-secondary/[0.04] px-3 py-2.5 text-left text-sm font-medium text-secondary transition-all hover:border-accent hover:bg-accent/10 hover:text-navy"
      >
        + Add card
      </button>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      data-testid={`add-card-form-${columnId}`}
      className="mt-3 space-y-2 rounded-xl border border-secondary/20 bg-gradient-to-br from-white via-white to-accent/10 p-3 shadow-[0_8px_24px_rgba(117,57,145,0.1)]"
    >
      <input
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="Title"
        aria-label="Card title"
        data-testid={`add-card-title-${columnId}`}
        className="w-full rounded-lg border border-secondary/20 bg-surface px-2.5 py-2 text-sm text-navy outline-none focus:border-accent focus:ring-2 focus:ring-accent/30"
        autoFocus
      />
      <textarea
        value={details}
        onChange={(event) => setDetails(event.target.value)}
        placeholder="Details"
        aria-label="Card details"
        data-testid={`add-card-details-${columnId}`}
        rows={2}
        className="w-full resize-none rounded-lg border border-secondary/20 bg-surface px-2.5 py-2 text-sm text-navy outline-none focus:border-accent focus:ring-2 focus:ring-accent/30"
      />
      <div className="flex gap-2">
        <button
          type="submit"
          data-testid={`add-card-submit-${columnId}`}
          className="rounded-lg bg-secondary px-3.5 py-1.5 text-sm font-medium text-white shadow-[0_4px_14px_rgba(117,57,145,0.35)] transition-transform hover:scale-[1.02] hover:bg-[#64307d]"
        >
          Add
        </button>
        <button
          type="button"
          onClick={reset}
          className="rounded-lg px-3 py-1.5 text-sm text-muted hover:text-navy"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
