import { ChangeDetectionStrategy, Component, OnDestroy, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageHeroComponent } from '../../shared/components/page-hero/page-hero.component';
import { SeoService } from '../../core/seo/seo.service';
import { StructuredDataService } from '../../core/seo/structured-data.service';
import { SITE_URL } from '../../core/seo/seo.constants';
import { AUTHOR, organizationSchema } from '../../data/site/author.data';
import { LocaleUrlService } from '../../i18n/locale-url.service';

@Component({
  selector: 'app-contact-page',
  standalone: true,
  imports: [PageHeroComponent, RouterLink],
  templateUrl: './contact-page.component.html',
  styleUrl: '../misc/misc-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactPageComponent implements OnDestroy {
  protected readonly localeUrl = inject(LocaleUrlService);
  private readonly structuredData = inject(StructuredDataService);
  protected readonly author = AUTHOR;

  constructor() {
    inject(SeoService).update({
      title: 'Contact Miraath Guide',
      description:
        'Contact Miraath Guide by email or Instagram to report a calculation error, ask about a lesson, or offer scholarly review.',
      canonicalPath: '/contact',
      robots: 'noindex, follow',
      englishOnly: true,
    });
    this.structuredData.set('contact-page', {
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      url: `${SITE_URL}/contact`,
      about: organizationSchema(),
    });
  }

  ngOnDestroy(): void {
    this.structuredData.remove('contact-page');
  }
}
