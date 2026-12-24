import { CaseExtrasText, localizeCaseExtras } from '../content-localization.util';
import { COMMON_CASE_EXTRAS } from './common-cases.extras';
import { UR_CASE_EXTRAS_TEXT_PART1 } from './common-cases.ur.part1';
import { UR_CASE_EXTRAS_TEXT_PART2 } from './common-cases.ur.part2';

/** The long-form text of every case page in this locale, keyed by case id. */
export const UR_CASE_EXTRAS_TEXT: Record<string, CaseExtrasText> = { ...UR_CASE_EXTRAS_TEXT_PART1, ...UR_CASE_EXTRAS_TEXT_PART2 };

export const UR_COMMON_CASE_EXTRAS = localizeCaseExtras(COMMON_CASE_EXTRAS, UR_CASE_EXTRAS_TEXT);
