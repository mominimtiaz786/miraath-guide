import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AUTHOR, CONTENT_REVIEWED_ON, formatContentDate } from '../../../data/site/author.data';
import { LocaleUrlService } from '../../../i18n/locale-url.service';
import { TranslationService } from '../../../i18n/translation.service';

@Component({
  selector: 'app-author-byline',
  standalone: true,
  imports: [RouterLink],
  template: `
    <p class="byline">
      <img class="avatar" [src]="author.avatar" alt="" width="28" height="28" loading="lazy" decoding="async" />
      <span>{{ i18n.t('byline.writtenBy') }} <a [routerLink]="localeUrl.localize('/about')" fragment="author">{{ i18n.t('byline.authorName') }}</a></span>
      <span class="dot" aria-hidden="true">·</span>
      <span>{{ i18n.t('byline.reviewed') }} <time [attr.datetime]="reviewedOn()">{{ reviewedLabel() }}</time></span>
      <span class="dot" aria-hidden="true">·</span>
      <span>{{ i18n.t('byline.method') }}</span>
      <span class="dot" aria-hidden="true">·</span>
      <a [routerLink]="localeUrl.localize('/sources')">{{ i18n.t('byline.sources') }}</a>
    </p>
  `,
  styles: `
    .byline {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: var(--space-1) var(--space-2);
      margin: 0;
      color: var(--color-text-secondary);
      font-size: var(--fs-helper);
    }
    a {
      color: var(--color-primary);
      font-weight: 600;
      text-decoration: none;
    }
    a:hover {
      text-decoration: underline;
    }
    .dot {
      opacity: 0.6;
    }
    .avatar {
      width: 28px;
      height: 28px;
      border-radius: 50%;
      object-fit: cover;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AuthorBylineComponent {
  protected readonly i18n = inject(TranslationService);
  protected readonly localeUrl = inject(LocaleUrlService);
  protected readonly author = AUTHOR;
  readonly reviewedOn = input<string>(CONTENT_REVIEWED_ON);
  protected readonly reviewedLabel = computed(() => formatContentDate(this.reviewedOn(), this.i18n.value<string[]>('byline.months')));
}
