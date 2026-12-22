import { CanMatchFn } from '@angular/router';
import { isPathReleased } from '../../data/release/release';

/**
 * Lets a guide, lesson, case or hub route match only once the page is released
 * (see data/release/release-schedule.json). An unreleased page falls through to
 * the not-found route, the same as a page that does not exist.
 */
export const releasedPageGuard: CanMatchFn = (_route, segments) =>
  isPathReleased('/' + segments.map((segment) => segment.path).join('/'));
