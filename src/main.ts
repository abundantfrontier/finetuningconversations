import './styles.css';
import { attachTooltips, histogramSVG, levelLabel, meterSVG } from './charts';
import { fmt, getLang, isLang, LANGS, setLang, t } from './i18n';
import { parseParams, rate, type Method, type Rating, type Task } from './rating';
import { DROP_REASONS, project, summarize, type Settings, type Summary } from './summarize';
import type { ColumnMapping, Conversation, Item, ParseResult } from './types';
import type { WorkerMessage } from './worker';

const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
const input = (id: string) => $<HTMLInputElement>(id);

interface Loaded {
  file: File;
  parse: Omit<ParseResult, 'conversations'>;
  preview: Conversation[];
  items: Item[];
  tokenizer: string;
}
let loaded: Loaded | null = null;
let worker: Worker | null = null;
let scrollToResults = false;

// ---------- theme (light by default) ----------

type Theme = 'light' | 'dark' | 'system';
function setTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  try { localStorage.setItem('theme', theme); } catch { /* private mode */ }
  document.querySelectorAll<HTMLButtonElement>('[data-theme-choice]').forEach((b) =>
    b.setAttribute('aria-pressed', String(b.dataset.themeChoice === theme)),
  );
}
document.querySelectorAll<HTMLButtonElement>('[data-theme-choice]').forEach((b) =>
  b.addEventListener('click', () => setTheme(b.dataset.themeChoice as Theme)),
);

// ---------- language (English by default) ----------

const langSelect = $<HTMLSelectElement>('lang');
langSelect.innerHTML = LANGS.map((l) => `<option value="${l.code}" lang="${l.locale}">${l.name}</option>`).join('');
langSelect.addEventListener('change', () => {
  if (isLang(langSelect.value)) changeLang(langSelect.value);
});

function changeLang(code: ReturnType<typeof getLang>) {
  setLang(code);
  langSelect.value = code;
  fillGenSteps();
  renderGen();
  renderDetection();
  render();
  persist();
}

// ---------- loading ----------

function analyzeFile(file: File, mapping?: ColumnMapping) {
  worker?.terminate();
  worker = new Worker(new URL('./worker.ts', import.meta.url), { type: 'module' });
  const status = $('status');
  status.hidden = false;
  status.className = 'status';
  status.textContent = t('status.reading', { name: file.name });
  worker.onmessage = (e: MessageEvent<WorkerMessage>) => {
    const m = e.data;
    if (m.type === 'progress') {
      const stage = t(`stage.${m.stage}`);
      status.textContent = m.total
        ? t('status.progress', { stage, done: fmt(m.done ?? 0), total: fmt(m.total) })
        : `${stage}…`;
    } else if (m.type === 'error') {
      status.className = 'status error';
      status.textContent = t('status.error', { message: m.message });
      scrollToResults = false;
    } else {
      status.hidden = true;
      loaded = { file, parse: m.parse, preview: m.preview, items: m.items, tokenizer: m.tokenizer };
      renderDetection();
      render();
      worker?.terminate();
      worker = null;
      if (scrollToResults) {
        scrollToResults = false;
        $('h-results').scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };
  worker.postMessage({ file, mapping });
}

const fileInput = input('file');
fileInput.addEventListener('change', () => fileInput.files?.[0] && analyzeFile(fileInput.files[0]));

const drop = $('drop');
drop.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fileInput.click(); } });
['dragenter', 'dragover'].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.add('over'); }));
['dragleave', 'drop'].forEach((ev) => drop.addEventListener(ev, () => drop.classList.remove('over')));
drop.addEventListener('drop', (e) => {
  e.preventDefault();
  const f = (e as DragEvent).dataTransfer?.files?.[0];
  if (f) analyzeFile(f);
});

async function loadSample(name: string) {
  const res = await fetch(`${import.meta.env.BASE_URL}samples/${name}`);
  analyzeFile(new File([await res.blob()], name));
}
document.querySelectorAll<HTMLButtonElement>('[data-sample]').forEach((b) =>
  b.addEventListener('click', () => loadSample(b.dataset.sample!)),
);

/**
 * Demo: 100 conversations about the Costa Rica Big Data School 2026, with the settings
 * from the school's Qwen3-0.6B CPU sprint (LoRA, MAX_LEN 384).
 */
$('demo').addEventListener('click', () => {
  input('params').value = '0.6';
  $<HTMLSelectElement>('unit').value = 'B';
  $<HTMLSelectElement>('method').value = 'lora';
  $<HTMLSelectElement>('task').value = 'domain';
  input('minTokens').value = '16';
  input('maxTokens').value = '384';
  input('dedupe').checked = true;
  input('fullRecords').value = '';
  ($('sample-scale') as HTMLDetailsElement).open = false;
  persist();
  scrollToResults = true;
  loadSample('crbds-2026.jsonl');
});

// ---------- detection & column mapping ----------

function renderDetection() {
  if (!loaded) return;
  const p = loaded.parse;
  const box = $('detect');
  box.hidden = false;
  let html = `<div class="detected"><strong>${esc(loaded.file.name)}</strong> · ${p.fileKind.toUpperCase()} · ${esc(t('detect.records', { n: fmt(p.records) }))}`;
  if (p.format) html += ` · <span class="pill-soft">${esc(t(`format.${p.format}`))}</span>`;
  if (p.parseErrors) html += ` · <span class="warn-text">${esc(t('detect.parseErrors', { n: fmt(p.parseErrors) }))}</span>`;
  html += '</div>';
  if (p.message?.length) {
    const text = p.message.map((m) => t(m.key, Object.fromEntries(Object.entries(m.params ?? {}).map(([k, v]) => [k, typeof v === 'number' ? fmt(v) : v])))).join(' ');
    html += `<p class="callout">${esc(text)}</p>`;
  }

  if (p.columns?.length && p.format !== 'csv-messages-column') html += mappingHTML(p.columns, p.mapping);

  if (loaded.preview.length) {
    html += `<details class="preview"><summary>${esc(t('preview.summary'))}</summary>`;
    for (const c of loaded.preview) {
      html += '<div class="conv">' + c.turns.map((tn) =>
        `<div class="turn r-${tn.role}"><span class="role">${tn.role}</span><span class="txt" dir="auto">${esc(tn.content) || `<em>${esc(t('preview.empty'))}</em>`}</span></div>`).join('') + '</div>';
    }
    html += '</details>';
  }
  box.innerHTML = html;

  box.querySelector('#apply-map')?.addEventListener('click', () => {
    const v = (id: string) => (box.querySelector(`#${id}`) as HTMLSelectElement).value;
    const mapping: ColumnMapping = v('map-kind') === 'long'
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
    (optional ? `<option value="">${esc(t('map.none'))}</option>` : '') +
    cols.map((c) => `<option ${c === sel ? 'selected' : ''}>${esc(c)}</option>`).join('');
  const long = m?.kind === 'long';
  const pm = m?.kind === 'paired' ? m : undefined;
  const lm = m?.kind === 'long' ? m : undefined;
  const field = (cls: string, id: string, key: string, options: string) =>
    `<div class="field ${cls}" ${(cls === 'map-long') !== long ? 'hidden' : ''}><label for="${id}">${esc(t(key))}</label><select id="${id}">${options}</select></div>`;
  return `
    <details class="mapping" ${m ? '' : 'open'}>
      <summary>${esc(t('map.summary'))}</summary>
      <div class="grid">
        <div class="field"><label for="map-kind">${esc(t('map.layout'))}</label>
          <select id="map-kind">
            <option value="paired" ${long ? '' : 'selected'}>${esc(t('map.paired'))}</option>
            <option value="long" ${long ? 'selected' : ''}>${esc(t('map.long'))}</option>
          </select>
        </div>
        ${field('map-paired', 'map-prompt', 'map.prompt', opts(pm?.prompt))}
        ${field('map-paired', 'map-response', 'map.response', opts(pm?.response ?? cols[1]))}
        ${field('map-paired', 'map-context', 'map.context', opts(pm?.context, true))}
        ${field('map-paired', 'map-system', 'map.system', opts(pm?.system, true))}
        ${field('map-long', 'map-id', 'map.id', opts(lm?.id))}
        ${field('map-long', 'map-role', 'map.role', opts(lm?.role))}
        ${field('map-long', 'map-content', 'map.content', opts(lm?.content))}
      </div>
      <details class="help"><summary>${esc(t('help.toggle'))}</summary><p>${esc(t('help.mapping'))}</p></details>
      <button type="button" id="apply-map" class="primary">${esc(t('map.apply'))}</button>
    </details>`;
}

// ---------- prompts to generate a dataset with AI ----------

const GEN_STEPS = ['facts', 'system', 'conversations', 'paraphrase', 'boundaries', 'check'] as const;
const genStep = $<HTMLSelectElement>('gen-step');
function fillGenSteps() {
  const cur = genStep.value || GEN_STEPS[0];
  genStep.innerHTML = GEN_STEPS.map((s) => `<option value="${s}">${esc(t(`gen.${s}.title`))}</option>`).join('');
  genStep.value = cur;
}
function renderGen() {
  const topic = input('gen-topic').value.trim() || t('gen.defaultTopic');
  const audience = input('gen-audience').value.trim() || t('gen.defaultAudience');
  const count = Math.max(1, parseInt(input('gen-count').value, 10) || 200);
  $<HTMLTextAreaElement>('gen-text').value = t(`gen.${genStep.value}.text`, { topic, audience, count });
  $('gen-copied').textContent = '';
}
['gen-topic', 'gen-audience', 'gen-count', 'gen-step'].forEach((id) => $(id).addEventListener('input', renderGen));
$('gen-copy').addEventListener('click', async () => {
  const ta = $<HTMLTextAreaElement>('gen-text');
  try {
    await navigator.clipboard.writeText(ta.value);
  } catch {
    ta.select();
    document.execCommand('copy');
  }
  $('gen-copied').textContent = t('gen.copied');
});

// ---------- settings ----------

function readSettings(): Settings {
  const num = (id: string, d: number) => {
    const v = parseFloat(input(id).value);
    return Number.isFinite(v) ? v : d;
  };
  return { minTokens: num('minTokens', 0), maxTokens: num('maxTokens', Infinity), dedupe: input('dedupe').checked };
}

function readModel(): { paramsB: number | null; method: Method; task: Task } {
  const paramsB = parseParams(input('params').value, $<HTMLSelectElement>('unit').value as 'M' | 'B');
  $('params-err').hidden = paramsB !== null;
  return { paramsB, method: $<HTMLSelectElement>('method').value as Method, task: $<HTMLSelectElement>('task').value as Task };
}

['minTokens', 'maxTokens', 'dedupe', 'fullRecords', 'params', 'unit', 'method', 'task'].forEach((id) =>
  $(id).addEventListener('input', () => { persist(); render(); }),
);
document.querySelectorAll<HTMLButtonElement>('[data-params]').forEach((b) =>
  b.addEventListener('click', () => {
    input('params').value = b.dataset.params!;
    $<HTMLSelectElement>('unit').value = 'B';
    persist();
    render();
  }),
);

/** Keep settings (never data) in the URL hash so a setup can be shared. */
const PERSIST = ['minTokens', 'maxTokens', 'fullRecords', 'params', 'unit', 'method', 'task'];
function persist() {
  const q = new URLSearchParams();
  for (const id of PERSIST) q.set(id, input(id).value);
  q.set('dedupe', input('dedupe').checked ? '1' : '0');
  if (getLang() !== 'en') q.set('lang', getLang());
  history.replaceState(null, '', `#${q}`);
}
function restore() {
  const q = new URLSearchParams(location.hash.slice(1));
  for (const id of PERSIST) if (q.has(id)) input(id).value = q.get(id)!;
  if (q.has('dedupe')) input('dedupe').checked = q.get('dedupe') === '1';
  if (q.get('fullRecords')) ($('sample-scale') as HTMLDetailsElement).open = true;
  let saved: string | null = null;
  try { saved = localStorage.getItem('lang'); } catch { /* private mode */ }
  const lang = q.get('lang') ?? saved;
  return isLang(lang) ? lang : 'en';
}

// ---------- results ----------

interface Report { summary: Summary; count: number; projected: boolean; rating: Rating | null; paramsB: number | null; method: Method; task: Task; settings: Settings }
let lastReport: Report | null = null;

const sizeText = (b: number) => (b >= 0.1 ? `${+b.toFixed(2)}B` : `${Math.round(b * 1000)}M`);
const pct = (a: number, b: number) =>
  new Intl.NumberFormat(document.documentElement.lang, { style: 'percent', maximumFractionDigits: 1 }).format(b ? a / b : 0);

/** No dataset (or nothing countable): show the meter as a guide for the chosen model. */
function renderGuide(model: ReturnType<typeof readModel>) {
  $('hero').hidden = true;
  $('data-results').hidden = true;
  $('guide-title').hidden = false;
  lastReport = null;
  if (!model.paramsB) {
    $('meter').innerHTML = `<p class="callout">${esc(t('meter.needParams'))}</p>`;
    return;
  }
  const r = rate(0, model.paramsB, model.method, model.task, Infinity);
  $('meter').innerHTML = meterSVG(null, r) + `<p class="explain">${esc(t('guide.text', {
    method: t(model.method === 'lora' ? 'method.loraShort' : 'method.fullShort'),
    size: sizeText(model.paramsB),
    red: fmt(r.red),
    greenMinus: fmt(r.green - 1),
    green: fmt(r.green),
  }))}</p>`;
}

function render() {
  const model = readModel();
  const nothing = !!loaded && !loaded.parse.ok;
  $('empty').textContent = nothing ? t('results.nothing') : '';
  $('empty').hidden = !nothing;
  if (!loaded || nothing) { renderGuide(model); return; }
  $('hero').hidden = false;
  $('data-results').hidden = false;
  $('guide-title').hidden = true;

  const settings = readSettings();
  const s = summarize(loaded.items, settings);
  const fullRecords = parseInt(input('fullRecords').value, 10) || 0;
  const count = project(s.usable, loaded.parse.records, fullRecords);
  const projected = count !== s.usable;

  $('hero-label').textContent = t(projected ? 'hero.projected' : 'hero.usable');
  $('hero-value').textContent = fmt(count);
  $('hero-sub').textContent = projected
    ? t('hero.subSample', { usable: fmt(s.usable), records: fmt(loaded.parse.records), pct: pct(s.usable, loaded.parse.records), full: fmt(fullRecords) })
    : t('hero.sub', { found: fmt(s.found), records: fmt(loaded.parse.records) });

  const rating = model.paramsB ? rate(count, model.paramsB, model.method, model.task, s.medianTokens) : null;
  if (rating) {
    const explain = t(`explain.${rating.level}`, {
      method: t(model.method === 'lora' ? 'method.loraShort' : 'method.fullShort'),
      size: sizeText(model.paramsB!),
      red: fmt(rating.red),
      green: fmt(rating.green),
    });
    $('meter').innerHTML = meterSVG(count, rating) +
      `<p class="explain">${esc(explain)}</p>` +
      (rating.downgraded ? `<p class="callout">${esc(t('rating.downgraded', { median: fmt(s.medianTokens), min: fmt(rating.minMedianTokens) }))}</p>` : '');
  } else {
    $('meter').innerHTML = `<p class="callout">${esc(t('meter.needParams'))}</p>`;
  }

  $('kpis').innerHTML = [
    ['kpi.totalTokens', fmt(s.totalTokens)],
    ['kpi.median', t('kpi.tok', { n: fmt(s.medianTokens) })],
    ['kpi.p95', t('kpi.tok', { n: fmt(s.p95Tokens) })],
    ['kpi.turns', new Intl.NumberFormat(document.documentElement.lang, { maximumFractionDigits: 1, minimumFractionDigits: 1 }).format(s.meanTurns)],
  ].map(([k, v]) => `<div class="kpi"><div class="kpi-v">${esc(v)}</div><div class="kpi-k">${esc(t(k))}</div></div>`).join('');

  const hist = $('histogram');
  hist.innerHTML = histogramSVG(s.histogram);
  attachTooltips(hist, $('tooltip'));

  const dropped = DROP_REASONS.filter((k) => s.dropped[k]);
  $('drops').innerHTML = dropped.length
    ? dropped.map((k) => `<tr><td>${esc(t(`drop.${k}`))}</td><td>${fmt(s.dropped[k])}</td></tr>`).join('')
    : `<tr><td>${esc(t('drops.none'))}</td><td></td></tr>`;

  const warns: string[] = [];
  if (s.unknownRoles) warns.push(t('warn.unknownRoles', { n: fmt(s.unknownRoles) }));
  if (loaded.tokenizer === 'approx') warns.push(t('warn.approx'));
  if (projected && loaded.parse.records < 100) warns.push(t('warn.smallSample'));
  $('warnings').innerHTML = warns.map((w) => `<p class="callout">${esc(w)}</p>`).join('');

  lastReport = { summary: s, count, projected, rating, ...model, settings };
}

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
    language: getLang(),
    file: loaded!.file.name,
    format: loaded!.parse.format ?? null,
    records: loaded!.parse.records,
    usableConversations: r.summary.usable,
    projectedConversations: r.projected ? r.count : null,
    model: { paramsBillions: r.paramsB, method: r.method, task: r.task },
    rating: r.rating && { level: r.rating.level, label: levelLabel(r.rating.level), redBelow: r.rating.red, greenFrom: r.rating.green, downgradedForShortConversations: r.rating.downgraded },
    settings: r.settings,
    summary: r.summary,
    tokenizer: loaded!.tokenizer,
  };
}

$('dl-json').addEventListener('click', () => lastReport && download('conversation-estimate.json', JSON.stringify(reportJSON(), null, 2), 'application/json'));
$('dl-md').addEventListener('click', () => {
  if (!lastReport) return;
  const r = lastReport;
  const p = loaded!.parse;
  const format = p.format ? t(`format.${p.format}`) : t('report.unrecognized');
  const lines: (string | null)[] = [
    `# ${t('report.title')}`,
    '',
    `- **${t('report.file')}:** ${loaded!.file.name} (${format}, ${t('report.records', { n: fmt(p.records) })})`,
    `- **${t('report.usable')}:** ${fmt(r.summary.usable)}` + (r.projected ? ` (${t('report.projected', { n: fmt(r.count) })})` : ''),
    `- **${t('report.model')}:** ${t('report.modelValue', {
      size: r.paramsB ? sizeText(r.paramsB) : '?',
      method: t(r.method === 'lora' ? 'method.lora' : 'method.full'),
      task: t(`task.${r.task}`),
    })}`,
    r.rating ? `- **${t('report.rating')}:** ${t('report.ratingValue', { label: levelLabel(r.rating.level), red: fmt(r.rating.red), green: fmt(r.rating.green) })}` : null,
    r.rating?.downgraded ? `- **${t('report.note')}:** ${t('rating.downgraded', { median: fmt(r.summary.medianTokens), min: fmt(r.rating.minMedianTokens) })}` : null,
    '',
    `## ${t('report.tokens')}`,
    `| ${t('kpi.totalTokens')} | ${t('report.mean')} | ${t('kpi.median')} | ${t('kpi.p95')} | ${t('kpi.turns')} |`,
    '|---|---|---|---|---|',
    `| ${fmt(r.summary.totalTokens)} | ${fmt(r.summary.meanTokens)} | ${fmt(r.summary.medianTokens)} | ${fmt(r.summary.p95Tokens)} | ${r.summary.meanTurns.toFixed(1)} |`,
    '',
    `## ${t('drops.title')}`,
    ...DROP_REASONS.map((k) => `- ${t(`drop.${k}`)}: ${fmt(r.summary.dropped[k])}`),
    '',
    t('report.filters', {
      min: fmt(r.settings.minTokens),
      max: fmt(r.settings.maxTokens),
      dedupe: t(r.settings.dedupe ? 'report.removed' : 'report.kept'),
      tokenizer: loaded!.tokenizer,
    }),
  ];
  download('conversation-estimate.md', lines.filter((l) => l !== null).join('\n') + '\n', 'text/markdown');
});

// ---------- start ----------

const startLang = restore();
setTheme((document.documentElement.dataset.theme as Theme) ?? 'light');
setLang(startLang);
langSelect.value = startLang;
fillGenSteps();
renderGen();
render();
