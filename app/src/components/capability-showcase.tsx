"use client";

import { useMemo, useState } from "react";
import { categories, capabilityCatalog, type CapabilityCategory } from "@/data/capabilities";

const categoryLabels: Record<CapabilityCategory, string> = {
  Build: "Build",
  Design: "Design",
  Optimize: "Optimize",
  Explain: "Explain",
  Automate: "Automate",
};

export function CapabilityShowcase() {
  const [activeFilters, setActiveFilters] = useState<CapabilityCategory[]>([]);
  const [search, setSearch] = useState("");

  const toggleFilter = (category: CapabilityCategory) => {
    setActiveFilters((current) => {
      if (current.includes(category)) {
        return current.filter((c) => c !== category);
      }
      return [...current, category];
    });
  };

  const filteredCapabilities = useMemo(() => {
    const filterSet = new Set(activeFilters);
    const query = search.trim().toLowerCase();

    return capabilityCatalog.filter((capability) => {
      const matchesFilter = filterSet.size === 0 || filterSet.has(capability.category);
      const matchesQuery =
        query.length === 0 ||
        capability.name.toLowerCase().includes(query) ||
        capability.summary.toLowerCase().includes(query) ||
        capability.details.some((detail) => detail.toLowerCase().includes(query));

      return matchesFilter && matchesQuery;
    });
  }, [activeFilters, search]);

  return (
    <section className="flex flex-col gap-8 rounded-3xl border border-black/5 bg-white/70 p-10 shadow-lg shadow-sky-100/20 backdrop-blur-sm dark:border-white/10 dark:bg-zinc-900/70 dark:shadow-none">
      <header className="flex flex-col gap-3">
        <span className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-600 dark:text-sky-400">
          Explore My Toolkit
        </span>
        <h2 className="text-3xl font-semibold text-zinc-900 dark:text-white">
          Whatever vision you have, I turn it into a roadmap, code, and launch plan.
        </h2>
        <p className="text-base text-zinc-600 dark:text-zinc-400">
          Filter capabilities by focus area or search for the exact outcome you need. Every card
          links strategy, implementation, and follow-through.
        </p>
      </header>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => {
            const active = activeFilters.includes(category);
            return (
              <button
                key={category}
                onClick={() => toggleFilter(category)}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition-all ${
                  active
                    ? "border-sky-500 bg-sky-500 text-white shadow-lg shadow-sky-200/50"
                    : "border-zinc-300 bg-white text-zinc-700 hover:border-sky-400 hover:text-sky-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-sky-500"
                }`}
              >
                {categoryLabels[category]}
              </button>
            );
          })}
        </div>
        <label className="relative w-full sm:w-[260px]">
          <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-zinc-400">
            <svg
              aria-hidden
              viewBox="0 0 20 20"
              className="h-4 w-4 fill-current"
            >
              <path
                fillRule="evenodd"
                d="M8.5 2a6.5 6.5 0 1 1 3.956 11.704l4.42 4.42a1 1 0 0 1-1.414 1.414l-4.42-4.42A6.5 6.5 0 0 1 8.5 2m0 2a4.5 4.5 0 1 0 0 9a4.5 4.5 0 0 0 0-9"
                clipRule="evenodd"
              />
            </svg>
          </span>
          <input
            type="search"
            placeholder="Search by outcome..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="w-full rounded-full border border-zinc-300 bg-white py-2 pl-9 pr-4 text-sm text-zinc-700 shadow-sm outline-none transition focus:border-sky-500 focus:ring focus:ring-sky-200/60 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:focus:border-sky-400"
          />
        </label>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {filteredCapabilities.map((capability) => (
          <article
            key={capability.id}
            className="flex flex-col gap-3 rounded-2xl border border-zinc-200 bg-white/80 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl dark:border-zinc-700 dark:bg-zinc-900/80 dark:hover:border-sky-500/60"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-sky-500/40 bg-sky-500/10 text-xs font-semibold tracking-[0.2em] text-sky-600">
                {capability.icon}
              </span>
              <div>
                <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">
                  {capability.name}
                </h3>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-600 dark:text-sky-400">
                  {capability.category}
                </p>
              </div>
            </div>
            <p className="text-sm text-zinc-600 dark:text-zinc-300">{capability.summary}</p>
            <ul className="flex list-disc flex-col gap-2 pl-5 text-sm text-zinc-500 marker:text-sky-500 dark:text-zinc-400">
              {capability.details.map((detail) => (
                <li key={detail}>{detail}</li>
              ))}
            </ul>
          </article>
        ))}
        {filteredCapabilities.length === 0 && (
          <div className="col-span-full flex flex-col items-center justify-center rounded-2xl border border-dashed border-sky-400/60 bg-sky-50/40 p-8 text-center dark:border-sky-500/50 dark:bg-sky-500/10">
            <p className="text-sm font-medium text-sky-700 dark:text-sky-300">
              No exact match yet, but I can invent a plan from your description. Try another keyword or
              combine categories.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
