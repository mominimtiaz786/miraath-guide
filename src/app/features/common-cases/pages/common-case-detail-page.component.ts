import { DecimalPipe } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  OnDestroy,
  computed,
  effect,
  inject,
} from '@angular/core';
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
import {
  BreadcrumbsComponent,
  Crumb,
} from '../../../shared/components/breadcrumbs/breadcrumbs.component';
import { QuickAnswerComponent } from '../../../shared/components/quick-answer/quick-answer.component';
import { StructuredDataService } from '../../../core/seo/structured-data.service';
import { COMMON_CASE_EXTRAS_BY_LOCALE } from '../../../data/common-cases/common-cases.extras.locales';
import { pickLocale } from '../../../data/localized-content';
import { LessonRepository } from '../../../data/lessons/lesson.repository';
import { GuideRepository } from '../../../data/guides/guide.repository';
import {
  CONTENT_PUBLISHED_ON,
  articleSchema,
  faqSchema,
} from '../../../data/site/author.data';
import { getLocaleDefinition } from '../../../i18n/config/locale.config';
import { CaseDiagramComponent } from '../../../shared/components/case-diagram/case-diagram.component';
import {
  CASE_DIAGRAMS,
  CaseDiagrams,
} from '../../../data/diagrams/case-diagrams';
import {
  diagramsAfter,
  paragraphsOf,
} from '../../../data/diagrams/case-diagram.model';

@Component({
  selector: 'app-common-case-detail-page',
  standalone: true,
  imports: [
    RouterLink,
    FamilyTreeMiniComponent,
    PrimaryButtonComponent,
    AppIconComponent,
    DecimalPipe,
    AuthorBylineComponent,
    FaqListComponent,
    RichTextComponent,
    BreadcrumbsComponent,
    QuickAnswerComponent,
    CaseDiagramComponent,
  ],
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
  private readonly guides = inject(GuideRepository);
  private readonly structuredData = inject(StructuredDataService);
  protected readonly i18n = inject(TranslationService);
  protected readonly localeUrl = inject(LocaleUrlService);

  private readonly slug = toSignal(
    this.route.paramMap.pipe(map((params) => params.get('slug'))),
    {
      initialValue: null,
    },
  );

  protected readonly case = computed(() =>
    this.commonCases.findBySlug(this.slug()),
  );
  protected readonly relatedConcepts = computed(
    () =>
      this.case()?.relatedConcepts.map((concept) =>
        this.glossary.labelFor(concept),
      ) ?? [],
  );

  protected readonly crumbs = computed<Crumb[]>(() => [
    { label: this.i18n.t('nav.home'), path: '/' },
    { label: this.i18n.t('nav.commonCases'), path: '/common-cases' },
    { label: this.case()?.title ?? '' },
  ]);
  protected readonly currentPath = computed(
    () => `/common-cases/${this.slug() ?? ''}`,
  );

  /** The long-form depth (quick answer, variations, FAQs) in the page's locale. */
  /** Family-tree diagrams: the main case, and the worked paragraphs in the extra sections. */
  protected readonly diagrams = computed<CaseDiagrams | null>(
    () => CASE_DIAGRAMS[this.slug() ?? ''] ?? null,
  );
  protected readonly paragraphsOf = paragraphsOf;
  protected readonly diagramsAfter = diagramsAfter;

  protected readonly extras = computed(() => {
    const current = this.case();
    const locale = this.i18n.locale();
    return current
      ? (pickLocale(COMMON_CASE_EXTRAS_BY_LOCALE, locale)[current.id] ?? null)
      : null;
  });
  protected readonly relatedLessons = computed(
    () =>
      this.extras()
        ?.relatedLessons.map((slug) => this.lessons.findBySlug(slug))
        .filter((l) => l !== null) ?? [],
  );
  protected readonly relatedGuides = computed(
    () =>
      this.extras()
        ?.relatedGuides.map((slug) => this.guides.findBySlug(slug))
        .filter((g) => g !== null) ?? [],
  );

  /** Each key share applied to the example estate, e.g. 1/8 of 2,400,000 = 300,000. */
  protected readonly shareAmounts = computed(() => {
    const current = this.case();
    if (!current) {
      return [];
    }
    return current.keyShares.map((share) => {
      const match = share.value.match(/^(\d+)\/(\d+)$/);
      const amount = match
        ? Math.round(
            (current.exampleEstate * Number(match[1])) / Number(match[2]),
          )
        : null;
      return { ...share, amount };
    });
  });

  constructor() {
    effect(() => {
      const current = this.case();
      const extras = this.extras();
      const title = current
        ? (extras?.metaTitle ?? `${current.title} | Miraath Guide`)
        : this.i18n.t('commonCasesPage.notFound');
      const description = current
        ? (extras?.metaDescription ?? current.summary)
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
      // Article schema describes the indexed English page only; translated pages are noindex.
      if (locale === 'en') {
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
      } else {
        this.structuredData.remove('case-article');
      }
      // FAQ schema describes the indexed English page only.
      if (extras && locale === 'en') {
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
