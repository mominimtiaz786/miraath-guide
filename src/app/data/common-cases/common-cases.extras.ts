import { Faq } from '../site/author.data';
import { CommonCaseDetailSection } from './common-case.model';

/**
 * English-only depth for each common case: the mistake people make, how the
 * answer changes when the family changes, and FAQs. Amounts use the case's own
 * example estate; every variation was checked by hand so the shares add up to
 * the whole estate.
 */
export interface CommonCaseExtras {
  /** English search title (keyword first). Falls back to "<case title> | Miraath Guide". */
  metaTitle?: string;
  /** English meta description. Falls back to the case summary. */
  metaDescription?: string;
  quickAnswer: string;
  sections: CommonCaseDetailSection[];
  faqs: Faq[];
  relatedLessons: string[];
  relatedGuides: string[];
}

export const COMMON_CASE_EXTRAS: Record<string, CommonCaseExtras> = {
  'wife-and-both-parents': {
    metaTitle: 'Umariyyatayn: Wife and Both Parents Inheritance in Islam',
    metaDescription:
      'The Umariyyatayn case explained: a wife or husband with both parents, why the mother takes 1/3 of the remainder, the usual mistake and worked amounts.',
    quickAnswer:
      "With a wife and both parents and no children, the wife takes 1/4, the mother takes 1/3 of what is left (1/4 of the estate), and the father takes the rest (1/2). This is the Umariyyatayn ruling.",
    sections: [
      {
        heading: 'Why the mother takes a third of the remainder',
        body:
          "Read literally, [Qur'an 4:11](https://quran.com/4/11) gives the mother 1/3 when there is no child. With a wife and both parents, that would leave the father 5/12 against the mother's 4/12. Umar ibn al-Khattab ruled that in this case, and in the matching case of a husband and both parents, the mother takes one-third of what is left after the spouse. That keeps the father's share at twice the mother's, the same ratio the verse sets when the parents inherit alone. The four Sunni schools follow this ruling; Ibn Abbas held the literal reading.",
      },
      {
        heading: 'How to recognise an Umariyyatayn case',
        body:
          "All four conditions must hold. A husband or wife survives. Both the father and the mother survive (the father himself, not a grandfather). The deceased left no child and no son's child. And the deceased left at most one brother or sister, because two or more would cut the mother to 1/6 and the special rule would no longer be needed.\n\nWhen all four hold, the mother's share always works out to 1/4 of the whole estate with a wife, or 1/6 with a husband, and the father's is always twice hers.",
      },
      {
        heading: 'The usual mistake, in amounts',
        body:
          "Many families give the mother a straight third of everything. On this case's PKR 4,000,000 that would mean wife 1,000,000, mother 1,333,333 and father only 1,666,667, so the mother would receive almost as much as the father.\n\nThe correct division is wife 1,000,000, mother 1,000,000 (a third of the 3,000,000 left after the wife) and father 2,000,000. For an estate of £240,000 the same fractions give the wife £60,000, the mother £60,000 and the father £120,000.",
      },
      {
        heading: 'What changes if the family is different (estate PKR 4,000,000)',
        body:
          "A woman leaving her husband and both parents: husband 1/2 = 2,000,000; mother 1/3 of the remaining half = 666,667; father 1,333,333.\n\nThe same man also leaving two brothers: the brothers [reduce the mother to 1/6](/learn/parents-and-grandparents), so Umariyyatayn no longer applies. Wife 1,000,000; mother 666,667; father 2,333,333. The brothers themselves inherit nothing, because the father blocks them.\n\nA paternal grandfather instead of the father: in the Hanafi school Umariyyatayn applies only with the father, so the mother takes 1/3 of the whole estate. Wife 1,000,000; mother 1,333,333; grandfather 1,666,667.",
      },
    ],
    faqs: [
      {
        question: 'Why is it called Umariyyatayn?',
        answer:
          "It means \"the two cases of Umar\": a husband with both parents, and a wife with both parents. Umar ibn al-Khattab decided both, and the majority of the Companions agreed.",
      },
      {
        question: 'Do brothers inherit if the father is alive?',
        answer: "No. A living father blocks all of the deceased's brothers and sisters.",
      },
      {
        question: "What does the wife receive when there are no children?",
        answer: "One-quarter of the estate. Only a child or son's child reduces her to one-eighth.",
      },
      {
        question: "Does Umariyyatayn still apply if there is one brother?",
        answer: "Yes. One sibling does not reduce the mother, and the father blocks the brother, so the mother still takes 1/3 of the remainder.",
      },
      {
        question: "Is the case the same when a woman leaves her husband and both parents?",
        answer: "Yes. The husband takes 1/2, the mother 1/3 of the other half (1/6 of the estate) and the father the rest (1/3).",
      },
    ],
    relatedLessons: ['parents-and-grandparents', 'spouses-in-faraid'],
    relatedGuides: ['inheritance-without-children', 'wife-share-in-inheritance'],
  },
  'wife-son-daughter': {
    metaTitle: 'Inheritance in Islam If Father Dies: Wife, Son and Daughter',
    metaDescription:
      "When a father dies leaving his wife, a son and a daughter: the wife's 1/8, the 2:1 split between the children, rent before division, and worked amounts.",
    quickAnswer:
      "The wife takes 1/8 because there are children. The son and daughter share the remaining 7/8 at 2:1, so the son receives 7/12 and the daughter 7/24 of the estate.",
    sections: [
      {
        heading: 'The common mistake',
        body:
          "Many people give the daughter a fixed half and the son the rest. That rule applies only when there is no son. As soon as a son is present, the daughter has no fixed share: she and her brother [share whatever is left](/guides/brother-and-sister-share-in-inheritance) after the wife, the son taking two parts for each one she takes.",
      },
      {
        heading: 'Rent and income before the property is divided',
        body:
          "Families often leave a house or shop undivided for years and let it out. The rent belongs to all the heirs in the same fractions as the property itself, from the day of the death.\n\nIf this family's rented house brings in PKR 72,000 a month after expenses, the widow receives 1/8 (9,000), the son 7/12 (42,000) and the daughter 7/24 (21,000) every month. A son who collects the rent and keeps it, or a mother who spends it all on the household without the others agreeing, is using money that belongs to the other heirs.",
      },
      {
        heading: 'When the children are still minors',
        body:
          "Young children inherit exactly the same shares as adults. Their portion cannot be spent by the other heirs, given away on their behalf, or sold cheaply to settle a family dispute. It is kept for them and managed by a guardian until they come of age, so it is worth recording each child's share in writing as soon as the estate is valued.",
      },
      {
        heading: 'What changes if the family is different (estate PKR 2,400,000)',
        body:
          "His mother is also alive: she takes 1/6 = 400,000. Wife 300,000 ([her 1/8](/guides/wife-share-in-inheritance)). The remaining 1,700,000 is split 2:1: son 1,133,333, daughter 566,667.\n\nA woman leaving her husband, a son and a daughter: the husband takes 1/4 = 600,000, and the remaining 1,800,000 is split 2:1: son 1,200,000, daughter 600,000.\n\nTwo sons and one daughter: wife 300,000, and the remaining 2,100,000 is split into 5 parts: each son 840,000, daughter 420,000.",
      },
    ],
    faqs: [
      {
        question: "Do the son's children inherit while he is alive?",
        answer: "No. A son blocks his own children. A daughter's children are distant relatives and do not inherit while primary heirs exist.",
      },
      {
        question: "Does the wife's share change if the children are young?",
        answer: "No. The children's ages do not affect any share. A guardian manages a minor's share until the child comes of age.",
      },
      {
        question: "What share does the wife get here?",
        answer: "One-eighth, because the husband left children.",
      },
      {
        question: "Why doesn't the daughter get a fixed half?",
        answer: "Her fixed share applies only when there is no son. With a brother she shares the remainder with him instead.",
      },
      {
        question: "What if the man left two wives?",
        answer: "They share the same 1/8 equally, 1/16 each. The children's shares do not change.",
      },
    ],
    relatedLessons: ['children-and-grandchildren', 'spouses-in-faraid'],
    relatedGuides: ['brother-and-sister-share-in-inheritance', 'wife-share-in-inheritance', 'daughter-share-in-inheritance'],
  },
  'parents-one-daughter': {
    metaTitle: 'Inheritance in Islam If Only One Daughter, With Both Parents',
    metaDescription:
      "An only daughter with both parents alive: why she takes 1/2, why the father ends up with 1/3, when she can receive more, and worked amounts.",
    quickAnswer:
      "The daughter takes 1/2, the mother 1/6, and the father 1/6 plus the 1/6 left over, giving him 1/3. Nobody else inherits while the father is alive.",
    sections: [
      {
        heading: 'The father inherits in two ways',
        body:
          "The father appears twice in this calculation. Because the deceased left a child, he has a fixed 1/6, like the mother. Because there is no son to take the remainder, he is also [the nearest male relative](/learn/parents-and-grandparents), so the 1/6 left over after all the fixed shares is added to his. That is why he ends up with 1/3 while the mother has 1/6.",
      },
      {
        heading: 'Does an only daughter take everything?',
        body:
          "No, although many families expect her to. One daughter's share is fixed at half. She can receive more than half only through Radd, when there is no father, grandfather or other male relative on the father's side to take the remainder.\n\nFor example, if only her mother and she survive, their shares (1/6 and 1/2) stand at 1 to 3, and the whole PKR 3,000,000 is divided that way: mother 750,000, daughter 2,250,000. While the father is alive, as in this case, that cannot happen, because he takes the remainder himself.",
      },
      {
        heading: 'When the deceased is a woman who also leaves her husband',
        body:
          "Add a husband to this family and the fixed shares no longer fit: husband 1/4, daughter 1/2, mother 1/6 and father 1/6 add up to 13/12. [Awl](/learn/awl) raises the base from 12 to 13. On PKR 3,000,000, rounded to the rupee: husband 692,308; daughter 1,384,615; mother 461,538; father 461,538. The father no longer receives any remainder, because there is none.",
      },
      {
        heading: 'What changes if the family is different (estate PKR 3,000,000)',
        body:
          "The deceased also left a wife: wife 1/8 = 375,000; daughter 1,500,000; mother 500,000; father 1/6 plus the small remainder = 625,000.\n\nThe father had already died and [a full brother is alive](/common-cases/wife-daughter-and-brother): daughter 1,500,000; mother 500,000; the brother takes the remainder, 1,000,000.\n\nA son instead of a daughter: mother 500,000; father 500,000 (fixed 1/6 only); son 2,000,000.",
      },
    ],
    faqs: [
      {
        question: 'Why does the father get more than the mother here?',
        answer: 'Both have a fixed 1/6, but the father also takes the remainder as the nearest male relative because there is no son.',
      },
      {
        question: "Does the daughter's share change because her grandparents are alive?",
        answer: 'No. One daughter with no son always has a fixed 1/2.',
      },
      {
        question: "What does the mother get?",
        answer: "One-sixth, because the deceased left a child.",
      },
      {
        question: "Do the deceased's brothers inherit anything here?",
        answer: "No. A living father blocks all brothers and sisters.",
      },
      {
        question: "What changes with two daughters?",
        answer: "The daughters share 2/3 and each parent takes 1/6. Nothing is left for the father to add.",
      },
    ],
    relatedLessons: ['parents-and-grandparents', 'children-and-grandchildren'],
    relatedGuides: ['daughter-share-in-inheritance'],
  },
  'wife-daughter-and-brother': {
    metaTitle: 'Does a Brother Inherit If There Is a Daughter? Islamic Ruling',
    metaDescription:
      "Why the deceased's brother inherits alongside his daughter in Islam, the two opposite myths families believe, how the brother can give his share, and amounts.",
    quickAnswer:
      "The wife takes 1/8 and the daughter 1/2. With no son, father or grandfather, the deceased's full brother takes the remaining 3/8 as the nearest male relative.",
    sections: [
      {
        heading: 'Why the brother inherits',
        body:
          "This is one of the most common questions families ask: why does the uncle get a share when there is a daughter? The daughter's share is fixed by the Qur'an at 1/2. The Prophet (peace be upon him) taught that once the fixed shares are given, what is left belongs to the closest male relative ([Sahih al-Bukhari 6732](https://sunnah.com/bukhari:6732)). With no son, father or paternal grandfather, that relative is the deceased's brother.",
      },
      {
        heading: 'Two opposite myths',
        body:
          "Families tend to make one of two mistakes in this situation. Some believe that because there is no son, the brother takes the whole estate as head of the family. Others believe the only daughter takes everything because she is the closest relative. Both are wrong.\n\nOn an estate of PKR 4,800,000, the daughter receives her fixed half (2,400,000), the widow her eighth (600,000), and the brother what is left (1,800,000). Neither the daughter nor the uncle can exclude the other.",
      },
      {
        heading: "Giving the brother's share to his niece",
        body:
          "Many uncles feel uncomfortable taking property that their brother's daughter grew up in. The share is still his by right, but once it is his he is free to give part or all of it to her as a gift. The family can also agree to a settlement in which he takes cash instead of a part of the house.\n\nWhat no one can do is decide in advance that his share is cancelled, or pressure him to waive it. The same applies if he lives abroad or has had no contact with the family: distance and estrangement do not remove his right.",
      },
      {
        heading: 'What changes if the family is different (estate PKR 2,400,000)',
        body:
          "Two daughters instead of one: the daughters share 2/3 = 1,600,000 (800,000 each); wife 300,000; brother 500,000.\n\nA full sister instead of a brother: she becomes a [residuary heir through the daughter](/common-cases/sister-with-a-daughter) and takes the same 3/8 = 900,000.\n\nThe father is alive: he takes 1/6 plus the remainder = 900,000, and the brother inherits nothing.\n\nNo brother, nephew, uncle or other male relative on the father's side: the remainder is returned to the daughter through [Radd](/learn/radd). Wife 300,000; daughter 2,100,000.",
      },
    ],
    faqs: [
      {
        question: "Can the father leave the brother's portion to his daughter in a will?",
        answer:
          "No. A will cannot favour an heir without the other heirs' consent. A father can give his daughter property as a gift during his lifetime, which takes effect immediately.",
      },
      {
        question: 'Do maternal brothers inherit in this case?',
        answer: "No. Any child of the deceased, including a daughter, blocks maternal half-siblings.",
      },
      {
        question: "How much does the daughter get?",
        answer: "One-half, her fixed share as an only daughter with no brother.",
      },
      {
        question: "What if there are two brothers?",
        answer: "They share the same 3/8 remainder equally.",
      },
      {
        question: "Does the deceased's sister inherit alongside his brother?",
        answer: "Yes. A full sister shares the remainder with the full brother, the brother taking twice her share.",
      },
    ],
    relatedLessons: ['children-and-grandchildren', 'hajb', 'radd'],
    relatedGuides: ['daughter-share-in-inheritance', 'wife-share-in-inheritance'],
  },
  'two-daughters-with-parents': {
    metaTitle: 'Inheritance in Islam If Only Daughters (No Son): the 2/3 Rule',
    metaDescription:
      'How inheritance works in Islam when there are only daughters and no son: the 2/3 share, who takes the last third, gifting a house to daughters, and amounts.',
    quickAnswer:
      "Two or more daughters share 2/3, and the mother and father take 1/6 each. The shares add up to exactly the whole estate, so nothing is left over.",
    sections: [
      {
        heading: 'Why two-thirds',
        body:
          "[Qur'an 4:11](https://quran.com/4/11) gives two or more daughters 2/3, shared equally however many there are. The number of daughters changes each one's portion but not the total. Here the fixed shares (2/3 + 1/6 + 1/6) use up the whole estate exactly, so the father receives only his fixed sixth. The lesson on [children and grandchildren](/learn/children-and-grandchildren) shows how this changes when there is a son.",
      },
      {
        heading: 'If the father has already died: who takes the last third?',
        body:
          "Here the parents' two sixths use up what the daughters leave. When the father has died, his sixth is no longer fixed, and the remainder goes to the nearest male relative on the deceased's father's side instead.\n\nWith two daughters, the mother and a full brother on PKR 3,000,000: daughters 2/3 = 2,000,000 (1,000,000 each); mother 1/6 = 500,000; brother the remaining 500,000. If there were no such male relative at all, the daughters and the mother would share the surplus through [Radd](/learn/radd).",
      },
      {
        heading: 'Gifting the house to daughters during life',
        body:
          "Parents with only daughters sometimes transfer their house to them while alive, so that relatives on the father's side receive less later. A gift (hiba) made during life is not inheritance and can be valid, but only if three things are true.\n\nThe daughters actually take possession: the house is handed over and the parents no longer treat it as theirs, not merely registered in the daughters' names on paper. The gift is made while the parent is in normal health, not during a final illness, when it would count as a bequest limited to one-third. And it is a genuine gift rather than a device whose only purpose is to deprive other heirs, which scholars warn against. A will cannot achieve the same result, because a bequest to an heir needs the other heirs' consent.",
      },
      {
        heading: 'What changes if the family is different (estate PKR 3,000,000)',
        body:
          "Three daughters: the 2/3 is split three ways, 666,667 each; mother and father 500,000 each.\n\nThe deceased also left a wife: the fixed shares now add up to 27/24 of the estate, so [Awl](/learn/awl) reduces each of them in proportion. Wife 333,333; daughters 888,889 each; mother 444,444; father 444,444 (rounded to the nearest rupee). This is the Minbariyya case: Ali ibn Abi Talib is reported to have been asked about it while on the pulpit (minbar) and to have answered that the wife's eighth had become a ninth. It is also Example 5 in the [worked inheritance examples](/learn/worked-examples).",
      },
    ],
    faqs: [
      {
        question: 'Do more daughters get a bigger total share?',
        answer: 'No. Two, three or ten daughters share the same 2/3 between them.',
      },
      {
        question: 'Does the father get any remainder here?',
        answer: 'No. The fixed shares already add up to the whole estate, so nothing is left over.',
      },
      {
        question: "How much does each daughter receive?",
        answer: "The 2/3 is divided equally, so two daughters get 1/3 each and three get 2/9 each.",
      },
      {
        question: "What if there is also a son?",
        answer: "The parents keep 1/6 each, and the son and daughters share the remaining 2/3 at 2:1.",
      },
      {
        question: "What happens to the wife's share in the Minbariyya case?",
        answer: "Her 1/8 is reduced by Awl to 3/27, which is 1/9.",
      },
    ],
    relatedLessons: ['children-and-grandchildren', 'awl'],
    relatedGuides: ['daughter-share-in-inheritance'],
  },
  'siblings-in-kalalah': {
    metaTitle: 'Brother and Sister Inheritance With No Parents or Children',
    metaDescription:
      'Who inherits when someone dies with no children and no father in Islam: a brother and sister share 2:1, with a spouse, if a sibling dies first, and amounts.',
    quickAnswer:
      "With no children and no father or grandfather, a full brother and full sister share the whole estate 2:1: the brother takes 2/3 and the sister 1/3.",
    sections: [
      {
        heading: 'Why siblings inherit here',
        body:
          "This case is [kalalah](/learn/kalalah): the deceased left no child, no son's child, no father and no paternal grandfather, so the brothers and sisters inherit the whole estate. [Qur'an 4:176](https://quran.com/4/176) gives full siblings the same 2:1 ratio as sons and daughters. In the Hanafi school a paternal grandfather blocks siblings just as a father does; the other schools let siblings share with him.",
      },
      {
        heading: 'If the deceased was married',
        body:
          "A spouse always takes their share first, and the brother and sister divide what remains at 2:1.\n\nA man leaving his wife, a full brother and a full sister: wife 1/4 = 375,000 (no children); brother 750,000; sister 375,000.\n\nA woman leaving her husband, a full brother and a full sister: husband 1/2 = 750,000; brother 500,000; sister 250,000.",
      },
      {
        heading: 'If the sister dies before the estate is divided',
        body:
          "Her 500,000 was hers from the moment her sibling died, so it does not go back to her brother. It becomes part of her own estate and passes to her own heirs. If she leaves her husband and one son, the husband takes 1/4 (125,000) and the son 375,000. Each death is worked out separately, as explained in the lesson on [what is paid before inheritance](/learn/estate-before-distribution).",
      },
      {
        heading: 'What changes if the family is different (estate PKR 1,500,000)',
        body:
          "The mother is also alive: two siblings reduce her to 1/6 = 250,000. The remaining 1,250,000 is split 2:1: brother 833,333, sister 416,667.\n\nThe father is alive: he takes everything, and both siblings are blocked.\n\nOnly the sister survives: she takes her fixed 1/2, and the other half is returned to her through Radd, so she receives the whole estate.",
      },
    ],
    faqs: [
      {
        question: 'Do brothers and sisters share equally?',
        answer: 'Full and paternal siblings share 2:1, a brother taking twice a sister. Maternal siblings share equally.',
      },
      {
        question: "Do a deceased brother's children inherit alongside his siblings?",
        answer: "No. A living brother blocks nephews. Nephews inherit only when there is no brother or other nearer residuary heir.",
      },
      {
        question: "What if the only heirs are two full sisters?",
        answer: "They take their fixed 2/3, and the remaining 1/3 is returned to them through Radd, so they share the whole estate.",
      },
      {
        question: "Do maternal half-siblings inherit alongside full siblings?",
        answer: "Yes. Maternal siblings take 1/6 (one) or 1/3 (two or more), and full siblings take the remainder.",
      },
      {
        question: "Does a paternal grandfather block the siblings?",
        answer: "In the Hanafi school, yes, exactly as the father does.",
      },
    ],
    relatedLessons: ['kalalah', 'full-and-half-siblings'],
    relatedGuides: ['inheritance-without-children', 'brother-and-sister-share-in-inheritance'],
  },
  'sister-with-a-daughter': {
    metaTitle: "Sister's Share When There Is a Daughter in Islam",
    metaDescription:
      "Why a deceased's full sister inherits alongside his daughter in Islam, why she takes the remainder rather than a fixed half, and examples in amounts.",
    quickAnswer:
      "The daughter takes her fixed 1/2. The deceased's full sister becomes a residuary heir through the daughter and takes the other 1/2.",
    sections: [
      {
        heading: 'Residuary "through another"',
        body:
          "A full sister normally has a fixed share. When the deceased leaves a daughter (or son's daughter) and no son, the sister instead takes whatever remains after the daughter's share. Scholars call this [asabah ma'a al-ghayr](/learn/full-and-half-siblings). It rests on the ruling of Abdullah ibn Mas'ud, reported in Sahih al-Bukhari, that he was following the judgement of the Prophet (peace be upon him): the daughter took half, the son's daughter a sixth, and the sister the rest.",
      },
      {
        heading: 'Why she takes the remainder, not a fixed half',
        body:
          "In this family the answer is the same either way: half and half. The difference shows as soon as a wife is added. As a residuary heir, the sister takes what is left after the wife's 1/8 and the daughter's 1/2: on PKR 2,000,000 that is wife 250,000, daughter 1,000,000, sister 750,000.\n\nIf she kept a fixed half instead, the shares would add up to 9/8 and Awl would cut everyone, the wife and daughter included: about 222,222, 888,889 and 888,889. The ruling that a sister becomes residuary with a daughter protects the daughter's and widow's full shares.",
      },
      {
        heading: "With a daughter and a son's daughter",
        body:
          "This is the case Abdullah ibn Mas'ud decided. The daughter takes 1/2 and the son's daughter 1/6, completing the two-thirds that daughters can take together. The sister takes what remains, 1/3. On PKR 2,000,000: daughter 1,000,000; son's daughter 333,333; sister 666,667.",
      },
      {
        heading: 'What changes if the family is different (estate PKR 2,000,000)',
        body:
          "Two daughters and a sister: daughters 2/3 = 1,333,333 (666,667 each); sister 666,667.\n\nA paternal half-brother is also alive: the sister, now residuary, ranks like a full brother and blocks him. Daughter 1,000,000; sister 1,000,000.\n\nA full brother is also alive: the brother and sister share the remaining 1,000,000 at 2:1, brother 666,667 and sister 333,333.",
      },
    ],
    faqs: [
      {
        question: 'Does a daughter block her aunt (the deceased\'s sister)?',
        answer: 'No. A daughter blocks maternal siblings, but full and paternal sisters become residuary heirs alongside her.',
      },
      {
        question: 'Does the same apply to a paternal half-sister?',
        answer: 'Yes, if there is no full sister or full brother ahead of her.',
      },
      {
        question: "How much does the sister get?",
        answer: "Whatever remains after the daughter's share: 1/2 in this case.",
      },
      {
        question: "What changes if the deceased also left a wife?",
        answer: "The wife takes 1/8, the daughter 1/2, and the sister the remaining 3/8.",
      },
      {
        question: "What if the deceased left a son?",
        answer: "A son blocks the sister completely; she inherits nothing.",
      },
    ],
    relatedLessons: ['full-and-half-siblings', 'hajb'],
    relatedGuides: ['brother-and-sister-share-in-inheritance'],
  },
  'mother-and-full-sisters': {
    metaTitle: 'Mother and Sisters Inheritance in Islam: How Radd Divides It',
    metaDescription:
      "When only the mother and full sisters inherit in Islam: their shares, how the surplus is returned, what one sister changes, and the relative families forget.",
    quickAnswer:
      "The mother's 1/6 and the two sisters' 2/3 leave 1/6 unclaimed. Radd returns it in proportion, so the mother receives 1/5 and the sisters 4/5 of the estate.",
    sections: [
      {
        heading: 'How the surplus is returned',
        body:
          "The fixed shares here (1/6 for the mother, 2/3 for the sisters) add up to only 5/6, and there is no residuary heir to take the rest. [Radd](/learn/radd) returns the surplus to the fixed-share heirs in proportion to their shares. The mother's 1/6 and the sisters' 4/6 stand in a ratio of 1 to 4, so the estate is divided into 5 parts: one to the mother, four to the sisters.",
      },
      {
        heading: 'One sister instead of two',
        body:
          "The number of sisters changes the mother's share as well as theirs. With a single full sister, the mother is not reduced: she takes 1/3, and the sister 1/2. Those add up to 5/6, so Radd divides the whole estate in the ratio 2 to 3. On PKR 1,000,000 the mother receives 400,000 and the sister 600,000, twice the mother's 200,000 in the two-sister case.",
      },
      {
        heading: 'Check for a male relative on the father\'s side first',
        body:
          "Radd happens only when no residuary heir exists at all, and families often overlook distant ones. A paternal uncle, or the son of a paternal uncle, still counts. If such a cousin is alive, there is no Radd: the mother keeps 1/6 (166,667), the two sisters 2/3 (333,333 each), and the cousin takes the remaining 166,667.\n\nBefore dividing by Radd, confirm that the deceased left no brother, nephew, paternal uncle or uncle's son, through either a full or a paternal half-tie.",
      },
      {
        heading: 'What changes if the family is different (estate PKR 1,000,000)',
        body:
          "A full brother is also alive: the sisters become residuary with him and there is no surplus. Mother 1/6 = 166,667; the remaining 833,333 is split brother 2 parts, each sister 1 part: brother 416,667, sisters 208,333 each.\n\nA husband is also alive: the fixed shares now exceed the estate and Awl applies. See the [Awl example case](/common-cases/awl-example).",
      },
    ],
    faqs: [
      {
        question: 'Why is the mother reduced to 1/6 when there are no children?',
        answer: "Two or more siblings of the deceased reduce the mother from 1/3 to 1/6, even when they inherit nothing themselves.",
      },
      {
        question: 'Would a spouse share in the Radd?',
        answer: "No. In the Hanafi school the surplus is returned only to blood relatives, never to the husband or wife.",
      },
      {
        question: "How much does each sister receive?",
        answer: "The sisters share 4/5, so two sisters receive 2/5 each.",
      },
      {
        question: "Why do the sisters get more than the mother?",
        answer: "Their fixed share (2/3) is four times the mother's (1/6), and Radd keeps that proportion.",
      },
      {
        question: "What if the father were alive?",
        answer: "He would block the sisters. The mother would still take 1/6 because of the two sisters, and the father the remaining 5/6.",
      },
    ],
    relatedLessons: ['radd', 'kalalah', 'parents-and-grandparents'],
    relatedGuides: ['inheritance-without-children'],
  },
  'awl-example': {
    metaTitle: 'Husband, Mother and Two Sisters Inheritance in Islam (Awl)',
    metaDescription:
      "A woman leaves her husband, mother and two sisters: why the Qur'anic shares exceed the estate, how Awl cuts each by a quarter, and the one-sister variation.",
    quickAnswer:
      "The husband's 1/2, the mother's 1/6 and the sisters' 2/3 add up to 8/6 of the estate. Awl scales each down by the same ratio: husband 3/8, mother 1/8, sisters 1/2.",
    sections: [
      {
        heading: 'Why Awl is needed',
        body:
          "Without adjustment, the shares here would be: husband 800,000, mother 266,667 and sisters 1,066,667, a total of 2,133,333 from an estate of 1,600,000. [Awl](/learn/awl) reduces every fixed share by the same ratio, so each heir bears the shortfall in proportion to their share and nobody is dropped. The practice dates to Umar ibn al-Khattab, who adopted it after consulting the Companions; Ibn Abbas did not accept it.",
      },
      {
        heading: 'Everyone gives up the same quarter',
        body:
          "A simple way to explain this case to a family: the claims add up to 8 parts where only 6 exist, so every heir receives 6/8, or three-quarters, of what their Qur'anic fraction would have given. The husband's 800,000 becomes 600,000, the mother's 266,667 becomes 200,000, and the sisters' 1,066,667 becomes 800,000 (400,000 each). No one is singled out, and no one loses more than the others in proportion.",
      },
      {
        heading: 'With only one sister',
        body:
          "One full sister changes two things. She takes 1/2 rather than the 2/3 two sisters share, and a single sibling does not reduce the mother, who now takes 1/3. The shares become 1/2, 1/3 and 1/2, which still exceed the estate, at 4/3. Over a base of 6 that is 3 + 2 + 3 = 8 again. On PKR 1,600,000: husband 600,000; mother 400,000; sister 600,000.",
      },
      {
        heading: 'How Awl is written',
        body:
          "Scholars express Awl by raising the common denominator. Here the base of 6 rises to 8: the husband's 3 parts, the mother's 1 and the sisters' 4 are now out of 8 instead of 6. In classical Faraid a base of 6 can rise to 7, 8, 9 or 10, a base of 12 to 13, 15 or 17, and a base of 24 only to 27.",
      },
    ],
    faqs: [
      {
        question: "Does Awl reduce the husband's share too?",
        answer: "Yes. Awl is the one adjustment that reduces a spouse. Every fixed-share heir is scaled down by the same ratio.",
      },
      {
        question: 'Is Awl the opposite of Radd?',
        answer: 'Yes. Awl shrinks shares that add up to more than the estate; Radd enlarges shares that add up to less, when no residuary heir exists.',
      },
      {
        question: "How much does the husband get?",
        answer: "Three-eighths of the estate after Awl, instead of one-half.",
      },
      {
        question: "Why can't the sisters simply take less?",
        answer: "All the shares here are fixed by the Qur'an, so none takes priority. Awl spreads the shortfall fairly across every heir.",
      },
      {
        question: "Would a full brother change the result?",
        answer: "Yes. With a full brother the sisters become residuary, the husband and mother keep 1/2 and 1/6, and the brother and sisters share the remaining 1/3, so no Awl is needed.",
      },
    ],
    relatedLessons: ['awl', 'spouses-in-faraid'],
    relatedGuides: ['inheritance-without-children'],
  },
  'radd-example': {
    metaTitle: 'Radd Example: Wife and One Daughter Inheritance in Islam',
    metaDescription:
      "A worked Radd example: a man leaves only his wife and one daughter. Why the daughter receives 7/8, why the wife stays at 1/8, and how other families change it.",
    quickAnswer:
      "The wife keeps her fixed 1/8. The daughter takes her 1/2 plus the whole 3/8 surplus through Radd, receiving 7/8, because the spouse never shares in Radd.",
    sections: [
      {
        heading: "Why the wife's share does not grow",
        body:
          "The wife's share is set by [Qur'an 4:12](https://quran.com/4/12) and in the Hanafi school it never increases through Radd, because [Radd](/learn/radd) follows blood relationship and marriage is not a blood tie. The daughter, the only blood relative here, receives her fixed half and the entire surplus.",
      },
      {
        heading: 'Working this case step by step',
        body:
          "1. Confirm there is no residuary heir: no son or son's son, no father or paternal grandfather, and no brother, nephew, paternal uncle or uncle's son. If any one of them is alive, he takes the remainder and this is not a Radd case.\n\n2. Give the wife her fixed 1/8: 100,000.\n\n3. Give the daughter her fixed 1/2: 400,000. That leaves 300,000 unclaimed.\n\n4. Return the 300,000 to the blood relatives in proportion to their shares. The daughter is the only one, so she receives all of it, ending with 700,000.",
      },
      {
        heading: 'Two daughters and the mother',
        body:
          "When there is more than one blood relative, the surplus is shared in proportion. With the wife, two daughters and the deceased's mother: the wife takes 1/8 (100,000). The daughters' 2/3 and the mother's 1/6 stand at 4 to 1, so the remaining 700,000 is divided into five parts: the daughters receive 560,000 (280,000 each) and the mother 140,000.",
      },
      {
        heading: 'What changes if the family is different (estate PKR 800,000)',
        body:
          "Two daughters: wife 100,000; the daughters share the remaining 700,000, 350,000 each.\n\nThe deceased's mother is also alive: wife 100,000. The daughter's 1/2 and the mother's 1/6 stand at 3 to 1, so the remaining 700,000 is split daughter 525,000, mother 175,000.\n\nA woman leaving her husband and one daughter: husband 1/4 = 200,000; daughter 600,000.",
      },
    ],
    faqs: [
      {
        question: 'What if the wife is the only heir?',
        answer:
          "She takes 1/4. Classically the rest goes to distant relatives, then to the public treasury; many later Hanafi scholars allow it to return to her when no relative exists. Take this case to a scholar.",
      },
      {
        question: "Doesn't the deceased's brother take the surplus?",
        answer: 'He would if he existed: a brother is a residuary heir, and Radd only happens when there is no residuary heir at all.',
      },
      {
        question: "How much does the daughter receive?",
        answer: "Seven-eighths: her fixed 1/2 plus the 3/8 surplus.",
      },
      {
        question: "What if the deceased's father were alive?",
        answer: "He would take 1/6 plus the remainder, ending with 3/8. The wife keeps 1/8, the daughter 1/2, and there is no Radd.",
      },
      {
        question: "What does Radd mean?",
        answer: "Return. The surplus that no residuary heir can claim is returned to the blood relatives who hold fixed shares.",
      },
    ],
    relatedLessons: ['radd', 'spouses-in-faraid'],
    relatedGuides: ['daughter-share-in-inheritance', 'wife-share-in-inheritance'],
  },
};
