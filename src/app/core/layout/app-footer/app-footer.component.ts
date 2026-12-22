import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LocaleUrlService } from '../../../i18n/locale-url.service';
import { TranslationService } from '../../../i18n/translation.service';
import { AppIconComponent } from '../../../shared/icons/app-icon.component';
import { AUTHOR } from '../../../data/site/author.data';
import { NISA_4_11_OPENING } from '../../../data/sources/quran-text';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink, AppIconComponent],
  templateUrl: './app-footer.component.html',
  styleUrl: './app-footer.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppFooterComponent {
  /** Qur'an 4:11 in Arabic, exact text from quran-text.ts. */
  protected readonly quranOpening = NISA_4_11_OPENING;
  protected readonly i18n = inject(TranslationService);
  protected readonly localeUrl = inject(LocaleUrlService);
  protected readonly year = new Date().getFullYear();
  protected readonly author = AUTHOR;
}
