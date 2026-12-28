import { Lesson } from './lesson.model';
import { isPathReleased } from '../release/release';

/**
 * English lesson content. Section bodies may hold several paragraphs separated
 * by a blank line. Worked amounts were checked by hand against the
 * calculator's Hanafi rules so every example adds up to the whole estate.
 * Localized files override `sections` wholesale, so the extra depth here only
 * affects the English pages.
 */
/** Every lesson written, released or not. Use LESSONS for anything a visitor can see. */
export const ALL_LESSONS: Lesson[] = [
  {
    id: 'foundations-of-inheritance',
    number: 1,
    slug: 'foundations-of-inheritance',
    title: 'Rules of Inheritance in Islam: The Foundations of Faraid',
    category: 'foundations',
    icon: 'BookOpen',
    difficulty: 'Beginner',
    readingMinutes: 9,
    summary: 'Introduction to Faraid, its sources, principles, and key terminology.',
    metaTitle: 'Rules of Inheritance in Islam: Who Inherits and How',
    metaDescription:
      "The rules of inheritance in Islam explained: the Qur'anic sources, who can inherit, what prevents it, the types of heirs and the steps of every calculation.",
    relatedGlossaryTerms: ['Faraid', 'Mirath', 'Ashab al-Furud', 'Asabah'],
    sourceIds: ['quran-4-11', 'quran-4-12', 'quran-4-176', 'bukhari-6732'],
    relatedCases: ['wife-son-daughter', 'parents-one-daughter'],
    quickAnswer:
      "The rules of inheritance in Islam (Faraid) are a fixed system for dividing a deceased person's estate, taken from Qur'an 4:11, 4:12 and 4:176 and the Sunnah. After funeral costs, debts and any bequest of up to one-third, close relatives receive fixed fractions and the nearest male relative takes what remains.",
    sections: [
      {
        heading: 'What is Faraid?',
        body:
          "Faraid is the Islamic science of inheritance: a fixed system for distributing a deceased person's estate among their surviving relatives. The word is the plural of faridah, an obligatory portion, because most heirs receive a share that Allah has set rather than one the family chooses.\n\nThe rules come primarily from three verses of Surah An-Nisa (4:11, 4:12 and 4:176). The Sunnah of the Prophet (peace be upon him) explains how the remainder is passed on and adds shares the verses do not mention, such as the grandmother's. Rulings of the Companions settled questions that arose after his time, such as [Umariyyatayn](/common-cases/wife-and-both-parents) and Awl, and the classical schools of law organised all of this into a complete system. Miraath Guide follows the Hanafi school, the school most Muslims in South Asia follow.",
      },
      {
        heading: 'Why the shares are fixed',
        body:
          "A person may direct up to one-third of their estate by [bequest (wasiyyah)](/learn/estate-before-distribution) to anyone who is not an heir. The other two-thirds, and more if no bequest is made, belongs to the heirs by right. The verses close by calling these shares the limits set by Allah (4:13-14), and a will cannot change them.\n\nFixing the shares protects the people most easily left out: daughters, widows, elderly parents and young children. A father cannot disinherit a daughter, and brothers cannot agree among themselves to leave a sister out. Inheritance is treated as a right owed to the heir, not a gift the deceased chooses to make.",
      },
      {
        heading: 'Who can inherit in Islam',
        body:
          "Three conditions must be met: the person whose estate is being divided has died (or been declared dead by a court); the heir was alive at that moment, even if only briefly; and there is a recognised tie between them.\n\nThe ties that create inheritance are blood relationship (nasab) and a valid marriage (nikah). A third tie, the patronage of a freed slave (wala), appears in the classical books but has no practical application today.\n\nAn adopted child, a step-child, a foster child and a daughter-in-law are not heirs, however close the relationship. They can be provided for through a bequest of up to one-third.",
      },
      {
        heading: 'What prevents inheritance (impediments)',
        body:
          "Some people who meet the conditions are still excluded because of an impediment (mani). In the Hanafi school the main impediments are homicide and difference of religion.\n\nHomicide: an heir who unlawfully kills the person they would inherit from receives nothing.\n\nDifference of religion: a Muslim does not inherit from a non-Muslim, nor a non-Muslim from a Muslim (Sahih al-Bukhari and Sahih Muslim). A Christian wife, for example, does not inherit from her Muslim husband, although he may leave her up to one-third by bequest.\n\nA person excluded by an impediment is treated as if they did not exist: they block no one and reduce no one's share. The calculator assumes every relative you enter is eligible, so a case involving an impediment should be taken to a scholar.",
      },
      {
        heading: 'Types of heirs in Islam',
        body:
          "Fixed-share heirs (Ashab al-Furud) receive a fraction named in the Qur'an or Sunnah: 1/2, 1/4, 1/8, 2/3, 1/3 or 1/6. There are twelve of them: four men (husband, father, paternal grandfather and maternal half-brother) and eight women (wife, mother, grandmother, daughter, son's daughter, full sister, paternal half-sister and maternal half-sister).\n\nResiduary heirs (Asabah) take what is left after the fixed shares, following the hadith: \"Give the fixed shares to those entitled to them, and whatever remains goes to the nearest male relative\" (Sahih al-Bukhari 6732). They are ranked in order: sons and their sons, then the father and grandfather, then brothers and their sons, then paternal uncles and their sons.\n\nDistant relatives (Dhawil Arham), such as a daughter's children or a maternal uncle, inherit only when there is no heir from the first two groups.",
      },
      {
        heading: 'Six heirs who always inherit',
        body:
          "Six relatives can never be excluded by anyone else: the husband, the wife, the father, the mother, the son and the daughter. Another heir can reduce their share, for example a child reduces a wife from 1/4 to 1/8, but none of the six can be left with nothing, provided they are not barred by an impediment.\n\nEveryone else, including grandparents, grandchildren, brothers, sisters, nephews and uncles, inherits only if no nearer relative blocks them. This is why the same brother can take a large share in one family and nothing in another.",
      },
      {
        heading: 'Common misconceptions about inheritance in Islam',
        body:
          "\"A married daughter has no share.\" She inherits exactly as an unmarried daughter does, and a dowry given at her wedding does not count against it. See the [daughter's share guide](/guides/daughter-share-in-inheritance).\n\n\"The eldest son decides, or takes the house.\" Every son takes the same share, and the house is divided in the same fractions as everything else.\n\n\"A widow gets nothing if there are sons.\" A wife always inherits: 1/8 with children and 1/4 without. See the [wife's share guide](/guides/wife-share-in-inheritance).\n\n\"Property can be divided while the parents are alive.\" What a parent gives during life is a gift (hiba), not inheritance, and inheritance only begins at death.\n\n\"If a sister says she forgives her share, it passes to her brothers.\" A share cannot be waived in advance or under pressure. She must first know and receive her share; she is then free to give it away. The [guide to a sister's share in property](/guides/brother-and-sister-share-in-inheritance) explains how this works in practice.",
      },
      {
        heading: 'How inheritance works in Islam: the steps of every calculation',
        body:
          "Every Faraid case, simple or complex, is worked out in the same order:\n\n1. Settle the estate: pay funeral costs, debts and any valid bequest.\n\n2. List the surviving relatives.\n\n3. Remove anyone who is blocked by a nearer relative ([Hajb](/learn/hajb)).\n\n4. Give each fixed-share heir their fraction.\n\n5. Give what remains to the nearest residuary heir.\n\n6. If the fixed shares add up to more than the estate, reduce them all in proportion ([Awl](/learn/awl)). If they leave a surplus and no residuary heir exists, return it to the blood relatives ([Radd](/learn/radd)).\n\nA short example shows the steps together. A man leaves his wife, one son, two daughters and a full brother, with PKR 12,000,000 left after his funeral, debts and bequest. The brother is blocked by the son. The wife takes her fixed 1/8: PKR 1,500,000. The remaining PKR 10,500,000 goes to the children, counting the son as two parts and each daughter as one: four parts of PKR 2,625,000, so the son receives PKR 5,250,000 and each daughter PKR 2,625,000.\n\nThe [eight worked inheritance examples](/learn/worked-examples) apply the same steps to other families, including Awl and Radd cases. The rest of these lessons take each step in turn, and [the calculator](/) applies all of them for your own family.",
      },
    ],
    faqs: [
      {
        question: 'What are the main rules of inheritance in Islam?',
        answer:
          "Pay the funeral costs, debts and any bequest of up to one-third first. Then give the fixed Qur'anic shares to the spouse, parents, daughters and other fixed-share heirs, and the remainder to the nearest male relative, usually a son. Nearer relatives block more distant ones, and a son receives twice a daughter's share.",
      },
      {
        question: 'Is following Faraid obligatory?',
        answer:
          "Yes. The shares are prescribed in the Qur'an and the verses call them limits set by Allah. Distributing an estate in a way that denies an heir their share is a serious wrong.",
      },
      {
        question: 'Can the family agree to divide the estate differently?',
        answer:
          "Adult heirs may each give up or exchange their share by free, informed agreement after the death. The agreement must be voluntary: a share signed away under pressure has not been validly given, and a minor's share can never be waived.",
      },
      {
        question: 'Does an adopted child inherit?',
        answer: 'No. Adoption does not create an inheritance tie, but the adoptive parent can leave the child up to one-third of the estate by bequest.',
      },
      {
        question: "Do women inherit in Islam?",
        answer: "Yes. Qur'an 4:7 calls women's inheritance an obligatory share. Wives, daughters, mothers, sisters and grandmothers all have fixed shares, and in some cases a woman receives as much as a man or more, such as a mother and father who each take 1/6.",
      },
      {
        question: "Which school of Islamic law does Miraath Guide follow?",
        answer: "The Hanafi school. Most results are the same in the four Sunni schools, but they differ in some cases, such as a grandfather inheriting with siblings.",
      },
    ],
  },
  {
    id: 'estate-before-distribution',
    number: 2,
    slug: 'estate-before-distribution',
    title: 'What Is Paid Before Inheritance: Funeral, Debts and Wasiyyah',
    category: 'foundations',
    icon: 'FileSpreadsheet',
    difficulty: 'Core Topic',
    readingMinutes: 8,
    summary: 'Identify estate components, debts, wasiyyah, and expenses before distribution.',
    metaTitle: 'Debts, Funeral Costs and Will Before Inheritance in Islam',
    metaDescription:
      'What is paid before an Islamic inheritance is divided: funeral costs, debts including unpaid mahr, a bequest of up to one-third, and when an heir dies first.',
    relatedGlossaryTerms: ['Mirath', 'Wasiyyah'],
    sourceIds: ['quran-4-11', 'quran-4-12'],
    relatedCases: ['wife-son-daughter'],
    quickAnswer:
      "Before any inheritance share is calculated, pay the funeral costs, then every debt (including the wife's unpaid mahr), then any bequest of up to one-third of what is left. Only the remainder, the distributable estate, is divided among the heirs.",
    sections: [
      {
        heading: 'Start with what the deceased actually owned',
        body:
          "Before anything is paid, separate what belonged to the deceased from what did not. Property that was jointly owned is divided first, and only the deceased's portion enters the estate. Items held in trust (amanat) for someone else are returned to their owner, even if they were kept in the deceased's cupboard. Gifts the deceased completed during their life, such as a house transferred to a child, already belong to the recipient.\n\nTwo situations cause frequent disputes. A family home often has several contributors; each contribution should be established before the deceased's share is identified. Bank accounts, pensions and insurance policies often name a nominee; many scholars treat the nominee as a trustee who must distribute the money by Faraid rather than as its owner, so check the position with a scholar before treating it as one person's property.\n\nIncome the estate earns after the death, such as rent from a house or profit from a shop, belongs to the heirs in the same fractions as the asset itself, until it is divided.",
      },
      {
        heading: 'Four things come before Faraid',
        body:
          "The Qur'an repeats that the shares apply \"after any bequest made or debt\" (4:11-12). From the deceased's own property, these are paid in order:\n\n1. Funeral and burial costs, at a reasonable level, neither extravagant nor stingy.\n\n2. Debts owed to people: loans, unpaid bills and wages, and [the wife's unpaid mahr](/guides/wife-share-in-inheritance). All debts are paid in full before any bequest.\n\n3. A valid bequest (wasiyyah) of up to one-third of what remains after debts.\n\n4. The remainder, the distributable estate, is divided among the heirs by Faraid.",
      },
      {
        heading: "Unpaid mahr is a debt, not part of the wife's share",
        body:
          "If any of a wife's mahr was still owed when her husband died, it is a debt like any loan, and it is paid to her in full before the inheritance is calculated. She then also receives her inheritance share from what remains.\n\nFor example, a man leaves PKR 6,000,000, a wife, one son and one daughter, and he never paid her mahr of PKR 1,200,000. The mahr is paid first, leaving 4,800,000 to inherit. The wife takes 1/8 of that: 600,000. The son and daughter share the remaining 4,200,000 in a 2:1 ratio: 2,800,000 and 1,400,000. In total the wife receives PKR 1,800,000: her mahr plus her share.",
      },
      {
        heading: 'Debts owed to Allah',
        body:
          "In the Hanafi school, unpaid zakat, a missed Hajj or unpaid fidyah are not taken from the estate automatically. If the deceased left instructions to pay them, they are paid as a bequest, within the one-third limit. Heirs may of course pay them from their own shares voluntarily, which is a great kindness to the deceased.",
      },
      {
        heading: 'The rules of a bequest',
        body:
          "A bequest cannot exceed one-third of the estate after debts. The Prophet (peace be upon him) told Sa'd ibn Abi Waqqas that one-third is the limit, \"and one-third is a lot\" (Sahih al-Bukhari).\n\nA bequest cannot be made to an heir. In the Hanafi school a bequest that exceeds one-third, or that favours an heir, takes effect only if the adult heirs agree to it after the death.\n\nGifts made during the final illness (marad al-mawt) are treated like a bequest: they count towards the one-third and cannot favour an heir.",
      },
      {
        heading: 'A worked example',
        body:
          "A man leaves property worth PKR 10,000,000. His funeral cost 100,000. He owed 900,000 on a loan, and his wife's mahr of 500,000 was never paid. He left a written bequest of 1,000,000 to a mosque.\n\nAfter the funeral: 9,900,000. After debts of 1,400,000: 8,500,000. The bequest is within one-third of 8,500,000 (2,833,333), so it is paid in full: 7,500,000 remains. That 7,500,000 is the distributable estate, and every [Faraid fraction](/learn/foundations-of-inheritance) is a fraction of that figure.\n\nHis wife receives her 500,000 mahr as a debt and then [her inheritance share](/learn/spouses-in-faraid) of the 7,500,000 as well. The two are separate rights.",
      },
      {
        heading: 'When an heir dies before the estate is divided (munasakha)',
        body:
          "Each heir's share becomes theirs at the moment of the death, even if the estate is not divided for years. If an heir then dies before receiving it, their share is part of their own estate and passes to their own heirs. Scholars call this munasakha. Each death is worked out separately, in the order it happened.\n\nFor example, a grandmother leaves gold worth PKR 1,500,000 to two sons and one daughter (her husband died before her). Each son takes 600,000 and the daughter 300,000. Before the gold is divided, the daughter dies, leaving a son and a daughter of her own (her husband died before her). Her 300,000 is now her estate: her son takes 200,000 and her daughter 100,000. Her brothers do not take it back, because she owned it from the moment her mother died.\n\nThe calculator handles one death at a time, so enter each death as a separate case.",
      },
      {
        heading: 'Common mistakes',
        body:
          "Applying the fractions to the gross estate instead of the distributable estate. Forgetting the wife's unpaid mahr. Treating the whole of a jointly owned house as the deceased's. Delaying the division for years, during which heirs die and the case becomes far more complex. [The calculator](/) asks for the distributable estate directly, so settle these four steps first.",
      },
    ],
    faqs: [
      {
        question: 'Is unpaid mahr paid before inheritance?',
        answer: 'Yes. It is a debt the husband owed, paid in full from the estate before the inheritance shares are calculated.',
      },
      {
        question: 'What happens if an heir dies before the property is divided?',
        answer:
          "Their share still belongs to them, because it became theirs at the first death. It passes to their own heirs as part of their estate. Each death is calculated separately, in order.",
      },
      {
        question: 'Can a will leave more than one-third?',
        answer: 'Only if the adult heirs consent after the death. Otherwise the bequest is reduced to one-third.',
      },
      {
        question: 'What if the debts are larger than the estate?',
        answer: 'Then there is nothing to inherit. The creditors are paid in proportion from what exists, and the heirs are not personally liable for the rest.',
      },
      {
        question: "Are funeral costs paid from the estate?",
        answer: "Yes. Reasonable funeral and burial costs are the first thing paid from the deceased's property, before debts and any bequest.",
      },
      {
        question: "Is a gift given during life part of the estate?",
        answer: "No, if it was completed before death, meaning the recipient took possession. A gift made during the final illness is treated like a bequest and counts towards the one-third limit.",
      },
    ],
  },
  {
    id: 'spouses-in-faraid',
    number: 3,
    slug: 'spouses-in-faraid',
    title: 'Husband and Wife Inheritance in Islam',
    category: 'fixed-share-heirs',
    icon: 'UsersRound',
    difficulty: 'Core Topic',
    readingMinutes: 8,
    summary: 'Shares of husbands and wives, with and without children.',
    metaTitle: 'Husband and Wife Inheritance in Islam: Shares of Spouses',
    metaDescription:
      'How husbands and wives inherit from each other in Islam: 1/2 or 1/4 for a husband, 1/4 or 1/8 for a wife, co-wives, divorce, separation and examples.',
    relatedGlossaryTerms: ['Ashab al-Furud'],
    sourceIds: ['quran-4-12'],
    relatedCases: ['wife-son-daughter', 'wife-and-both-parents', 'awl-example', 'radd-example'],
    quickAnswer:
      "A husband inherits 1/2 of his wife's estate, or 1/4 if she leaves a child. A wife inherits 1/4 of her husband's estate, or 1/8 if he leaves a child, and co-wives share that portion. A spouse can never be excluded, and does not share in Radd.",
    sections: [
      {
        heading: 'Spouse shares at a glance',
        body:
          "Husband, when the wife left no child: 1/2. Husband, when she left a child or a son's child: 1/4.\n\nWife, when the husband left no child: 1/4. Wife, when he left a child or a son's child: 1/8.\n\nThe husband's share is always twice the wife's in the same situation, which follows the same 2:1 pattern as sons and daughters. On an estate of £240,000, that means £120,000 or £60,000 for a husband and £60,000 or £30,000 for a wife.",
      },
      {
        heading: "The husband's share",
        body:
          "Qur'an 4:12 gives a husband 1/2 of his wife's estate if she leaves no child, and 1/4 if she does. \"Child\" here means her sons and daughters and her sons' children, whether or not they are also his.\n\nOn an estate of PKR 12,000,000: a wife who leaves her husband and both parents gives her husband 6,000,000. A wife who leaves her husband, a son and a daughter gives her husband 3,000,000, and the children share the remaining 9,000,000 [at 2:1](/learn/children-and-grandchildren).",
      },
      {
        heading: "The wife's share",
        body:
          "The same verse gives a wife 1/4 of her husband's estate if he leaves no child, and 1/8 if he does. If he leaves up to four wives, this is a single pool divided equally among them: with children, two wives receive 1/16 each, not 1/8 each.\n\nA daughter's children do not count as children for this rule. They are distant relatives in the Hanafi school, so they do not reduce either spouse's share. For worked amounts, see the [guide to the wife's share](/guides/wife-share-in-inheritance).",
      },
      {
        heading: 'Spouses are never blocked',
        body:
          "A husband or wife can never be excluded by another relative. Their share only moves between its two Qur'anic fractions. Four other heirs share this protection: the father, mother, son and daughter.\n\nTwo adjustments behave differently for spouses. [Awl](/learn/awl), which scales every fixed share down when they add up to more than the estate, does reduce a spouse. [Radd](/learn/radd), which returns a surplus when there is no residuary heir, never increases a spouse in the Hanafi school, because it follows blood relationship. A widow who survives with one daughter [keeps 1/8](/common-cases/radd-example), and the daughter takes the other 7/8.",
      },
      {
        heading: 'When a spouse inherits',
        body:
          "The marriage must exist at the moment of death. A wife in the waiting period (iddah) of a revocable divorce still inherits. After an irrevocable divorce she normally does not, except that the Hanafi school lets her inherit if the husband divorced her during his final illness and died within her iddah, since the divorce looks designed to deprive her.\n\nA marriage that was invalid (fasid) creates no inheritance. A non-Muslim spouse does not inherit from a Muslim, but can receive up to one-third by bequest.",
      },
      {
        heading: 'Separated but not divorced',
        body:
          "A couple who lived apart for years, or who were in the middle of a dispute, still inherit from each other if no divorce had taken place. Inheritance depends on the marriage existing at the moment of death, not on whether the couple lived together. The same applies if the marriage was never consummated: a valid nikah alone gives both spouses their shares.",
      },
      {
        heading: 'When husband and wife die together',
        body:
          "If a husband and wife die in the same accident and no one knows who died first, neither inherits from the other. Each estate is divided among that person's other heirs as if the spouse had died before them. If it is known that one died even moments after the other, the survivor inherits from the first, and that share then passes to the survivor's own heirs.",
      },
      {
        heading: 'Mahr is separate from inheritance',
        body:
          "A wife's unpaid mahr is a debt paid from the husband's estate before the inheritance is divided, and she then takes her inheritance share as well. If the wife dies with her mahr unpaid, the mahr is part of her estate, and her husband inherits his share of it along with her other heirs.",
      },
    ],
    faqs: [
      {
        question: 'Do wives inherit in Islam?',
        answer:
          "Yes. A wife always inherits from her husband: 1/8 of his estate if he leaves children and 1/4 if he does not. No relative can remove her share.",
      },
      {
        question: 'How much does a wife get if there are no children?',
        answer: "One-quarter of her husband's estate. With any child or son's child, her share is one-eighth.",
      },
      {
        question: 'Do four wives each get one-eighth?',
        answer: 'No. They share a single one-eighth (or one-quarter) equally, so each receives 1/32 when there are children.',
      },
      {
        question: 'Can a husband increase his wife\'s share by will?',
        answer: "Not without the consent of the other heirs, because a bequest cannot favour an heir. He can give her property during his life, which becomes hers immediately.",
      },
      {
        question: "Does a divorced wife inherit?",
        answer: "After a revocable divorce she inherits if he dies during her waiting period (iddah). After an irrevocable divorce she normally does not, unless he divorced her in his final illness and died within her iddah.",
      },
      {
        question: "Is a wife's unpaid mahr part of her estate if she dies?",
        answer: "Yes. It is a debt owed to her, so it becomes part of her estate and is divided among her heirs, including her husband.",
      },
    ],
  },
  {
    id: 'parents-and-grandparents',
    number: 4,
    slug: 'parents-and-grandparents',
    title: "Mother's and Father's Share in Inheritance in Islam",
    category: 'fixed-share-heirs',
    icon: 'UsersRound',
    difficulty: 'Core Topic',
    readingMinutes: 9,
    summary: 'Shares and rules for parents and ascendants in inheritance.',
    metaTitle: "Mother's Share in Inheritance in Islam: Parents and Grandparents",
    metaDescription:
      "The mother's share in inheritance in Islam (1/6 or 1/3), the father's three cases, Umariyyatayn and the grandparents, with worked examples in amounts.",
    relatedGlossaryTerms: ['Ashab al-Furud', 'Asabah', 'Umariyyatayn'],
    sourceIds: ['quran-4-11', 'bukhari-6732'],
    relatedCases: ['wife-and-both-parents', 'parents-one-daughter', 'two-daughters-with-parents'],
    quickAnswer:
      "A mother takes 1/6 if there is a child or two or more siblings, otherwise 1/3, or 1/3 of the remainder in Umariyyatayn. A father takes 1/6 with a son, 1/6 plus the remainder with only daughters, and everything left with no children. Grandparents step in only when the parent above them has died.",
    sections: [
      {
        heading: "The mother's share",
        body:
          "The mother's shares are based on Qur'an 4:11 and, in the two Umariyyatayn cases, the Companions' ruling:\n\n1/6 if the deceased left a child or son's child, or two or more brothers or sisters of any kind. The siblings reduce her even when they are themselves blocked by the father and inherit nothing.\n\n1/3 of the whole estate when none of those are present.\n\n1/3 of what remains after the spouse in the two [Umariyyatayn](/common-cases/wife-and-both-parents) cases: when the only heirs are a husband or wife together with both parents.",
      },
      {
        heading: "Mother's share: three worked examples",
        body:
          "Each uses a net estate of PKR 12,000,000 left by a son who has died.\n\nHe leaves his wife, one son and both parents. The mother takes 1/6: 2,000,000. The father also takes 1/6: 2,000,000. The wife takes 1/8: 1,500,000, and his son the remaining 6,500,000.\n\nHe leaves no wife, no children and no brothers or sisters, only his parents. The mother takes 1/3: 4,000,000, and the father the rest: 8,000,000.\n\nHe leaves his parents and three brothers. The father blocks the brothers, but because there are two or more of them the mother drops to 1/6: 2,000,000. The father takes the remaining 10,000,000 and the brothers inherit nothing.",
      },
      {
        heading: 'Umariyyatayn',
        body:
          "With a husband and both parents, a literal 1/3 for the mother would give her 1/3 and the father only 1/6, reversing the father's usual double share. Umar ibn al-Khattab ruled that she takes 1/3 of what is left after the spouse, and the majority of the Companions agreed.\n\nOn PKR 12,000,000 with a husband and both parents: husband 6,000,000; mother 2,000,000 (a third of the remaining 6,000,000); father 4,000,000. With a wife and both parents: wife 3,000,000; mother 3,000,000; father 6,000,000.",
      },
      {
        heading: "The father's share",
        body:
          "The father inherits in one of three ways, depending on the descendants:\n\nWith a son or son's son: a fixed 1/6 only. The son takes the remainder.\n\nWith [only daughters](/common-cases/parents-one-daughter) or son's daughters: a fixed 1/6, plus whatever is left after all the fixed shares, as the nearest male relative.\n\nWith no descendants: no fixed share; he takes everything left after the spouse and mother.\n\nA living father blocks the paternal grandfather, the paternal grandmother, and [every brother and sister](/learn/full-and-half-siblings) of the deceased.",
      },
      {
        heading: 'The paternal grandfather',
        body:
          "When the father has died, his father takes the same place in every rule above. In the Hanafi school he also blocks all brothers and sisters of the deceased, exactly as the father does; the other schools let the siblings share with him.\n\nOne difference remains: Umariyyatayn applies only with the father. With a spouse, the mother and the grandfather, the mother takes 1/3 of the whole estate.",
      },
      {
        heading: 'Do parents take everything when a married son dies?',
        body:
          "A common belief in many families is that when a married son dies, his parents take his property. They do not. When he leaves children, each parent receives 1/6, and his wife and children receive the rest: in the first example above, the parents together take one-third and the wife and son two-thirds.\n\nThe reverse also matters: a widow or her children cannot be asked to move out of the house or give up their shares because the property was bought with the parents' help. Whatever was in the son's name at his death is his estate, divided by these fractions.",
      },
      {
        heading: 'Grandmothers',
        body:
          "A grandmother's share comes from the Sunnah: Abu Bakr gave the grandmother 1/6 after al-Mughirah ibn Shu'bah and Muhammad ibn Maslamah testified that the Prophet (peace be upon him) had done so ([Sunan Abi Dawud and Jami' al-Tirmidhi](/sources)).\n\nThe maternal and paternal grandmothers share this single 1/6 equally if both are eligible. The mother [blocks](/learn/hajb) every grandmother. The father blocks his own mother, but not the mother's mother. A nearer grandmother blocks a more distant one.\n\nFor example, if a man leaves his son and his mother's mother (his own mother and father having died), the grandmother takes 1/6: PKR 2,000,000 of 12,000,000, and the son the rest.",
      },
    ],
    faqs: [
      {
        question: 'Do parents inherit in Islam?',
        answer:
          'Yes. Both parents always inherit from a child who dies before them, and neither can be blocked by any other relative. Each normally takes at least 1/6; only Awl, which reduces every fixed share in proportion, can take it lower.',
      },
      {
        question: 'Why does a mother get 1/6 when there are siblings but no children?',
        answer: "Qur'an 4:11 says: \"if he had brothers, for his mother is a sixth.\" Two or more siblings of any kind reduce her, even if the father blocks them.",
      },
      {
        question: 'Do grandparents inherit if the parents are alive?',
        answer: "The father blocks the paternal grandfather and his own mother; the mother blocks both grandmothers. The maternal grandfather is a distant relative and inherits only when no primary heir exists.",
      },
      {
        question: 'Do parents inherit from a child who has children?',
        answer: 'Yes. Each parent takes at least 1/6. Parents are never blocked.',
      },
      {
        question: "What does the father get if the deceased had a son?",
        answer: "A fixed 1/6 only. The son takes the remainder.",
      },
      {
        question: "Does the mother inherit if the father is alive?",
        answer: "Yes. Neither parent blocks the other. With no children, the mother takes 1/3 (or 1/6 with two or more siblings) and the father takes the rest.",
      },
    ],
  },
  {
    id: 'children-and-grandchildren',
    number: 5,
    slug: 'children-and-grandchildren',
    title: "Children's and Grandchildren's Share in Inheritance in Islam",
    category: 'fixed-share-heirs',
    icon: 'UsersRound',
    difficulty: 'Core Topic',
    readingMinutes: 9,
    summary: "Shares of sons, daughters, and their children in different cases.",
    metaTitle: 'Can Grandchildren Inherit from Grandparents in Islam?',
    metaDescription:
      "When grandchildren inherit in Islam, orphaned grandchildren and Pakistan's law, plus how sons and daughters share: the 2:1 rule, 1/2 and 2/3.",
    relatedGlossaryTerms: ['Ashab al-Furud', 'Asabah'],
    sourceIds: ['quran-4-11', 'bukhari-6732'],
    relatedCases: ['wife-son-daughter', 'two-daughters-with-parents', 'wife-daughter-and-brother'],
    quickAnswer:
      "Grandchildren through a son inherit only when the deceased left no son of their own; a daughter's children are not primary heirs. Among children, a son takes the remainder after the fixed shares, twice the share of each daughter, while one daughter with no son takes 1/2 and two or more share 2/3.",
    sections: [
      {
        heading: 'Sons',
        body:
          "A son has no fixed share. He is the first residuary heir and takes everything left after the fixed shares of the spouse and parents. Because he is always present to take the remainder, [Radd](/learn/radd) never happens while a son is alive, and his presence blocks every brother, sister, nephew and uncle of the deceased.",
      },
      {
        heading: 'Daughters, with and without a son',
        body:
          "Qur'an 4:11 gives daughters three possible positions:\n\nOne daughter with no son: a fixed 1/2. With both parents also alive, see the case of [parents and one daughter](/common-cases/parents-one-daughter).\n\nTwo or more daughters with no son: a fixed 2/3, shared equally.\n\nDaughters with a son: no fixed share. Sons and daughters take the remainder together, each son receiving twice what each daughter receives.\n\nOn PKR 12,000,000 with [a son and two daughters](/guides/brother-and-sister-share-in-inheritance) and no other heirs: the estate is 4 units (2 + 1 + 1), so the son takes 6,000,000 and each daughter 3,000,000. On £240,000 the same family receives £120,000 and £60,000 each.",
      },
      {
        heading: 'When there are only daughters',
        body:
          "Because daughters take fixed shares, there may be something left over. It goes to the nearest male relative on the father's side: the deceased's father, then his paternal grandfather, then his brother, nephew or paternal uncle. Only if no such relative exists is it returned to the daughters through Radd.\n\nOn PKR 12,000,000 with [a wife, two daughters and the deceased's full brother](/guides/daughter-share-in-inheritance): wife 1,500,000; daughters 8,000,000 (4,000,000 each); brother 2,500,000.\n\nIf both parents survive instead, their two sixths take exactly the last third and nothing is left over, as the case of [two daughters with both parents](/common-cases/two-daughters-with-parents) shows.",
      },
      {
        heading: "A son's children",
        body:
          "A son's son and son's daughter inherit only when there is no son. A son blocks all of his brother's children as well as his own.\n\nWith no children at all, the son's children step into their place: a son's son as residuary, a single son's daughter with 1/2, two or more with 2/3.\n\nWith exactly one daughter and no son's son, a son's daughter (or several together) takes 1/6, completing the 2/3 that daughters as a class can receive. This rests on the Prophetic judgement reported by Abdullah ibn Mas'ud in Sahih al-Bukhari (6736).\n\nWith two or more daughters, the 2/3 is used up and the son's daughter is blocked, unless a son's son of her level is present. He makes her residuary alongside him at 2:1.\n\nFor example, a man leaves one daughter, one son's daughter and his full brother, with PKR 12,000,000. The daughter takes 1/2: 6,000,000. The son's daughter takes 1/6: 2,000,000. The brother takes the remaining 4,000,000 as residuary heir.",
      },
      {
        heading: 'Can grandchildren inherit from grandparents?',
        body:
          "Yes, but only in two situations. A son's children inherit when the grandparent leaves no son, as described above. A daughter's children inherit only when there is no fixed-share or residuary heir at all, as distant relatives.\n\nThis is why orphaned grandchildren are so often left out. Suppose a grandfather had two sons. One son died before him, leaving a boy. When the grandfather dies, his surviving son is a nearer heir and blocks the grandson completely, so under classical Hanafi rules the grandson receives nothing, even though his father would have received half had he lived.\n\nThe grandparent can prevent this while alive: by a bequest of up to one-third to the orphaned grandchildren, which is valid because they are not heirs, or by gifts during life. Uncles and aunts may also give part of their own shares voluntarily.",
      },
      {
        heading: 'If the estate is in Pakistan',
        body:
          "Section 4 of Pakistan's Muslim Family Laws Ordinance 1961 gives the children of a son or daughter who died before the grandparent the share their parent would have received. In the example above, the orphaned grandson would take the half his father would have inherited.\n\nClassical Hanafi rules, which the calculator follows, do not include this. If orphaned grandchildren are involved and a court claim is likely, ask a lawyer as well as a scholar.",
      },
      {
        heading: "A daughter's children",
        body:
          "A daughter's son or daughter is not a primary heir in the Hanafi school. They are [distant relatives (dhawil arham)](/glossary) who inherit only when there is no fixed-share or residuary heir at all. A grandparent who wants to provide for them can leave them up to one-third by bequest.",
      },
    ],
    faqs: [
      {
        question: 'Why does a son receive twice the share of a daughter?',
        answer:
          "Qur'an 4:11 sets the ratio. Scholars connect it with a son's financial duties: he pays mahr and must support his wife, children and dependent relatives, while a daughter's wealth is hers alone.",
      },
      {
        question: 'Do grandchildren inherit if their father died before the grandfather?',
        answer:
          "Under classical Hanafi rules, a son's children inherit only if the grandfather leaves no son. If he does, they are blocked, though he can leave them up to one-third by bequest. In Pakistan, section 4 of the Muslim Family Laws Ordinance 1961 gives them their parent's share by law.",
      },
      {
        question: 'Does a stepchild inherit?',
        answer: "No. A stepchild inherits only from their own biological parents.",
      },
      {
        question: "How much does one daughter get if there is no son?",
        answer: "A fixed 1/2. If no residuary heir exists, the surplus is also returned to her through Radd.",
      },
      {
        question: "Do sons still inherit if a wife and both parents survive?",
        answer: "Yes. The wife takes 1/8 and each parent 1/6, and the sons (with any daughters) share everything that is left.",
      },
    ],
  },
  {
    id: 'full-and-half-siblings',
    number: 6,
    slug: 'full-and-half-siblings',
    title: 'Half Siblings Inheritance in Islam: Full, Paternal and Maternal',
    category: 'fixed-share-heirs',
    icon: 'UsersRound',
    difficulty: 'Intermediate',
    readingMinutes: 10,
    summary: 'Rules for siblings, uterine siblings, and their inheritance rights.',
    metaTitle: 'Half Siblings Inheritance in Islam: Full, Paternal, Maternal',
    metaDescription:
      'How full, paternal and maternal half-siblings inherit in Islam: when they inherit at all, the shares of sisters, who blocks whom, and examples in amounts.',
    relatedGlossaryTerms: ['Kalalah', 'Hajb', "Asabah ma'a al-ghayr"],
    sourceIds: ['quran-4-12', 'quran-4-176'],
    relatedCases: ['siblings-in-kalalah', 'sister-with-a-daughter', 'mother-and-full-sisters'],
    quickAnswer:
      "Brothers and sisters inherit only if the deceased left no son, son's son, father or paternal grandfather. Full siblings share 2:1, paternal half-siblings rank below them, and maternal half-siblings take 1/6 or 1/3 shared equally.",
    sections: [
      {
        heading: 'Three kinds of siblings',
        body:
          "Faraid distinguishes full siblings (same mother and father), paternal half-siblings (same father, different mother) and maternal half-siblings (same mother, different father). Qur'an 4:176 covers the first two; 4:12 covers maternal siblings.",
      },
      {
        heading: 'When siblings can inherit at all',
        body:
          "No brother or sister of any kind inherits while the deceased leaves a son, a son's son, a father or, in the Hanafi school, a paternal grandfather. Maternal siblings are also blocked by any daughter or son's daughter. Full and paternal siblings are not blocked by daughters: they take the remainder after the daughters' shares. When the deceased leaves no child at all and no father, the case is called [kalalah](/learn/kalalah).",
      },
      {
        heading: 'Full brothers and sisters',
        body:
          "A full brother is a residuary heir. When he is present, full sisters share the remainder with him, a brother taking twice a sister.\n\nWithout a full brother, a full sister takes a fixed 1/2, and two or more share 2/3. If the deceased left a daughter or son's daughter, the full sister instead [becomes residuary through her](/common-cases/sister-with-a-daughter) (asabah ma'a al-ghayr) and takes what the daughter's share leaves.\n\nOn PKR 12,000,000 with [one full brother and one full sister](/common-cases/siblings-in-kalalah): brother 8,000,000, sister 4,000,000.",
      },
      {
        heading: 'Paternal half-siblings',
        body:
          "Paternal half-siblings follow the same pattern as full siblings, one rank lower. A full brother blocks them all. A full sister who has become residuary through a daughter also blocks them.\n\nA single full sister with her 1/2 leaves a paternal half-sister 1/6, completing 2/3. Two or more full sisters use up the 2/3 and block paternal half-sisters, unless a paternal half-brother is present to make them residuary with him.\n\nOn PKR 12,000,000 with one full sister and one paternal half-brother: sister 6,000,000 (1/2); half-brother 6,000,000 (the remainder).",
      },
      {
        heading: 'Maternal siblings',
        body:
          "A single maternal half-brother or half-sister takes 1/6. Two or more share 1/3 equally, men and women alike. This is the one place in Faraid where a [brother and sister](/guides/brother-and-sister-share-in-inheritance) of the same class always receive the same share.\n\nThey are blocked by any child or son's child of the deceased, by the father and by the paternal grandfather, but not by full siblings: maternal and full siblings can inherit together.\n\nOn PKR 12,000,000 with the mother, one maternal brother, one maternal sister and one full brother: the mother takes 1/6 (2,000,000), because there are two or more siblings. The maternal brother and sister share 1/3 equally: 2,000,000 each. The full brother takes the remaining 6,000,000.",
      },
      {
        heading: 'Half-siblings and step-siblings are different',
        body:
          "A half-sibling shares one parent with the deceased, so they are a blood relative and can inherit under the rules above. A step-sibling shares no parent: they are the child of a step-parent from another marriage. Step-siblings never inherit from each other, however close they were, though either can be left up to one-third by bequest.",
      },
      {
        heading: 'The Mushtarakah case',
        body:
          "A woman leaves her husband, her mother, two maternal half-brothers and a full brother. The husband takes 1/2, the mother 1/6 and the maternal brothers 1/3: the fixed shares use up the whole estate, and the full brother, a residuary heir, receives nothing.\n\nSome schools let the full brother share in the maternal siblings' third, since he is also the mother's son. The Hanafi school does not: a residuary heir takes only what the fixed shares leave.\n\nOn PKR 12,000,000: husband 6,000,000; mother 2,000,000; each maternal brother 2,000,000; full brother nothing.",
      },
    ],
    faqs: [
      {
        question: 'Do siblings inherit if the mother is alive?',
        answer: 'Yes. The mother does not block siblings. Two or more siblings reduce her share from 1/3 to 1/6.',
      },
      {
        question: 'Do step-siblings inherit?',
        answer: 'No. Only siblings who share at least one parent with the deceased are heirs.',
      },
      {
        question: 'Does a daughter block her uncles?',
        answer: "No. She takes her fixed share, and if there is no son, father or grandfather, the remainder goes to the nearest male relative on the father's side: a brother, then a nephew, then a paternal uncle. She does block the deceased's maternal half-siblings.",
      },
      {
        question: "Do maternal half-siblings get equal shares?",
        answer: "Yes. Maternal brothers and sisters always share equally: one takes 1/6 and two or more share 1/3.",
      },
      {
        question: "What does a full sister get when the deceased left a daughter?",
        answer: "She becomes a residuary heir through the daughter and takes whatever remains after the daughter's fixed share.",
      },
    ],
  },
  {
    id: 'hajb',
    number: 7,
    slug: 'hajb',
    title: 'Hajb in Islamic Inheritance: Who Blocks Whom',
    category: 'residuary-heirs',
    icon: 'Shield',
    difficulty: 'Core Topic',
    readingMinutes: 8,
    summary: 'Understand the types of blocking rules and how heirs can be excluded.',
    metaTitle: 'Hajb in Islamic Inheritance: Who Blocks Whom, with Examples',
    metaDescription:
      'Hajb (blocking) in Islamic inheritance: complete and partial blocking, the order of residuary heirs, whether nephews inherit, and worked examples.',
    relatedGlossaryTerms: ['Hajb'],
    sourceIds: ['bukhari-6732'],
    relatedCases: ['wife-and-both-parents', 'wife-daughter-and-brother', 'sister-with-a-daughter'],
    quickAnswer:
      "Hajb is blocking: a nearer relative excludes or reduces a more distant one. The husband, wife, father, mother, son and daughter are never excluded, and a son, father or Hanafi grandfather excludes every brother and sister.",
    sections: [
      {
        heading: 'Blocking versus impediments',
        body:
          "Hajb is the exclusion or reduction of an heir because a nearer relative survives. It is different from an impediment such as homicide or difference of religion, which excludes a person entirely.\n\nThe difference matters: a person excluded by an impediment is treated as absent and affects no one else. A person blocked by Hajb can still reduce others. Two brothers blocked by the father still [reduce the mother](/learn/parents-and-grandparents) from 1/3 to 1/6.",
      },
      {
        heading: 'Complete and partial blocking',
        body:
          "Complete blocking (hajb al-hirman) removes an heir entirely: a son blocks his own son, and a father blocks the paternal grandfather.\n\nPartial blocking (hajb al-nuqsan) moves an heir to a smaller share: a child reduces [a husband](/learn/spouses-in-faraid) from 1/2 to 1/4, a wife from 1/4 to 1/8, and a mother from 1/3 to 1/6.",
      },
      {
        heading: 'Who can only be reduced, never removed',
        body:
          "Complete blocking never touches the closest family: both spouses, both parents, and sons and daughters. Partial blocking can still apply to them, as the examples above show. The [foundations lesson](/learn/foundations-of-inheritance) explains why these six form the core of every case.",
      },
      {
        heading: 'Three principles that decide who blocks whom',
        body:
          "Whoever is related through a person is blocked by that person. A father blocks the paternal grandfather, and a son blocks the son's son. The exception is the mother: she does not block the maternal siblings, even though they are related through her.\n\nThe nearer blocks the more distant. A son blocks a son's son; a brother blocks a nephew; a nephew blocks an uncle.\n\nThe stronger tie blocks the weaker at the same level. A full brother blocks a paternal half-brother, because he is related through both parents.",
      },
      {
        heading: 'The order of residuary heirs',
        body:
          "When the fixed shares are paid, the remainder goes to the first male relative in this order. Each group blocks everyone below it:\n\n1. Sons, then sons' sons however far down.\n\n2. The father, then the paternal grandfather.\n\n3. Full brothers, then paternal half-brothers.\n\n4. Full brothers' sons, then paternal half-brothers' sons, and their sons.\n\n5. Full paternal uncles, then paternal half-uncles.\n\n6. The sons of those uncles (cousins), and their sons.\n\nWithin a group, the nearer generation comes first, and at the same generation a tie through both parents beats a tie through the father alone. Sisters and daughters join this order only alongside a brother of their own level, or when sisters become residuary with a daughter.",
      },
      {
        heading: 'Do nephews inherit in Islam?',
        body:
          "A brother's son inherits only when the deceased left no son, no son's son, no father, no paternal grandfather and no brother. Then he takes the remainder after the fixed shares. A full brother's son also comes before a paternal half-brother's son.\n\nA sister's children never inherit as primary heirs: they are distant relatives (dhawil arham), like a daughter's children. Nieces, including a brother's daughter, are in the same position.",
      },
      {
        heading: 'Blocking in three worked examples',
        body:
          "Each uses a net estate of PKR 12,000,000.\n\nA man leaves his wife, one son and two full brothers. The son blocks both brothers. The wife takes 1/8 (1,500,000) and the son the remaining 10,500,000.\n\nA man leaves his wife, one full brother's son and three paternal half-brother's sons. The full nephew's stronger tie blocks the three half-nephews. The wife takes 1/4 (3,000,000), because there is no child, and the full nephew the remaining 9,000,000.\n\nA man leaves one daughter and one paternal half-brother's son. A daughter does not block nephews, so the daughter takes 1/2 (6,000,000) and the nephew the other 6,000,000.",
      },
      {
        heading: 'The most important blocking rules in practice',
        body:
          "[A son or son's son](/learn/children-and-grandchildren) blocks every brother, sister, nephew and uncle of the deceased.\n\nA father, or in the Hanafi school a paternal grandfather, blocks every brother and sister of any kind.\n\nAny child or son's child, including a daughter, [blocks maternal siblings](/learn/full-and-half-siblings). A daughter does not block the deceased's brothers, as the [wife, daughter and brother case](/common-cases/wife-daughter-and-brother) shows.\n\nTwo or more daughters block son's daughters unless a son's son is present, and two or more full sisters block paternal half-sisters unless a paternal half-brother is present.",
      },
    ],
    faqs: [
      {
        question: 'Can a blocked heir still affect other shares?',
        answer: "Yes. Siblings blocked by the father still reduce the mother to 1/6. Only someone excluded by an impediment has no effect.",
      },
      {
        question: 'Does a daughter block the deceased\'s brothers?',
        answer: "No. A daughter takes her fixed share and full or paternal brothers take the remainder. Only a son or son's son blocks them.",
      },
      {
        question: "Which heirs can never be excluded?",
        answer: "The husband, wife, father, mother, son and daughter. Their shares can be reduced but never removed.",
      },
      {
        question: "Does a paternal grandfather block the deceased's brothers?",
        answer: "Yes, in the Hanafi school he blocks all brothers and sisters, just as the father does. The other schools let them share with him.",
      },
      {
        question: 'Do nephews get a share if the deceased has a brother?',
        answer: "No. A living brother blocks all nephews, including his own sons. Nephews inherit only when no brother, son, father or paternal grandfather survives.",
      },
      {
        question: "Does a son block his cousins and nephews?",
        answer: "Yes. A son blocks every brother of the deceased and everyone related through them, including nephews and cousins.",
      },
    ],
  },
  {
    id: 'kalalah',
    number: 8,
    slug: 'kalalah',
    title: 'Kalalah Meaning in Islam: Inheritance With No Child or Father',
    category: 'residuary-heirs',
    icon: 'GitBranch',
    difficulty: 'Intermediate',
    readingMinutes: 7,
    summary: 'What is kalalah and how inheritance is resolved in its cases.',
    metaTitle: "Kalalah Meaning in Islam (Qur'an 4:12 and 4:176) Explained",
    metaDescription:
      "What kalalah means in Islam: the word, Abu Bakr's definition, why it lets brothers and sisters inherit, verses 4:12 and 4:176, and examples in amounts.",
    relatedGlossaryTerms: ['Kalalah'],
    sourceIds: ['quran-4-12', 'quran-4-176'],
    relatedCases: ['siblings-in-kalalah', 'mother-and-full-sisters', 'awl-example'],
    quickAnswer:
      "Kalalah is a person who dies leaving no child or son's child and no father (or, in the Hanafi school, paternal grandfather). Its shares for brothers and sisters come from Qur'an 4:12 for maternal siblings and 4:176 for full and paternal ones. Full and paternal siblings can also take a remainder alongside daughters, but maternal siblings inherit only in kalalah.",
    sections: [
      {
        heading: 'Defining kalalah',
        body:
          "A person dies as kalalah when they leave no child or son's child and no father. In the Hanafi school the [paternal grandfather](/learn/parents-and-grandparents) counts as a father here. The word appears twice in Surah An-Nisa, in verses 12 and 176, both times to introduce the shares of brothers and sisters.\n\nThe last verse revealed on inheritance, 4:176, opens: \"They ask you for a ruling. Say: Allah gives you a ruling concerning kalalah.\" Umar ibn al-Khattab said he wished the Prophet (peace be upon him) had explained kalalah to the Companions in more detail, which shows how carefully they approached it.",
      },
      {
        heading: 'Where the word comes from',
        body:
          "Classical scholars connect kalalah with the Arabic iklil, a crown or band that encircles the head. A kalalah's heirs surround them from the sides, as brothers, sisters and other relatives, but none come from the direct line above or below, no parent and no child. Others link it to kall, weariness, because the line of descent has run out.\n\nAbu Bakr, asked to define it, said he understood kalalah to be a person who leaves neither child nor father, and Umar later followed his view. This became the agreed meaning in the Sunni schools.",
      },
      {
        heading: 'When verse 4:176 was revealed',
        body:
          "Jabir ibn Abdullah reported that he fell seriously ill at a time when his only heirs were his sisters, and asked the Prophet (peace be upon him) how his wealth should be divided. The verse on kalalah was revealed in reply (Sahih Muslim). It is why the verse speaks first of a man who leaves a sister, and then of two sisters.",
      },
      {
        heading: 'Two verses, two kinds of sibling',
        body:
          "Verse 12 gives one sibling 1/6 and two or more 1/3, shared equally. Scholars agree this verse is about [maternal siblings](/learn/full-and-half-siblings): some Companions recited it with the words \"from the mother\".\n\nVerse 176 gives a single sister 1/2, two sisters 2/3, and brothers and sisters together the 2:1 ratio. This verse is about full and paternal siblings.",
      },
      {
        heading: 'Why it matters',
        body:
          "Kalalah is the gateway for [every sibling to inherit](/common-cases/siblings-in-kalalah). Outside kalalah, no full or paternal sibling inherits; maternal siblings additionally need there to be no daughter or son's daughter.",
      },
      {
        heading: 'Worked kalalah cases (estate PKR 12,000,000)',
        body:
          "A husband, one maternal sibling and one full brother: husband 1/2 = 6,000,000; maternal sibling 1/6 = 2,000,000; full brother takes the remaining 4,000,000.\n\nA wife, the mother and two full sisters: wife 1/4 = 3,000,000; mother 1/6 = 2,000,000 (reduced by the two sisters); sisters 2/3 = 8,000,000. The shares add up to 13/12 of the estate, so [Awl](/learn/awl) reduces each in proportion: wife 2,769,231; mother 1,846,154; sisters 3,692,308 each.\n\nThe mother and one full brother only: mother 1/3 = 4,000,000 (one sibling does not reduce her); brother 8,000,000.\n\nA wife, one full brother and two full sisters: wife 1/4 = 3,000,000. The remaining 9,000,000 is split into four parts, two for the brother and one for each sister: brother 4,500,000; each sister 2,250,000.",
      },
    ],
    faqs: [
      {
        question: 'Is a person with daughters but no son a kalalah?',
        answer: "No. Kalalah requires no child at all. With a daughter, full and paternal siblings can still inherit the remainder, but the case is not kalalah.",
      },
      {
        question: 'Does the mother block siblings in kalalah?',
        answer: 'No. The mother inherits alongside the siblings, and two or more siblings reduce her to 1/6.',
      },
      {
        question: "What does kalalah mean?",
        answer: "It describes a person who dies without a child or son's child and without a father. The Qur'an uses the word in verses 4:12 and 4:176 to introduce the shares of brothers and sisters.",
      },
      {
        question: "Do half-siblings inherit in kalalah?",
        answer: "Paternal half-siblings inherit unless a full brother blocks them. Maternal half-siblings take 1/6 for one or 1/3 shared equally for two or more.",
      },
      {
        question: "Does a living paternal grandfather prevent kalalah?",
        answer: "In the Hanafi school, yes. He blocks brothers and sisters just as the father does.",
      },
    ],
  },
  {
    id: 'awl',
    number: 9,
    slug: 'awl',
    title: 'Awl in Islamic Inheritance: When the Shares Exceed the Estate',
    category: 'special-rules',
    icon: 'Scale',
    difficulty: 'Advanced',
    readingMinutes: 8,
    summary: 'When total shares exceed the estate and how Awl adjusts the fractions.',
    metaTitle: 'Awl in Islamic Inheritance: Meaning, Method and Examples',
    metaDescription:
      'What Awl means in Islamic inheritance, how the base number is raised, which families cause it, whether the shares "add up", and worked amounts.',
    relatedGlossaryTerms: ['Awl'],
    sourceIds: ['quran-4-11', 'quran-4-12'],
    relatedCases: ['awl-example', 'two-daughters-with-parents'],
    quickAnswer:
      "Awl is the proportional reduction used when the fixed shares add up to more than the whole estate. Every fixed share, the spouse's included, is scaled down by the same ratio by raising the common denominator, for example from 6 to 8.",
    sections: [
      {
        heading: 'When Awl is needed',
        body:
          "Each [fixed share](/learn/foundations-of-inheritance) is a fraction of the whole estate, and the Qur'an sets them independently. Sometimes the fractions due to the heirs who survive add up to more than one whole estate. This happens most often when a spouse, both parents or the mother, and daughters or sisters inherit together.",
      },
      {
        heading: 'How the adjustment works',
        body:
          "Awl reduces every fixed share by the same ratio, so that the total returns to exactly one. Each heir bears the shortfall in proportion to their share, and nobody is dropped. Awl is the one adjustment that [reduces a spouse](/learn/spouses-in-faraid).\n\nIn practice: write every share over a common denominator, add the numerators, and use that sum as the new denominator.",
      },
      {
        heading: 'Example: husband, mother and two full sisters',
        body:
          "[Husband 1/2, mother 1/6 and two full sisters 2/3](/common-cases/awl-example). Over a denominator of 6: 3 + 1 + 4 = 8. The denominator rises from 6 to 8.\n\nOn PKR 12,000,000: husband 3/8 = 4,500,000; mother 1/8 = 1,500,000; sisters 4/8 = 6,000,000 (3,000,000 each). Without Awl, the shares would have come to 16,000,000.",
      },
      {
        heading: 'The Minbariyya case',
        body:
          "A man leaves [his wife, two daughters and both parents](/common-cases/two-daughters-with-parents): wife 1/8, daughters 2/3, father 1/6, mother 1/6. Over 24: 3 + 16 + 4 + 4 = 27. The case is named after the minbar (pulpit): according to a classical report, Ali ibn Abi Talib was asked about it during a sermon and answered at once that the wife's eighth had become a ninth, since 3/27 is 1/9.\n\nOn PKR 12,000,000: wife 1,333,333; daughters 3,555,556 each; father 1,777,778; mother 1,777,778.",
      },
      {
        heading: 'Which families raise which base',
        body:
          "Classical Faraid works with seven base denominators: 2, 3, 4, 6, 8, 12 and 24. Only 6, 12 and 24 can rise, and only in these patterns (no child or father unless stated):\n\n6 becomes 7: a husband and two full sisters (3 + 4).\n\n6 becomes 8: a husband, the mother and two full sisters (3 + 1 + 4).\n\n6 becomes 9: as above, plus one maternal sibling (3 + 1 + 4 + 1).\n\n6 becomes 10: as above, but with two maternal siblings sharing 1/3 (3 + 1 + 4 + 2).\n\n12 becomes 13: a wife, the mother and two full sisters (3 + 2 + 8).\n\n12 becomes 15: a husband, two daughters and both parents (3 + 8 + 2 + 2).\n\n12 becomes 17: a wife, the mother, two full sisters and two maternal siblings (3 + 2 + 8 + 4).\n\n24 becomes 27: the Minbariyya above (3 + 16 + 4 + 4).",
      },
      {
        heading: 'Example: base 12 raised to 15',
        body:
          "A woman leaves her husband, two daughters and both parents. With children present, the husband takes 1/4, the daughters 2/3 and each parent 1/6. Over 12 that is 3 + 8 + 2 + 2 = 15, so every share is read out of 15.\n\nOn PKR 12,000,000: husband 3/15 = 2,400,000; daughters 8/15 = 6,400,000 (3,200,000 each); father 2/15 = 1,600,000; mother 2/15 = 1,600,000.",
      },
      {
        heading: "Do the Qur'an's shares \"not add up\"?",
        body:
          "A common objection is that the fractions in Surah An-Nisa sometimes total more than one, so the verses must contain an error. The objection misreads what the verses do. Each verse states what one heir is entitled to in relation to the estate. It does not claim that every heir named in the chapter will survive together, and in most families the fractions plus the residue come to exactly one.\n\nWhen a particular family does combine claims worth more than the estate, the situation is the same as an estate whose debts exceed its assets: every claim is valid, and each is paid in proportion. The Companions recognised this immediately, which is why Awl was settled within a generation of the Prophet (peace be upon him) and has been applied ever since. The rare cases that need it are exactly the ones listed above.",
      },
      {
        heading: 'Origin',
        body:
          "Awl first arose under Umar ibn al-Khattab, who adopted it after consulting the Companions. They compared the estate to a debtor whose assets fall short of his debts, where each creditor takes a proportional cut. Ibn Abbas did not accept Awl, but the four schools follow Umar's ruling.",
      },
    ],
    faqs: [
      {
        question: "Does Awl reduce the spouse's share?",
        answer: 'Yes. Every fixed share, including the husband\'s or wife\'s, is reduced by the same ratio.',
      },
      {
        question: 'Can Awl happen when there is a son?',
        answer: 'Rarely in practice, because a son takes the remainder rather than a fixed share. Awl arises from fixed shares only.',
      },
      {
        question: "What is Awl in simple words?",
        answer: "When the fixed shares add up to more than the whole estate, every share is reduced in the same proportion so the total becomes exactly one.",
      },
      {
        question: "Which heirs are reduced by Awl?",
        answer: "Every fixed-share heir in the case, in proportion to their share. Nobody is dropped.",
      },
      {
        question: "Who introduced Awl?",
        answer: "Umar ibn al-Khattab, after consulting the Companions, when the first such case arose. The four Sunni schools follow his ruling.",
      },
    ],
  },
  {
    id: 'radd',
    number: 10,
    slug: 'radd',
    title: 'Radd in Islamic Inheritance: Returning the Surplus',
    category: 'special-rules',
    icon: 'ChartPie',
    difficulty: 'Advanced',
    readingMinutes: 8,
    summary: 'When there is a remainder and how it is returned to eligible heirs.',
    metaTitle: 'Radd in Islamic Inheritance: Meaning, Rules and Examples',
    metaDescription:
      'What Radd means in Islamic inheritance: when a surplus is returned, who can receive it, why the spouse is excluded in the Hanafi school, and examples.',
    relatedGlossaryTerms: ['Radd'],
    sourceIds: ['quran-4-11', 'quran-4-12'],
    relatedCases: ['radd-example', 'mother-and-full-sisters'],
    quickAnswer:
      "Radd returns a surplus to the fixed-share heirs when their shares add up to less than the estate and no residuary heir exists. In the Hanafi school the spouse never receives Radd; the surplus goes to blood relatives in proportion to their shares.",
    sections: [
      {
        heading: 'When Radd applies',
        body:
          "Radd is the opposite of [Awl](/learn/awl). When the fixed shares add up to less than the whole estate and there is no residuary heir to take the remainder, the surplus is returned to the fixed-share heirs. Radd cannot happen while any residuary heir, even a distant cousin through the father's line, is alive.",
      },
      {
        heading: 'Who can receive Radd',
        body:
          "Only blood relatives with a fixed share take part: the mother, a grandmother, daughters, son's daughters, full sisters, paternal half-sisters and maternal brothers and sisters.\n\nThe father and paternal grandfather never appear in a Radd case, for a different reason: whenever either of them is alive, he is himself a residuary heir and takes any remainder. A surplus can only be left over when no such male relative exists.",
      },
      {
        heading: 'The spouse is excluded',
        body:
          "In the Hanafi school Radd follows blood relationship, so it [never goes to a husband or wife](/common-cases/radd-example). The spouse keeps exactly their Qur'anic fraction and the surplus goes to the blood relatives.",
      },
      {
        heading: 'How the surplus is shared',
        body:
          "Without a spouse, the surplus is divided in proportion to the fixed shares, which in practice means dividing the whole estate in that proportion. A mother (1/6) and a daughter (1/2) stand at 1 to 3, so the estate is split into 4 parts: on PKR 12,000,000, mother 3,000,000 and daughter 9,000,000.\n\nWith a spouse, give [the spouse their share](/learn/spouses-in-faraid) first, then divide everything left among the blood relatives in proportion to their shares. A wife, a mother and a daughter on PKR 12,000,000: wife 1/8 = 1,500,000. The remaining 10,500,000 is split 1 to 3: mother 2,625,000, daughter 7,875,000.",
      },
      {
        heading: 'Two more examples',
        body:
          "Three blood heirs: a man leaves his mother, one daughter and one son's daughter, and no male relative on his father's side. Their shares are 1/6, 1/2 and 1/6, a ratio of 1 to 3 to 1, so the estate is split into five parts. On PKR 12,000,000: mother 2,400,000; daughter 7,200,000; son's daughter 2,400,000.\n\nMother and maternal siblings: a woman leaves her mother and two maternal half-brothers. Because there are two siblings, the mother takes 1/6, and the brothers share 1/3. The ratio is 1 to 2, so the mother receives 4,000,000 and each brother 4,000,000.",
      },
      {
        heading: 'Radd and Awl compared',
        body:
          "Both adjust fixed shares that do not total exactly one, in opposite directions. Awl applies when the shares add up to more than the estate, and it reduces every fixed share, the spouse's included. Radd applies when they add up to less and no residuary heir exists, and it increases only the blood relatives' shares. A case can never need both. Radd never applies while a son, father or any other residuary heir is alive to take the remainder; Awl can, when the fixed shares alone already exceed the estate, as in the Minbariyya, where the father is present with a fixed 1/6.",
      },
      {
        heading: 'When only a spouse remains',
        body:
          "If the spouse is the only relative, they take 1/2 or 1/4. Classically the remainder goes to [distant relatives (dhawil arham)](/glossary), such as a daughter's children or a maternal uncle, and then to the public treasury. Many later Hanafi scholars allow it to be returned to the spouse when no relative exists and no functioning treasury distributes it. The calculator does not decide this case; take it to a scholar.",
      },
    ],
    faqs: [
      {
        question: 'Does the wife get the surplus if there is no son?',
        answer: 'No. In the Hanafi school the surplus goes to blood relatives such as daughters or the mother, never to the spouse.',
      },
      {
        question: 'Why does a daughter sometimes get more than half?',
        answer: 'When there is no son and no residuary relative on the father\'s side, the surplus after the fixed shares is returned to her through Radd.',
      },
      {
        question: "What is Radd in simple words?",
        answer: "Radd means return. When the fixed shares leave a surplus and nobody is entitled to the remainder, the surplus is returned to the blood relatives in proportion to their shares.",
      },
      {
        question: "Does Radd happen if the deceased has a brother?",
        answer: "No. A brother is a residuary heir and takes the remainder, so there is no surplus to return.",
      },
      {
        question: "How is Radd shared between a mother and a daughter?",
        answer: "In proportion to their shares, 1/6 to 1/2, which is 1 to 3. The mother ends up with 1/4 of the estate and the daughter with 3/4.",
      },
    ],
  },
  {
    id: 'worked-examples',
    number: 11,
    slug: 'worked-examples',
    title: 'How to Calculate Inheritance in Islam: Worked Examples',
    category: 'worked-examples',
    icon: 'ClipboardList',
    difficulty: 'Case-Based',
    readingMinutes: 12,
    summary: 'Step-by-step solved cases to strengthen understanding and build confidence.',
    metaTitle: 'How to Calculate Inheritance in Islam: 8 Worked Examples',
    metaDescription:
      'How to divide inheritance in Islam step by step, with eight fully worked examples and amounts: children, parents, Umariyyatayn, Awl, Minbariyya and Radd.',
    relatedGlossaryTerms: ['Awl', 'Radd', 'Umariyyatayn', "Asabah ma'a al-ghayr"],
    sourceIds: ['quran-4-11', 'quran-4-12', 'quran-4-176', 'bukhari-6732'],
    relatedCases: ['wife-son-daughter', 'awl-example', 'radd-example'],
    quickAnswer:
      "To calculate inheritance in Islam, every case follows the same steps: settle debts and bequests, list the heirs, remove anyone blocked, assign fixed shares, give the remainder to the nearest residuary heir, then apply Awl or Radd if the shares do not add up to one.",
    sections: [
      {
        heading: 'How to calculate inheritance in Islam, step by step',
        body:
          "1. Find the distributable estate. Take everything the deceased owned, then pay the funeral costs, every debt (including a wife's unpaid mahr) and any bequest of up to one-third. Only what is left is inherited.\n\n2. List every relative alive at the moment of death: spouse, children, grandchildren through sons, parents, grandparents, brothers and sisters, and so on.\n\n3. Remove anyone [blocked](/learn/hajb) by a nearer relative. A son, for example, blocks all brothers and sisters, and a father blocks the grandfather.\n\n4. Give each fixed-share heir their fraction (1/2, 1/4, 1/8, 2/3, 1/3 or 1/6). Write them over one base number, such as 24, so each share becomes a whole number of parts.\n\n5. Give whatever is left to the nearest residuary heir. When sons and daughters share it, count each son as two parts and each daughter as one; the lesson on [how children inherit](/learn/children-and-grandchildren) explains the rule.\n\n6. Check the total. If the parts add up to more than the base, raise the base to the total ([Awl](/learn/awl)). If they add up to less and no residuary heir exists, share the surplus among the blood relatives in proportion to their shares ([Radd](/learn/radd)).\n\nEach example below uses a distributable estate of PKR 12,000,000. The fractions are the same in any currency, so the same working applies to an estate in pounds or dollars.",
      },
      {
        heading: 'Example 1: wife, two sons, one daughter, father, mother',
        body:
          "Fixed shares, all reduced because there are children: wife 1/8, mother 1/6, father 1/6. Together they make 11/24, leaving 13/24 for the children [at 2:1](/common-cases/wife-son-daughter) (5 units).\n\nAmounts: wife 1,500,000; mother 2,000,000; father 2,000,000; the remaining 6,500,000 gives 1,300,000 per unit, so each son 2,600,000 and the daughter 1,300,000.",
      },
      {
        heading: 'Example 2: husband, mother, father (Umariyyatayn)',
        body:
          "No children, so the husband takes 1/2. The mother takes [1/3 of what is left](/common-cases/wife-and-both-parents), not of the whole, and the father takes the rest.\n\nAmounts: husband 6,000,000; mother 2,000,000; father 4,000,000.",
      },
      {
        heading: "Example 3: wife, daughter, son's daughter, full sister",
        body:
          "Wife 1/8 (there are descendants). Daughter 1/2. The son's daughter takes 1/6 to complete the 2/3 for daughters as a class. The full sister [becomes residuary through the daughters](/common-cases/sister-with-a-daughter) and takes the remainder: 1 - 1/8 - 1/2 - 1/6 = 5/24.\n\nAmounts: wife 1,500,000; daughter 6,000,000; son's daughter 2,000,000; sister 2,500,000.",
      },
      {
        heading: 'Example 4: husband, mother, two full sisters (Awl)',
        body:
          "Husband 1/2, mother 1/6 (two siblings), sisters 2/3. Over 6: 3 + 1 + 4 = 8, so the [denominator rises to 8](/common-cases/awl-example).\n\nAmounts: husband 4,500,000; mother 1,500,000; sisters 3,000,000 each.",
      },
      {
        heading: 'Example 5: wife, two daughters, father, mother (Minbariyya)',
        body:
          "Wife 1/8, daughters 2/3, father 1/6, mother 1/6. Over 24: 3 + 16 + 4 + 4 = 27, so the denominator rises to 27.\n\nAmounts: wife 1,333,333; daughters 3,555,556 each; father 1,777,778; mother 1,777,778 (rounded to the rupee). Without the wife, the same family is the case of [two daughters with parents](/common-cases/two-daughters-with-parents), where the shares add up exactly.",
      },
      {
        heading: 'Example 6: mother and one daughter (Radd)',
        body:
          "Mother 1/6, daughter 1/2. They add up to 2/3, and there is no residuary heir. The surplus is [returned](/learn/radd) in proportion 1 to 3.\n\nAmounts: mother 3,000,000; daughter 9,000,000. If the father were also alive, he would take the surplus as residuary heir and there would be no Radd: see [parents and one daughter](/common-cases/parents-one-daughter).",
      },
      {
        heading: 'Example 7: wife, father, mother and two full brothers',
        body:
          "No children, so the wife takes 1/4. The father blocks both brothers, so they inherit nothing. But two or more siblings still reduce the mother from 1/3 to 1/6, even though they are blocked themselves. Because of them, this is not an Umariyyatayn case. The father takes the remainder.\n\nAmounts: wife 3,000,000; mother 2,000,000; father 7,000,000; brothers nothing. Brothers and sisters inherit only when the deceased left no son, son's son, father or paternal grandfather; the [brother and sister shares guide](/guides/brother-and-sister-share-in-inheritance) explains the rest.",
      },
      {
        heading: 'Example 8: wife, one daughter and a full brother',
        body:
          "Wife 1/8 (there is a child). The daughter alone takes 1/2. There is no son, so the remainder goes to the nearest male relative on the father's side, here his brother, as [residuary heir](/common-cases/wife-daughter-and-brother).\n\nAmounts: wife 1,500,000; daughter 6,000,000; brother 4,500,000. If the brother had died, the remainder would pass to a nephew, then a paternal uncle; only if none of them existed would it return to the daughter through Radd.",
      },
      {
        heading: 'Common mistakes when calculating inheritance',
        body:
          "Dividing equally among everyone. Heirs in the same group share their portion equally, such as two wives or three sons, but each group's portion comes from the fixed fractions, and when men and women share a remainder each man takes twice as much. Maternal brothers and sisters are the exception: they share equally.\n\nForgetting the spouse. The wife or husband always inherits and must be given their share before anything goes to the children or relatives.\n\nGiving the mother a third in every case. She takes 1/6 whenever there is a child or two or more siblings, and 1/3 of the remainder in Umariyyatayn.\n\nGiving brothers a share when there is a son or the father is alive. Either one blocks them completely.\n\nCalculating on the gross estate. Debts, including unpaid mahr, and any bequest come out first.",
      },
      {
        heading: 'How to divide a house or land between the heirs',
        body:
          "The fractions apply to the value of each asset, not only to cash. Once the shares are known, the heirs choose how to settle a house or a plot:\n\nDivide it physically, if it can be split fairly. In Example 1, a 24-marla plot would give the wife 3 marla, the mother and father 4 marla each, each son 5.2 marla and the daughter 2.6 marla, because the shares are 1/8, 1/6, 1/6, 13/60 and 13/120.\n\nSell it and divide the money in the same fractions, or let one heir buy out the others at an agreed value. If the property earns rent before it is divided, the rent is shared in the same fractions too.\n\nWhichever route the family takes, agree the valuation, write it down, and make sure every heir, especially the women, has agreed freely.",
      },
      {
        heading: 'Practice with the calculator',
        body:
          "Try each of these families in [the Islamic inheritance calculator](/) and compare the result with the working above. The detailed view shows every step, including the denominator change in Awl and the proportions in Radd.",
      },
    ],
    faqs: [
      {
        question: 'How do you divide inheritance between sons and daughters?',
        answer:
          "After the other heirs' fixed shares, count each son as two parts and each daughter as one, and divide the remainder by the total. With 2 sons and 1 daughter there are 5 parts: each son gets 2/5 of the remainder and the daughter 1/5.",
      },
      {
        question: 'Can inheritance be divided before death?',
        answer:
          'No. Inheritance only begins at death. What a parent gives during life is a gift (hiba), which belongs to the recipient once handed over, but it is not a division of inheritance and does not reduce anyone\'s share later.',
      },
      {
        question: 'Why use a common denominator?',
        answer: 'It lets every share be written as a whole number of parts, which makes Awl and Radd simple: add the parts and use the sum as the new denominator.',
      },
      {
        question: 'How should amounts that do not divide evenly be rounded?',
        answer: 'Round to the smallest practical unit and give any leftover rupee to one heir by agreement. The fractions remain the true shares.',
      },
      {
        question: "What is the first step in any inheritance calculation?",
        answer: "Settle the estate: pay funeral costs, debts and any valid bequest. The shares apply only to what remains.",
      },
      {
        question: "Does the calculator handle Awl and Radd?",
        answer: "Yes. It applies both automatically and shows the working in the detailed result.",
      },
      {
        question: "Which estate figure should I enter in the calculator?",
        answer: "The distributable estate: what remains after funeral costs, debts and any bequest of up to one-third.",
      },
    ],
  },
];

/** The lessons live on this build's release date (see release/release-schedule.json). */
export const LESSONS: Lesson[] = ALL_LESSONS.filter((lesson) => isPathReleased(`/learn/${lesson.slug}`));
