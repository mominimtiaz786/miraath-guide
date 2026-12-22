/**
 * English-only long-form content for /methodology. Describes what the engine actually does:
 * keep it in step with src/app/features/calculator/engine (blocking, fixed shares, Awl, Radd)
 * and with GOLDEN_FIXTURES in golden-fixtures.data.ts.
 */

/** Worked formula example: husband, mother and two full sisters (golden fixture "Awl to 8"). */
export const METHODOLOGY_FORMULA_EXAMPLE: { heir: string; quranicShare: string; parts: string; final: string; amount: string }[] = [
  { heir: 'Husband', quranicShare: '1/2', parts: '3 of 6', final: '3/8', amount: 'PKR 900,000' },
  { heir: 'Mother', quranicShare: '1/6', parts: '1 of 6', final: '1/8', amount: 'PKR 300,000' },
  { heir: 'Two full sisters together', quranicShare: '2/3', parts: '4 of 6', final: '4/8', amount: 'PKR 1,200,000' },
];

/** Points where the Sunni schools differ, and the Hanafi position the calculator applies. */
export const METHODOLOGY_POSITIONS: { question: string; applied: string; otherViews: string }[] = [
  {
    question: 'Paternal grandfather with brothers and sisters',
    applied: 'The grandfather blocks the siblings, as the father would (the view of Imam Abu Hanifa).',
    otherViews: 'The Shafi\'i, Maliki and Hanbali schools, and Abu Yusuf and Muhammad, let the siblings share with him.',
  },
  {
    question: 'Mushtaraka: husband, mother, maternal siblings and a full brother',
    applied: 'The fixed shares use up the estate, so the full brother receives nothing.',
    otherViews: 'The Shafi\'i and Maliki schools let the full brother share the maternal siblings\' third.',
  },
  {
    question: 'Umariyyatayn: a spouse with both parents and no children',
    applied: 'The mother receives one-third of what remains after the spouse, not one-third of the whole.',
    otherViews: 'Ibn Abbas gave the mother one-third of the whole estate. All four Sunni schools follow the view applied here.',
  },
  {
    question: 'Fixed shares that add up to more than the estate',
    applied: 'Awl: the base number is raised so every fixed share is reduced in the same proportion.',
    otherViews: 'All four Sunni schools apply Awl. Ibn Abbas did not.',
  },
  {
    question: 'A surplus with no residuary heir',
    applied: 'Radd: the surplus goes back to the blood relatives with fixed shares, in proportion to their shares, never to the spouse.',
    otherViews:
      'If a spouse is the only heir, the calculator shows the surplus as unassigned. Hanafi scholars then look to more distant relatives (dhawu al-arham), so ask a scholar about that case.',
  },
];

/** The classical cases the engine is tested against (GOLDEN_FIXTURES), in plain English. */
export const METHODOLOGY_TEST_CASES: string[] = [
  'Wife, two sons, a daughter, father and mother',
  'Minbariyya: wife, two daughters, father and mother (Awl to 27)',
  'Umariyyatayn: wife, father and mother',
  'Umariyyatayn: husband, father and mother',
  'Umariyyatayn with a blocked brother',
  "Two blocked brothers still reduce the mother's share to 1/6",
  'Awl to 8: husband, mother and two full sisters',
  'Awl to 7: husband and two full sisters',
  'Radd never increases the spouse: wife and one daughter',
  'Radd among blood relatives: mother and one daughter',
  "A son's daughter completes two-thirds with a daughter",
  'A sister becomes residuary with a daughter and blocks a half-brother',
  'A full sister alone does not block a half-brother',
  'Kalalah: husband, a maternal sibling and a full brother',
  'Mushtaraka (Hanafi): husband, mother, two maternal siblings and a full brother',
  'The paternal grandfather blocks full brothers (Hanafi)',
  'A full nephew blocks half-nephews',
  'A half-nephew inherits alongside a daughter',
  'A full uncle blocks half-uncles',
  'A husband with no other relatives',
];

export const METHODOLOGY_NOT_COVERED: string[] = [
  'Distant relatives (dhawu al-arham), such as a daughter\'s children or maternal uncles, when no closer heir exists',
  'An unborn child, a missing person, or relatives who died together with no known order of death',
  'A second death before the estate is divided (munasakha): work out each death separately',
  'Debts, funeral costs and bequests: deduct them first and enter the net estate',
  'Shia (Jafari) inheritance rules',
];
