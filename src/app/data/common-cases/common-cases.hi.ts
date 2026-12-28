import { CaseText, localizeCommonCases } from '../content-localization.util';
import { COMMON_CASES } from './common-cases.data';
import { HI_CASE_TEXT_PART1 } from './common-cases.hi.part1';
import { HI_CASE_TEXT_PART2 } from './common-cases.hi.part2';

/** Every case's base text in this locale, keyed by case id (released or not). */
export const HI_CASE_TEXT: Record<string, CaseText> = { ...HI_CASE_TEXT_PART1, ...HI_CASE_TEXT_PART2 };

/** Released cases only: built from the date-filtered COMMON_CASES. */
export const HI_COMMON_CASES = localizeCommonCases(COMMON_CASES, HI_CASE_TEXT);
