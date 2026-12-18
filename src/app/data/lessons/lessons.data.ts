import { Lesson } from './lesson.model';

/**
 * English lesson content. Section bodies may hold several paragraphs separated
 * by a blank line. Worked amounts were checked by hand against the
 * calculator's Hanafi rules so every example adds up to the whole estate.
 * Localized files override `sections` wholesale, so the extra depth here only
 * affects the English pages.
 */
export const LESSONS: Lesson[] = [
  {
    id: 'foundations-of-inheritance',
    number: 1,
    slug: 'foundations-of-inheritance',
    title: 'Foundations of Inheritance',
    category: 'foundations',
    icon: 'BookOpen',
    difficulty: 'Beginner',
    readingMinutes: 9,
    summary: 'Introduction to Faraid, its sources, principles, and key terminology.',
    metaTitle: 'Foundations of Islamic Inheritance (Faraid) | Miraath Guide',
    metaDescription:
      'Learn the foundations of Islamic inheritance: what Faraid is, its Qur\'anic sources, who can inherit, what prevents inheritance, and the steps of every calculation.',
    relatedGlossaryTerms: ['Faraid', 'Mirath', 'Ashab al-Furud', 'Asabah'],
    sourceIds: ['quran-4-11', 'quran-4-12', 'quran-4-176', 'bukhari-6732'],
    relatedCases: ['wife-son-daughter', 'parents-one-daughter'],
    quickAnswer:
      "Faraid is the fixed system Islam sets for dividing a deceased person's estate, taken from Qur'an 4:11, 4:12 and 4:176 and the Sunnah. After funeral costs, debts and any bequest of up to one-third, close relatives receive fixed fractions and the nearest male relative takes what remains.",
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
        heading: 'What makes someone an heir',
        body:
          "Three conditions must be met: the person whose estate is being divided has died (or been declared dead by a court); the heir was alive at that moment, even if only briefly; and there is a recognised tie between them.\n\nThe ties that create inheritance are blood relationship (nasab) and a valid marriage (nikah). A third tie, the patronage of a freed slave (wala), appears in the classical books but has no practical application today.\n\nAn adopted child, a step-child, a foster child and a daughter-in-law are not heirs, however close the relationship. They can be provided for through a bequest of up to one-third.",
      },
      {
        heading: 'What prevents inheritance',
        body:
          "Some people who meet the conditions are still excluded because of an impediment (mani). In the Hanafi school the main impediments are homicide and difference of religion.\n\nHomicide: an heir who unlawfully kills the person they would inherit from receives nothing.\n\nDifference of religion: a Muslim does not inherit from a non-Muslim, nor a non-Muslim from a Muslim (Sahih al-Bukhari and Sahih Muslim). A Christian wife, for example, does not inherit from her Muslim husband, although he may leave her up to one-third by bequest.\n\nA person excluded by an impediment is treated as if they did not exist: they block no one and reduce no one's share. The calculator assumes every relative you enter is eligible, so a case involving an impediment should be taken to a scholar.",
      },
      {
        heading: 'Three groups of heirs',
        body:
          "Fixed-share heirs (Ashab al-Furud) receive a fraction named in the Qur'an or Sunnah: 1/2, 1/4, 1/8, 2/3, 1/3 or 1/6. There are twelve of them: four men (husband, father, paternal grandfather and maternal half-brother) and eight women (wife, mother, grandmother, daughter, son's daughter, full sister, paternal half-sister and maternal half-sister).\n\nResiduary heirs (Asabah) take what is left after the fixed shares, following the hadith: \"Give the fixed shares to those entitled to them, and whatever remains goes to the nearest male relative\" (Sahih al-Bukhari 6732). They are ranked in order: sons and their sons, then the father and grandfather, then brothers and their sons, then paternal uncles and their sons.\n\nDistant relatives (Dhawil Arham), such as a daughter's children or a maternal uncle, inherit only when there is no heir from the first two groups.",
      },
      {
        heading: 'The steps of every calculation',
        body:
          "Every Faraid case, simple or complex, is worked out in the same order:\n\n1. Settle the estate: pay funeral costs, debts and any valid bequest.\n\n2. List the surviving relatives.\n\n3. Remove anyone who is blocked by a nearer relative ([Hajb](/learn/hajb)).\n\n4. Give each fixed-share heir their fraction.\n\n5. Give what remains to the nearest residuary heir.\n\n6. If the fixed shares add up to more than the estate, reduce them all in proportion ([Awl](/learn/awl)). If they leave a surplus and no residuary heir exists, return it to the blood relatives ([Radd](/learn/radd)).\n\nThe rest of these lessons take each step in turn.",
      },
    ],
    faqs: [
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
    title: 'Estate Before Distribution',
    category: 'foundations',
    icon: 'FileSpreadsheet',
    difficulty: 'Core Topic',
    readingMinutes: 8,
    summary: 'Identify estate components, debts, wasiyyah, and expenses before distribution.',
    metaDescription:
      'What must be paid before an Islamic inheritance is divided: funeral costs, debts including unpaid mahr, a bequest of up to one-third, and how to find the distributable estate.',
    relatedGlossaryTerms: ['Mirath', 'Wasiyyah'],
    sourceIds: ['quran-4-11', 'quran-4-12'],
    relatedCases: ['wife-son-daughter'],
    quickAnswer:
      "Before any inheritance share is calculated, pay the funeral costs, then every debt (including the wife's unpaid mahr), then any bequest of up to one-third of what is left. Only the remainder, the distributable estate, is divided among the heirs.",
    sections: [
      {
        heading: 'Start with what the deceased actually owned',
        body:
          "Before anything is paid, separate what belonged to the deceased from what did not. Property that was jointly owned is divided first, and only the deceased's portion enters the estate. Items held in trust for someone else are returned. Gifts the deceased completed during their life, such as a house transferred to a child, already belong to the recipient.\n\nTwo situations cause frequent disputes. A family home often has several contributors; each contribution should be established before the deceased's share is identified. Bank accounts, pensions and insurance policies often name a nominee; many scholars treat the nominee as a trustee who must distribute the money by Faraid rather than as its owner, so check the position with a scholar before treating it as one person's property.",
      },
      {
        heading: 'Four things come before Faraid',
        body:
          "The Qur'an repeats that the shares apply \"after any bequest made or debt\" (4:11-12). From the deceased's own property, these are paid in order:\n\n1. Funeral and burial costs, at a reasonable level, neither extravagant nor stingy.\n\n2. Debts owed to people: loans, unpaid bills and wages, and [the wife's unpaid mahr](/guides/wife-share-in-inheritance). All debts are paid in full before any bequest.\n\n3. A valid bequest (wasiyyah) of up to one-third of what remains after debts.\n\n4. The remainder, the distributable estate, is divided among the heirs by Faraid.",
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
        heading: 'Common mistakes',
        body:
          "Applying the fractions to the gross estate instead of the distributable estate. Forgetting the wife's unpaid mahr. Treating the whole of a jointly owned house as the deceased's. Delaying the division for years, during which heirs die and the case becomes far more complex. [The calculator](/calculator) asks for the distributable estate directly, so settle these four steps first.",
      },
    ],
    faqs: [
      {
        question: 'Is unpaid mahr paid before inheritance?',
        answer: 'Yes. It is a debt the husband owed, paid in full from the estate before the inheritance shares are calculated.',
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
    title: 'Spouses in Faraid',
    category: 'fixed-share-heirs',
    icon: 'UsersRound',
    difficulty: 'Core Topic',
    readingMinutes: 8,
    summary: 'Shares of husbands and wives, with and without children.',
    metaDescription:
      'How husbands and wives inherit from each other in Islam: 1/2 or 1/4 for a husband, 1/4 or 1/8 for a wife, co-wives, divorce, and worked examples.',
    relatedGlossaryTerms: ['Ashab al-Furud'],
    sourceIds: ['quran-4-12'],
    relatedCases: ['wife-son-daughter', 'wife-and-both-parents', 'awl-example', 'radd-example'],
    quickAnswer:
      "A husband inherits 1/2 of his wife's estate, or 1/4 if she leaves a child. A wife inherits 1/4 of her husband's estate, or 1/8 if he leaves a child, and co-wives share that portion. A spouse can never be excluded, and does not share in Radd.",
    sections: [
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
        heading: 'Mahr is separate from inheritance',
        body:
          "A wife's unpaid mahr is a debt paid from the husband's estate before the inheritance is divided, and she then takes her inheritance share as well. If the wife dies with her mahr unpaid, the mahr is part of her estate, and her husband inherits his share of it along with her other heirs.",
      },
    ],
    faqs: [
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
    title: 'Parents and Grandparents',
    category: 'fixed-share-heirs',
    icon: 'UsersRound',
    difficulty: 'Core Topic',
    readingMinutes: 9,
    summary: 'Shares and rules for parents and ascendants in inheritance.',
    metaDescription:
      "How a mother, father, grandfather and grandmother inherit in Islam: the mother's 1/6 or 1/3, the father's three cases, Umariyyatayn, and the grandmother's 1/6.",
    relatedGlossaryTerms: ['Ashab al-Furud', 'Asabah', 'Umariyyatayn'],
    sourceIds: ['quran-4-11', 'bukhari-6732'],
    relatedCases: ['wife-and-both-parents', 'parents-one-daughter', 'two-daughters-with-parents'],
    quickAnswer:
      "A mother takes 1/6 if there is a child or two or more siblings, otherwise 1/3, or 1/3 of the remainder in Umariyyatayn. A father takes 1/6 with a son, 1/6 plus the remainder with only daughters, and everything left with no children. Grandparents step in only when the parent above them has died.",
    sections: [
      {
        heading: "The mother's share",
        body:
          "Qur'an 4:11 gives the mother one of three shares:\n\n1/6 if the deceased left a child or son's child, or two or more brothers or sisters of any kind. The siblings reduce her even when they are themselves blocked by the father and inherit nothing.\n\n1/3 of the whole estate when none of those are present.\n\n1/3 of what remains after the spouse in the two [Umariyyatayn](/common-cases/wife-and-both-parents) cases: when the only heirs are a husband or wife together with both parents.",
      },
      {
        heading: 'Umariyyatayn',
        body:
          "With a husband and both parents, a literal 1/3 for the mother would give her 1/3 and the father only 1/6, reversing the father's usual double share. Umar ibn al-Khattab ruled that she takes 1/3 of what is left after the spouse, and the Companions agreed.\n\nOn PKR 12,000,000 with a husband and both parents: husband 6,000,000; mother 2,000,000 (a third of the remaining 6,000,000); father 4,000,000. With a wife and both parents: wife 3,000,000; mother 3,000,000; father 6,000,000.",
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
        heading: 'Grandmothers',
        body:
          "A grandmother's share comes from the Sunnah: Abu Bakr gave the grandmother 1/6 after al-Mughirah ibn Shu'bah and Muhammad ibn Maslamah testified that the Prophet (peace be upon him) had done so ([Sunan Abi Dawud](/sources)).\n\nThe maternal and paternal grandmothers share this single 1/6 equally if both are eligible. The mother [blocks](/learn/hajb) every grandmother. The father blocks his own mother, but not the mother's mother. A nearer grandmother blocks a more distant one.",
      },
    ],
    faqs: [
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
    title: 'Children and Grandchildren',
    category: 'fixed-share-heirs',
    icon: 'UsersRound',
    difficulty: 'Core Topic',
    readingMinutes: 9,
    summary: "Shares of sons, daughters, and their children in different cases.",
    metaDescription:
      "How sons, daughters and grandchildren inherit in Islam: the 2:1 rule, a daughter's 1/2 or 2/3, when a son's daughter takes 1/6, and who blocks grandchildren.",
    relatedGlossaryTerms: ['Ashab al-Furud', 'Asabah'],
    sourceIds: ['quran-4-11', 'bukhari-6732'],
    relatedCases: ['wife-son-daughter', 'two-daughters-with-parents', 'wife-daughter-and-brother'],
    quickAnswer:
      "A son takes the remainder after the fixed shares, twice the share of each daughter. One daughter with no son takes 1/2, and two or more share 2/3. A son's children inherit only if there is no son, and a daughter's children are not primary heirs.",
    sections: [
      {
        heading: 'Sons',
        body:
          "A son has no fixed share. He is the first residuary heir and takes everything left after the fixed shares of the spouse and parents. Because he is always present to take the remainder, [Radd](/learn/radd) never happens while a son is alive, and his presence blocks every brother, sister, nephew and uncle of the deceased.",
      },
      {
        heading: 'Daughters, with and without a son',
        body:
          "Qur'an 4:11 gives daughters three possible positions:\n\nOne daughter with no son: a fixed 1/2.\n\nTwo or more daughters with no son: a fixed 2/3, shared equally.\n\nDaughters with a son: no fixed share. Sons and daughters take the remainder together, each son receiving twice what each daughter receives.\n\nOn PKR 12,000,000 with [a son and two daughters](/guides/brother-and-sister-share-in-inheritance) and no other heirs: the estate is 4 units (2 + 1 + 1), so the son takes 6,000,000 and each daughter 3,000,000.",
      },
      {
        heading: 'When there are only daughters',
        body:
          "Because daughters take fixed shares, there may be something left over. It goes to the nearest male relative on the father's side: the deceased's father, then his paternal grandfather, then his brother, nephew or paternal uncle. Only if no such relative exists is it returned to the daughters through Radd.\n\nOn PKR 12,000,000 with [a wife, two daughters and the deceased's full brother](/guides/daughter-share-in-inheritance): wife 1,500,000; daughters 8,000,000 (4,000,000 each); brother 2,500,000.",
      },
      {
        heading: "A son's children",
        body:
          "A son's son and son's daughter inherit only when there is no son. A son blocks all of his brother's children as well as his own.\n\nWith no children at all, the son's children step into their place: a son's son as residuary, a single son's daughter with 1/2, two or more with 2/3.\n\nWith exactly one daughter and no son's son, a son's daughter (or several together) takes 1/6, completing the 2/3 that daughters as a class can receive. This rests on the ruling of Ibn Mas'ud reported in Sahih al-Bukhari.\n\nWith two or more daughters, the 2/3 is used up and the son's daughter is blocked, unless a son's son of her level is present. He makes her residuary alongside him at 2:1.",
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
          "A son's children inherit only if the grandfather leaves no son. If he does, they are blocked, though he can leave them up to one-third by bequest. Some countries, including Pakistan, have statutory rules for this situation that differ from classical Faraid.",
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
    title: 'Full and Half Siblings',
    category: 'fixed-share-heirs',
    icon: 'UsersRound',
    difficulty: 'Intermediate',
    readingMinutes: 10,
    summary: 'Rules for siblings, uterine siblings, and their inheritance rights.',
    metaDescription:
      'How full, paternal and maternal siblings inherit in Islam: when they inherit at all, the shares of sisters, who blocks whom, and worked examples.',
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
          "A single maternal half-brother or half-sister takes 1/6. Two or more share 1/3 equally, men and women alike. This is the one place in Faraid where a [brother and sister](/guides/brother-and-sister-share-in-inheritance) of the same class always receive the same share.",
      },
      {
        heading: 'The Mushtarakah case',
        body:
          "A woman leaves her husband, her mother, two maternal half-brothers and a full brother. The husband takes 1/2, the mother 1/6 and the maternal brothers 1/3: the fixed shares use up the whole estate, and the full brother, a residuary heir, receives nothing.\n\nSome schools let the full brother share in the maternal siblings' third, since he is also the mother's son. The Hanafi school does not: a residuary heir takes only what the fixed shares leave.",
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
        answer: "Not the full or paternal uncles' line: they take the remainder after her share if no nearer male relative exists. She does block maternal siblings of the deceased.",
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
    title: 'Hajb (Blocking)',
    category: 'residuary-heirs',
    icon: 'Shield',
    difficulty: 'Core Topic',
    readingMinutes: 8,
    summary: 'Understand the types of blocking rules and how heirs can be excluded.',
    metaDescription:
      'What Hajb (blocking) means in Islamic inheritance: complete and partial blocking, the six heirs never excluded, and the three principles that decide who blocks whom.',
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
        heading: 'Six heirs who are never excluded',
        body:
          "The husband, wife, father, mother, son and daughter always inherit if they survive and no impediment applies. Their shares can be reduced, but never to nothing.",
      },
      {
        heading: 'Three principles that decide who blocks whom',
        body:
          "Whoever is related through a person is blocked by that person. A father blocks the paternal grandfather, and a son blocks the son's son. The exception is the mother: she does not block the maternal siblings, even though they are related through her.\n\nThe nearer blocks the more distant. A son blocks a son's son; a brother blocks a nephew; a nephew blocks an uncle.\n\nThe stronger tie blocks the weaker at the same level. A full brother blocks a paternal half-brother, because he is related through both parents.",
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
        question: "Does a son block his cousins and nephews?",
        answer: "Yes. A son blocks every brother of the deceased and everyone related through them, including nephews and cousins.",
      },
    ],
  },
  {
    id: 'kalalah',
    number: 8,
    slug: 'kalalah',
    title: 'Kalalah',
    category: 'residuary-heirs',
    icon: 'GitBranch',
    difficulty: 'Intermediate',
    readingMinutes: 7,
    summary: 'What is kalalah and how inheritance is resolved in its cases.',
    metaDescription:
      'What kalalah means in the Qur\'an, why it is the condition for siblings to inherit, how verses 4:12 and 4:176 divide it, and worked examples with amounts.',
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
          "A husband, one maternal sibling and one full brother: husband 1/2 = 6,000,000; maternal sibling 1/6 = 2,000,000; full brother takes the remaining 4,000,000.\n\nA wife, the mother and two full sisters: wife 1/4 = 3,000,000; mother 1/6 = 2,000,000 (reduced by the two sisters); sisters 2/3 = 8,000,000. The shares add up to 13/12 of the estate, so [Awl](/learn/awl) reduces each in proportion: wife 2,769,231; mother 1,846,154; sisters 3,692,308 each.\n\nThe mother and one full brother only: mother 1/3 = 4,000,000 (one sibling does not reduce her); brother 8,000,000.",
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
    title: 'Awl',
    category: 'special-rules',
    icon: 'Scale',
    difficulty: 'Advanced',
    readingMinutes: 8,
    summary: 'When total shares exceed the estate and how Awl adjusts the fractions.',
    metaDescription:
      'How Awl works in Islamic inheritance when the fixed shares add up to more than the estate: the method, the base numbers, the Minbariyya case and worked amounts.',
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
          "A man leaves [his wife, two daughters and both parents](/common-cases/two-daughters-with-parents): wife 1/8, daughters 2/3, father 1/6, mother 1/6. Over 24: 3 + 16 + 4 + 4 = 27. The case is named after the minbar (pulpit): Ali ibn Abi Talib was asked about it during a sermon and answered at once that the wife's eighth had become a ninth, since 3/27 is 1/9.\n\nOn PKR 12,000,000: wife 1,333,333; daughters 3,555,556 each; father 1,777,778; mother 1,777,778.",
      },
      {
        heading: 'Base numbers',
        body:
          "Classical Faraid works with seven base denominators: 2, 3, 4, 6, 8, 12 and 24. Only three can rise through Awl: 6 can become 7, 8, 9 or 10; 12 can become 13, 15 or 17; and 24 can become 27.",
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
    title: 'Radd',
    category: 'special-rules',
    icon: 'ChartPie',
    difficulty: 'Advanced',
    readingMinutes: 8,
    summary: 'When there is a remainder and how it is returned to eligible heirs.',
    metaDescription:
      'How Radd works in Islamic inheritance: when a surplus is returned to the heirs, why the spouse is excluded in the Hanafi school, and worked examples with amounts.',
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
    title: 'Worked Examples',
    category: 'worked-examples',
    icon: 'ClipboardList',
    difficulty: 'Case-Based',
    readingMinutes: 12,
    summary: 'Step-by-step solved cases to strengthen understanding and build confidence.',
    metaDescription:
      'Six fully worked Islamic inheritance examples with amounts: children and parents, Umariyyatayn, a sister with daughters, Awl, Minbariyya and Radd.',
    relatedGlossaryTerms: ['Awl', 'Radd', 'Umariyyatayn', "Asabah ma'a al-ghayr"],
    sourceIds: ['quran-4-11', 'quran-4-12', 'quran-4-176', 'bukhari-6732'],
    relatedCases: ['wife-son-daughter', 'awl-example', 'radd-example'],
    quickAnswer:
      "Every case follows the same steps: settle debts and bequests, list the heirs, remove anyone blocked, assign fixed shares, give the remainder to the nearest residuary heir, then apply Awl or Radd if the shares do not add up to one.",
    sections: [
      {
        heading: 'How to work any case',
        body:
          "Each example below uses a distributable estate of PKR 12,000,000, meaning funeral costs, debts and bequests have already been paid. The method is always: list the heirs, remove anyone [blocked](/learn/hajb), assign the fixed shares, give the remainder to the nearest residuary heir, then apply Awl or Radd if the total is over or under one.",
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
          "Wife 1/8, daughters 2/3, father 1/6, mother 1/6. Over 24: 3 + 16 + 4 + 4 = 27, so the denominator rises to 27.\n\nAmounts: wife 1,333,333; daughters 3,555,556 each; father 1,777,778; mother 1,777,778 (rounded to the rupee).",
      },
      {
        heading: 'Example 6: mother and one daughter (Radd)',
        body:
          "Mother 1/6, daughter 1/2. They add up to 2/3, and there is no residuary heir. The surplus is [returned](/learn/radd) in proportion 1 to 3.\n\nAmounts: mother 3,000,000; daughter 9,000,000.",
      },
      {
        heading: 'Practice with the calculator',
        body:
          "Try each of these families in [the calculator](/calculator) and compare the result with the working above. The detailed view shows every step, including the denominator change in Awl and the proportions in Radd.",
      },
    ],
    faqs: [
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
