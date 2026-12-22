/**
 * English-only long-form content for the starter kit page (/inheritance-guide).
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
