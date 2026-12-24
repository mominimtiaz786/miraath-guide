import { CaseExtrasText, localizeCaseExtras } from '../content-localization.util';
import { COMMON_CASE_EXTRAS } from './common-cases.extras';
import { FR_CASE_EXTRAS_TEXT_PART1 } from './common-cases.fr.part1';
import { FR_CASE_EXTRAS_TEXT_PART2 } from './common-cases.fr.part2';

/** The long-form text of every case page in this locale, keyed by case id. */
export const FR_CASE_EXTRAS_TEXT: Record<string, CaseExtrasText> = { ...FR_CASE_EXTRAS_TEXT_PART1, ...FR_CASE_EXTRAS_TEXT_PART2 };

export const FR_COMMON_CASE_EXTRAS = localizeCaseExtras(COMMON_CASE_EXTRAS, FR_CASE_EXTRAS_TEXT);
