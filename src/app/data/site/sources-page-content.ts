import { Faq } from './author.data';

/**
 * Long-form content for /sources. English is the source; translations live in
 * sources-page-content.<locale>.ts. Verse text and verse translations are not
 * here: they come from data/sources (quran-text.ts and sources.<locale>.ts).
 */
export interface ReferenceEntry {
  title: string;
  /** Plain text. Left out when `detailSourceId` names a source reference whose translation is shown instead. */
  detail?: string;
  detailSourceId?: string;
  usedFor: string;
  url?: string;
}

export interface SourcesPageContent {
  eyebrow: string;
  heading: string;
  body: string;
  quranHeading: string;
  quranBody: string;
  shareTableCaption: string;
  /** Heir, Share, Source. */
  shareTableHeaders: string[];
  shareSources: { heir: string; share: string; source: string }[];
  versesHeading: string;
  versesBody: string;
  usedForLabel: string;
  /** "{label}" is replaced by the verse reference. */
  readWithTafsir: string;
  otherVersesHeading: string;
  otherVerses: ReferenceEntry[];
  hadithHeading: string;
  hadithBody: string;
  hadith: ReferenceEntry[];
  classicalHeading: string;
  classicalBody: string;
  classicalWorks: ReferenceEntry[];
  faqHeading: string;
  faqs: Faq[];
  appliedHeading: string;
  /** May hold [label](/path) links. */
  appliedBody: string;
  reportBody: string;
  articleHeadline: string;
}

export const SOURCES_PAGE_CONTENT_EN: SourcesPageContent = {
  eyebrow: 'SOURCES',
  heading: 'Inheritance verses in the Quran and hadith',
  body: "Every share Miraath Guide calculates rests on a Qur'anic verse, a hadith, or the documented position of the Hanafi school. This page lists them and explains what each one is used for.",
  quranHeading: 'What the Quran says about inheritance',
  quranBody:
    'The Quran sets the inheritance shares in three verses of Surah An-Nisa: 4:11 for children and parents, 4:12 for husbands, wives and maternal siblings, and 4:176 for brothers and sisters when there is no child or father. It calls these shares an obligation from Allah (4:11) and the limits He has set (4:13), and it gives women a share in their own right (4:7).',
  shareTableCaption: 'Which verse or hadith sets each share',
  shareTableHeaders: ['Heir', 'Share', 'Source'],
  /** Quick reference: which verse or hadith sets each share. Keep in step with HOME_SHARE_TABLE. */
  shareSources: [
    { heir: 'Sons and daughters together', share: 'Remainder, a son taking twice a daughter', source: "Qur'an 4:11" },
    { heir: 'Daughter with no son', share: '1/2 alone, 2/3 for two or more', source: "Qur'an 4:11" },
    { heir: 'Father', share: '1/6 with a son; 1/6 plus the remainder with only daughters; the remainder with no child', source: "Qur'an 4:11 and Bukhari 6732" },
    { heir: 'Mother', share: '1/6 with a child or two or more siblings; otherwise 1/3 (of the remainder, with a spouse and the father)', source: "Qur'an 4:11; Umariyyatayn: Umar's ruling" },
    { heir: 'Husband', share: '1/2, or 1/4 with a child', source: "Qur'an 4:12" },
    { heir: 'Wife or wives', share: '1/4, or 1/8 with a child', source: "Qur'an 4:12" },
    { heir: 'Maternal half-siblings', share: '1/6 for one, 1/3 shared equally by two or more', source: "Qur'an 4:12" },
    { heir: 'Full or paternal sisters', share: '1/2 alone, 2/3 for two or more', source: "Qur'an 4:176" },
    { heir: 'Brothers and sisters together', share: 'Remainder, a brother taking twice a sister', source: "Qur'an 4:176" },
    { heir: 'Nearest male relative (asabah)', share: 'Whatever remains after the fixed shares', source: 'Bukhari 6732' },
    { heir: 'Grandmother', share: '1/6', source: "Abu Dawud 2894 and Tirmidhi 2101, report of al-Mughirah; consensus" },
    { heir: 'Bequest (wasiyyah)', share: 'Up to 1/3, not to an heir', source: "Bukhari (Sa'd ibn Abi Waqqas); Abu Dawud and Tirmidhi" },
  ],
  versesHeading: 'The three inheritance verses',
  versesBody:
    'Almost every fixed share in Faraid comes from three verses of Surah An-Nisa. Verse 11 covers children and parents, verse 12 covers spouses and maternal siblings, and verse 176 covers full and paternal half-siblings when the deceased leaves no child and no father.',
  usedForLabel: 'Used for:',
  readWithTafsir: 'Read {{label}} with translation and tafsir',
  otherVersesHeading: 'Other verses the rules depend on',
  otherVerses: [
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
  ],
  hadithHeading: 'Hadith about inheritance in Islam',
  hadithBody:
    "The Sunnah fills in what the verses leave open: who takes the remainder, the limit on bequests, and the grandmother's share.",
  hadith: [
    {
      title: 'Sahih al-Bukhari 6732',
      url: 'https://sunnah.com/bukhari:6732',
      // The hadith text itself comes from the locale's source references.
      detailSourceId: 'bukhari-6732',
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
      title: "Sunan Abi Dawud 2894 and Jami' al-Tirmidhi 2101, Book of Inheritance: the report of al-Mughirah ibn Shu'bah",
      detail: 'Abu Bakr gave the grandmother one-sixth after al-Mughirah and Muhammad ibn Maslamah testified that the Prophet (peace be upon him) had done so.',
      usedFor: "The grandmother's 1/6, shared between eligible grandmothers. Scholars discuss the chain of the Abu Dawud narration; the ruling itself is agreed on by consensus.",
    },
  ],
  classicalHeading: 'Classical Hanafi works',
  classicalBody:
    'Where the schools of Islamic law differ, Miraath Guide follows the Hanafi position as it is set out in the classical inheritance literature. These are the standard works for anyone who wants to check a rule at its source.',
  classicalWorks: [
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
  ],
  faqHeading: 'Questions about the inheritance verses',
  faqs: [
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
  ],
  appliedHeading: 'How the sources are applied',
  appliedBody:
    'Each rule in the calculator was written from these sources and then tested against classical worked examples such as Umariyyatayn and the Minbariyya case. The full rule set, including the cases the calculator does not handle, is described on the [methodology page](/methodology).',
  reportBody:
    'If you find a rule that does not match these sources, please [report it](/contact). Corrections are checked and published on the site.',
  articleHeadline: 'Inheritance verses in the Quran and hadith',
};
