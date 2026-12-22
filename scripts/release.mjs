/**
 * Release schedule logic shared by the build scripts (sitemap, generated
 * release file, IndexNow). The Angular app reads the result through
 * src/app/data/release/released-paths.generated.ts, written by
 * scripts/write-release.mjs, so this is the only place the date rule lives.
 */
import { readFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

export const workspaceRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
export const HUBS = ['/learn', '/common-cases', '/guides'];
const DATA_FILES = {
  '/learn': 'src/app/data/lessons/lessons.data.ts',
  '/common-cases': 'src/app/data/common-cases/common-cases.data.ts',
  '/guides': 'src/app/data/guides/guides.data.ts',
};
const ISO = /^\d{4}-\d{2}-\d{2}$/;

export function loadSchedule() {
  return JSON.parse(readFileSync(resolve(workspaceRoot, 'src/app/data/release/release-schedule.json'), 'utf8'));
}

/** Calendar date (YYYY-MM-DD) in the schedule's time zone. RELEASE_DATE overrides it for previews. */
export function buildDate(schedule = loadSchedule(), env = process.env) {
  const override = env.RELEASE_DATE?.trim();
  if (override) {
    if (!ISO.test(override)) throw new Error(`RELEASE_DATE must be YYYY-MM-DD, got "${override}"`);
    return override;
  }
  return new Intl.DateTimeFormat('en-CA', { timeZone: schedule.timeZone }).format(new Date());
}

const addDays = (iso, days) => {
  const date = new Date(`${iso}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
};

/** Every guide, lesson and case path found in the data files (slug lines at 4-space indent). */
export function contentPaths() {
  return Object.entries(DATA_FILES).flatMap(([hub, file]) => {
    const source = readFileSync(resolve(workspaceRoot, file), 'utf8');
    return [...source.matchAll(/^\s{4}slug:\s*'([^']+)'/gm)].map((match) => `${hub}/${match[1]}`);
  });
}

/** Throws if a page is missing from the schedule, listed twice, or listed but not in the data. */
export function validate(schedule = loadSchedule()) {
  if (!ISO.test(schedule.launchDate)) throw new Error('release-schedule.json: launchDate must be YYYY-MM-DD');
  const listed = [...schedule.launch, ...schedule.daily];
  const problems = [];
  const seen = new Set();
  for (const path of listed) {
    if (seen.has(path)) problems.push(`listed twice: ${path}`);
    seen.add(path);
  }
  const content = new Set(contentPaths());
  for (const path of content) if (!seen.has(path)) problems.push(`not in the schedule: ${path}`);
  for (const path of seen) if (!content.has(path)) problems.push(`no such page in the data: ${path}`);
  if (problems.length) throw new Error(`release-schedule.json:\n  ${problems.join('\n  ')}`);
}

/** Release date of every scheduled path, hubs included (a hub goes live with its first page). */
export function releaseDates(schedule = loadSchedule()) {
  const dates = new Map();
  for (const path of schedule.launch) dates.set(path, schedule.launchDate);
  schedule.daily.forEach((path, index) => dates.set(path, addDays(schedule.launchDate, index + 1)));
  for (const hub of HUBS) {
    const children = [...dates].filter(([path]) => path.startsWith(`${hub}/`)).map(([, date]) => date);
    if (children.length) dates.set(hub, children.sort()[0]);
  }
  return dates;
}

/** Paths that are gated, and those of them that are live on `date`. */
export function releaseState(date = buildDate(), schedule = loadSchedule()) {
  const dates = releaseDates(schedule);
  // Launch pages (and hubs that have one) are live from the first deploy, even before launchDate.
  const launch = new Set(schedule.launch);
  const isLive = (path, releaseOn) =>
    launch.has(path) || HUBS.some((hub) => path === hub && schedule.launch.some((p) => p.startsWith(`${hub}/`))) || releaseOn <= date;
  const released = [...dates].filter(([path, releaseOn]) => isLive(path, releaseOn)).map(([path]) => path);
  return { date, gated: [...dates.keys()], released, dates };
}
