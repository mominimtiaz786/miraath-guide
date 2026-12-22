import { ChangeDetectionStrategy, Component, OnDestroy, computed, effect, inject } from '@angular/core';
import { PageHeroComponent } from '../../shared/components/page-hero/page-hero.component';
import { GlossaryTermCardComponent } from '../../shared/components/glossary-term-card/glossary-term-card.component';
import { GlossaryRepository } from '../../data/glossary/glossary.repository';
import { GLOSSARY_CATEGORIES } from '../../data/glossary/glossary-term.model';
import { TranslationService } from '../../i18n/translation.service';
import { StructuredDataService } from '../../core/seo/structured-data.service';
import { SITE_URL } from '../../core/seo/seo.constants';

const SCHEMA_ID = 'glossary-terms';

@Component({
  selector: 'app-glossary-page',
  standalone: true,
  imports: [PageHeroComponent, GlossaryTermCardComponent],
  templateUrl: './glossary-page.component.html',
  styleUrl: './glossary-page.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GlossaryPageComponent implements OnDestroy {
  protected readonly i18n = inject(TranslationService);
  private readonly glossary = inject(GlossaryRepository);
  private readonly structuredData = inject(StructuredDataService);
  protected readonly terms = this.glossary.terms;

  /** Terms grouped by section, in the order of GLOSSARY_CATEGORIES. */
  protected readonly groups = computed(() =>
    GLOSSARY_CATEGORIES.map((category) => ({ category, terms: this.terms().filter((term) => term.category === category) })).filter(
      (group) => group.terms.length > 0,
    ),
  );

  constructor() {
    // DefinedTermSet for the indexed English page only; reruns once the locale resolves.
    effect(() => {
      if (this.i18n.locale() !== 'en') {
        this.structuredData.remove(SCHEMA_ID);
        return;
      }
      const url = `${SITE_URL}/glossary`;
      this.structuredData.set(SCHEMA_ID, {
        '@context': 'https://schema.org',
        '@type': 'DefinedTermSet',
        '@id': `${url}#terms`,
        name: 'Faraid glossary: Islamic inheritance terms',
        url,
        hasDefinedTerm: this.terms().map((term) => ({
          '@type': 'DefinedTerm',
          name: term.term,
          ...(term.arabic ? { alternateName: term.arabic } : {}),
          description: term.definition,
          url: `${url}#${term.id}`,
          inDefinedTermSet: `${url}#terms`,
        })),
      });
    });
  }

  ngOnDestroy(): void {
    this.structuredData.remove(SCHEMA_ID);
  }
}
