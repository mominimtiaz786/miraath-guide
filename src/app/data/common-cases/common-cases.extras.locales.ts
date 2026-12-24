import { UR_COMMON_CASE_EXTRAS } from './common-cases.extras.ur';
import { HI_COMMON_CASE_EXTRAS } from './common-cases.extras.hi';
import { FR_COMMON_CASE_EXTRAS } from './common-cases.extras.fr';
import { AR_COMMON_CASE_EXTRAS } from './common-cases.extras.ar';
import { ByLocale } from '../localized-content';
import { COMMON_CASE_EXTRAS, CommonCaseExtras } from './common-cases.extras';

/** The long-form part of every case page (quick answer, sections, FAQs) in every locale. */
export const COMMON_CASE_EXTRAS_BY_LOCALE: ByLocale<Record<string, CommonCaseExtras>> = {
  en: COMMON_CASE_EXTRAS,
  ur: UR_COMMON_CASE_EXTRAS,
  hi: HI_COMMON_CASE_EXTRAS,
  fr: FR_COMMON_CASE_EXTRAS,
  ar: AR_COMMON_CASE_EXTRAS,
};
