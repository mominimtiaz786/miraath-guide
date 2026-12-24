import { ChangeDetectionStrategy, Component, OnDestroy, computed, effect, inject } from '@angular/core';
import { StructuredDataService } from '../../core/seo/structured-data.service';
import { SITE_URL } from '../../core/seo/seo.constants';
import { SectionHeadingComponent } from '../../shared/components/section-heading/section-heading.component';
import { IconFeatureCardComponent } from '../../shared/components/icon-feature-card/icon-feature-card.component';
import { ProcessStepComponent } from '../../shared/components/process-step/process-step.component';
import { QuranReferenceCardComponent } from '../../shared/components/quran-reference-card/quran-reference-card.component';
import { PrimaryButtonComponent } from '../../shared/components/primary-button/primary-button.component';
import { SecondaryButtonComponent } from '../../shared/components/secondary-button/secondary-button.component';
import { FamilyTreeMiniComponent } from '../../shared/components/family-tree-mini/family-tree-mini.component';
import { CalculationChartComponent } from '../../shared/components/calculation-chart/calculation-chart.component';
import { IslamicPatternComponent } from '../../shared/components/islamic-pattern/islamic-pattern.component';
import { LessonCardComponent } from '../../shared/components/lesson-card/lesson-card.component';
import { AppIconComponent } from '../../shared/icons/app-icon.component';
import { RouterLink } from '@angular/router';
import { Fraction } from '../../shared/utils/fraction';
import { CommonCaseRepository } from '../../data/common-cases/common-case.repository';
import { LessonRepository } from '../../data/lessons/lesson.repository';
import { LocaleUrlService } from '../../i18n/locale-url.service';
import { TranslationService } from '../../i18n/translation.service';
import { FaqListComponent } from '../../shared/components/faq-list/faq-list.component';
import { GuideRepository } from '../../data/guides/guide.repository';
import { HOME_CONTENT } from '../../data/site/home-content.locales';
import { pickLocale } from '../../data/localized-content';
import { RichTextComponent } from '../../shared/components/rich-text/rich-text.component';
import { AuthorBylineComponent } from '../../shared/components/author-byline/author-byline.component';
import { ORGANIZATION_ID, faqSchema, organizationSchema } from '../../data/site/author.data';
import { NISA_4_11_OPENING } from '../../data/sources/quran-text';
import { isPathReleased } from '../../data/release/release';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [
    RouterLink,
    SectionHeadingComponent,
    IconFeatureCardComponent,
    ProcessStepComponent,
    QuranReferenceCardComponent,
    PrimaryButtonComponent,
    SecondaryButtonComponent,
    FamilyTreeMiniComponent,
    CalculationChartComponent,
    IslamicPatternComponent,
    LessonCardComponent,
    AppIconComponent,
    FaqListComponent,
    AuthorBylineComponent,
    RichTextComponent,
  ],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomePageComponent implements OnDestroy {
  /** Qur'an 4:11 in Arabic, exact text from quran-text.ts. */
  protected readonly quranOpening = NISA_4_11_OPENING;
  /** Links to scheduled pages are shown only once the page is released. */
  protected readonly released = isPathReleased;
  private readonly structuredData = inject(StructuredDataService);
  private readonly commonCases = inject(CommonCaseRepository);
  private readonly lessons = inject(LessonRepository);
  protected readonly i18n = inject(TranslationService);
  protected readonly localeUrl = inject(LocaleUrlService);

  constructor() {
    // Runs again once the locale resolves on NavigationEnd, so language-specific schema matches the page.
    effect(() => {
      this.structuredData.set('website', {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'Miraath Guide',
        url: `${SITE_URL}${this.localeUrl.localize('/')}`,
        description: this.i18n.t('home.body'),
        inLanguage: this.i18n.locale(),
        publisher: { '@id': ORGANIZATION_ID },
      });
      this.structuredData.set('organization', { '@context': 'https://schema.org', ...organizationSchema() });
      if (this.isEnglish()) {
        this.structuredData.set('home-faq', faqSchema(this.content().faqs));
      } else {
        this.structuredData.remove('home-faq');
      }
      this.structuredData.set('app', {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: 'Miraath Guide',
        url: `${SITE_URL}${this.localeUrl.localize('/')}`,
        applicationCategory: 'EducationalApplication',
        operatingSystem: 'Any',
        description: this.i18n.t('home.body'),
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
      });
    });
  }

  ngOnDestroy(): void {
    this.structuredData.remove('website');
    this.structuredData.remove('app');
    this.structuredData.remove('organization');
    this.structuredData.remove('home-faq');
  }

  /** The long-form overview and FAQs are written in English only. */
  protected readonly isEnglish = () => this.i18n.locale() === 'en';
  protected readonly content = computed(() => pickLocale(HOME_CONTENT, this.i18n.locale()));
  protected readonly guides = inject(GuideRepository).guides;

  // Matches the "Wife, one son and one daughter" common case exactly (1/8 + 7/12 + 7/24 = 1).
  protected readonly previewChart = computed(() => [
    { label: this.i18n.t('heir.wife.singular') + ' (1/8)', fraction: Fraction.of(1, 8) },
    { label: this.i18n.t('heir.son.singular') + ' (7/12)', fraction: Fraction.of(7, 12) },
    { label: this.i18n.t('heir.daughter.singular') + ' (7/24)', fraction: Fraction.of(7, 24) },
  ]);

  protected readonly scenarioCases = () =>
    ['wife-son-daughter', 'wife-and-both-parents', 'two-daughters-with-parents', 'siblings-in-kalalah']
      .map((slug) => this.commonCases.findBySlug(slug))
      .filter((commonCase) => commonCase !== null);

  protected readonly featuredLessons = () => this.lessons.lessons().slice(0, 4);
  protected readonly homeChips = () => this.i18n.value<string[]>('home.chips');
  protected readonly homeFeatures = () => this.i18n.value<string[][]>('home.features');
  protected readonly homeSteps = () => this.i18n.value<string[][]>('home.steps');
  protected readonly homeConcepts = () => this.i18n.value<string[][]>('home.concepts');
  protected readonly trustItems = () => this.i18n.value<string[][]>('home.trustItems');
}
