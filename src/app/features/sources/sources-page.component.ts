import { ChangeDetectionStrategy, Component, OnDestroy, computed, effect, inject } from '@angular/core';
import { PageHeroComponent } from '../../shared/components/page-hero/page-hero.component';
import { QuranReferenceCardComponent } from '../../shared/components/quran-reference-card/quran-reference-card.component';
import { AuthorBylineComponent } from '../../shared/components/author-byline/author-byline.component';
import { StructuredDataService } from '../../core/seo/structured-data.service';
import { SourceRepository } from '../../data/sources/source.repository';
import { CONTENT_PUBLISHED_ON, articleSchema, faqSchema } from '../../data/site/author.data';
import { FaqListComponent } from '../../shared/components/faq-list/faq-list.component';
import { RichTextComponent } from '../../shared/components/rich-text/rich-text.component';
import { TranslationService } from '../../i18n/translation.service';
import { EN_SEO } from '../../i18n/seo/en.seo';
import { pickLocale } from '../../data/localized-content';
import { ReferenceEntry } from '../../data/site/sources-page-content';
import { SOURCES_PAGE_CONTENT } from '../../data/site/sources-page-content.locales';

@Component({
  selector: 'app-sources-page',
  standalone: true,
  imports: [PageHeroComponent, QuranReferenceCardComponent, AuthorBylineComponent, FaqListComponent, RichTextComponent],
  templateUrl: './sources-page.component.html',
  styleUrl: '../misc/misc-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SourcesPageComponent implements OnDestroy {
  private readonly structuredData = inject(StructuredDataService);
  private readonly sourceRepository = inject(SourceRepository);
  private readonly i18n = inject(TranslationService);

  protected readonly content = computed(() => pickLocale(SOURCES_PAGE_CONTENT, this.i18n.locale()));
  protected readonly quranSources = computed(() =>
    ['quran-4-11', 'quran-4-12', 'quran-4-176'].map((id) => this.sourceRepository.references()[id]),
  );

  constructor() {
    // Article and FAQ schema describe the indexed English page only; reruns once the locale resolves.
    effect(() => {
      if (this.i18n.locale() !== 'en') {
        this.structuredData.remove('sources-article');
        this.structuredData.remove('sources-faq');
        return;
      }
      const content = this.content();
      this.structuredData.set(
        'sources-article',
        articleSchema({
          headline: content.articleHeadline,
          description: EN_SEO.sources.description,
          path: '/sources',
          datePublished: CONTENT_PUBLISHED_ON.guides,
        }),
      );
      this.structuredData.set('sources-faq', faqSchema(content.faqs));
    });
  }

  protected detail(entry: ReferenceEntry): string {
    return entry.detailSourceId ? (this.sourceRepository.findById(entry.detailSourceId)?.translation ?? '') : (entry.detail ?? '');
  }

  protected readWithTafsir(label: string): string {
    return this.content().readWithTafsir.replace('{{label}}', label);
  }

  ngOnDestroy(): void {
    this.structuredData.remove('sources-article');
    this.structuredData.remove('sources-faq');
  }
}
