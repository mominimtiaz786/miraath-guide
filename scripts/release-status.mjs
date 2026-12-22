/**
 * Shows the release calendar.
 *
 *   npm run release:status                    # calendar with today's position
 *   node scripts/release-status.mjs --today-urls   # full URLs that go live today (one per line)
 *   RELEASE_DATE=2027-01-05 npm run release:status # as of another date
 */
import { loadSchedule, releaseState, validate } from './release.mjs';

const SITE_URL = 'https://miraathguide.com';
const schedule = loadSchedule();
validate(schedule);
const { date, released, dates } = releaseState(undefined, schedule);
const live = new Set(released);

if (process.argv.includes('--today-urls')) {
  // Pages (and hubs) whose release date is exactly today; launch pages are submitted by hand on launch day.
  for (const [path, releaseOn] of dates) if (releaseOn === date && date > schedule.launchDate) console.log(`${SITE_URL}${path}`);
  process.exit(0);
}

console.log(`Release date ${date} (${schedule.timeZone}), launch ${schedule.launchDate}: ${live.size} of ${dates.size} scheduled pages live.\n`);
const rows = [...dates].sort(([a, da], [b, db]) => (da === db ? a.localeCompare(b) : da.localeCompare(db)));
for (const [path, releaseOn] of rows) {
  const mark = live.has(path) ? 'live ' : releaseOn === date ? 'today' : '     ';
  console.log(`${mark}  ${releaseOn}  ${path}`);
}
