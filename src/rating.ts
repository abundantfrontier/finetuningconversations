import thresholds from './config/thresholds.json';

export type Method = 'lora' | 'full';
export type Task = 'style' | 'domain' | 'skill';
export type Level = 'red' | 'yellow' | 'green';

export interface ThresholdConfig {
  bands: { maxParamsB: number | null; label: string; red: number; green: number }[];
  methodMultiplier: Record<Method, number>;
  taskMultiplier: Record<Task, number>;
  minMedianTokens: number;
}

export interface Rating {
  level: Level;
  /** Below this: red. */
  red: number;
  /** At or above this: green. */
  green: number;
  bandLabel: string;
  /** Set when short conversations pulled the rating down a level. */
  downgraded?: string;
}

export function rate(
  count: number,
  paramsB: number,
  method: Method,
  task: Task,
  medianTokens: number,
  cfg: ThresholdConfig = thresholds as ThresholdConfig,
): Rating {
  const band = cfg.bands.find((b) => b.maxParamsB === null || paramsB < b.maxParamsB) ?? cfg.bands[cfg.bands.length - 1];
  const mult = cfg.methodMultiplier[method] * cfg.taskMultiplier[task];
  const red = Math.round(band.red * mult);
  const green = Math.round(band.green * mult);
  let level: Level = count < red ? 'red' : count < green ? 'yellow' : 'green';
  let downgraded: string | undefined;
  if (count > 0 && medianTokens < cfg.minMedianTokens && level !== 'red') {
    level = level === 'green' ? 'yellow' : 'red';
    downgraded = `Rated one level lower because the median conversation is only ${medianTokens} tokens (under ${cfg.minMedianTokens}); very short examples teach the model little.`;
  }
  return { level, red, green, bandLabel: band.label, downgraded };
}

/** Parse "7", "7B", "350M", "1.5b" or "70e9" into billions of parameters. */
export function parseParams(value: string, unit: 'M' | 'B'): number | null {
  const m = value.trim().replace(/,/g, '').match(/^(\d*\.?\d+(?:e\d+)?)\s*([mbt])?$/i);
  if (!m) return null;
  let n = parseFloat(m[1]);
  const u = (m[2] ?? unit).toUpperCase();
  if (/e/i.test(m[1]) && !m[2]) return n / 1e9; // a raw count like 7e9
  if (u === 'M') n /= 1000;
  if (u === 'T') n *= 1000;
  return n > 0 ? n : null;
}
