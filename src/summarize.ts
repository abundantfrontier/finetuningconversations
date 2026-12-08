import type { Item } from './types';

export interface Settings {
  minTokens: number;
  maxTokens: number;
  dedupe: boolean;
}

export const DROP_REASONS = {
  unrecognized: 'Not readable as a conversation',
  empty: 'Empty',
  no_pair: 'No user turn followed by an assistant reply',
  duplicate: 'Exact duplicate',
  too_short: 'Shorter than the minimum length',
  too_long: 'Longer than the maximum length',
} as const;
export type DropReason = keyof typeof DROP_REASONS;

export interface Bin { lo: number; hi: number; label: string; count: number }

export interface Summary {
  found: number;
  usable: number;
  dropped: Record<DropReason, number>;
  unknownRoles: number;
  totalTokens: number;
  meanTokens: number;
  medianTokens: number;
  p95Tokens: number;
  meanTurns: number;
  histogram: Bin[];
}

const EDGES = [0, 64, 128, 256, 512, 1024, 2048, 4096, 8192, 16384, 32768, Infinity];
const fmtK = (n: number) => (n >= 1024 ? `${n / 1024}k` : String(n));

function quantile(sorted: number[], q: number): number {
  if (!sorted.length) return 0;
  const pos = (sorted.length - 1) * q;
  const lo = Math.floor(pos), hi = Math.ceil(pos);
  return Math.round(sorted[lo] + (sorted[hi] - sorted[lo]) * (pos - lo));
}

export function summarize(items: Item[], s: Settings): Summary {
  const dropped: Record<DropReason, number> = { unrecognized: 0, empty: 0, no_pair: 0, duplicate: 0, too_short: 0, too_long: 0 };
  const lengths: number[] = [];
  let turns = 0, unknownRoles = 0;
  for (const it of items) {
    if (it.status !== 'ok') { dropped[it.status]++; continue; }
    if (s.dedupe && it.duplicate) { dropped.duplicate++; continue; }
    if (it.tokens < s.minTokens) { dropped.too_short++; continue; }
    if (it.tokens > s.maxTokens) { dropped.too_long++; continue; }
    lengths.push(it.tokens);
    turns += it.turns;
    if (it.unknownRoles) unknownRoles++;
  }
  lengths.sort((a, b) => a - b);
  const total = lengths.reduce((a, b) => a + b, 0);

  const maxLen = lengths[lengths.length - 1] ?? 0;
  const histogram: Bin[] = [];
  for (let i = 0; i < EDGES.length - 1 && EDGES[i] <= maxLen; i++) {
    const lo = EDGES[i], hi = EDGES[i + 1];
    histogram.push({ lo, hi, label: hi === Infinity ? `${fmtK(lo)}+` : `${fmtK(lo)}–${fmtK(hi)}`, count: 0 });
  }
  for (const len of lengths) {
    const b = histogram.find((h) => len >= h.lo && len < h.hi);
    if (b) b.count++;
  }

  return {
    found: items.length,
    usable: lengths.length,
    dropped,
    unknownRoles,
    totalTokens: total,
    meanTokens: lengths.length ? Math.round(total / lengths.length) : 0,
    medianTokens: quantile(lengths, 0.5),
    p95Tokens: quantile(lengths, 0.95),
    meanTurns: lengths.length ? turns / lengths.length : 0,
    histogram,
  };
}

/** Scale the usable rate in the sample up to the full dataset's record count. */
export function project(usable: number, sampleRecords: number, fullRecords: number): number {
  if (!sampleRecords || !fullRecords || fullRecords <= sampleRecords) return usable;
  return Math.round((usable / sampleRecords) * fullRecords);
}
