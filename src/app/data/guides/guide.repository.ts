import { Injectable, computed, inject } from '@angular/core';
import { AppLocale } from '../../i18n/config/locale.types';
import { LocaleService } from '../../i18n/locale.service';
import { GUIDES } from './guides.data';
import { Guide } from './guide.model';
import { UR_GUIDES } from './guides.ur';
import { HI_GUIDES } from './guides.hi';
import { FR_GUIDES } from './guides.fr';
import { AR_GUIDES } from './guides.ar';


/**
 * Released guides in each locale. Every list is built from the date-filtered
 * GUIDES, so a translated guide appears on the same day as the English one.
 */
const GUIDES_BY_LOCALE = {
  en: GUIDES,
  ur: UR_GUIDES,
  hi: HI_GUIDES,
  fr: FR_GUIDES,
  ar: AR_GUIDES,
} satisfies Record<AppLocale, readonly Guide[]>;

@Injectable({ providedIn: 'root' })
export class GuideRepository {
  private readonly locale = inject(LocaleService);
  readonly guides = computed(() => GUIDES_BY_LOCALE[this.locale.locale()]);

  findBySlug(slug: string | null): Guide | null {
    return this.guides().find((guide) => guide.slug === slug) ?? null;
  }
}
