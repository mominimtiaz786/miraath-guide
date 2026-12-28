import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LocaleUrlService } from '../../../i18n/locale-url.service';
import { isPathReleased } from '../../../data/release/release';

interface Segment {
  text: string;
  href?: string;
  internal?: boolean;
}

const LINK_PATTERN = /\[([^\]]+)\]\(([^)\s]+)\)/g;

/**
 * Renders long-form body text: paragraphs split on blank lines, with inline
 * `[label](/path)` or `[label](https://...)` links. Internal links go through
 * the router (localized); external ones open in a new tab. A link to a page
 * that is not released yet is shown as plain text.
 */
@Component({
  selector: 'app-rich-text',
  standalone: true,
  imports: [RouterLink],
  // Whitespace-only text nodes are dropped at compile time; every visible
  // string is an interpolation, so the formatting below adds no spaces.
  template: `
    @if (inline()) {
      @for (segment of inlineSegments(); track $index) {
        @if (segment.href && segment.internal) {
          <a [routerLink]="segment.href" [attr.class]="linkClass() || null">{{ segment.text }}</a>
        } @else if (segment.href) {
          <a [href]="segment.href" target="_blank" rel="noopener" [attr.class]="linkClass() || null">{{ segment.text }}</a>
        } @else {
          <ng-container>{{ segment.text }}</ng-container>
        }
      }
    } @else {
    @for (paragraph of paragraphs(); track $index) {
      <p>
        @for (segment of paragraph; track $index) {
          @if (segment.href && segment.internal) {
            <a [routerLink]="segment.href" [attr.class]="linkClass() || null">{{ segment.text }}</a>
          } @else if (segment.href) {
            <a [href]="segment.href" target="_blank" rel="noopener" [attr.class]="linkClass() || null">{{ segment.text }}</a>
          } @else {
            <ng-container>{{ segment.text }}</ng-container>
          }
        }
      </p>
    }
    }
  `,
  styles: `
    :host {
      display: block;
    }
    :host(.inline) {
      display: inline;
    }
    p {
      margin: 0;
      color: var(--color-text-secondary);
      font-size: var(--fs-body);
    }
    p + p {
      margin-top: var(--space-3);
    }
    a {
      color: var(--color-primary);
      font-weight: 600;
    }
  `,
  host: { '[class.inline]': 'inline()' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RichTextComponent {
  private readonly localeUrl = inject(LocaleUrlService);
  readonly body = input<string>('');
  /** Renders one run of text with links and no paragraph, inside the parent's own element. */
  readonly inline = input<boolean>(false);
  /** Optional class for every link, to match the surrounding page's link style. */
  readonly linkClass = input<string>('');

  protected readonly inlineSegments = computed(() => this.segments(this.body().replace(/\s+/g, ' ').trim()));

  protected readonly paragraphs = computed(() =>
    this.body()
      .split(/\n\s*\n/)
      .map((paragraph) => paragraph.trim())
      .filter(Boolean)
      .map((paragraph) => this.segments(paragraph)),
  );

  private segments(paragraph: string): Segment[] {
    const segments: Segment[] = [];
    let last = 0;
    for (const match of paragraph.matchAll(LINK_PATTERN)) {
      if (match.index > last) {
        segments.push({ text: paragraph.slice(last, match.index) });
      }
      const href = match[2];
      const internal = href.startsWith('/');
      if (internal && !isPathReleased(href)) {
        segments.push({ text: match[1] });
        last = match.index + match[0].length;
        continue;
      }
      segments.push({ text: match[1], href: internal ? this.localeUrl.localize(href) : href, internal });
      last = match.index + match[0].length;
    }
    if (last < paragraph.length) {
      segments.push({ text: paragraph.slice(last) });
    }
    return segments;
  }
}

/** Strips `[label](url)` markup to plain text, for meta tags and schema. */
export function plainText(body: string): string {
  return body.replace(LINK_PATTERN, '$1');
}
