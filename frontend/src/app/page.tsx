import { Board } from "@/components/Board";

export default function Home() {
  return (
    <div className="relative min-h-dvh overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_15%_10%,_rgba(236,173,10,0.28),_transparent_42%),radial-gradient(ellipse_at_85%_0%,_rgba(117,57,145,0.32),_transparent_48%),radial-gradient(ellipse_at_50%_100%,_rgba(32,157,215,0.14),_transparent_45%),linear-gradient(165deg,_#fbf6ff_0%,_#f3e9fb_42%,_#f7f0e4_100%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 right-[-4rem] h-72 w-72 rounded-full bg-accent/25 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-[-6rem] left-[-3rem] h-80 w-80 rounded-full bg-secondary/30 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />

      <main className="relative z-10 flex min-h-dvh flex-col px-3 py-5 sm:px-5 sm:py-7 lg:px-8">
        <header className="animate-fade-up mb-5 sm:mb-7">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-2 text-xs font-semibold tracking-[0.22em] text-secondary uppercase sm:text-sm">
                Project Studio
              </p>
              <h1 className="font-display text-4xl font-semibold tracking-tight text-navy sm:text-5xl md:text-6xl">
                Kanban
              </h1>
              <div className="accent-bar accent-bar-live mt-3 h-1.5 w-24 rounded-full sm:w-28" />
              <p className="mt-3 max-w-xl text-sm text-muted sm:text-base">
                One board. Five columns. Drag work through purple gold light.
              </p>
            </div>
            <div className="hidden items-center gap-2 rounded-full border border-secondary/20 bg-white/60 px-3 py-1.5 text-xs font-medium text-secondary backdrop-blur md:flex">
              <span className="h-2 w-2 rounded-full bg-accent shadow-[0_0_10px_#ecad0a]" />
              Live board
            </div>
          </div>
        </header>

        <div
          className="animate-fade-up min-h-0 flex-1"
          style={{ animationDelay: "90ms" }}
        >
          <Board />
        </div>
      </main>
    </div>
  );
}
