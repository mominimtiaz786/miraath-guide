import { ChangeDetectionStrategy, Component, OnDestroy, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageHeroComponent } from '../../shared/components/page-hero/page-hero.component';
import { QuranReferenceCardComponent } from '../../shared/components/quran-reference-card/quran-reference-card.component';
import { AuthorBylineComponent } from '../../shared/components/author-byline/author-byline.component';
import { SeoService } from '../../core/seo/seo.service';
import { StructuredDataService } from '../../core/seo/structured-data.service';
import { SOURCE_REFERENCES } from '../../data/sources/sources.data';
import { CONTENT_PUBLISHED_ON, Faq, articleSchema, faqSchema } from '../../data/site/author.data';
import { FaqListComponent } from '../../shared/components/faq-list/faq-list.component';
import { LocaleUrlService } from '../../i18n/locale-url.service';

interface ReferenceEntry {
  title: string;
  detail: string;
  usedFor: string;
  url?: string;
}

@Component({
  selector: 'app-sources-page',
  standalone: true,
  imports: [PageHeroComponent, QuranReferenceCardComponent, AuthorBylineComponent, RouterLink, FaqListComponent],
  templateUrl: './sources-page.component.html',
  styleUrl: '../misc/misc-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SourcesPageComponent implements OnDestroy {
  protected readonly localeUrl = inject(LocaleUrlService);
  private readonly structuredData = inject(StructuredDataService);

  protected readonly quranSources = ['quran-4-11', 'quran-4-12', 'quran-4-176'].map((id) => SOURCE_REFERENCES[id]);

  protected readonly otherVerses: ReferenceEntry[] = [
    {
      title: "Qur'an 4:7",
      url: 'https://quran.com/4/7',
      detail: 'For men is a share of what parents and close relatives leave, and for women is a share of what parents and close relatives leave, whether it is little or much: an obligatory share.',
      usedFor: 'The principle that women inherit as a right, which is why the calculator never treats a daughter, wife, mother or sister as optional.',
    },
    {
      title: "Qur'an 4:8",
      url: 'https://quran.com/4/8',
      detail: 'When relatives, orphans and the needy are present at the division, give them something from it and speak to them kindly.',
      usedFor: 'A reminder that the heirs may voluntarily give something to relatives who do not inherit. It does not change anyone\'s fixed share.',
    },
    {
      title: "Qur'an 4:13-14",
      url: 'https://quran.com/4/13-14',
      detail: 'The verses that close the inheritance passage, calling the shares the limits set by Allah.',
      usedFor: 'Why the fixed shares cannot be changed by family agreement or by a will.',
    },
    {
      title: "Qur'an 33:4-5",
      url: 'https://quran.com/33/4-5',
      detail: 'Adopted children are to be called by the names of their biological fathers.',
      usedFor: 'Why an adopted child is not an heir. A person may still leave an adopted child up to one-third of the estate by bequest.',
    },
  ];

  /** Quick reference: which verse or hadith sets each share. Keep in step with HOME_SHARE_TABLE. */
  protected readonly shareSources: { heir: string; share: string; source: string }[] = [
    { heir: 'Sons and daughters together', share: 'Remainder, a son taking twice a daughter', source: "Qur'an 4:11" },
    { heir: 'Daughter with no son', share: '1/2 alone, 2/3 for two or more', source: "Qur'an 4:11" },
    { heir: 'Father', share: '1/6 with a son; 1/6 plus the remainder with only daughters; the remainder with no child', source: "Qur'an 4:11 and Bukhari 6732" },
    { heir: 'Mother', share: '1/6 with a child or two or more siblings; otherwise 1/3 (of the remainder, with a spouse and the father)', source: "Qur'an 4:11" },
    { heir: 'Husband', share: '1/2, or 1/4 with a child', source: "Qur'an 4:12" },
    { heir: 'Wife or wives', share: '1/4, or 1/8 with a child', source: "Qur'an 4:12" },
    { heir: 'Maternal half-siblings', share: '1/6 for one, 1/3 shared equally by two or more', source: "Qur'an 4:12" },
    { heir: 'Full or paternal sisters', share: '1/2 alone, 2/3 for two or more', source: "Qur'an 4:176" },
    { heir: 'Brothers and sisters together', share: 'Remainder, a brother taking twice a sister', source: "Qur'an 4:176" },
    { heir: 'Nearest male relative (asabah)', share: 'Whatever remains after the fixed shares', source: 'Bukhari 6732' },
    { heir: 'Grandmother', share: '1/6', source: 'Abu Dawud, report of al-Mughirah' },
    { heir: 'Bequest (wasiyyah)', share: 'Up to 1/3, not to an heir', source: "Bukhari (Sa'd ibn Abi Waqqas); Abu Dawud and Tirmidhi" },
  ];

  protected readonly faqs: Faq[] = [
    {
      question: 'Which surah of the Quran is about inheritance?',
      answer:
        "Surah An-Nisa (chapter 4). Verses 11, 12 and 176 set the shares, and verses 7, 8, 13 and 14 set the principles: women inherit in their own right, and the shares are limits set by Allah.",
    },
    {
      question: 'How many verses about inheritance are in the Quran?',
      answer:
        'Three verses set almost every share: An-Nisa 4:11, 4:12 and 4:176. A few more verses, such as 4:7, 4:8 and 4:13-14, give the principles behind them. The remaining details come from the hadith.',
    },
    {
      question: 'What does the Quran say about a son and a daughter inheriting?',
      answer:
        "Qur'an 4:11 says a son receives the share of two daughters. With no son, one daughter receives half, and two or more daughters share two-thirds.",
    },
  ];

  protected readonly hadith: ReferenceEntry[] = [
    {
      title: 'Sahih al-Bukhari 6732',
      url: 'https://sunnah.com/bukhari:6732',
      detail: SOURCE_REFERENCES['bukhari-6732'].translation,
      usedFor: 'The residuary (asabah) order: after the fixed shares, the remainder goes to the nearest male relative through the male line.',
    },
    {
      title: "Sahih al-Bukhari, Book of Wills: the hadith of Sa'd ibn Abi Waqqas",
      detail: "The Prophet (peace be upon him) allowed Sa'd to bequeath one-third of his wealth and said that one-third is a lot.",
      usedFor: 'The one-third ceiling on a bequest (wasiyyah), applied before the Faraid shares.',
    },
    {
      title: 'Sunan Abi Dawud and Jami\' al-Tirmidhi, Book of Wills: "No bequest for an heir"',
      detail: 'A bequest may not be made to someone who already inherits a fixed or residuary share.',
      usedFor: 'Why a will cannot increase an heir\'s share. In the Hanafi school such a bequest only takes effect if the other adult heirs consent after the death.',
    },
    {
      title: 'Sahih al-Bukhari and Sahih Muslim: "A Muslim does not inherit from a disbeliever, nor a disbeliever from a Muslim"',
      detail: 'Difference of religion prevents inheritance in both directions.',
      usedFor: 'One of the impediments (mawani) to inheritance. The calculator assumes every heir you enter is eligible and does not test impediments.',
    },
    {
      title: "Sunan Abi Dawud, Book of Inheritance: the report of al-Mughirah ibn Shu'bah",
      detail: 'Abu Bakr gave the grandmother one-sixth after al-Mughirah and Muhammad ibn Maslamah testified that the Prophet (peace be upon him) had done so.',
      usedFor: "The grandmother's 1/6, shared between eligible grandmothers.",
    },
  ];

  protected readonly classicalWorks: ReferenceEntry[] = [
    {
      title: 'Al-Sirajiyyah (al-Faraid al-Sirajiyyah), Siraj al-Din al-Sajawandi',
      detail: 'The standard Hanafi textbook of inheritance, taught in madrasas across South Asia and the Arab world for centuries.',
      usedFor: 'The order of heirs, the blocking (hajb) rules, Awl, Radd and the case structure the calculator follows.',
    },
    {
      title: 'Al-Sharifiyyah, al-Sayyid al-Sharif al-Jurjani',
      detail: 'The classical commentary on al-Sirajiyyah.',
      usedFor: 'Explanations of the harder cases, including Umariyyatayn and the sisters who become residuary with daughters.',
    },
    {
      title: "Radd al-Muhtar 'ala al-Durr al-Mukhtar (Hashiyat Ibn 'Abidin), Book of Inheritance",
      detail: "The most relied-upon late Hanafi reference work, by Ibn 'Abidin al-Shami.",
      usedFor: 'The positions the Hanafi school gives fatwa on, such as the paternal grandfather excluding all siblings.',
    },
  ];

  constructor() {
    const seo = inject(SeoService);
    const description =
      "The Quran's inheritance verses (An-Nisa 4:11, 4:12, 4:176) with Arabic and translation, a share-by-verse table, and the key hadith behind Faraid.";
    seo.update({
      title: 'Inheritance Verses in the Quran (4:11, 4:12, 4:176) and Hadith',
      description,
      canonicalPath: '/sources',
      englishOnly: true,
    });
    this.structuredData.set(
      'sources-article',
      articleSchema({
        headline: 'Inheritance verses in the Quran and hadith',
        description,
        path: '/sources',
        datePublished: CONTENT_PUBLISHED_ON.guides,
      }),
    );
    this.structuredData.set('sources-faq', faqSchema(this.faqs));
  }

  ngOnDestroy(): void {
    this.structuredData.remove('sources-article');
    this.structuredData.remove('sources-faq');
  }
}
