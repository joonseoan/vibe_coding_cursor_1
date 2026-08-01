import type { Board } from "./types";

export const initialBoard: Board = {
  columns: [
    {
      id: "col-backlog",
      title: "Backlog",
      cards: [
        {
          id: "card-1",
          title: "Define MVP scope",
          details: "List must-have features for the first release.",
        },
        {
          id: "card-2",
          title: "Sketch board layout",
          details: "Explore column widths and card hierarchy.",
        },
      ],
    },
    {
      id: "col-ready",
      title: "Ready",
      cards: [
        {
          id: "card-3",
          title: "Set up Next.js app",
          details: "Scaffold TypeScript, Tailwind, and App Router.",
        },
      ],
    },
    {
      id: "col-progress",
      title: "In Progress",
      cards: [
        {
          id: "card-4",
          title: "Build drag and drop",
          details: "Move cards between columns with keyboard support.",
        },
        {
          id: "card-5",
          title: "Polish visual system",
          details: "Apply brand colors, fonts, and motion.",
        },
      ],
    },
    {
      id: "col-review",
      title: "Review",
      cards: [
        {
          id: "card-6",
          title: "Write unit tests",
          details: "Cover rename, add, delete, and move operations.",
        },
      ],
    },
    {
      id: "col-done",
      title: "Done",
      cards: [
        {
          id: "card-7",
          title: "Approve product brief",
          details: "Stakeholders signed off on the single-board MVP.",
        },
      ],
    },
  ],
};
