import { GuideText, localizeGuides } from '../content-localization.util';
import { GUIDES } from './guides.data';
import { AR_GUIDE_TEXT_PART1 } from './guides.ar.part1';
import { AR_GUIDE_TEXT_PART2 } from './guides.ar.part2';

/** Every guide's text in this locale, keyed by slug (released or not). */
export const AR_GUIDE_TEXT: Record<string, GuideText> = { ...AR_GUIDE_TEXT_PART1, ...AR_GUIDE_TEXT_PART2 };

/** Released guides only: built from the date-filtered GUIDES. */
export const AR_GUIDES = localizeGuides(GUIDES, AR_GUIDE_TEXT);
