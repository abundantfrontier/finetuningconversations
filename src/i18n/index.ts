import en, { type Dict, type Key } from './en';
import zh from './zh';
import hi from './hi';
import es from './es';
import fr from './fr';
import ar from './ar';
import bn from './bn';

export type { Key };
export type Lang = 'en' | 'zh' | 'hi' | 'es' | 'fr' | 'ar' | 'bn';

/** The seven most widely spoken languages. English is the default. */
export const LANGS: { code: Lang; name: string; locale: string; rtl?: boolean }[] = [
  { code: 'en', name: 'English', locale: 'en-US' },
  { code: 'zh', name: '中文', locale: 'zh-CN' },
  { code: 'hi', name: 'हिन्दी', locale: 'hi-IN' },
  { code: 'es', name: 'Español', locale: 'es' },
  { code: 'fr', name: 'Français', locale: 'fr-FR' },
  { code: 'ar', name: 'العربية', locale: 'ar', rtl: true },
  { code: 'bn', name: 'বাংলা', locale: 'bn-BD' },
];

const DICTS: Record<Lang, Partial<Dict>> = { en, zh, hi, es, fr, ar, bn };
let current: Lang = 'en';
let numberFormat = new Intl.NumberFormat('en-US');

export const isLang = (x: unknown): x is Lang => LANGS.some((l) => l.code === x);
export const getLang = () => current;

export function setLang(code: Lang) {
  current = code;
  const info = LANGS.find((l) => l.code === code)!;
  numberFormat = new Intl.NumberFormat(info.locale);
  document.documentElement.lang = info.locale;
  document.documentElement.dir = info.rtl ? 'rtl' : 'ltr';
  try { localStorage.setItem('lang', code); } catch { /* private mode */ }
  applyDom();
}

/** Look up a string, falling back to English. Unknown {placeholders} are left as-is. */
export function t(key: Key | string, params: Record<string, string | number> = {}): string {
  const s = (DICTS[current] as Record<string, string>)[key] ?? (en as Record<string, string>)[key] ?? key;
  return s.replace(/\{(\w+)\}/g, (m, k) => (k in params ? String(params[k]) : m));
}

/** Format a number for the current language. */
export const fmt = (n: number) => numberFormat.format(Math.round(n));

/**
 * Translate static markup:
 * data-i18n="key" sets text, data-i18n-html="key" sets HTML (trusted dictionary strings only),
 * data-i18n-attr="placeholder:key;aria-label:key" sets attributes.
 */
export function applyDom(root: ParentNode = document) {
  root.querySelectorAll<HTMLElement>('[data-i18n]').forEach((el) => (el.textContent = t(el.dataset.i18n!)));
  root.querySelectorAll<HTMLElement>('[data-i18n-html]').forEach((el) => (el.innerHTML = t(el.dataset.i18nHtml!)));
  root.querySelectorAll<HTMLElement>('[data-i18n-attr]').forEach((el) => {
    for (const pair of el.dataset.i18nAttr!.split(';')) {
      const [attr, key] = pair.split(':');
      if (attr && key) el.setAttribute(attr.trim(), t(key.trim()));
    }
  });
}
