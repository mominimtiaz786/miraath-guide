import { ChangeDetectionStrategy, Component, OnDestroy, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { StructuredDataService } from '../../../core/seo/structured-data.service';
import { SITE_URL } from '../../../core/seo/seo.constants';
import { LocaleUrlService } from '../../../i18n/locale-url.service';
import { TranslationService } from '../../../i18n/translation.service';

export interface Crumb {
  label: string;
  /** Unlocalized path, e.g. '/learn'. Omit for the current page. */
  path?: string;
}

/** Visible breadcrumb trail plus matching BreadcrumbList structured data. */
@Component({
  selector: 'app-breadcrumbs',
  standalone: true,
  imports: [RouterLink],
  template: `
    <nav class="breadcrumbs" [attr.aria-label]="i18n.t('common.breadcrumb')">
      <ol>
        @for (crumb of items(); track $index; let lastItem = $last) {
          <li>
            @if (crumb.path && !lastItem) {
              <a [routerLink]="localeUrl.localize(crumb.path)">{{ crumb.label }}</a>
            } @else {
              <span aria-current="page">{{ crumb.label }}</span>
            }
          </li>
        }
      </ol>
    </nav>
  `,
  styles: `
    ol {
      list-style: none;
      margin: 0;
      padding: 0;
      display: flex;
      flex-wrap: wrap;
      gap: var(--space-1);
      font-size: var(--fs-helper);
      color: var(--color-text-secondary);
    }
    li + li::before {
      content: '/';
      margin-inline-end: var(--space-1);
      opacity: 0.6;
    }
    a {
      color: var(--color-primary);
      font-weight: 600;
      text-decoration: none;
    }
    a:hover {
      text-decoration: underline;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BreadcrumbsComponent implements OnDestroy {
  protected readonly i18n = inject(TranslationService);
  protected readonly localeUrl = inject(LocaleUrlService);
  private readonly structuredData = inject(StructuredDataService);
  readonly items = input.required<Crumb[]>();
  /** Unlocalized path of the current page, used as the last item's URL in schema. */
  readonly currentPath = input.required<string>();

  constructor() {
    effect(() => {
      const crumbs = this.items();
      this.structuredData.set('breadcrumbs', {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: crumbs.map((crumb, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: crumb.label,
          item: `${SITE_URL}${this.localeUrl.localize(crumb.path ?? this.currentPath())}`,
        })),
      });
    });
  }

  ngOnDestroy(): void {
    this.structuredData.remove('breadcrumbs');
  }
}
