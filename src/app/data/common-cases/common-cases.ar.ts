import { CaseText, localizeCommonCases } from '../content-localization.util';
import { COMMON_CASES } from './common-cases.data';
import { AR_CASE_TEXT_PART1 } from './common-cases.ar.part1';
import { AR_CASE_TEXT_PART2 } from './common-cases.ar.part2';

/** Every case's base text in this locale, keyed by case id (released or not). */
export const AR_CASE_TEXT: Record<string, CaseText> = { ...AR_CASE_TEXT_PART1, ...AR_CASE_TEXT_PART2 };

/** Released cases only: built from the date-filtered COMMON_CASES. */
export const AR_COMMON_CASES = localizeCommonCases(COMMON_CASES, AR_CASE_TEXT);
