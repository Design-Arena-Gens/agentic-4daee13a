"use client";

import { useMemo, useState } from "react";

const verticals = [
  {
    id: "product",
    label: "Product Teams",
    tone: "Product-led",
    outcomes: [
      "ship new user journeys without derailing the roadmap",
      "prototype experimental features with usable code on day one",
      "unblock PM/engineer collaboration with clear specs and examples",
    ],
  },
  {
    id: "growth",
    label: "Growth & Marketing",
    tone: "Mission Control",
    outcomes: [
      "launch data-backed experiments with crisp tracking plans",
      "spin up landing pages + content loops that align with your voice",
      "orchestrate CRM, analytics, and automation tools end-to-end",
    ],
  },
  {
    id: "platform",
    label: "Platform & Ops",
    tone: "Reliability First",
    outcomes: [
      "stabilize infrastructure with observability and guardrails",
      "codify release processes with CI, tests, and fallbacks",
      "document playbooks that keep on-call rotations sane",
    ],
  },
];

const intensities = [
  {
    id: "sparks",
    label: "Rapid Prototype",
    cadence: "48-hour loops",
    deliverables: ["wireframes", "proof-of-concept code", "demo-ready narrative"],
  },
  {
    id: "momentum",
    label: "Production Sprint",
    cadence: "weekly releases",
    deliverables: ["feature backlog", "implemented UI", "instrumentation + QA"],
  },
  {
    id: "compass",
    label: "Strategic Program",
    cadence: "multi-quarter charter",
    deliverables: ["north-star vision", "system architecture", "change management plan"],
  },
];

const collaborationStyles = [
  {
    id: "pairing",
    label: "Pairing Sessions",
    description: "jump into working sessions, screenshare builds, and co-debug live",
  },
  {
    id: "async",
    label: "Async Delivery",
    description: "receive polished PRs, loom walk-throughs, and doc updates autonomously",
  },
  {
    id: "embedded",
    label: "Embedded Partner",
    description: "plug into standups, retros, and planning as a fully integrated teammate",
  },
];

export function ScenarioComposer() {
  const [vertical, setVertical] = useState(verticals[0].id);
  const [intensity, setIntensity] = useState(intensities[1].id);
  const [collaboration, setCollaboration] = useState(collaborationStyles[0].id);

  const scenario = useMemo(() => {
    const selectedVertical = verticals.find((item) => item.id === vertical)!;
    const selectedIntensity = intensities.find((item) => item.id === intensity)!;
    const selectedCollaboration = collaborationStyles.find((item) => item.id === collaboration)!;

    return {
      headline: `${selectedVertical.tone} | ${selectedIntensity.label} | ${selectedCollaboration.label}`,
      summary: `We plan in ${selectedIntensity.cadence}, partnering with ${selectedCollaboration.description}. Expect deliverables like ${selectedIntensity.deliverables
        .slice(0, -1)
        .join(", ")}${selectedIntensity.deliverables.length > 1 ? "," : ""} and ${
        selectedIntensity.deliverables.at(-1)
      }.`,
      outcomes: selectedVertical.outcomes,
    };
  }, [vertical, intensity, collaboration]);

  return (
    <section className="flex flex-col gap-8 rounded-3xl border border-sky-100 bg-sky-50/60 p-10 shadow-inner shadow-sky-200/50 dark:border-sky-500/40 dark:bg-sky-500/10 dark:shadow-none">
      <header className="flex flex-col gap-3">
        <span className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-600 dark:text-sky-300">
          Build Your Scenario
        </span>
        <h2 className="text-3xl font-semibold text-sky-950 dark:text-white">
          Pick how you work. I tailor the plan.
        </h2>
        <p className="text-base text-sky-900/80 dark:text-sky-200/90">
          Combine team type, engagement style, and pace to preview how I plug into your world. Your
          selections assemble a living playbook, ready for execution.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-3">
        <SelectionColumn
          label="Team Context"
          value={vertical}
          onChange={setVertical}
          options={verticals.map(({ id, label }) => ({ id, label }))}
        />
        <SelectionColumn
          label="Momentum"
          value={intensity}
          onChange={setIntensity}
          options={intensities.map(({ id, label }) => ({ id, label }))}
        />
        <SelectionColumn
          label="Collaboration"
          value={collaboration}
          onChange={setCollaboration}
          options={collaborationStyles.map(({ id, label }) => ({ id, label }))}
        />
      </div>

      <div className="rounded-2xl border border-sky-200/70 bg-white/70 p-8 text-sky-950 shadow-lg shadow-sky-200/30 dark:border-sky-500/30 dark:bg-sky-900/70 dark:text-sky-100">
        <p className="text-xs font-semibold uppercase tracking-[0.4em] text-sky-500 dark:text-sky-300">
          Engagement Blueprint
        </p>
        <h3 className="mt-2 text-2xl font-semibold">{scenario.headline}</h3>
        <p className="mt-4 text-sm leading-relaxed">{scenario.summary}</p>
        <ul className="mt-6 grid gap-3 text-sm leading-relaxed text-sky-900/90 dark:text-sky-100/80 md:grid-cols-3">
          {scenario.outcomes.map((outcome) => (
            <li
              key={outcome}
              className="flex items-start gap-2 rounded-xl border border-sky-100/60 bg-white/70 p-3 leading-snug shadow-sm shadow-sky-100/40 dark:border-sky-500/40 dark:bg-sky-900/60"
            >
              <span aria-hidden className="mt-1 text-sky-500 dark:text-sky-300">-</span>
              <span>{outcome}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

type SelectionColumnProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { id: string; label: string }[];
};

function SelectionColumn({ label, value, onChange, options }: SelectionColumnProps) {
  return (
    <fieldset className="flex flex-col gap-3 rounded-2xl border border-white/60 bg-white/70 p-4 shadow-sm shadow-sky-200/40 dark:border-sky-500/30 dark:bg-sky-900/60">
      <legend className="text-xs font-semibold uppercase tracking-[0.4em] text-sky-500 dark:text-sky-300">
        {label}
      </legend>
      {options.map((option) => {
        const selected = option.id === value;
        return (
          <label
            key={option.id}
            className={`flex cursor-pointer items-center justify-between rounded-xl border px-4 py-3 text-sm transition ${
              selected
                ? "border-sky-500 bg-sky-500 text-white shadow-lg shadow-sky-200/50"
                : "border-sky-100 bg-white text-sky-900 hover:border-sky-400 dark:border-sky-500/20 dark:bg-sky-900 dark:text-sky-100 dark:hover:border-sky-400"
            }`}
          >
            <span>{option.label}</span>
            <input
              type="radio"
              name={label}
              value={option.id}
              checked={selected}
              onChange={() => onChange(option.id)}
              className="h-4 w-4 accent-sky-500"
            />
          </label>
        );
      })}
    </fieldset>
  );
}
