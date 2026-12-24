#!/usr/bin/env node
/**
 * Checks a finished build (dist/mirath-guide/browser) against the release
 * schedule, in every locale. Run it right after `npm run build`:
 *
 *   RELEASE_DATE=2027-01-05 npm run build && RELEASE_DATE=2027-01-05 node scripts/check-release-output.mjs
 *
 * Without RELEASE_DATE it uses the date the build was made for
 * (src/app/data/release/released-paths.generated.ts).
 *
 * Checks, for en, ur, hi, fr and ar:
 *  - the prerendered guide, lesson and case pages and the three hubs are exactly the released set
 *  - no built page links (href) to an unreleased page, in any locale
 *  - every translated page has robots "noindex, follow"; no page has hreflang alternates
 *  - English pages keep their own robots (indexable pages stay indexable)
 *  - sitemap.xml lists English URLs only, every released page and no unreleased one, and no alternates
 *  - public/robots.txt is unchanged from origin/dev
 */
import { execSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { HUBS, loadSchedule, releaseState, workspaceRoot } from './release.mjs';

const LOCALES = ['en', 'ur', 'hi', 'fr', 'ar'];
const dist = join(workspaceRoot, 'dist/mirath-guide/browser');
const errors = [];
const fail = (msg) => errors.push(msg);

const generated = readFileSync(join(workspaceRoot, 'src/app/data/release/released-paths.generated.ts'), 'utf8');
const builtFor = generated.match(/RELEASE_DATE = '([\d-]+)'/)?.[1];
const date = process.env.RELEASE_DATE ?? builtFor;
if (builtFor && date !== builtFor) fail(`build was made for ${builtFor}, not ${date}: rebuild with RELEASE_DATE=${date}`);
const { gated, released } = releaseState(date, loadSchedule());
const gatedSet = new Set(gated);
const releasedSet = new Set(released);
const isLive = (path) => !gatedSet.has(path) || releasedSet.has(path);

if (!existsSync(dist)) {
  console.error(`No build at ${dist}. Run npm run build first.`);
  process.exit(1);
}

const prefix = (locale) => (locale === 'en' ? '' : `/${locale}`);
const pageFile = (locale, path) => join(dist, prefix(locale).slice(1), path.slice(1), 'index.html');

/* 1. Prerendered gated pages and hubs = released set, per locale */
const sections = ['guides', 'learn', 'common-cases'];
for (const locale of LOCALES) {
  const base = join(dist, prefix(locale).slice(1));
  const found = new Set();
  for (const section of sections) {
    const dir = join(base, section);
    if (existsSync(join(dir, 'index.html'))) found.add(`/${section}`);
    if (!existsSync(dir)) continue;
    for (const slug of readdirSync(dir)) {
      if (existsSync(join(dir, slug, 'index.html'))) found.add(`/${section}/${slug}`);
    }
  }
  const expected = new Set(gated.filter((p) => releasedSet.has(p)));
  for (const p of expected) if (!found.has(p)) fail(`[${locale}] released page not prerendered: ${prefix(locale)}${p}`);
  for (const p of found) if (!expected.has(p)) fail(`[${locale}] unreleased page was prerendered: ${prefix(locale)}${p}`);
}

/* 2. Links, robots, hreflang in every built HTML page */
const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : name.endsWith('.html') ? [full] : [];
  });
const pages = walk(dist);
const englishRobots = new Map();
let linkCount = 0;
for (const file of pages) {
  const rel = '/' + relative(dist, file).replace(/index\.html$/, '').replace(/\/$/, '');
  const locale = LOCALES.find((l) => l !== 'en' && (rel === `/${l}` || rel.startsWith(`/${l}/`))) ?? 'en';
  const html = readFileSync(file, 'utf8');
  const robots = html.match(/<meta name="robots" content="([^"]*)"/)?.[1];
  if (locale !== 'en' && robots !== 'noindex, follow') fail(`[${locale}] ${rel}: robots is "${robots}", expected "noindex, follow"`);
  if (locale === 'en') englishRobots.set(rel || '/', robots);
  if (/<link[^>]+hreflang=/i.test(html)) fail(`[${locale}] ${rel}: has hreflang alternates`);
  for (const [, href] of html.matchAll(/href="([^"#?]*)/g)) {
    if (!href.startsWith('/') || href.startsWith('//')) continue;
    if (/\.\w{2,5}$/.test(href)) continue; // assets
    linkCount += 1;
    const unlocalized = href.replace(/^\/(ur|hi|fr|ar)(?=\/|$)/, '') || '/';
    if (!isLive(unlocalized.replace(/\/+$/, '') || '/')) fail(`[${locale}] ${rel || '/'} links to unreleased ${href}`);
  }
}
for (const hub of HUBS) {
  if (releasedSet.has(hub) && englishRobots.get(hub)?.startsWith('noindex')) fail(`[en] ${hub}: released hub is noindex`);
}

/* 3. Sitemap */
const sitemap = readFileSync(join(dist, 'sitemap.xml'), 'utf8');
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname.replace(/\/$/, '') || '/');
if (/hreflang|xhtml:link/.test(sitemap)) fail('sitemap.xml has alternates');
for (const loc of locs) {
  if (/^\/(ur|hi|fr|ar)(\/|$)/.test(loc)) fail(`sitemap lists a translated URL: ${loc}`);
  if (!isLive(loc)) fail(`sitemap lists an unreleased page: ${loc}`);
}
for (const path of released) if (!locs.includes(path)) fail(`sitemap misses released page ${path}`);

/* 4. robots.txt unchanged */
try {
  const before = execSync('git show origin/dev:public/robots.txt', { cwd: workspaceRoot, encoding: 'utf8' });
  if (before !== readFileSync(join(workspaceRoot, 'public/robots.txt'), 'utf8')) fail('public/robots.txt changed since origin/dev');
  if (before !== readFileSync(join(dist, 'robots.txt'), 'utf8')) fail('built robots.txt differs from origin/dev');
} catch {
  fail('could not compare robots.txt with origin/dev');
}

console.log(
  `Release output check for ${date}: ${released.length}/${gated.length} scheduled pages released, ` +
    `${pages.length} HTML files, ${linkCount} internal links, ${locs.length} sitemap URLs.`,
);
if (errors.length) {
  console.log(`${errors.length} error(s):\n` + errors.map((e) => `  - ${e}`).join('\n'));
  process.exit(1);
}
console.log('OK: every locale matches the released set; no links to unreleased pages; noindex and sitemap as expected.');
