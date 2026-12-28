import { CaseText, localizeCommonCases } from '../content-localization.util';
import { COMMON_CASES } from './common-cases.data';
import { UR_CASE_TEXT_PART1 } from './common-cases.ur.part1';
import { UR_CASE_TEXT_PART2 } from './common-cases.ur.part2';

/** Every case's base text in this locale, keyed by case id (released or not). */
export const UR_CASE_TEXT: Record<string, CaseText> = { ...UR_CASE_TEXT_PART1, ...UR_CASE_TEXT_PART2 };

/** Released cases only: built from the date-filtered COMMON_CASES. */
export const UR_COMMON_CASES = localizeCommonCases(COMMON_CASES, UR_CASE_TEXT);
