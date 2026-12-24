import { ByLocale } from '../localized-content';
import { COMMON_CASE_EXTRAS, CommonCaseExtras } from './common-cases.extras';

/** The long-form part of every case page (quick answer, sections, FAQs) in every locale. */
export const COMMON_CASE_EXTRAS_BY_LOCALE: ByLocale<Record<string, CommonCaseExtras>> = {
  en: COMMON_CASE_EXTRAS,
};
