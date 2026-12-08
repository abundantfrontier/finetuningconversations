import { fmt, t } from './i18n';
import type { Level, Rating } from './rating';
import type { Bin } from './summarize';
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

export const LEVEL_ICON: Record<Level, string> = { red: '✕', yellow: '!', green: '✓' };
export const levelLabel = (l: Level) => t(`level.${l}`);

/** Horizontal red / yellow / green meter on a log scale, with a marker at the count. */
/** With count = null the meter is a guide: the zones and thresholds, no marker. */
export function meterSVG(count: number | null, r: Rating, limit: number | null = null): string {
  const W = 640, H = limit === null ? 92 : 112, padX = 14, barY = 40, barH = 16, gap = 2;
  const lo = Math.max(1, Math.round(r.red / 5));
  const hi = Math.max(r.green * 5, lo * 10);
  const x = (v: number) => {
    const t = (Math.log10(Math.max(v, lo)) - Math.log10(lo)) / (Math.log10(hi) - Math.log10(lo));
    return padX + Math.min(1, Math.max(0, t)) * (W - 2 * padX);
  };
  const zones: [number, number, string, string][] = [
    [lo, r.red, 'z-red', t('meter.zoneRed', { n: fmt(r.red) })],
    [r.red, r.green, 'z-yellow', t('meter.zoneYellow', { a: fmt(r.red), b: fmt(r.green - 1) })],
    [r.green, hi, 'z-green', t('meter.zoneGreen', { n: fmt(r.green) })],
  ];
  const segs = zones.map(([a, b, cls, title], i) => {
    const x0 = x(a) + (i ? gap / 2 : 0);
    const x1 = x(b) - (i < 2 ? gap / 2 : 0);
    return `<rect class="${cls}" x="${x0}" y="${barY}" width="${Math.max(0, x1 - x0)}" height="${barH}" rx="4"><title>${esc(title)}</title></rect>`;
  }).join('');

  const ticks = [r.red, r.green].map((v) =>
    `<line class="tick" x1="${x(v)}" x2="${x(v)}" y1="${barY + barH + 2}" y2="${barY + barH + 8}" />
     <text class="tick-label" x="${x(v)}" y="${barY + barH + 22}" text-anchor="middle">${fmt(v)}</text>`).join('');
  // Dashed line: the most conversations that can be trained in the time available.
  let limitMark = '';
  if (limit !== null) {
    const lx = x(limit);
    const la = lx < 80 ? 'start' : lx > W - 80 ? 'end' : 'middle';
    limitMark = `<line class="limit" x1="${lx}" x2="${lx}" y1="${barY - 6}" y2="${barY + barH + 30}" />
      <text class="limit-label" x="${lx}" y="${barY + barH + 44}" text-anchor="${la}">⏱ ${esc(t('compute.limit'))} ≈ ${limit > hi ? '≥ ' : ''}${fmt(limit)}</text>`;
  }
  if (count === null) {
    return `<svg class="meter" viewBox="0 0 ${W} ${H}" role="img" direction="ltr"
      aria-label="${esc(zones.map((z) => z[3]).join('. '))}">${segs}${ticks}${limitMark}</svg>`;
  }

  const mx = x(count);
  const off = count > hi ? '≥ ' : '';
  const valueLabel = `${off}${fmt(count)}`;
  const anchor = mx < 60 ? 'start' : mx > W - 60 ? 'end' : 'middle';
  const marker = `
    <line class="m-line" x1="${mx}" x2="${mx}" y1="${barY - 8}" y2="${barY + barH + 6}" />
    <path class="m-head" d="M${mx - 6},${barY - 14} L${mx + 6},${barY - 14} L${mx},${barY - 6} Z" />
    <text class="m-label" x="${mx}" y="${barY - 20}" text-anchor="${anchor}">${valueLabel}</text>`;
  const label = levelLabel(r.level);
  return `
    <div class="meter-head">
      <span class="badge b-${r.level}"><span aria-hidden="true">${LEVEL_ICON[r.level]}</span> ${esc(label)}</span>
    </div>
    <svg class="meter" viewBox="0 0 ${W} ${H}" role="img" direction="ltr"
      aria-label="${esc(t('meter.aria', { count: fmt(count), label, red: fmt(r.red), green: fmt(r.green) }))}">
      ${segs}${ticks}${limitMark}${marker}
    </svg>`;
}

/** Column chart of conversation lengths, with a hover tooltip and a table view. */
export function histogramSVG(bins: Bin[]): string {
  if (!bins.length) return `<p class="muted">${esc(t('hist.none'))}</p>`;
  const W = 640, H = 220, L = 44, R = 8, T = 12, B = 34;
  const max = Math.max(...bins.map((b) => b.count), 1);
  const step = niceStep(max);
  const top = Math.ceil(max / step) * step;
  const y = (v: number) => T + (H - T - B) * (1 - v / top);
  const bw = (W - L - R) / bins.length;
  const gap = 2;

  let grid = '';
  for (let v = 0; v <= top; v += step) {
    grid += `<line class="${v === 0 ? 'baseline' : 'grid'}" x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}" />
      <text class="axis" x="${L - 6}" y="${y(v) + 4}" text-anchor="end">${fmt(v)}</text>`;
  }
  const bars = bins.map((b, i) => {
    const x0 = L + i * bw + gap / 2, w = bw - gap, y0 = y(b.count), h = y(0) - y0;
    const rr = Math.min(4, h, w / 2);
    const path = h > 0
      ? `<path class="bar" d="M${x0},${y0 + h} L${x0},${y0 + rr} Q${x0},${y0} ${x0 + rr},${y0} L${x0 + w - rr},${y0} Q${x0 + w},${y0} ${x0 + w},${y0 + rr} L${x0 + w},${y0 + h} Z" />`
      : '';
    return `<g class="col" data-tip="${esc(t('hist.tip', { range: b.label, n: fmt(b.count) }))}">
      <rect class="hit" x="${L + i * bw}" y="${T}" width="${bw}" height="${H - T - B}" />
      ${path}
      <text class="axis" x="${L + i * bw + bw / 2}" y="${H - B + 16}" text-anchor="middle">${b.label}</text>
    </g>`;
  }).join('');

  const rows = bins.map((b) => `<tr><td>${b.label}</td><td>${fmt(b.count)}</td></tr>`).join('');
  return `
    <svg viewBox="0 0 ${W} ${H}" role="img" direction="ltr" aria-label="${esc(t('hist.aria'))}">
      ${grid}${bars}
      <text class="axis" x="${(W + L) / 2}" y="${H - 2}" text-anchor="middle">${esc(t('hist.axis'))}</text>
    </svg>
    <details class="table-view"><summary>${esc(t('hist.table'))}</summary>
      <table><thead><tr><th>${esc(t('hist.colTokens'))}</th><th>${esc(t('hist.colConvs'))}</th></tr></thead><tbody>${rows}</tbody></table>
    </details>`;
}

function niceStep(max: number): number {
  const raw = max / 4;
  const p = 10 ** Math.floor(Math.log10(raw || 1));
  const n = raw / p;
  return Math.max(1, (n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10) * p);
}

/** Wire a shared tooltip to every element with data-tip inside root. */
export function attachTooltips(root: HTMLElement, tip: HTMLElement): void {
  root.querySelectorAll<SVGGElement>('[data-tip]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      tip.textContent = el.dataset.tip ?? '';
      tip.hidden = false;
      tip.style.left = `${e.clientX + 12}px`;
      tip.style.top = `${e.clientY - 36}px`;
      el.classList.add('hover');
    });
    el.addEventListener('pointerleave', () => { tip.hidden = true; el.classList.remove('hover'); });
  });
}
