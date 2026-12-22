import { readFileSync, writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { loadSchedule, releaseState, validate } from './release.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const workspaceRoot = resolve(__dirname, '..');
const sitemapPath = resolve(workspaceRoot, 'public/sitemap.xml');
const siteUrl = 'https://miraathguide.com';

/**
 * Only locales we ask Google to index are listed (keep in sync with
 * INDEXABLE_LOCALES in src/app/core/seo/seo.constants.ts). Translated pages
 * stay live for visitors but are noindex for now. Privacy, disclaimer and
 * contact pages are noindex (policy pages) and left out on purpose.
 */
const locales = [{ code: 'en', prefix: '' }];

const schedule = loadSchedule();
validate(schedule);
// Only pages live on this build's release date are listed; see src/app/data/release/release-schedule.json.
const release = releaseState(undefined, schedule);
const today = release.date;
const gated = new Set(release.gated);
const released = new Set(release.released);
const isLive = (path) => !gated.has(path) || released.has(path);

const localizePath = (path, locale) => {
  if (locale.code === 'en') return path;
  return path === '/' ? `${locale.prefix}/` : `${locale.prefix}${path}`;
};

/**
 * The date the page's source last changed: today if it has uncommitted edits,
 * otherwise its last commit date. Every URL gets its own real date instead of
 * one shared build date. Without git history (Vercel builds have no .git), it
 * returns null and the page's release date is used instead.
 */
const lastModified = (...relativePaths) => {
  const run = (command) => execSync(command, { cwd: workspaceRoot, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
  const quoted = relativePaths.map((path) => `'${path}'`).join(' ');
  try {
    if (run(`git status --porcelain -- ${quoted}`)) return today;
    const rawGitDate = run(`git log -1 --format=%cI -- ${quoted}`);
    return rawGitDate ? new Date(rawGitDate).toISOString().split('T')[0] : null;
  } catch {
    return null;
  }
};

/** A page is never older than its release date, and never dated after this build. */
const pageDate = (path, sourceDate) => {
  const releasedOn = release.dates.get(path) ?? schedule.launchDate;
  const floor = releasedOn > today ? today : releasedOn;
  const date = sourceDate && sourceDate > floor ? sourceDate : floor;
  return date > today ? today : date;
};

const slugsIn = (relativeDataPath) => {
  const dataFile = readFileSync(resolve(workspaceRoot, relativeDataPath), 'utf8');
  return [...dataFile.matchAll(/^\s{4}slug:\s*'([^']+)'/gm)].map((match) => match[1]);
};

const slugFamilies = (relativeDataPath, routePrefix, options = {}) => {
  const sourceDate = lastModified(relativeDataPath);
  return slugsIn(relativeDataPath).map((slug) => {
    const path = `${routePrefix}/${slug}`;
    return { path, lastmod: pageDate(path, sourceDate), ...options };
  });
};

const feature = (path) => `src/app/features/${path}`;

const staticFamilies = [
  ['/', feature('home'), 'src/app/i18n/locales/en.ts'],
  ['/common-cases', feature('common-cases/pages/common-cases-list-page.component.html')],
  ['/learn', feature('learn/pages/learn-landing-page.component.html')],
  ['/about', feature('about'), 'src/app/data/site'],
  ['/methodology', feature('methodology')],
  ['/glossary', feature('glossary'), 'src/app/data/glossary/glossary.data.ts'],
  ['/inheritance-guide', feature('inheritance-guide')],
].map(([path, ...sources]) => ({ path, lastmod: pageDate(path, lastModified(...sources)) }));

const englishOnlyFamilies = [
  ['/guides', feature('guides'), 'src/app/data/guides/guides.data.ts'],
  ['/sources', feature('sources'), 'src/app/data/sources/sources.data.ts'],
].map(([path, ...sources]) => ({ path, lastmod: pageDate(path, lastModified(...sources)), englishOnly: true }));

const families = [
  ...staticFamilies,
  ...englishOnlyFamilies,
  ...slugFamilies('src/app/data/lessons/lessons.data.ts', '/learn'),
  ...slugFamilies('src/app/data/common-cases/common-cases.data.ts', '/common-cases'),
  ...slugFamilies('src/app/data/guides/guides.data.ts', '/guides', { englishOnly: true }),
].filter((family) => isLive(family.path));

const escapeXml = (value) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

const alternateTags = (familyPath) =>
  [
    ...locales.map((locale) => ({
      hreflang: locale.code,
      href: `${siteUrl}${localizePath(familyPath, locale)}`,
    })),
    { hreflang: 'x-default', href: `${siteUrl}${localizePath(familyPath, locales[0])}` },
  ]
    .map(
      (alt) =>
        `    <xhtml:link rel="alternate" hreflang="${escapeXml(alt.hreflang)}" href="${escapeXml(alt.href)}" />`,
    )
    .join('\n');

const entries = families.flatMap((family) =>
  (family.englishOnly ? [locales[0]] : locales).map((locale) => ({
    family,
    loc: `${siteUrl}${localizePath(family.path, locale)}`,
  })),
);

const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries
  .map(({ family, loc }) => {
    const lastmodTag = family.lastmod ? `\n    <lastmod>${escapeXml(family.lastmod)}</lastmod>` : '';
    const alternates = family.englishOnly || locales.length < 2 ? '' : `\n${alternateTags(family.path)}`;
    return `  <url>\n    <loc>${escapeXml(loc)}</loc>${lastmodTag}${alternates}\n  </url>`;
  })
  .join('\n')}\n</urlset>\n`;

writeFileSync(sitemapPath, xml, 'utf8');
console.log(`Wrote ${entries.length} sitemap URLs to ${sitemapPath}`);
