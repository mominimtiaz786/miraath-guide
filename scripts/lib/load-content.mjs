/**
 * Loads every translatable content source of the app (English and the four
 * translations) by bundling the TypeScript data files with esbuild, without
 * Angular. Used by check-translations.mjs and the translation inventory.
 */
import { build } from 'esbuild';
import { mkdtempSync, rmSync, writeFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

export const LOCALES = ['ur', 'hi', 'fr', 'ar'];
const UP = { ur: 'UR', hi: 'HI', fr: 'FR', ar: 'AR' };

export async function loadContent(root) {
  const app = resolve(root, 'src/app');
  const rel = (p) => JSON.stringify(join(app, p));
  const optional = (file, name) => (existsSync(join(app, file + '.ts')) ? `export { ${name} } from ${rel(file)};` : `export const ${name} = undefined;`);
  const lines = [
    `export { EN_TRANSLATIONS } from ${rel('i18n/locales/en')};`,
    `export { EN_SEO } from ${rel('i18n/seo/en.seo')};`,
    `export { EN_EXPLANATIONS } from ${rel('i18n/explanations/en.explanations')};`,
    `export { ALL_LESSONS } from ${rel('data/lessons/lessons.data')};`,
    `export { ALL_GUIDES } from ${rel('data/guides/guides.data')};`,
    `export { ALL_COMMON_CASES } from ${rel('data/common-cases/common-cases.data')};`,
    `export { COMMON_CASE_EXTRAS_BY_LOCALE } from ${rel('data/common-cases/common-cases.extras.locales')};`,
    `export { GLOSSARY_TERMS } from ${rel('data/glossary/glossary.data')};`,
    `export { SOURCE_REFERENCES } from ${rel('data/sources/sources.data')};`,
    `export { HOME_CONTENT } from ${rel('data/site/home-content.locales')};`,
    `export { METHODOLOGY_CONTENT } from ${rel('data/site/methodology-content.locales')};`,
    `export { STARTER_KIT_CONTENT } from ${rel('data/site/starter-kit-content.locales')};`,
    `export { SOURCES_PAGE_CONTENT } from ${rel('data/site/sources-page-content.locales')};`,
    `export * as QURAN_TEXT from ${rel('data/sources/quran-text')};`,
  ];
  for (const l of LOCALES) {
    const U = UP[l];
    lines.push(
      `export { ${U}_TRANSLATIONS } from ${rel(`i18n/locales/${l}`)};`,
      `export { ${U}_SEO } from ${rel(`i18n/seo/${l}.seo`)};`,
      `export { ${U}_EXPLANATIONS } from ${rel(`i18n/explanations/${l}.explanations`)};`,
      `export { ${U}_SOURCE_REFERENCES } from ${rel(`data/sources/sources.${l}`)};`,
      optional(`data/lessons/lessons.${l}`, `${U}_LESSON_TEXT`),
      optional(`data/guides/guides.${l}`, `${U}_GUIDE_TEXT`),
      optional(`data/common-cases/common-cases.${l}`, `${U}_CASE_TEXT`),
      optional(`data/common-cases/common-cases.extras.${l}`, `${U}_CASE_EXTRAS_TEXT`),
      optional(`data/glossary/glossary.${l}`, `${U}_GLOSSARY_TEXT`),
    );
  }
  const dir = mkdtempSync(join(tmpdir(), 'miraath-content-'));
  try {
    const entry = join(dir, 'entry.ts');
    writeFileSync(entry, lines.join('\n'));
    const outfile = join(dir, 'content.mjs');
    await build({ entryPoints: [entry], bundle: true, format: 'esm', platform: 'node', outfile, logLevel: 'error', external: ['@angular/*'] });
    return await import(pathToFileURL(outfile).href);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}
