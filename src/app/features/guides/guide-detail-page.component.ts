import { ChangeDetectionStrategy, Component, OnDestroy, computed, effect, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { PrimaryButtonComponent } from '../../shared/components/primary-button/primary-button.component';
import { AuthorBylineComponent } from '../../shared/components/author-byline/author-byline.component';
import { FaqListComponent } from '../../shared/components/faq-list/faq-list.component';
import { RichTextComponent } from '../../shared/components/rich-text/rich-text.component';
import { BreadcrumbsComponent, Crumb } from '../../shared/components/breadcrumbs/breadcrumbs.component';
import { QuickAnswerComponent } from '../../shared/components/quick-answer/quick-answer.component';
import { SeoService } from '../../core/seo/seo.service';
import { StructuredDataService } from '../../core/seo/structured-data.service';
import { GuideRepository } from '../../data/guides/guide.repository';
import { CommonCaseRepository } from '../../data/common-cases/common-case.repository';
import { LessonRepository } from '../../data/lessons/lesson.repository';
import { CONTENT_PUBLISHED_ON, articleSchema, faqSchema } from '../../data/site/author.data';
import { LocaleUrlService } from '../../i18n/locale-url.service';
import { TranslationService } from '../../i18n/translation.service';

@Component({
  selector: 'app-guide-detail-page',
  standalone: true,
  imports: [RouterLink, PrimaryButtonComponent, AuthorBylineComponent, FaqListComponent, RichTextComponent, BreadcrumbsComponent, QuickAnswerComponent],
  templateUrl: './guide-detail-page.component.html',
  styleUrl: './guides.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GuideDetailPageComponent implements OnDestroy {
  private readonly route = inject(ActivatedRoute);
  private readonly seo = inject(SeoService);
  private readonly structuredData = inject(StructuredDataService);
  private readonly cases = inject(CommonCaseRepository);
  private readonly lessons = inject(LessonRepository);
  private readonly guides = inject(GuideRepository);
  protected readonly i18n = inject(TranslationService);
  protected readonly localeUrl = inject(LocaleUrlService);

  private readonly slug = toSignal(this.route.paramMap.pipe(map((params) => params.get('slug'))), { initialValue: null });

  protected readonly guide = computed(() => this.guides.findBySlug(this.slug()));
  protected readonly crumbs = computed<Crumb[]>(() => [
    { label: this.i18n.t('nav.home'), path: '/' },
    { label: this.i18n.t('guidesPage.breadcrumb'), path: '/guides' },
    { label: this.guide()?.title ?? '' },
  ]);
  protected readonly currentPath = computed(() => `/guides/${this.slug() ?? ''}`);
  protected readonly relatedCases = computed(
    () => this.guide()?.relatedCases.map((slug) => this.cases.findBySlug(slug)).filter((c) => c !== null) ?? [],
  );
  protected readonly relatedLessons = computed(
    () => this.guide()?.relatedLessons.map((slug) => this.lessons.findBySlug(slug)).filter((l) => l !== null) ?? [],
  );

  constructor() {
    effect(() => {
      const guide = this.guide();
      const path = `/guides/${this.slug() ?? ''}`;
      if (!guide) {
        this.seo.apply({ seoKey: 'guideNotFound', canonicalPath: path, data: { englishOnly: true } });
        this.structuredData.remove('guide-article');
        this.structuredData.remove('guide-faq');
        return;
      }
      this.seo.update({
        title: guide.metaTitle,
        description: guide.metaDescription,
        canonicalPath: path,
        ogType: 'article',
        ogImage: '/favicon.png',
        englishOnly: true,
      });
      // Article and FAQ schema describe the indexed English page only.
      if (this.i18n.locale() !== 'en') {
        this.structuredData.remove('guide-article');
        this.structuredData.remove('guide-faq');
        return;
      }
      this.structuredData.set(
        'guide-article',
        articleSchema({
          headline: guide.title,
          description: guide.metaDescription,
          path,
          datePublished: CONTENT_PUBLISHED_ON.guides,
        }),
      );
      this.structuredData.set('guide-faq', faqSchema(guide.faqs));
    });
  }

  ngOnDestroy(): void {
    this.structuredData.remove('guide-article');
    this.structuredData.remove('guide-faq');
  }
}
