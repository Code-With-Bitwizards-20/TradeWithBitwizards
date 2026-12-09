export interface JournalEntry {
  id: string;
  date: string;
  instrument: string;
  direction: "Long" | "Short";
  verificationStatus: "Broker Statement" | "Third-Party Verified" | "Self-Recorded";
  riskPercent: number;
  outcomeR: number;
  grossOrNet: "Net (after fees)" | "Gross";
  feesNote: string;
  drawdownContext: string;
  notes: string;
}

/**
 * Intentionally empty until the owner supplies genuine, complete trade records.
 * Never fabricate fictional trades or omit losing trades.
 */
export const journalEntries: JournalEntry[] = [];
