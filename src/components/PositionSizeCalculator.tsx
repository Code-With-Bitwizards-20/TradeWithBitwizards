"use client";

import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { Calculator, Info } from "lucide-react";

export function PositionSizeCalculator() {
  const [balanceInput, setBalanceInput] = useState("1000");
  const [riskPctInput, setRiskPctInput] = useState("1");
  const [stopPipsInput, setStopPipsInput] = useState("25");
  const [pipValuePerLotInput, setPipValuePerLotInput] = useState("10");

  const result = useMemo(() => {
    const balance = Number(balanceInput);
    const riskPct = Number(riskPctInput);
    const stopPips = Number(stopPipsInput);
    const pipValuePerLot = Number(pipValuePerLotInput);

    if (
      !Number.isFinite(balance) ||
      !Number.isFinite(riskPct) ||
      !Number.isFinite(stopPips) ||
      !Number.isFinite(pipValuePerLot)
    ) {
      return { error: "Please enter valid numeric values in all fields." };
    }

    if (balance <= 0) {
      return { error: "Account balance must be greater than 0." };
    }
    if (riskPct <= 0 || riskPct > 100) {
      return { error: "Risk percentage must be between 0.01% and 100%." };
    }
    if (stopPips <= 0) {
      return { error: "Stop-loss distance must be greater than 0 pips/points." };
    }
    if (pipValuePerLot <= 0) {
      return { error: "Pip/point value per standard lot must be greater than 0." };
    }

    const riskAmount = (balance * riskPct) / 100;
    const standardLots = riskAmount / (stopPips * pipValuePerLot);
    const miniLots = standardLots * 10;
    const microLots = standardLots * 100;

    return {
      error: null,
      riskAmount,
      standardLots,
      miniLots,
      microLots,
      highRiskWarning: riskPct > 2,
    };
  }, [balanceInput, riskPctInput, stopPipsInput, pipValuePerLotInput]);

  return (
    <section
      aria-labelledby="calculator-heading"
      className="glass-premium rounded-3xl p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <div className="glass-light inline-flex items-center gap-2 rounded-full border-gold-500/35 px-3 py-1 text-xs font-medium text-gold-300">
            <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
            Educational Position-Size Calculator
          </div>
          <h2
            id="calculator-heading"
            className="mt-3 font-display text-2xl font-semibold text-slate-100"
          >
            Calculate Lot Size From Defined Risk
          </h2>
          <p className="mt-1.5 text-sm text-slate-400">
            For educational illustration only. Does not account for broker-specific
            contract specs, variable spreads, overnight swaps, or slippage.
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {/* Inputs */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="calc-balance"
              className="block text-xs font-medium uppercase tracking-wider text-slate-300"
            >
              Account Equity (USD)
            </label>
            <input
              id="calc-balance"
              type="number"
              min="1"
              step="any"
              value={balanceInput}
              onChange={(e) => setBalanceInput(e.target.value)}
              className="glass-light mt-1.5 min-h-[44px] w-full rounded-xl px-3.5 font-mono text-sm text-slate-100 focus:border-gold-500/60 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="calc-risk-pct"
              className="block text-xs font-medium uppercase tracking-wider text-slate-300"
            >
              Risk per Trade (%)
            </label>
            <input
              id="calc-risk-pct"
              type="number"
              min="0.01"
              max="100"
              step="0.1"
              value={riskPctInput}
              onChange={(e) => setRiskPctInput(e.target.value)}
              className="glass-light mt-1.5 min-h-[44px] w-full rounded-xl px-3.5 font-mono text-sm text-slate-100 focus:border-gold-500/60 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="calc-stop-pips"
              className="block text-xs font-medium uppercase tracking-wider text-slate-300"
            >
              Stop-Loss Distance (Pips)
            </label>
            <input
              id="calc-stop-pips"
              type="number"
              min="0.1"
              step="any"
              value={stopPipsInput}
              onChange={(e) => setStopPipsInput(e.target.value)}
              className="glass-light mt-1.5 min-h-[44px] w-full rounded-xl px-3.5 font-mono text-sm text-slate-100 focus:border-gold-500/60 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="calc-pip-value"
              className="block text-xs font-medium uppercase tracking-wider text-slate-300"
            >
              Pip Value / 1.00 Lot (USD)
            </label>
            <input
              id="calc-pip-value"
              type="number"
              min="0.01"
              step="any"
              value={pipValuePerLotInput}
              onChange={(e) => setPipValuePerLotInput(e.target.value)}
              className="glass-light mt-1.5 min-h-[44px] w-full rounded-xl px-3.5 font-mono text-sm text-slate-100 focus:border-gold-500/60 focus:outline-none"
            />
            <p className="mt-1 text-[11px] text-slate-400">
              Typically $10/pip for USD-quoted FX pairs (e.g. EUR/USD).
            </p>
          </div>
        </div>

        {/* Outputs */}
        <div className="glass-standard flex flex-col justify-between rounded-2xl p-5">
          {result.error ? (
            <p className="text-sm text-red-400" role="alert">
              {result.error}
            </p>
          ) : (
            <motion.div
              key={`${result.riskAmount}-${result.standardLots}`}
              initial={{ opacity: 0.7, y: 2 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18 }}
              className="space-y-4"
            >
              <div className="grid grid-cols-2 gap-4">
                <div className="glass-light rounded-xl p-4">
                  <p className="text-xs text-slate-400">Capital at Risk</p>
                  <p className="mt-1 font-mono text-2xl font-semibold text-gold-300">
                    ${result.riskAmount!.toFixed(2)}
                  </p>
                </div>
                <div className="glass-light rounded-xl p-4">
                  <p className="text-xs text-slate-400">Standard Lots (1.00)</p>
                  <p className="mt-1 font-mono text-2xl font-semibold text-emerald-500">
                    {result.standardLots!.toFixed(3)}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs">
                <div className="glass-light rounded-lg px-3.5 py-2.5">
                  <span className="text-slate-400">Mini Lots (0.10): </span>
                  <span className="font-mono font-medium text-slate-100">
                    {result.miniLots!.toFixed(2)}
                  </span>
                </div>
                <div className="glass-light rounded-lg px-3.5 py-2.5">
                  <span className="text-slate-400">Micro Lots (0.01): </span>
                  <span className="font-mono font-medium text-slate-100">
                    {result.microLots!.toFixed(1)}
                  </span>
                </div>
              </div>

              {result.highRiskWarning && (
                <p className="rounded-lg border border-gold-500/35 bg-gold-500/12 px-3.5 py-2 text-xs text-gold-300">
                  Note: Risking more than 2% on a single trade significantly increases
                  drawdown risk during normal losing streaks.
                </p>
              )}
            </motion.div>
          )}

          <div className="mt-4 flex items-start gap-2 border-t border-white/10 pt-3 text-xs text-slate-400">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
            <span>
              Educational math only — not a trade recommendation. Always check your
              broker&apos;s exact contract size and margin requirements.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
