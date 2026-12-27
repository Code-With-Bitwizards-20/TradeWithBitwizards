"use client";

import { useState } from "react";
import { CheckCircle2, HelpCircle, RotateCcw, XCircle } from "lucide-react";

const questions = [
  {
    question:
      "If your stop-loss distance doubles from 25 pips to 50 pips while keeping dollar risk fixed, what should happen to your lot size?",
    options: [
      "Double the lot size",
      "Keep the lot size identical",
      "Cut the lot size in half",
    ],
    correctIndex: 2,
    explanation:
      "Dollar risk = Lot Size × Pip Value × Stop Distance. If stop distance doubles, lot size must be halved to keep dollar risk constant.",
  },
  {
    question: "Where should a logical stop-loss ideally be placed?",
    options: [
      "At a structural invalidation level where your trade thesis is wrong",
      "At a random dollar amount regardless of chart structure",
      "Removed during high-impact news",
    ],
    correctIndex: 0,
    explanation:
      "Stops belong at price levels that invalidate your analysis, with position size adjusted to fit your risk budget.",
  },
  {
    question: "Which statement about leverage is accurate?",
    options: [
      "Higher leverage reduces your risk of loss",
      "Leverage magnifies both potential gains and potential losses",
      "Margin requirement equals maximum possible loss",
    ],
    correctIndex: 1,
    explanation:
      "Higher leverage lowers required margin, not risk. Losses can exceed margin and deplete account equity rapidly.",
  },
];

export function EducationQuiz() {
  const [answers, setAnswers] = useState<Record<number, number>>({});

  const answeredCount = Object.keys(answers).length;
  const correctCount = questions.reduce(
    (acc, q, idx) => (answers[idx] === q.correctIndex ? acc + 1 : acc),
    0
  );
  const progressPct = Math.round((answeredCount / questions.length) * 100);

  return (
    <section
      aria-labelledby="quiz-heading"
      className="glass-premium glass-specular space-y-6 rounded-3xl p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div className="flex items-center gap-2.5">
          <HelpCircle className="h-5 w-5 text-gold-300" aria-hidden="true" />
          <h2
            id="quiz-heading"
            className="font-display text-2xl font-semibold text-slate-100"
          >
            Quick Risk &amp; Structure Self-Check
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <span className="glass-light rounded-full px-3 py-1 font-mono text-xs text-slate-200">
            Progress: {answeredCount}/{questions.length}
            {answeredCount === questions.length &&
              ` · Score: ${correctCount}/${questions.length}`}
          </span>
          {answeredCount > 0 && (
            <button
              type="button"
              onClick={() => setAnswers({})}
              className="glass-light inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium text-gold-300 hover:border-gold-500/45"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Progress bar */}
      <div
        className="h-1.5 w-full overflow-hidden rounded-full bg-white/10"
        aria-label={`Quiz completion ${progressPct}%`}
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-gold-500 to-emerald-500 transition-all duration-300"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      <div className="space-y-6">
        {questions.map((q, qIdx) => {
          const chosen = answers[qIdx];
          const answered = chosen !== undefined;
          const isCorrect = chosen === q.correctIndex;

          return (
            <div
              key={q.question}
              className="glass-standard rounded-2xl p-5"
            >
              <p className="font-display text-sm font-semibold text-slate-100 sm:text-base">
                {qIdx + 1}. {q.question}
              </p>
              <div className="mt-3 grid gap-2.5">
                {q.options.map((opt, oIdx) => {
                  const selected = chosen === oIdx;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() =>
                        setAnswers((prev) => ({ ...prev, [qIdx]: oIdx }))
                      }
                      className={`min-h-[44px] rounded-xl border px-4 py-2.5 text-left text-xs transition-all sm:text-sm ${
                        selected
                          ? oIdx === q.correctIndex
                            ? "border-emerald-500/60 bg-emerald-500/15 text-emerald-400"
                            : "border-red-400/60 bg-red-500/10 text-red-300"
                          : "glass-light text-slate-300 hover:border-gold-500/45 hover:text-slate-100"
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {answered && (
                <div className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-slate-300">
                  {isCorrect ? (
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500"
                      aria-hidden="true"
                    />
                  ) : (
                    <XCircle
                      className="mt-0.5 h-4 w-4 shrink-0 text-red-400"
                      aria-hidden="true"
                    />
                  )}
                  <span>{q.explanation}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
