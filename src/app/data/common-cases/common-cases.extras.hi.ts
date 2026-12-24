import { CaseExtrasText, localizeCaseExtras } from '../content-localization.util';
import { COMMON_CASE_EXTRAS } from './common-cases.extras';
import { HI_CASE_EXTRAS_TEXT_PART1 } from './common-cases.hi.part1';
import { HI_CASE_EXTRAS_TEXT_PART2 } from './common-cases.hi.part2';

/** The long-form text of every case page in this locale, keyed by case id. */
export const HI_CASE_EXTRAS_TEXT: Record<string, CaseExtrasText> = { ...HI_CASE_EXTRAS_TEXT_PART1, ...HI_CASE_EXTRAS_TEXT_PART2 };

export const HI_COMMON_CASE_EXTRAS = localizeCaseExtras(COMMON_CASE_EXTRAS, HI_CASE_EXTRAS_TEXT);
