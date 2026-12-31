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
import { AppIconComponent } from '../../../shared/icons/app-icon.component';
import { PrimaryButtonComponent } from '../../../shared/components/primary-button/primary-button.component';
import { SeoService } from '../../../core/seo/seo.service';
import { getLessonSeoData } from '../../../data/lessons/lesson-seo.util';
import { LessonRepository } from '../../../data/lessons/lesson.repository';
import { GlossaryRepository } from '../../../data/glossary/glossary.repository';
import { LocaleUrlService } from '../../../i18n/locale-url.service';
import { TranslationService } from '../../../i18n/translation.service';
import { AuthorBylineComponent } from '../../../shared/components/author-byline/author-byline.component';
import { FaqListComponent } from '../../../shared/components/faq-list/faq-list.component';
import { SourceReferenceComponent } from '../../../shared/components/source-reference/source-reference.component';
import { RichTextComponent } from '../../../shared/components/rich-text/rich-text.component';
import {
  BreadcrumbsComponent,
  Crumb,
} from '../../../shared/components/breadcrumbs/breadcrumbs.component';
import { QuickAnswerComponent } from '../../../shared/components/quick-answer/quick-answer.component';
import { StructuredDataService } from '../../../core/seo/structured-data.service';
import { CommonCaseRepository } from '../../../data/common-cases/common-case.repository';
import {
  CONTENT_PUBLISHED_ON,
  articleSchema,
  faqSchema,
} from '../../../data/site/author.data';
import { getLocaleDefinition } from '../../../i18n/config/locale.config';
import { CaseDiagramComponent } from '../../../shared/components/case-diagram/case-diagram.component';
import { LESSON_DIAGRAMS } from '../../../data/diagrams/lesson-diagrams';
import { CaseDiagram } from '../../../data/diagrams/case-diagram.model';

@Component({
  selector: 'app-lesson-detail-page',
  standalone: true,
  imports: [
    RouterLink,
    AppIconComponent,
    PrimaryButtonComponent,
    AuthorBylineComponent,
    FaqListComponent,
    SourceReferenceComponent,
    RichTextComponent,
    BreadcrumbsComponent,
    QuickAnswerComponent,
    CaseDiagramComponent,
  ],
  templateUrl: './lesson-detail-page.component.html',
  styleUrl: './lesson-detail-page.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LessonDetailPageComponent implements OnDestroy {
  private readonly route = inject(ActivatedRoute);
  private readonly seo = inject(SeoService);
  private readonly lessons = inject(LessonRepository);
  private readonly glossary = inject(GlossaryRepository);
  private readonly cases = inject(CommonCaseRepository);
  private readonly structuredData = inject(StructuredDataService);
  protected readonly i18n = inject(TranslationService);
  protected readonly localeUrl = inject(LocaleUrlService);

  private readonly slug = toSignal(
    this.route.paramMap.pipe(map((params) => params.get('slug'))),
    {
      initialValue: null,
    },
  );

  protected readonly lesson = computed(() =>
    this.lessons.findBySlug(this.slug()),
  );
  protected readonly relatedTerms = computed(
    () =>
      this.lesson()?.relatedGlossaryTerms.map((term) =>
        this.glossary.labelFor(term),
      ) ?? [],
  );

  protected readonly crumbs = computed<Crumb[]>(() => [
    { label: this.i18n.t('nav.home'), path: '/' },
    { label: this.i18n.t('nav.learn'), path: '/learn' },
    { label: this.lesson()?.title ?? '' },
  ]);
  protected readonly currentPath = computed(
    () => `/learn/${this.slug() ?? ''}`,
  );
  protected readonly faqs = computed(() => this.lesson()?.faqs ?? []);
  /** Family-tree diagrams for this lesson's worked examples, by section index. */
  protected readonly diagrams = computed(
    () => LESSON_DIAGRAMS[this.slug() ?? ''] ?? {},
  );

  /** Same paragraph split as RichTextComponent, so a diagram can follow its own example. */
  protected paragraphsOf(body: string): string[] {
    return body
      .split(/\n\s*\n/)
      .map((p) => p.trim())
      .filter(Boolean);
  }

  /** Diagrams after paragraph `index`; any whose paragraph a translation lacks go after the last one. */
  protected diagramsAfter(
    section: Record<number, CaseDiagram[]>,
    index: number,
    count: number,
  ): CaseDiagram[] {
    const own = section[index] ?? [];
    if (index !== count - 1) return own;
    const overflow = Object.entries(section)
      .filter(([key]) => Number(key) >= count)
      .flatMap(([, diagrams]) => diagrams);
    return [...own, ...overflow];
  }
  protected readonly relatedCases = computed(
    () =>
      this.lesson()
        ?.relatedCases?.map((slug) => this.cases.findBySlug(slug))
        .filter((c) => c !== null) ?? [],
  );

  protected readonly nextLesson = computed(() => {
    const current = this.lesson();
    if (!current) {
      return null;
    }
    return (
      this.lessons.lessons().find((l) => l.number === current.number + 1) ??
      null
    );
  });

  constructor() {
    effect(() => {
      const current = this.lesson();
      const path = `/learn/${this.slug() ?? ''}`;
      const seoData = getLessonSeoData(current, this.slug());
      this.seo.update({ ...seoData, canonicalPath: path });
      if (!current) {
        this.structuredData.remove('lesson-article');
        this.structuredData.remove('lesson-faq');
        return;
      }
      const locale = this.i18n.locale();
      // Article schema describes the indexed English page only; translated pages are noindex.
      if (locale === 'en') {
        this.structuredData.set(
          'lesson-article',
          articleSchema({
            headline: current.title,
            description: seoData.description,
            path: this.localeUrl.localize(path, locale),
            datePublished: CONTENT_PUBLISHED_ON.lessons,
            inLanguage: getLocaleDefinition(locale).htmlLang,
            about: current.relatedGlossaryTerms,
          }),
        );
      } else {
        this.structuredData.remove('lesson-article');
      }
      // FAQ schema describes the indexed English page only.
      const faqs = this.faqs();
      if (faqs.length > 0 && locale === 'en') {
        this.structuredData.set('lesson-faq', faqSchema(faqs));
      } else {
        this.structuredData.remove('lesson-faq');
      }
    });
  }

  ngOnDestroy(): void {
    this.structuredData.remove('lesson-article');
    this.structuredData.remove('lesson-faq');
  }
}
