import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AppIconComponent } from '../../shared/icons/app-icon.component';
import { PageHeroComponent } from '../../shared/components/page-hero/page-hero.component';
import { GuideRepository } from '../../data/guides/guide.repository';
import { TranslationService } from '../../i18n/translation.service';
import { RichTextComponent } from '../../shared/components/rich-text/rich-text.component';
import { LocaleUrlService } from '../../i18n/locale-url.service';
import { isPathReleased } from '../../data/release/release';

@Component({
  selector: 'app-guides-list-page',
  standalone: true,
  imports: [RouterLink, AppIconComponent, PageHeroComponent, RichTextComponent],
  template: `
    <app-page-hero
      [eyebrow]="i18n.t('guidesPage.eyebrow')"
      [heading]="i18n.t('guidesPage.heading')"
      [body]="i18n.t('guidesPage.body')"
    ></app-page-hero>
    <div class="detail">
      <section class="guide-section">
        <h2>{{ i18n.t('guidesPage.introHeading') }}</h2>
        <p>{{ i18n.t('guidesPage.introWomen') }}</p>
        <p><app-rich-text [inline]="true" [body]="i18n.t('guidesPage.introGuides')" /></p>
        @if (released('/learn/foundations-of-inheritance')) {
        <p><app-rich-text [inline]="true" [body]="i18n.t('guidesPage.introLessons')" /></p>
        }
        @if (released('/common-cases')) {
        <p><app-rich-text [inline]="true" [body]="i18n.t('guidesPage.introCases')" /></p>
        }
      </section>
      <ul class="guide-list">
        @for (guide of guides(); track guide.slug) {
          <li>
            <a class="guide-card" [routerLink]="localeUrl.localize('/guides/' + guide.slug)">
              <h2>{{ guide.title }}</h2>
              <p>{{ guide.summary }}</p>
              <span class="read-more">{{ i18n.t('guidesPage.readGuide') }} <app-icon name="ArrowRight" [size]="16" /></span>
            </a>
          </li>
        }
      </ul>
    </div>
  `,
  styleUrl: './guides.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GuidesListPageComponent {
  protected readonly released = isPathReleased;
  protected readonly localeUrl = inject(LocaleUrlService);
  protected readonly i18n = inject(TranslationService);
  protected readonly guides = inject(GuideRepository).guides;

}
