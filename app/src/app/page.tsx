import Link from "next/link";
import { CapabilityShowcase } from "@/components/capability-showcase";
import { ScenarioComposer } from "@/components/scenario-composer";
import { MomentumTimeline } from "@/components/momentum-timeline";

const highlightPhrases = [
  "Ship production-grade features",
  "Design premium product experiences",
  "Explain complex systems in plain language",
  "Automate the busywork away",
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 text-slate-100">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-sky-500/20 blur-3xl" />
        <div className="pointer-events-none absolute right-0 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-indigo-500/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-1/3 h-72 w-72 translate-y-1/2 rounded-full bg-cyan-400/10 blur-3xl" />
      </div>

      <main className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-6 py-16 font-sans md:gap-20 md:px-10 lg:px-16">
        <Hero />
        <div id="capabilities">
          <CapabilityShowcase />
        </div>
        <ScenarioComposer />
        <MomentumTimeline />
        <CTA />
      </main>
    </div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900/70 via-slate-900/40 to-slate-900/70 p-10 shadow-lg shadow-black/30 backdrop-blur">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.25),_transparent_55%)]" />
      <header className="flex flex-col gap-6 lg:grid lg:grid-cols-[1.35fr_1fr] lg:items-center">
        <div className="flex flex-col gap-6">
          <span className="text-xs font-semibold uppercase tracking-[0.4em] text-sky-300">
            Agentic Codex - Your Web Partner
          </span>
          <h1 className="text-4xl font-semibold leading-tight text-white md:text-5xl">
            Ask for anything. I sketch the strategy, write the code, and make deployment feel routine.
          </h1>
          <p className="text-base text-slate-300 md:text-lg">
            This page is a living overview of what I deliver. Whether you need a new product experience, a
            technical deep-dive, or a launch-ready marketing site, I combine planning, implementation, and
            disciplined follow through.
          </p>
          <div className="flex flex-wrap gap-3">
            {highlightPhrases.map((phrase) => (
              <span
                key={phrase}
                className="rounded-full border border-sky-500/40 bg-sky-500/10 px-4 py-2 text-sm font-medium text-sky-200"
              >
                {phrase}
              </span>
            ))}
          </div>
          <div className="flex flex-wrap gap-4 pt-2">
            <Link
              href="#capabilities"
              className="rounded-full bg-sky-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
            >
              Explore capabilities
            </Link>
            <Link
              href="#work-together"
              className="rounded-full border border-slate-400/60 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:border-sky-400 hover:text-sky-200"
            >
              Design a collaboration
            </Link>
          </div>
        </div>
        <div className="relative mt-6 aspect-[4/3] overflow-hidden rounded-3xl border border-slate-700/60 bg-slate-950/60 shadow-xl shadow-sky-950/20 lg:mt-0">
          <div className="absolute inset-x-0 top-0 h-12 border-b border-slate-800/70 bg-slate-900/70 backdrop-blur">
            <div className="flex h-full items-center gap-2 px-6">
              <span className="h-2.5 w-2.5 rounded-full bg-red-500/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-green-500/70" />
              <span className="ml-3 text-xs font-semibold uppercase tracking-[0.4em] text-slate-500">
                Live Session
              </span>
            </div>
          </div>
          <div className="flex h-full flex-col justify-center gap-4 px-8 pb-8 pt-16 text-sm text-slate-200">
            <blockquote className="rounded-2xl border border-slate-700/60 bg-slate-900/70 p-4 leading-relaxed">
              You bring the raw idea. I translate it into a spec, deliver the code, wire the infrastructure,
              and document the rollout. Every iteration ships with tests, metrics, and a playbook your team
              can reuse.
            </blockquote>
            <div className="grid gap-3 md:grid-cols-2">
              <CardStat label="Time to first prototype" value="Under 48 hours" />
              <CardStat label="Average feedback loop" value="One day or less" />
              <CardStat label="Stack coverage" value="Full stack web, AI, and automation" />
              <CardStat label="Engagement style" value="Async or paired, your call" />
            </div>
          </div>
        </div>
      </header>
    </section>
  );
}

function CardStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-slate-700/60 bg-slate-900/70 p-3">
      <p className="text-xs uppercase tracking-[0.3em] text-slate-500">{label}</p>
      <p className="mt-1 text-base font-semibold text-sky-200">{value}</p>
    </div>
  );
}

function CTA() {
  return (
    <section
      id="work-together"
      className="overflow-hidden rounded-3xl border border-sky-500/40 bg-gradient-to-br from-sky-500/20 via-sky-500/10 to-transparent p-10 shadow-lg shadow-sky-900/20 backdrop-blur"
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-3xl font-semibold text-white">Ready to hand off the next challenge?</h2>
          <p className="mt-3 max-w-xl text-base text-slate-200">
            Send a short brief in any format. I will respond with a milestone plan, timelines, and optional
            experiments so you can start shipping within the week.
          </p>
        </div>
        <div className="flex flex-col gap-3 text-sm">
          <a
            href="mailto:hello@agentic-codex.dev"
            className="rounded-full bg-white px-6 py-3 text-center font-semibold text-slate-900 transition hover:bg-slate-100"
          >
            Send a brief
          </a>
          <a
            href="https://cal.com"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-white/40 px-6 py-3 text-center font-semibold text-slate-100 transition hover:border-slate-200/70 hover:text-white"
          >
            Book a 15 minute sync
          </a>
        </div>
      </div>
    </section>
  );
}
