import { CaseText, localizeCommonCases } from '../content-localization.util';
import { COMMON_CASES } from './common-cases.data';
import { FR_CASE_TEXT_PART1 } from './common-cases.fr.part1';
import { FR_CASE_TEXT_PART2 } from './common-cases.fr.part2';

/** Every case's base text in this locale, keyed by case id (released or not). */
export const FR_CASE_TEXT: Record<string, CaseText> = { ...FR_CASE_TEXT_PART1, ...FR_CASE_TEXT_PART2 };

/** Released cases only: built from the date-filtered COMMON_CASES. */
export const FR_COMMON_CASES = localizeCommonCases(COMMON_CASES, FR_CASE_TEXT);
