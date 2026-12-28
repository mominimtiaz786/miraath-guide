import { AppLocale } from '../i18n/config/locale.types';

/**
 * Long-form page content written once per locale. English is required and is the
 * source of truth; a locale without its own entry falls back to English, and
 * scripts/check-translations.mjs reports it as missing.
 */
export type ByLocale<T> = { readonly en: T } & Partial<Record<Exclude<AppLocale, 'en'>, T>>;

export function pickLocale<T>(content: ByLocale<T>, locale: AppLocale): T {
  return content[locale] ?? content.en;
}
