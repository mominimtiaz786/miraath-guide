import { GATED_PATHS, RELEASED_PATHS } from './released-paths.generated';

const gated = new Set(GATED_PATHS);
const released = new Set(RELEASED_PATHS);

/**
 * Whether a page is live. `path` is the unlocalized path, such as `/learn/awl`.
 * Pages that are not on the release schedule (home, about, glossary...) are always live.
 * The answer is fixed at build time, so a page appears only after the daily rebuild.
 */
export function isPathReleased(path: string): boolean {
  const clean = path.split(/[?#]/)[0].replace(/\/+$/, '') || '/';
  return !gated.has(clean) || released.has(clean);
}
