import './styles.css';
import { attachTooltips, histogramSVG, LEVEL_TEXT, meterSVG } from './charts';
import { FORMAT_LABELS } from './parse';
import { parseParams, rate, type Method, type Rating, type Task } from './rating';
import { DROP_REASONS, project, summarize, type DropReason, type Settings, type Summary } from './summarize';
import type { ColumnMapping, Conversation, Item, ParseResult } from './types';
import type { WorkerMessage } from './worker';

const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const fmt = (n: number) => Math.round(n).toLocaleString();
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

interface Loaded {
  file: File;
  parse: Omit<ParseResult, 'conversations'>;
  preview: Conversation[];
  items: Item[];
  tokenizer: string;
}
let loaded: Loaded | null = null;
let worker: Worker | null = null;

// ---------- loading ----------

function analyzeFile(file: File, mapping?: ColumnMapping) {
  worker?.terminate();
  worker = new Worker(new URL('./worker.ts', import.meta.url), { type: 'module' });
  const status = $('status');
  status.hidden = false;
  status.className = 'status';
  status.textContent = `Reading ${file.name}…`;
  worker.onmessage = (e: MessageEvent<WorkerMessage>) => {
    const m = e.data;
    if (m.type === 'progress') {
      status.textContent = m.total
        ? `${m.stage}: ${fmt(m.done ?? 0)} of ${fmt(m.total)}`
        : `${m.stage}…`;
    } else if (m.type === 'error') {
      status.className = 'status error';
      status.textContent = `Could not read this file: ${m.message}`;
    } else {
      status.hidden = true;
      loaded = { file, parse: m.parse, preview: m.preview, items: m.items, tokenizer: m.tokenizer };
      renderDetection();
      render();
      worker?.terminate();
      worker = null;
    }
  };
  worker.postMessage({ file, mapping });
}

const fileInput = $<HTMLInputElement>('file');
fileInput.addEventListener('change', () => fileInput.files?.[0] && analyzeFile(fileInput.files[0]));

const drop = $('drop');
drop.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fileInput.click(); } });
['dragenter', 'dragover'].forEach((t) => drop.addEventListener(t, (e) => { e.preventDefault(); drop.classList.add('over'); }));
['dragleave', 'drop'].forEach((t) => drop.addEventListener(t, () => drop.classList.remove('over')));
drop.addEventListener('drop', (e) => {
  e.preventDefault();
  const f = (e as DragEvent).dataTransfer?.files?.[0];
  if (f) analyzeFile(f);
});

document.querySelectorAll<HTMLButtonElement>('[data-sample]').forEach((b) =>
  b.addEventListener('click', async () => {
    const name = b.dataset.sample!;
    const res = await fetch(`${import.meta.env.BASE_URL}samples/${name}`);
    const blob = await res.blob();
    analyzeFile(new File([blob], name));
  }),
);

// ---------- detection & column mapping ----------

function renderDetection() {
  if (!loaded) return;
  const p = loaded.parse;
  const box = $('detect');
  box.hidden = false;
  const kind = p.fileKind.toUpperCase();
  let html = `<div class="detected"><strong>${esc(loaded.file.name)}</strong> · ${kind} · ${fmt(p.records)} records`;
  if (p.format) html += ` · <span class="pill">${esc(FORMAT_LABELS[p.format])}</span>`;
  if (p.parseErrors) html += ` · <span class="warn-text">${fmt(p.parseErrors)} lines could not be parsed</span>`;
  html += '</div>';
  if (p.message) html += `<p class="callout">${esc(p.message)}</p>`;

  if (p.columns?.length && p.format !== 'csv-messages-column') html += mappingHTML(p.columns, p.mapping);

  if (loaded.preview.length) {
    html += '<details class="preview"><summary>Preview the first conversations</summary>';
    for (const c of loaded.preview) {
      html += '<div class="conv">' + c.turns.map((t) =>
        `<div class="turn r-${t.role}"><span class="role">${t.role}</span><span class="txt">${esc(t.content) || '<em>(empty)</em>'}</span></div>`).join('') + '</div>';
    }
    html += '</details>';
  }
  box.innerHTML = html;

  box.querySelector('#apply-map')?.addEventListener('click', () => {
    const v = (id: string) => (box.querySelector(`#${id}`) as HTMLSelectElement).value;
    const kindSel = v('map-kind');
    const mapping: ColumnMapping = kindSel === 'long'
      ? { kind: 'long', id: v('map-id'), role: v('map-role'), content: v('map-content') }
      : { kind: 'paired', prompt: v('map-prompt'), response: v('map-response'), context: v('map-context') || undefined, system: v('map-system') || undefined };
    analyzeFile(loaded!.file, mapping);
  });
  box.querySelector('#map-kind')?.addEventListener('change', (e) => {
    const long = (e.target as HTMLSelectElement).value === 'long';
    box.querySelectorAll<HTMLElement>('.map-paired').forEach((el) => (el.hidden = long));
    box.querySelectorAll<HTMLElement>('.map-long').forEach((el) => (el.hidden = !long));
  });
}

function mappingHTML(cols: string[], m?: ColumnMapping): string {
  const opts = (sel?: string, optional = false) =>
    (optional ? '<option value="">(none)</option>' : '') +
    cols.map((c) => `<option ${c === sel ? 'selected' : ''}>${esc(c)}</option>`).join('');
  const long = m?.kind === 'long';
  const pm = m?.kind === 'paired' ? m : undefined;
  const lm = m?.kind === 'long' ? m : undefined;
  return `
    <details class="mapping" ${m ? '' : 'open'}>
      <summary>Column mapping</summary>
      <div class="grid">
        <label>Layout
          <select id="map-kind">
            <option value="paired" ${long ? '' : 'selected'}>One prompt/response pair per row</option>
            <option value="long" ${long ? 'selected' : ''}>One message per row</option>
          </select>
        </label>
        <label class="map-paired" ${long ? 'hidden' : ''}>Prompt column<select id="map-prompt">${opts(pm?.prompt)}</select></label>
        <label class="map-paired" ${long ? 'hidden' : ''}>Response column<select id="map-response">${opts(pm?.response ?? cols[1])}</select></label>
        <label class="map-paired" ${long ? 'hidden' : ''}>Extra input column<select id="map-context">${opts(pm?.context, true)}</select></label>
        <label class="map-paired" ${long ? 'hidden' : ''}>System prompt column<select id="map-system">${opts(pm?.system, true)}</select></label>
        <label class="map-long" ${long ? '' : 'hidden'}>Conversation ID column<select id="map-id">${opts(lm?.id)}</select></label>
        <label class="map-long" ${long ? '' : 'hidden'}>Role column<select id="map-role">${opts(lm?.role)}</select></label>
        <label class="map-long" ${long ? '' : 'hidden'}>Message column<select id="map-content">${opts(lm?.content)}</select></label>
      </div>
      <button type="button" id="apply-map">Apply mapping</button>
    </details>`;
}

// ---------- settings ----------

function readSettings(): Settings {
  const num = (id: string, d: number) => {
    const v = parseFloat($<HTMLInputElement>(id).value);
    return Number.isFinite(v) ? v : d;
  };
  return { minTokens: num('minTokens', 0), maxTokens: num('maxTokens', Infinity), dedupe: $<HTMLInputElement>('dedupe').checked };
}

function readModel(): { paramsB: number | null; method: Method; task: Task } {
  const paramsB = parseParams($<HTMLInputElement>('params').value, $<HTMLSelectElement>('unit').value as 'M' | 'B');
  $('params-err').hidden = paramsB !== null;
  return { paramsB, method: $<HTMLSelectElement>('method').value as Method, task: $<HTMLSelectElement>('task').value as Task };
}

['minTokens', 'maxTokens', 'dedupe', 'fullRecords', 'params', 'unit', 'method', 'task'].forEach((id) =>
  $(id).addEventListener('input', () => { persist(); render(); }),
);
document.querySelectorAll<HTMLButtonElement>('[data-params]').forEach((b) =>
  b.addEventListener('click', () => {
    $<HTMLInputElement>('params').value = b.dataset.params!;
    $<HTMLSelectElement>('unit').value = 'B';
    persist();
    render();
  }),
);

/** Keep settings (never data) in the URL hash so a setup can be shared. */
const PERSIST = ['minTokens', 'maxTokens', 'fullRecords', 'params', 'unit', 'method', 'task'];
function persist() {
  const q = new URLSearchParams();
  for (const id of PERSIST) q.set(id, $<HTMLInputElement>(id).value);
  q.set('dedupe', $<HTMLInputElement>('dedupe').checked ? '1' : '0');
  history.replaceState(null, '', `#${q}`);
}
function restore() {
  const q = new URLSearchParams(location.hash.slice(1));
  for (const id of PERSIST) if (q.has(id)) $<HTMLInputElement>(id).value = q.get(id)!;
  if (q.has('dedupe')) $<HTMLInputElement>('dedupe').checked = q.get('dedupe') === '1';
  if (q.get('fullRecords')) ($('fullRecords').closest('details') as HTMLDetailsElement).open = true;
}

// ---------- results ----------

interface Report { summary: Summary; count: number; projected: boolean; rating: Rating | null; paramsB: number | null; method: Method; task: Task; settings: Settings }
let lastReport: Report | null = null;

function render() {
  const model = readModel();
  if (!loaded) return;
  const nothing = !loaded.parse.ok;
  $('empty').textContent = nothing
    ? 'No conversations to count in this file. See the note under Dataset.'
    : 'Load a dataset to see results.';
  $('empty').hidden = !nothing;
  $('results').hidden = nothing;
  if (nothing) { lastReport = null; return; }

  const settings = readSettings();
  const s = summarize(loaded.items, settings);
  const fullRecords = parseInt($<HTMLInputElement>('fullRecords').value, 10) || 0;
  const count = project(s.usable, loaded.parse.records, fullRecords);
  const projected = count !== s.usable;

  $('hero-label').textContent = projected ? 'Projected usable conversations (full dataset)' : 'Usable conversations';
  $('hero-value').textContent = fmt(count);
  $('hero-sub').textContent = projected
    ? `${fmt(s.usable)} usable of ${fmt(loaded.parse.records)} records in this sample (${pct(s.usable, loaded.parse.records)}), applied to ${fmt(fullRecords)} records`
    : `of ${fmt(s.found)} conversations found in ${fmt(loaded.parse.records)} records`;

  const rating = model.paramsB ? rate(count, model.paramsB, model.method, model.task, s.medianTokens) : null;
  if (rating) {
    const sizeTxt = model.paramsB! >= 1 ? `${+model.paramsB!.toFixed(2)}B` : `${Math.round(model.paramsB! * 1000)}M`;
    const methodTxt = model.method === 'lora' ? 'LoRA' : 'full fine-tuning';
    const explain = {
      red: `Too few for ${methodTxt} on a ${sizeTxt} model. Aim for at least ${fmt(rating.red)}, and ${fmt(rating.green)}+ for solid results.`,
      yellow: `Workable for ${methodTxt} on a ${sizeTxt} model. ${fmt(rating.green)}+ is recommended for solid results.`,
      green: `Enough for ${methodTxt} on a ${sizeTxt} model (green from ${fmt(rating.green)}). Spend further effort on quality and variety.`,
    }[rating.level];
    $('meter').innerHTML = meterSVG(count, rating) +
      `<p class="explain">${explain}</p>` +
      (rating.downgraded ? `<p class="callout">${esc(rating.downgraded)}</p>` : '');
  } else {
    $('meter').innerHTML = '<p class="callout">Enter the model\'s parameter count to see the rating.</p>';
  }

  $('kpis').innerHTML = [
    ['Total tokens', fmt(s.totalTokens)],
    ['Median length', `${fmt(s.medianTokens)} tok`],
    ['95th percentile', `${fmt(s.p95Tokens)} tok`],
    ['Avg turns', s.meanTurns.toFixed(1)],
  ].map(([k, v]) => `<div class="kpi"><div class="kpi-v">${v}</div><div class="kpi-k">${k}</div></div>`).join('');

  const hist = $('histogram');
  hist.innerHTML = histogramSVG(s.histogram);
  attachTooltips(hist, $('tooltip'));

  const dropped = (Object.keys(DROP_REASONS) as DropReason[]).filter((k) => s.dropped[k]);
  $('drops').innerHTML = dropped.length
    ? dropped.map((k) => `<tr><td>${DROP_REASONS[k]}</td><td>${fmt(s.dropped[k])}</td></tr>`).join('')
    : '<tr><td>Nothing was filtered out.</td><td></td></tr>';

  const warns: string[] = [];
  if (s.unknownRoles) warns.push(`${fmt(s.unknownRoles)} usable conversations contain turns with an unrecognized role. Check that roles are user / assistant / system.`);
  if (loaded.tokenizer === 'approx') warns.push('The tokenizer could not load, so token counts use a 4-characters-per-token estimate.');
  if (projected && loaded.parse.records < 100) warns.push('The sample has fewer than 100 records, so the projection may be far off.');
  $('warnings').innerHTML = warns.map((w) => `<p class="callout">${esc(w)}</p>`).join('');

  lastReport = { summary: s, count, projected, rating, ...model, settings };
}

const pct = (a: number, b: number) => (b ? `${((a / b) * 100).toFixed(1)}%` : '0%');

// ---------- export ----------

function download(name: string, text: string, type: string) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type }));
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

function reportJSON() {
  const r = lastReport!;
  return {
    generated: new Date().toISOString(),
    file: loaded!.file.name,
    format: loaded!.parse.format ? FORMAT_LABELS[loaded!.parse.format] : null,
    records: loaded!.parse.records,
    usableConversations: r.summary.usable,
    projectedConversations: r.projected ? r.count : null,
    model: { paramsBillions: r.paramsB, method: r.method, task: r.task },
    rating: r.rating && { level: r.rating.level, label: LEVEL_TEXT[r.rating.level].label, redBelow: r.rating.red, greenFrom: r.rating.green, note: r.rating.downgraded ?? null },
    settings: r.settings,
    summary: r.summary,
    tokenizer: loaded!.tokenizer,
  };
}

$('dl-json').addEventListener('click', () => lastReport && download('conversation-estimate.json', JSON.stringify(reportJSON(), null, 2), 'application/json'));
$('dl-md').addEventListener('click', () => {
  if (!lastReport) return;
  const j = reportJSON();
  const r = lastReport;
  const lines = [
    `# Fine-tuning conversation estimate`,
    ``,
    `- **File:** ${j.file} (${j.format ?? 'unrecognized'}, ${fmt(j.records)} records)`,
    `- **Usable conversations:** ${fmt(j.usableConversations)}` + (j.projectedConversations ? ` (projected ${fmt(j.projectedConversations)} for the full dataset)` : ''),
    `- **Model:** ${r.paramsB ?? '?'}B parameters, ${r.method === 'lora' ? 'LoRA/QLoRA' : 'full fine-tune'}, task: ${r.task}`,
    r.rating ? `- **Rating:** ${LEVEL_TEXT[r.rating.level].label} (red below ${fmt(r.rating.red)}, green from ${fmt(r.rating.green)})` : null,
    r.rating?.downgraded ? `- **Note:** ${r.rating.downgraded}` : '',
    ``,
    `## Tokens`,
    `| Total | Mean | Median | 95th pct | Avg turns |`,
    `|---|---|---|---|---|`,
    `| ${fmt(r.summary.totalTokens)} | ${fmt(r.summary.meanTokens)} | ${fmt(r.summary.medianTokens)} | ${fmt(r.summary.p95Tokens)} | ${r.summary.meanTurns.toFixed(1)} |`,
    ``,
    `## Filtered out`,
    ...(Object.keys(DROP_REASONS) as DropReason[]).map((k) => `- ${DROP_REASONS[k]}: ${fmt(r.summary.dropped[k])}`),
    ``,
    `Filters: ${r.settings.minTokens}–${r.settings.maxTokens} tokens, duplicates ${r.settings.dedupe ? 'removed' : 'kept'}. Tokenizer: ${j.tokenizer}.`,
  ].filter((l) => l !== null);
  download('conversation-estimate.md', lines.join('\n') + '\n', 'text/markdown');
});

restore();
readModel();
