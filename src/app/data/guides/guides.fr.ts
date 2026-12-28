import { GuideText, localizeGuides } from '../content-localization.util';
import { GUIDES } from './guides.data';
import { FR_GUIDE_TEXT_PART1 } from './guides.fr.part1';
import { FR_GUIDE_TEXT_PART2 } from './guides.fr.part2';

/** Every guide's text in this locale, keyed by slug (released or not). */
export const FR_GUIDE_TEXT: Record<string, GuideText> = { ...FR_GUIDE_TEXT_PART1, ...FR_GUIDE_TEXT_PART2 };

/** Released guides only: built from the date-filtered GUIDES. */
export const FR_GUIDES = localizeGuides(GUIDES, FR_GUIDE_TEXT);
