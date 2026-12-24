#!/usr/bin/env node
/**
 * Checks the ur, hi, fr and ar translations against the English source.
 *
 *   node scripts/check-translations.mjs [--report path.md] [--locale ur]
 *
 * Errors (exit code 1):
 *  - completeness: every English content unit and every en.ts / en.seo.ts key
 *    exists in each locale, is non-empty and is not left in English
 *  - leftover English: Latin-script words in ur/hi/ar, common English words in fr
 *  - number parity: the multiset of numbers, fractions and amounts per unit equals English
 *  - link parity: the [label](target) targets per unit equal English, in order
 *  - Qur'an integrity: quran-text.ts unchanged; no vowelled verse text elsewhere;
 *    the existing verse translations unchanged
 *  - forbidden strings ("MVP", "version initiale", ...)
 * Warnings: translated titles over 65 characters, descriptions over 160.
 */
import { execSync } from 'node:child_process';
import { readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, relative, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { LOCALES, loadContent } from './lib/load-content.mjs';
import { contentGroups } from './lib/content-units.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const reportPath = args.includes('--report') ? args[args.indexOf('--report') + 1] : null;
const onlyLocale = args.includes('--locale') ? args[args.indexOf('--locale') + 1] : null;
const locales = onlyLocale ? [onlyLocale] : LOCALES;
const UP = { ur: 'UR', hi: 'HI', fr: 'FR', ar: 'AR' };

/* ------------------------------------------------------------------ */
/* Intentional exceptions                                              */
/* ------------------------------------------------------------------ */

/** Unit paths that are never translated (values, not prose). Matched against "<area>|<page>|<path>". */
const NOT_TRANSLATED = [
  /^seo\|seo\|[^|]*\.(robots|ogImage)$/, // robots and image values are identical by design
  /^ui\|en\.ts\|brand\.name$/, // "Miraath Guide" stays in Latin script
  /\.(caseSlug|detailSourceId|url)$/, // identifiers, not text
];

/** Strings that may legitimately be identical to English in every locale. */
const SAME_AS_ENGLISH_OK = new Set(['Miraath Guide', 'PDF', 'PKR', 'Momin Imtiaz']);

/**
 * French keeps Arabic terms in their usual transliteration (style-fr.md), and some words are spelled the same in
 * both languages. A French value identical to English is accepted when every word is one of these or a word of an
 * English glossary term / transliteration / classical work title (added at runtime below).
 */
const FR_SAME_WORDS = new Set(
  'situation pages page parts instagram youtube source sources questions total note contact guide article mawani irth bukhari sahih muslim abu dawud tirmidhi ibn al pkr pdf'.split(' '),
);

/** Latin tokens allowed inside ur, hi and ar text. */
const LATIN_OK = new Set(['Miraath', 'Guide', 'PDF', 'PKR', 'www', 'com', 'http', 'https']);

/** Common English words that should not survive in French text. */
const FR_ENGLISH = /\b(the|and|with|without|heirs?|estate|shares|wife|husband|daughters?|sons|which|when|what|this|that|from|of|are|not|only|calculator|will|inheritance|brother|sister|mother|father|share)\b/i;

const FORBIDDEN = [/\bMVP\b/, /version initiale/i, /ابتدائی نسخہ/, /النسخة الأولية/];

/* ------------------------------------------------------------------ */

const errors = [];
const warnings = [];
const err = (locale, check, where, detail) => errors.push({ locale, check, where, detail });
const warn = (locale, check, where, detail) => warnings.push({ locale, check, where, detail });

const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;
const stripMarkup = (s) =>
  s
    .replace(LINK, '$1')
    .replace(/https?:\/\/\S+/g, ' ')
    .replace(/[\w.+-]+@[\w-]+\.[\w.]+/g, ' ')
    .replace(/\{\{\s*\w+\s*\}\}/g, ' ')
    // Intentional: technical parameter names quoted in the privacy policy stay as they are.
    .replace(/\butm_\w+/g, ' ');
const linkTargets = (s) => [...s.matchAll(LINK)].map((m) => m[2]);
const numbers = (s) =>
  (stripMarkup(s).replace(/[  ]/g, ' ').match(/\d+(?:[.,]\d+)*(?:\/\d+)?/g) ?? []).sort();
const sameList = (a, b) => a.length === b.length && a.every((v, i) => v === b[i]);
const hasLetters = (s) => /\p{L}/u.test(stripMarkup(s).replace(/\b(PKR|PDF|Miraath Guide)\b/g, ''));

const content = await loadContent(root);
for (const term of content.GLOSSARY_TERMS) {
  for (const label of [term.term, term.romanUrdu ?? '']) for (const w of label.toLowerCase().split(/[^a-z']+/)) if (w) FR_SAME_WORDS.add(w);
}
for (const w of 'sirajiyyah faraid siraj din sajawandi sharifiyyah sayyid sharif jurjani radd muhtar durr mukhtar hashiyat abidin furud dhawil arham asabah'.split(' ')) FR_SAME_WORDS.add(w);
const frSameOk = (s) => stripMarkup(s).toLowerCase().replace(/pkr/g, ' ').split(/[^a-z']+/).filter((w) => w && w !== "'").every((w) => FR_SAME_WORDS.has(w.replace(/^'+|'+$/g, '')));
const english = contentGroups(content, 'en');
let totalUnits = 0;
const coverage = {};

for (const locale of locales) {
  const groups = contentGroups(content, locale);
  let translated = 0;
  let unitCount = 0;
  english.forEach((enGroup, gi) => {
    const group = groups[gi];
    for (const [path, en] of enGroup.units) {
      const id = `${enGroup.area}|${enGroup.page}|${path}`;
      if (NOT_TRANSLATED.some((re) => re.test(id))) continue;
      if (!hasLetters(en) && !/\d/.test(en)) continue; // punctuation-only values
      unitCount += 1;
      const where = `${enGroup.page} ${path}`;
      const value = group.units.get(path);
      if (value === undefined || value.trim() === '') {
        err(locale, 'completeness', where, 'missing');
        continue;
      }
      if (value === en && hasLetters(en) && !SAME_AS_ENGLISH_OK.has(en) && !(locale === 'fr' && frSameOk(en))) {
        err(locale, 'completeness', where, `still English: "${en.slice(0, 80)}"`);
        continue;
      }
      translated += 1;
      const text = stripMarkup(value);
      if (locale === 'fr') {
        // Intentional: the PDF keeps its English title, "Family Inheritance Starter Kit".
        const hit = text.replace(/Family Inheritance Starter Kit/g, ' ').match(FR_ENGLISH);
        if (hit) err(locale, 'leftover-english', where, `English word "${hit[0]}": "${text.slice(0, 100)}"`);
      } else {
        const latin = (text.match(/[A-Za-z]{3,}/g) ?? []).filter((t) => !LATIN_OK.has(t));
        if (latin.length) err(locale, 'leftover-english', where, `Latin text: ${[...new Set(latin)].join(', ')}`);
      }
      if (!sameList(numbers(value), numbers(en))) {
        err(locale, 'number-parity', where, `en [${numbers(en).join(' ')}] vs ${locale} [${numbers(value).join(' ')}]`);
      }
      if (!sameList(linkTargets(value), linkTargets(en))) {
        err(locale, 'link-parity', where, `en [${linkTargets(en).join(' ')}] vs ${locale} [${linkTargets(value).join(' ')}]`);
      }
    }
    for (const path of group.units.keys()) {
      if (!enGroup.units.has(path)) err(locale, 'structure', `${enGroup.page} ${path}`, 'not in English (extra key or array item)');
    }
  });
  totalUnits = unitCount;
  coverage[locale] = { translated, units: unitCount };
}

/* SEO lengths, per page as rendered */
const pageSeo = (locale) => {
  const U = UP[locale];
  const out = [];
  for (const [key, v] of Object.entries(content[`${U}_SEO`])) out.push([`seo ${key}`, v.title, v.description]);
  const lessonText = content[`${U}_LESSON_TEXT`] ?? {};
  for (const l of content.ALL_LESSONS) {
    const t = { ...l, ...lessonText[l.id] };
    out.push([`/learn/${l.slug}`, t.metaTitle ?? `${t.title} | Miraath Guide`, t.metaDescription ?? t.summary]);
  }
  const guideText = content[`${U}_GUIDE_TEXT`] ?? {};
  for (const g of content.ALL_GUIDES) {
    const t = { ...g, ...guideText[g.slug] };
    out.push([`/guides/${g.slug}`, t.metaTitle, t.metaDescription]);
  }
  const caseText = content[`${U}_CASE_TEXT`] ?? {};
  const extras = content.COMMON_CASE_EXTRAS_BY_LOCALE[locale] ?? {};
  for (const c of content.ALL_COMMON_CASES) {
    const t = { ...c, ...caseText[c.id] };
    const x = extras[c.id] ?? {};
    out.push([`/common-cases/${c.slug}`, x.metaTitle ?? `${t.title} | Miraath Guide`, x.metaDescription ?? t.summary]);
  }
  return out;
};
for (const locale of locales) {
  for (const [page, title, description] of pageSeo(locale)) {
    if (title && [...title].length > 65) warn(locale, 'seo-title', page, `${[...title].length} chars: ${title}`);
    if (description && [...description].length > 160) warn(locale, 'seo-description', page, `${[...description].length} chars`);
  }
}

/* Qur'an integrity */
const git = (cmd) => execSync(cmd, { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
const baseRef = (() => {
  for (const ref of ['origin/dev', 'dev']) {
    try {
      git(`git rev-parse --verify ${ref}`);
      return ref;
    } catch {
      /* try next */
    }
  }
  return null;
})();
const QURAN_FILE = 'src/app/data/sources/quran-text.ts';
if (baseRef) {
  const before = git(`git show ${baseRef}:${QURAN_FILE}`);
  if (before !== readFileSync(join(root, QURAN_FILE), 'utf8')) err('all', 'quran', QURAN_FILE, `changed since ${baseRef}`);
  // The existing verse translations must be unchanged in every locale.
  for (const locale of locales) {
    const U = UP[locale];
    const frozen = [
      [`src/app/data/sources/sources.${locale}.ts`, ['quran-4-11', 'quran-4-12', 'quran-4-176'].map((id) => content[`${U}_SOURCE_REFERENCES`][id].translation)],
      [
        `src/app/i18n/locales/${locale}.ts`,
        [
          content[`${U}_TRANSLATIONS`].quran.nisa411Short,
          content[`${U}_TRANSLATIONS`].quran.nisa411Long,
          content[`${U}_TRANSLATIONS`].quran.nisa411Ref,
          content[`${U}_TRANSLATIONS`].footer.quranTranslation,
        ],
      ],
    ];
    for (const [file, values] of frozen) {
      const old = git(`git show ${baseRef}:${file}`).replace(/\\'/g, "'").replace(/\\"/g, '"').replace(/'\s*\+\s*'/g, '').replace(/\s+/g, ' ');
      for (const value of values) {
        if (!old.includes(value.replace(/\s+/g, ' '))) err(locale, 'quran', file, `verse translation changed: "${value.slice(0, 60)}..."`);
      }
    }
  }
} else {
  warn('all', 'quran', QURAN_FILE, 'no origin/dev or dev ref to compare against');
}
const HARAKAT = /[ً-ْ]/g;
const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : /\.(ts|html)$/.test(name) ? [full] : [];
  });
for (const file of walk(join(root, 'src'))) {
  const rel = relative(root, file);
  const text = readFileSync(file, 'utf8');
  if (rel !== QURAN_FILE) {
    // Verse text is fully vowelled: flag a run of 4+ consecutive words that each carry 2+ harakat. Ordinary
    // spelling aids (tanween, a passive damma, a shadda) do not form such runs.
    text.split('\n').forEach((line, i) => {
      let run = 0;
      let longest = 0;
      for (const word of line.split(/[\s،؛.:,"'()]+/)) {
        const vowelled = /[\u0621-\u064A]/.test(word) && (word.match(HARAKAT) ?? []).length >= 2;
        run = vowelled ? run + 1 : 0;
        longest = Math.max(longest, run);
      }
      if (longest >= 4) err('all', 'quran', `${rel}:${i + 1}`, 'fully vowelled Arabic run (possible verse text) outside quran-text.ts');
    });
  }
  if (/\.(ur|hi|fr|ar)(\.part\d)?\.ts$|\/(ur|hi|fr|ar)(\.seo|\.explanations)?\.ts$/.test(rel)) {
    for (const re of FORBIDDEN) if (re.test(text)) err('all', 'forbidden', rel, `contains ${re}`);
  }
}

/* Report */
const lines = [];
lines.push(`Translation check: ${errors.length} error(s), ${warnings.length} warning(s). ${totalUnits} units per locale.`);
for (const locale of locales) {
  const c = coverage[locale];
  lines.push(`  ${locale}: ${c.translated}/${c.units} units translated (${((100 * c.translated) / c.units).toFixed(1)}%)`);
}
const summarize = (list) => {
  const byKey = new Map();
  for (const item of list) {
    const key = `${item.locale} ${item.check}`;
    byKey.set(key, (byKey.get(key) ?? 0) + 1);
  }
  return [...byKey].map(([k, n]) => `  ${k}: ${n}`);
};
lines.push('Errors by locale and check:', ...summarize(errors));
lines.push('Warnings by locale and check:', ...summarize(warnings));
console.log(lines.join('\n'));
const detail = (list) => list.map((e) => `- [${e.locale}] ${e.check} | ${e.where} | ${e.detail}`);
if (process.env.VERBOSE) console.log([...detail(errors), ...detail(warnings)].join('\n'));
if (reportPath) {
  writeFileSync(reportPath, ['# Translation check', '', '```', ...lines, '```', '', '## Errors', '', ...detail(errors), '', '## Warnings', '', ...detail(warnings), ''].join('\n'));
}
process.exit(errors.length ? 1 : 0);
