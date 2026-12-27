"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Calendar, Clock, Search } from "lucide-react";
import type { AnalysisNote } from "@/content/analysis";

interface AnalysisFilterClientProps {
  notes: AnalysisNote[];
}

export function AnalysisFilterClient({ notes }: AnalysisFilterClientProps) {
  const [query, setQuery] = useState("");
  const [selectedInstrument, setSelectedInstrument] = useState("All");

  const instruments = useMemo(() => {
    const unique = Array.from(new Set(notes.map((n) => n.instrument)));
    return ["All", ...unique];
  }, [notes]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return notes.filter((note) => {
      const matchesInstrument =
        selectedInstrument === "All" || note.instrument === selectedInstrument;
      const matchesQuery =
        q.length === 0 ||
        note.title.toLowerCase().includes(q) ||
        note.summary.toLowerCase().includes(q) ||
        note.instrument.toLowerCase().includes(q) ||
        note.tags.some((tag) => tag.toLowerCase().includes(q));
      return matchesInstrument && matchesQuery;
    });
  }, [notes, query, selectedInstrument]);

  return (
    <div className="space-y-8">
      {/* Search and Instrument Filter Bar */}
      <div className="glass-standard flex flex-col gap-4 rounded-2xl p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <label htmlFor="analysis-search" className="sr-only">
            Search market analysis notes
          </label>
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            id="analysis-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by pair, topic, or tag (e.g. XAU/USD, macro)..."
            className="glass-light min-h-[44px] w-full rounded-xl pl-10 pr-4 text-sm text-slate-100 placeholder:text-slate-400 focus:border-gold-500/60 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by instrument">
          {instruments.map((inst) => {
            const active = selectedInstrument === inst;
            return (
              <button
                key={inst}
                type="button"
                onClick={() => setSelectedInstrument(inst)}
                className={`min-h-[40px] rounded-xl px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "border border-gold-500/50 bg-gold-500/15 text-gold-300"
                    : "border border-white/10 bg-navy-950 text-slate-300 hover:border-white/25 hover:text-slate-100"
                }`}
              >
                {inst}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-navy-900/60 p-10 text-center">
          <p className="font-display text-lg font-semibold text-slate-100">
            No matching analysis notes found
          </p>
          <p className="mt-2 text-sm text-slate-400">
            Try clearing your search term or selecting &ldquo;All&rdquo; instruments.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((note) => (
            <article
              key={note.slug}
              className="glass-standard group flex flex-col justify-between rounded-2xl p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-gold-500/40"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="glass-light rounded-lg border-gold-500/30 px-2.5 py-1 font-mono text-xs font-medium text-gold-300">
                    {note.instrument}
                  </span>
                  {note.isIllustrativeExample && (
                    <span className="glass-light rounded-full px-2.5 py-0.5 text-[11px] font-medium text-slate-300">
                      Illustrative Example
                    </span>
                  )}
                </div>

                <h2 className="mt-4 font-display text-lg font-semibold leading-snug text-slate-100 transition-colors group-hover:text-gold-300">
                  <Link href={`/analysis/${note.slug}`}>{note.title}</Link>
                </h2>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                  {note.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {note.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 text-[11px] text-slate-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 border-t border-white/10 pt-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {note.timeframe}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    Published {note.publishedAt}
                  </span>
                </div>

                <Link
                  href={`/analysis/${note.slug}`}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-gold-300 transition-colors hover:text-gold-500"
                >
                  Read commentary
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
