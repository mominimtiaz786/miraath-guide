import { CaseExtrasText, localizeCaseExtras } from '../content-localization.util';
import { COMMON_CASE_EXTRAS } from './common-cases.extras';
import { AR_CASE_EXTRAS_TEXT_PART1 } from './common-cases.ar.part1';
import { AR_CASE_EXTRAS_TEXT_PART2 } from './common-cases.ar.part2';

/** The long-form text of every case page in this locale, keyed by case id. */
export const AR_CASE_EXTRAS_TEXT: Record<string, CaseExtrasText> = { ...AR_CASE_EXTRAS_TEXT_PART1, ...AR_CASE_EXTRAS_TEXT_PART2 };

export const AR_COMMON_CASE_EXTRAS = localizeCaseExtras(COMMON_CASE_EXTRAS, AR_CASE_EXTRAS_TEXT);
