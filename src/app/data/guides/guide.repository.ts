import { Injectable, computed, inject } from '@angular/core';
import { AppLocale } from '../../i18n/config/locale.types';
import { LocaleService } from '../../i18n/locale.service';
import { GUIDES } from './guides.data';
import { Guide } from './guide.model';

/**
 * Released guides in each locale. Every list is built from the date-filtered
 * GUIDES, so a translated guide appears on the same day as the English one.
 */
const GUIDES_BY_LOCALE: { en: readonly Guide[] } & Partial<Record<AppLocale, readonly Guide[]>> = {
  en: GUIDES,
};

@Injectable({ providedIn: 'root' })
export class GuideRepository {
  private readonly locale = inject(LocaleService);
  readonly guides = computed(() => GUIDES_BY_LOCALE[this.locale.locale()] ?? GUIDES);

  findBySlug(slug: string | null): Guide | null {
    return this.guides().find((guide) => guide.slug === slug) ?? null;
  }
}
