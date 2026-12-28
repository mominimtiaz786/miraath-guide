import { GuideText, localizeGuides } from '../content-localization.util';
import { GUIDES } from './guides.data';
import { HI_GUIDE_TEXT_PART1 } from './guides.hi.part1';
import { HI_GUIDE_TEXT_PART2 } from './guides.hi.part2';

/** Every guide's text in this locale, keyed by slug (released or not). */
export const HI_GUIDE_TEXT: Record<string, GuideText> = { ...HI_GUIDE_TEXT_PART1, ...HI_GUIDE_TEXT_PART2 };

/** Released guides only: built from the date-filtered GUIDES. */
export const HI_GUIDES = localizeGuides(GUIDES, HI_GUIDE_TEXT);
