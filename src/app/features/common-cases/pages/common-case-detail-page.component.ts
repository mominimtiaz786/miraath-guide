import { DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, OnDestroy, computed, effect, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { FamilyTreeMiniComponent } from '../../../shared/components/family-tree-mini/family-tree-mini.component';
import { PrimaryButtonComponent } from '../../../shared/components/primary-button/primary-button.component';
import { AppIconComponent } from '../../../shared/icons/app-icon.component';
import { SeoService } from '../../../core/seo/seo.service';
import { CommonCaseRepository } from '../../../data/common-cases/common-case.repository';
import { GlossaryRepository } from '../../../data/glossary/glossary.repository';
import { LocaleUrlService } from '../../../i18n/locale-url.service';
import { TranslationService } from '../../../i18n/translation.service';
import { AuthorBylineComponent } from '../../../shared/components/author-byline/author-byline.component';
import { FaqListComponent } from '../../../shared/components/faq-list/faq-list.component';
import { RichTextComponent } from '../../../shared/components/rich-text/rich-text.component';
import { BreadcrumbsComponent, Crumb } from '../../../shared/components/breadcrumbs/breadcrumbs.component';
import { QuickAnswerComponent } from '../../../shared/components/quick-answer/quick-answer.component';
import { StructuredDataService } from '../../../core/seo/structured-data.service';
import { COMMON_CASE_EXTRAS } from '../../../data/common-cases/common-cases.extras';
import { LessonRepository } from '../../../data/lessons/lesson.repository';
import { GUIDES } from '../../../data/guides/guides.data';
import { CONTENT_PUBLISHED_ON, articleSchema, faqSchema } from '../../../data/site/author.data';
import { getLocaleDefinition } from '../../../i18n/config/locale.config';

@Component({
  selector: 'app-common-case-detail-page',
  standalone: true,
  imports: [RouterLink, FamilyTreeMiniComponent, PrimaryButtonComponent, AppIconComponent, DecimalPipe, AuthorBylineComponent, FaqListComponent, RichTextComponent, BreadcrumbsComponent, QuickAnswerComponent],
  templateUrl: './common-case-detail-page.component.html',
  styleUrl: './common-case-detail-page.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CommonCaseDetailPageComponent implements OnDestroy {
  private readonly route = inject(ActivatedRoute);
  private readonly seo = inject(SeoService);
  private readonly commonCases = inject(CommonCaseRepository);
  private readonly glossary = inject(GlossaryRepository);
  private readonly lessons = inject(LessonRepository);
  private readonly structuredData = inject(StructuredDataService);
  protected readonly i18n = inject(TranslationService);
  protected readonly localeUrl = inject(LocaleUrlService);

  private readonly slug = toSignal(this.route.paramMap.pipe(map((params) => params.get('slug'))), {
    initialValue: null,
  });

  protected readonly case = computed(() => this.commonCases.findBySlug(this.slug()));
  protected readonly relatedConcepts = computed(() => this.case()?.relatedConcepts.map((concept) => this.glossary.labelFor(concept)) ?? []);

  protected readonly crumbs = computed<Crumb[]>(() => [
    { label: this.i18n.t('nav.home'), path: '/' },
    { label: this.i18n.t('nav.commonCases'), path: '/common-cases' },
    { label: this.case()?.title ?? '' },
  ]);
  protected readonly currentPath = computed(() => `/common-cases/${this.slug() ?? ''}`);

  /** The English-only depth (variations, FAQs) is shown on the English page only. */
  protected readonly extras = computed(() => {
    const current = this.case();
    return current && this.i18n.locale() === 'en' ? (COMMON_CASE_EXTRAS[current.id] ?? null) : null;
  });
  protected readonly relatedLessons = computed(
    () => this.extras()?.relatedLessons.map((slug) => this.lessons.findBySlug(slug)).filter((l) => l !== null) ?? [],
  );
  protected readonly relatedGuides = computed(
    () => this.extras()?.relatedGuides.map((slug) => GUIDES.find((g) => g.slug === slug)).filter((g) => g !== undefined) ?? [],
  );

  /** Each key share applied to the example estate, e.g. 1/8 of 2,400,000 = 300,000. */
  protected readonly shareAmounts = computed(() => {
    const current = this.case();
    if (!current) {
      return [];
    }
    return current.keyShares.map((share) => {
      const match = share.value.match(/^(\d+)\/(\d+)$/);
      const amount = match ? Math.round((current.exampleEstate * Number(match[1])) / Number(match[2])) : null;
      return { ...share, amount };
    });
  });

  constructor() {
    effect(() => {
      const current = this.case();
      const englishExtras = this.extras();
      const title = current
        ? (englishExtras?.metaTitle ?? `${current.title} | Miraath Guide`)
        : this.i18n.t('commonCasesPage.notFound');
      const description = current
        ? (englishExtras?.metaDescription ?? current.summary)
        : this.i18n.t('commonCasesPage.notFound');
      const path = `/common-cases/${this.slug() ?? ''}`;
      this.seo.update({
        title,
        description,
        canonicalPath: path,
        robots: current ? undefined : 'noindex, follow',
        ogType: current ? 'article' : undefined,
      });
      if (!current) {
        this.structuredData.remove('case-article');
        this.structuredData.remove('case-faq');
        return;
      }
      const locale = this.i18n.locale();
      this.structuredData.set(
        'case-article',
        articleSchema({
          headline: current.title,
          description,
          path: this.localeUrl.localize(path, locale),
          datePublished: CONTENT_PUBLISHED_ON.commonCases,
          inLanguage: getLocaleDefinition(locale).htmlLang,
        }),
      );
      const extras = this.extras();
      if (extras) {
        this.structuredData.set('case-faq', faqSchema(extras.faqs));
      } else {
        this.structuredData.remove('case-faq');
      }
    });
  }

  ngOnDestroy(): void {
    this.structuredData.remove('case-article');
    this.structuredData.remove('case-faq');
  }
}
