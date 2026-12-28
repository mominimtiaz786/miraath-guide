/**
 * Long-form content for the starter kit page (/inheritance-guide). English is the source;
 * translations live in starter-kit-content.<locale>.ts. The PDF itself is English only.
 * Page numbers and example titles follow the PDF, version 1.0 (2 November 2026). Update both together.
 */

export const STARTER_KIT_CONTENTS: { part: string; pages: string; covers: string }[] = [
  { part: 'First steps after a death', pages: '3–5', covers: 'Scope, the first practical steps and the order in which an estate is established' },
  { part: 'What belongs to the estate', pages: '6–8', covers: 'Ownership, debts, unpaid mahr and the one-third limit on a wasiyyah' },
  { part: 'Who should be included', pages: '9–12', covers: 'Listing relatives, seven common mistakes, key terms and using the calculator' },
  { part: 'Seven worked examples', pages: '13–19', covers: 'Fully stated families with exact fractions and PKR amounts, including Awl and Radd' },
  { part: 'Property and special cases', pages: '20–23', covers: 'Four routes for a family house, rent and businesses, several deaths, missing facts and gifts' },
  { part: 'Preparing in Pakistan', pages: '24', covers: 'Why a share calculation is not a title transfer, and the official route to ask a lawyer about' },
  { part: 'The family meeting', pages: '25', covers: 'A 45-minute agenda and a seven-day plan to get organized' },
  { part: 'Nine worksheets', pages: '26–34', covers: 'Case snapshot, relatives register, assets, debts, net estate and review notes' },
  { part: 'Sources', pages: '35–36', covers: "Qur'anic and hadith foundations and further reading" },
];

export const STARTER_KIT_STAGES: { stage: string; detail: string }[] = [
  { stage: 'Ownership and prior rights', detail: "Separate what the deceased actually owned from what belongs to others, such as a spouse's jewellery or a partner's share." },
  { stage: 'Funeral expenses', detail: 'Pay reasonable preparation and burial costs. Gatherings and donations are not automatically estate costs.' },
  { stage: 'Debts and obligations', detail: "Pay verified debts, including a wife's unpaid mahr where it is due." },
  { stage: 'A valid wasiyyah', detail: 'Carry out a bequest of up to one-third of what remains, to someone who is not an heir.' },
  { stage: 'Inheritance shares', detail: 'Divide the net estate among the heirs, then complete the legal transfer.' },
];

/** The seven worked examples in the PDF; `caseSlug` links the matching common case page where one exists. */
export const STARTER_KIT_EXAMPLES: { title: string; point: string; caseSlug?: string; caseLabel?: string }[] = [
  { title: 'Wife, son and daughter', point: 'How the remainder passes to children, with a son taking twice a daughter’s share.', caseSlug: 'wife-son-daughter', caseLabel: 'Wife, son and daughter case' },
  { title: 'Wife, parents and children', point: "How living parents reduce what is left for the children." },
  { title: 'Daughter and both parents', point: 'How the father can take a fixed share and the remainder.', caseSlug: 'parents-one-daughter', caseLabel: 'Parents and one daughter case' },
  { title: 'Wife and both parents', point: 'One of the two special spouse-and-parents cases (Umariyyatayn).', caseSlug: 'wife-and-both-parents', caseLabel: 'Umariyyatayn case' },
  { title: 'When fixed shares exceed 100%', point: 'How Awl reduces every share in proportion.', caseSlug: 'awl-example', caseLabel: 'Awl worked example' },
  { title: 'When something is left over', point: 'How Radd returns the remainder to blood relatives.', caseSlug: 'radd-example', caseLabel: 'Radd worked example' },
  { title: 'A co-owned family house', point: "Why the shares apply only to the deceased's part of the house." },
];

export interface StarterKitContent {
  contentsHeading: string;
  contentsIntro: string;
  contentsCaption: string;
  /** Part, Pages, What it covers. */
  contentsHeaders: string[];
  contents: typeof STARTER_KIT_CONTENTS;
  stagesHeading: string;
  stagesIntro: string;
  stages: typeof STARTER_KIT_STAGES;
  stagesAfter: string;
  examplesHeading: string;
  examplesIntro: string;
  examples: typeof STARTER_KIT_EXAMPLES;
  audienceHeading: string;
  audienceBody: string;
}

export const STARTER_KIT_CONTENT_EN: StarterKitContent = {
  contentsHeading: "What's inside the Islamic inheritance guide PDF",
  contentsIntro:
    "The guide is a 36-page A4 workbook in plain English. Read pages 3 to 5 first, fill in the case snapshot on page 26, then go straight to the part that matches your situation. You don't need to learn every rule before you start gathering the right facts.",
  contentsCaption: 'Contents of the Family Inheritance Starter Kit',
  contentsHeaders: ['Part', 'Pages', 'What it covers'],
  contents: STARTER_KIT_CONTENTS,
  stagesHeading: 'How to divide inheritance in Islam: the five stages in the guide',
  stagesIntro:
    'Shares are worked out only after the estate itself is clear. The guide follows this order, which is the order Hanafi scholars apply to every estate:',
  stages: STARTER_KIT_STAGES,
  stagesAfter:
    'If the debts may be larger than the assets, or the ownership of a property is disputed, the guide tells you to stop and get advice before anything is distributed.',
  examplesHeading: 'The seven worked examples',
  examplesIntro:
    'Each example states the family, the net estate in PKR and every share as a fraction and an amount, so you can check the arithmetic yourself.',
  examples: STARTER_KIT_EXAMPLES,
  audienceHeading: 'Who the guide is for',
  audienceBody:
    'Families who have just lost someone and need to know what to do first, heirs who want to understand their share before a family discussion, and anyone preparing questions for a scholar or a lawyer. It is especially useful when the estate includes a family house, land, rental income or a business, because pages 20 to 23 explain the options for dividing them fairly.',
};
