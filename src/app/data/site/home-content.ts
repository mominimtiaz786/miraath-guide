import { Faq } from './author.data';

/**
 * Long-form homepage overview. English is the source; each locale has its own
 * copy with the same shape in home-content.<locale>.ts (see home-content.locales.ts).
 * Body strings may hold [label](/path) links, rendered by app-rich-text.
 */
export interface HomeOverview {
  heading: string;
  intro: string;
  paidHeading: string;
  paidSteps: string[];
  paidAfter: string;
  sharesHeading: string;
  sharesBody: string;
  shareTableCaption: string;
  /** Heir, Share, When. */
  shareTableHeaders: string[];
  adjustHeading: string;
  adjustBody: string;
  exampleHeading: string;
  exampleBody: string;
  exampleCaption: string;
  /** Heir, Share, Percentage, PKR amount, GBP amount. */
  exampleHeaders: string[];
  exampleAfter: string;
  /** Shown after exampleAfter once the wife-son-daughter case is released. */
  exampleCaseLink: string;
  howToHeading: string;
  howToBody: string;
  coversHeading: string;
  coversBody: string;
  scholarHeading: string;
  scholarBody: string;
  guidesHeading: string;
}

export interface HomeContent {
  overview: HomeOverview;
  shareTable: { heir: string; share: string; when: string }[];
  workedExample: { heir: string; fraction: string; percent: string; pkr: string; gbp: string }[];
  faqs: Faq[];
}

export const HOME_OVERVIEW: HomeOverview = {
  heading: 'How inheritance is divided in Islam',
  intro:
    "Islamic inheritance (Faraid) divides what a Muslim leaves behind according to shares fixed in the Qur'an, in Surah An-Nisa [verses 11 and 12](https://quran.com/4/11-12) and [verse 176](https://quran.com/4/176), and explained in the Sunnah. Spouses, parents and daughters receive fixed fractions such as 1/8, 1/6 or 1/2. What is left goes to the nearest male relative, usually a son, and each daughter receives half of what each son receives.",
  paidHeading: 'What is paid before the estate is divided',
  paidSteps: [
    'The cost of the funeral and burial, at a moderate level.',
    "Every debt, including a wife's unpaid mahr, loans and unpaid bills.",
    'Any bequest (wasiyyah) the deceased made, up to one-third of what remains. A bequest to an heir, or anything above one-third, stands only if the other adult heirs agree after the death.',
  ],
  paidAfter:
    'Only the amount left after these three steps is inherited. Enter that net figure in the calculator, or leave it out to see fractions and percentages only.',
  sharesHeading: 'Who receives a fixed share and who takes the rest',
  sharesBody:
    "Close relatives such as the spouse, parents and daughters receive fixed fractions. What is left goes to the nearest male relative through the father's line, usually a son, with each daughter receiving half of each son's share. Nearer relatives block more distant ones: a son, for example, excludes the deceased's brothers and sisters, and a father excludes the grandfather.",
  shareTableCaption: 'The main shares in Islamic inheritance (Hanafi)',
  shareTableHeaders: ['Heir', 'Share', 'When'],
  adjustHeading: "When the fractions don't add up",
  adjustBody:
    'Because each share is set independently, they sometimes add up to more than the whole estate. Then every fixed share is reduced in proportion, a rule called [Awl](/learn/awl). When they add up to less and no residuary heir exists, the surplus is returned to the blood relatives, a rule called [Radd](/learn/radd). The calculator applies both automatically and shows the working.',
  exampleHeading: 'Worked example: a husband leaves a wife, a son and a daughter',
  exampleBody:
    "The wife receives 1/8 because her husband left children. The remaining 7/8 goes to the children, with the son taking two parts for each part the daughter takes. That makes the son's share 7/12 and the daughter's 7/24. The fractions add up to exactly the whole estate.",
  exampleCaption: 'Shares of a net estate of PKR 12,000,000 (or £240,000)',
  exampleHeaders: ['Heir', 'Share', 'Percentage', 'PKR 12,000,000', '£240,000'],
  exampleAfter:
    "If the husband's mother were also alive, she would take 1/6 and the children would share what is left after the wife and mother.",
  exampleCaseLink: 'The [wife, son and daughter case](/common-cases/wife-son-daughter) walks through the steps.',
  howToHeading: 'How to use the calculator',
  howToBody:
    "Enter the gender of the deceased, then answer yes or no and give counts for the surviving relatives. The questions adapt as you go: if you say the father is alive, you won't be asked about the grandfather or siblings, because he blocks them. Add the net estate value if you want amounts as well as fractions. At the end you see each heir's fraction, percentage and amount, who is blocked and why, and the Qur'anic or hadith basis for every share. You can download the result as a PDF.",
  coversHeading: 'What this Sharia inheritance calculator covers',
  coversBody:
    'The calculator follows the Hanafi school, which most Muslims in Pakistan, India, Bangladesh, Turkey and Central Asia follow. Most results are the same in all four Sunni schools; they differ in a few cases, such as a grandfather alongside brothers and sisters. Shia (Jafari) rules differ more widely and are not covered. It handles spouses (including up to four wives), children and grandchildren through sons, parents and grandparents, full, paternal and maternal siblings, nephews, uncles and cousins, and applies blocking, Awl and Radd automatically.',
  scholarHeading: 'Cases to take to a scholar',
  scholarBody:
    "An unborn child, a missing heir, relatives who died together with no clear order of death, a disputed marriage or divorce, or heirs of a different religion all need a scholar's ruling. Use the calculator to understand the shares, then confirm any real division with a qualified scholar.",
  guidesHeading: 'Guides to common questions',
};

export const HOME_SHARE_TABLE: { heir: string; share: string; when: string }[] = [
  { heir: 'Husband', share: '1/2 or 1/4', when: '1/4 if the wife left a child or a son\'s child' },
  { heir: 'Wife (or wives together)', share: '1/4 or 1/8', when: "1/8 if the husband left a child or a son's child; co-wives share one portion" },
  { heir: 'Son', share: 'Remainder', when: 'Takes what is left after the fixed shares, twice the share of each daughter' },
  { heir: 'Daughter', share: '1/2, 2/3 or remainder', when: '1/2 alone, 2/3 shared by two or more, or half a son\'s share when there is a son' },
  { heir: 'Mother', share: '1/6 or 1/3', when: '1/6 if there is a child or two or more siblings; 1/3 of the remainder with a spouse and the father' },
  { heir: 'Father', share: '1/6, 1/6 + remainder, or remainder', when: 'Depends on whether a son, only daughters, or no children survive' },
  { heir: 'Grandmother', share: '1/6', when: 'Only if the mother has died; two grandmothers share it' },
  { heir: 'Full sister', share: '1/2, 2/3 or remainder', when: 'Only if there is no son, father or paternal grandfather' },
  { heir: 'Maternal half-siblings', share: '1/6 or 1/3', when: 'Only if there is no child, father or grandfather; men and women share equally' },
];

/**
 * Worked example for the homepage: a husband dies leaving a wife, one son and one daughter.
 * Wife 1/8; the remaining 7/8 goes to the children 2:1, so son 7/12 and daughter 7/24 (sum = 1).
 * Amounts: PKR 12,000,000 and GBP 240,000, both divisible by 24.
 */
export const HOME_WORKED_EXAMPLE: { heir: string; fraction: string; percent: string; pkr: string; gbp: string }[] = [
  { heir: 'Wife', fraction: '1/8', percent: '12.5%', pkr: 'PKR 1,500,000', gbp: '£30,000' },
  { heir: 'Son', fraction: '7/12', percent: '58.33%', pkr: 'PKR 7,000,000', gbp: '£140,000' },
  { heir: 'Daughter', fraction: '7/24', percent: '29.17%', pkr: 'PKR 3,500,000', gbp: '£70,000' },
];

export const HOME_FAQS: Faq[] = [
  {
    question: 'How is inheritance divided in Islam?',
    answer:
      "First the funeral costs, debts and any bequest of up to one-third are paid. The rest is divided among the heirs: spouses, parents, daughters and some others receive fixed fractions set in the Qur'an, and what remains goes to the nearest male relative, usually a son. Sons receive twice the share of daughters.",
  },
  {
    question: 'How do you calculate inheritance Islamically?',
    answer:
      "1. Pay the funeral costs, every debt and any bequest of up to one-third. 2. List the surviving relatives. 3. Remove anyone blocked by a nearer relative, such as brothers when there is a son. 4. Give the fixed shares to the spouse, parents, daughters and other fixed-share heirs. 5. Give what remains to the nearest male relative, usually a son, with each daughter taking half a son's share. If the fixed shares add up to more or less than the estate, Awl or Radd adjusts them.",
  },
  {
    question: 'What are the percentages of inheritance in Islam?',
    answer:
      "The Qur'an's fixed shares are 1/2 (50%), 1/4 (25%), 1/8 (12.5%), 2/3 (about 66.7%), 1/3 (about 33.3%) and 1/6 (about 16.7%). For example, a wife receives 12.5% if her husband left children and 25% if not, a husband 25% or 50%, one daughter alone 50%, and each parent at least 16.7% when there are children. Sons and other residuary heirs take whatever percentage is left.",
  },
  {
    question: "What is a wife's share in her husband's property after his death?",
    answer:
      "One-eighth if he left a child, and one-quarter if he did not. Two or more wives share that portion equally. Any unpaid mahr is a debt, so it is paid to her in full before the estate is divided, on top of her share.",
  },
  {
    question: "What is a husband's share in his wife's property?",
    answer: 'One-half if she left no child, and one-quarter if she did. Her mahr and anything she owned in her own name form part of her estate.',
  },
  {
    question: "What is a daughter's share in her father's property?",
    answer: 'One daughter alone takes half, two or more share two-thirds, and with a son each daughter takes half of what each son takes. Marriage or a dowry given at her wedding does not reduce her share.',
  },
  {
    question: 'Who inherits if the deceased had no children?',
    answer:
      "The spouse's share rises to 1/2 (husband) or 1/4 (wife), the mother takes 1/3 or 1/6, and the father takes the rest. If the father has also died, brothers and sisters inherit.",
  },
  {
    question: 'Do grandchildren inherit if their parent died first?',
    answer:
      "Under Hanafi rules, a son's children inherit only if the deceased left no son, and a daughter's children inherit only in rare cases where no closer heir exists. Pakistan's Muslim Family Laws Ordinance 1961 (section 4) gives orphaned grandchildren their parent's share; the calculator follows the classical Hanafi rule, so check with a lawyer for a legal claim in Pakistan. A grandparent can also leave them up to one-third by will.",
  },
  {
    question: 'Can I calculate the shares of a house, land or gold?',
    answer:
      'Yes. Enter its value as the estate. The shares are fractions, so they apply to any asset. The heirs can sell it and split the money, keep it jointly in those proportions, or agree that one heir buys out the others.',
  },
  {
    question: 'Is this Islamic inheritance calculator free?',
    answer: 'Yes. There is no sign-up and no payment. You can download each result as a PDF.',
  },
  {
    question: 'Does the calculator show amounts in pounds or dollars?',
    answer:
      'Amounts are shown in PKR for now. The fractions and percentages are the same in every currency, so you can apply them to an estate in pounds, dollars or any other currency.',
  },
  {
    question: 'Which school of Islamic law does the calculator follow?',
    answer:
      'The Hanafi school. Most results are the same in all four Sunni schools, but they differ in some cases, such as a grandfather with siblings. Shia (Jafari) inheritance rules differ more widely and are not covered.',
  },
  {
    question: 'Is my family information stored?',
    answer: 'No. The calculator runs in your browser, needs no account, and does not send your answers to a server.',
  },
];

export const HOME_CONTENT_EN: HomeContent = {
  overview: HOME_OVERVIEW,
  shareTable: HOME_SHARE_TABLE,
  workedExample: HOME_WORKED_EXAMPLE,
  faqs: HOME_FAQS,
};
