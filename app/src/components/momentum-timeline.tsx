const phases = [
  {
    id: "listen",
    title: "Signal Sweep",
    blurb:
      "Map constraints, success criteria, existing assets, and stakeholders. Translate fuzzy goals into measurable outcomes.",
    artifacts: ["Discovery brief", "North-star metrics", "Risk ledger"],
  },
  {
    id: "design",
    title: "Design the System",
    blurb:
      "Sketch architecture, choose tools, and stage the work. Surface trade-offs and secure fast feedback loops.",
    artifacts: ["Architecture canvas", "Component tree", "Implementation plan"],
  },
  {
    id: "build",
    title: "Build & Iterate",
    blurb:
      "Ship value slices with tests, docs, and instrumentation. Pair program or async deliver complete PRs.",
    artifacts: ["PRs + changelog", "Storybook/Playwright demos", "Observability hooks"],
  },
  {
    id: "launch",
    title: "Launch & Level Up",
    blurb:
      "Guide releases, monitor adoption, close the feedback loop, and outline the next milestone acceleration.",
    artifacts: ["Release checklist", "Adoption report", "Next-up opportunities"],
  },
];

export function MomentumTimeline() {
  return (
    <section className="flex flex-col gap-8 rounded-3xl border border-zinc-200 bg-gradient-to-br from-white via-slate-50 to-white p-10 shadow-lg shadow-slate-200/40 dark:border-zinc-700 dark:from-zinc-900 dark:via-zinc-950/80 dark:to-zinc-900 dark:shadow-none">
      <header className="flex flex-col gap-3">
        <span className="text-sm font-semibold uppercase tracking-[0.3em] text-zinc-500 dark:text-zinc-400">
          Momentum Engine
        </span>
        <h2 className="text-3xl font-semibold text-zinc-900 dark:text-white">
          A repeatable loop that keeps projects shipping.
        </h2>
        <p className="text-base text-zinc-600 dark:text-zinc-400">
          Every engagement moves through a tight feedback loop. You always know where we are, what comes
          next, and which artifacts you can reuse across the org.
        </p>
      </header>

      <ol className="relative flex flex-col gap-8 border-l border-dashed border-zinc-200 pl-8 dark:border-zinc-700 md:grid md:grid-cols-2 md:border-none md:pl-0 md:[counter-reset:phase]">
        {phases.map((phase, index) => (
          <li
            key={phase.id}
            className="relative flex flex-col gap-4 rounded-2xl border border-zinc-100 bg-white/80 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl dark:border-zinc-700 dark:bg-zinc-900/80"
          >
            <span className="absolute -left-11 flex h-8 w-8 items-center justify-center rounded-full border border-sky-200 bg-white text-sm font-semibold text-sky-600 shadow-sm dark:border-sky-500/40 dark:bg-zinc-900 dark:text-sky-300 md:-top-4 md:left-6 md:h-10 md:w-10">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div>
              <h3 className="text-xl font-semibold text-zinc-900 dark:text-white">{phase.title}</h3>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">{phase.blurb}</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.4em] text-sky-600 dark:text-sky-400">
                Artifacts You Receive
              </p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {phase.artifacts.map((artifact) => (
                  <li
                    key={artifact}
                    className="rounded-full border border-sky-100 bg-sky-50 px-3 py-1 text-xs font-medium text-sky-700 dark:border-sky-500/30 dark:bg-sky-500/10 dark:text-sky-200"
                  >
                    {artifact}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
