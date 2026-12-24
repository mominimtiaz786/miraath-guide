import { GuideText, localizeGuides } from '../content-localization.util';
import { GUIDES } from './guides.data';
import { UR_GUIDE_TEXT_PART1 } from './guides.ur.part1';
import { UR_GUIDE_TEXT_PART2 } from './guides.ur.part2';

/** Every guide's text in this locale, keyed by slug (released or not). */
export const UR_GUIDE_TEXT: Record<string, GuideText> = { ...UR_GUIDE_TEXT_PART1, ...UR_GUIDE_TEXT_PART2 };

/** Released guides only: built from the date-filtered GUIDES. */
export const UR_GUIDES = localizeGuides(GUIDES, UR_GUIDE_TEXT);
