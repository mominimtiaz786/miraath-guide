import { Guide } from './guide.model';
import { isPathReleased } from '../release/release';

/**
 * Long-form English guides that answer specific inheritance searches.
 * Every worked example uses an estate of PKR 12,000,000 and was checked by
 * hand against the calculator's Hanafi rules: shares in each example add up
 * to exactly the whole estate.
 */
/** Every guide written, released or not. Use GUIDES for anything a visitor can see. */
export const ALL_GUIDES: Guide[] = [
  {
    slug: 'wife-share-in-inheritance',
    title: "Wife's share in her husband's property after death in Islam",
    metaTitle: "Wife's Share in Husband's Property After Death in Islam",
    metaDescription:
      "How much a wife inherits from her husband in Islam: 1/8 with children, 1/4 without, how two wives share it, unpaid mahr, and examples in PKR and £.",
    summary: "When a wife inherits 1/8 and when she inherits 1/4, how co-wives share it, and what reduces or protects it.",
    quickAnswer:
      "A wife inherits 1/8 of her husband's estate if he leaves a child or a son's child, and 1/4 if he leaves none. If he leaves more than one wife, they share that single 1/8 or 1/4 equally. No relative can block her share, and her unpaid mahr is paid from the estate as a debt before any share is calculated.",
    sections: [
      {
        heading: "The Qur'anic rule",
        body:
          "The wife's share is set out in [Surah An-Nisa, verse 12](https://quran.com/4/12): \"And for the wives is one-fourth of what you leave if you have no child. But if you have a child, then for them is one-eighth of what you leave, after any bequest you make or debt.\"\n\nTwo things in the verse decide the whole calculation. First, the only question that matters is whether the husband left a child. Her share does not change because his parents, brothers or sisters are alive. Second, the share is taken from what remains after debts and any valid bequest, not from the gross estate. Both points follow the general [rules of inheritance in Islam](/learn/foundations-of-inheritance): the Qur'an fixes the fraction, and every fraction is taken from the net estate.",
      },
      {
        heading: 'Which children reduce her share to 1/8',
        body:
          "\"Child\" here means the husband's own sons and daughters, and the children of his sons, however far down. It does not matter whether the children are also hers or from another marriage.\n\nA daughter's children (his grandchildren through a daughter) do not reduce her share. In the Hanafi school they are distant relatives (dhawil arham), not primary heirs, so a widow whose husband left only a daughter's son still takes 1/4.",
        table: {
          caption: "The wife's share at a glance",
          headers: ['Situation', 'One wife', 'Two wives', 'Three wives', 'Four wives'],
          rows: [
            ["Husband left a child or a son's child", '1/8', '1/16 each', '1/24 each', '1/32 each'],
            ["Husband left no child and no son's child", '1/4', '1/8 each', '1/12 each', '1/16 each'],
          ],
        },
      },
      {
        heading: 'Worked examples (estate of PKR 12,000,000)',
        body:
          "Each example assumes the funeral costs, debts (including any unpaid mahr) and bequests have already been paid, leaving PKR 12,000,000 to distribute. The fractions are the same in any currency: on an estate of £240,000, a wife with children receives £30,000 and a wife without children £60,000. More families, with the wife alongside children and parents, are worked through in [how to calculate inheritance in Islam](/learn/worked-examples).",
        table: {
          headers: ['Family left behind', "Wife's share", 'Everyone else'],
          rows: [
            ['Wife, 2 sons, 1 daughter', '1/8 = 1,500,000', 'Sons 4,200,000 each; daughter 2,100,000 (2:1 ratio)'],
            ['Wife, father, mother (no children)', '1/4 = 3,000,000', 'Mother 3,000,000 (1/3 of the remainder); father 6,000,000'],
            ['Wife and one full brother', '1/4 = 3,000,000', 'Brother 9,000,000 as the residuary heir'],
            ['Two wives and one son', '1/8 = 1,500,000 (750,000 each)', 'Son 10,500,000'],
            ['Wife, 2 daughters, father, mother', '3/27 = 1,333,333', 'Daughters 3,555,556 each; father 1,777,778; mother 1,777,778 (Awl)'],
          ],
        },
      },
      {
        heading: "Wife's share if there are no children",
        body:
          "When the husband leaves no child and no son's child, the wife's share doubles to 1/4. The rest goes to his other relatives, usually his parents, and if they have died, his brothers and sisters.\n\nFor example, a man leaves his wife, his mother and two full brothers, with a net estate of PKR 12,000,000 (or £240,000). The wife takes 1/4: PKR 3,000,000 (£60,000). The mother takes 1/6 rather than 1/3, because two or more siblings reduce her share: PKR 2,000,000 (£40,000). The brothers share the remaining 7/12 equally: PKR 3,500,000 (£70,000) each.\n\nIf the husband leaves no other relative who inherits, the calculator gives the wife her 1/4 and shows the rest as unassigned, because Radd does not return a surplus to a spouse. Hanafi scholars first give it to more distant relatives (dhawu al-arham), so take that case to a scholar.",
      },
      {
        heading: "A wife's rights to her husband's property during his life",
        body:
          "Marriage alone does not give a wife an ownership share in her husband's property while he is alive. Her rights during his life are different:",
        bullets: [
          'Maintenance (nafaqah): food, clothing and housing suited to his means, whatever her own wealth.',
          'Her mahr, which is a debt he owes her until it is paid.',
          'Full ownership of her own property, earnings and the gifts he has given her. He has no share in them.',
        ],
      },
      {
        heading: 'Can anything reduce or cancel her share?',
        body:
          "No relative can block a wife. Her share only moves between the two Qur'anic fractions.\n\nThe one adjustment that can reduce it is [Awl](/learn/awl). When the fixed shares add up to more than the whole estate, every fixed share is scaled down by the same ratio, the wife's included. In the last row of the worked examples table (wife, two daughters and both parents), the shares add up to 27/24 of the estate, so her 1/8 becomes 3/27.\n\nThe opposite adjustment, [Radd](/learn/radd), does not increase her share. When fixed shares leave a surplus and there is no residuary heir, the surplus is returned to the blood relatives, not to the spouse. A wife who survives alongside only a daughter [keeps 1/8](/common-cases/radd-example) while the daughter takes the remaining 7/8.",
      },
      {
        heading: 'Mahr, gifts and jointly owned property',
        body:
          "Unpaid mahr is [a debt](/learn/estate-before-distribution) the husband owed her. It is paid in full from the estate before inheritance is calculated, and she then also takes her inheritance share from what remains. The two are separate rights.\n\nAnything the husband gave her during his life, such as jewellery or a house put in her name, is already her property and is not part of his estate. Property the couple owned jointly is split first: only the husband's portion is inherited.",
      },
      {
        heading: 'How a widow receives her share in practice',
        body:
          "Her share is a fraction of each asset, not a sum the family decides. With a house, the heirs usually choose one of three routes: sell it and divide the money in the inheritance fractions, keep it jointly with each heir owning their fraction, or let one heir buy out the others at an agreed value.\n\nIf the house is rented out before it is divided, the rent belongs to the heirs in the same fractions. A widow with children receives 1/8 of the net rent each month, just as she owns 1/8 of the house. The same applies to a shop, land or a business that keeps earning.\n\nWhatever route the family chooses, agree the value, write the arrangement down, and make sure she has decided freely. A widow cannot be asked to give up her share in exchange for being allowed to stay in the family home.",
      },
      {
        heading: 'When a wife does not inherit',
        body: 'A wife inherits only if the marriage existed at the moment of death. The cases that need a scholar are:',
        bullets: [
          "Divorce: after a revocable divorce (talaq raj'i), she still inherits if he dies during her waiting period (iddah). After an irrevocable divorce she normally does not, unless he divorced her during his final illness to deprive her, in which case Hanafi scholars allow her to inherit if he dies within her iddah.",
          'Difference of religion: a Christian or Jewish wife does not inherit from a Muslim husband. He may leave her up to one-third of the estate by bequest instead.',
          'An invalid marriage (nikah fasid) gives no right of inheritance.',
        ],
      },
      {
        heading: 'Calculate your own case',
        body:
          "If the family is larger than the examples above, [the Islamic inheritance calculator](/) asks only the questions that matter and shows the rule behind each share. You enter the number of wives once, and the 1/8 or 1/4 is split between them automatically.",
      },
    ],
    faqs: [
      {
        question: 'Does the wife get a share of the house?',
        answer:
          "Yes. Her 1/8 or 1/4 is a share of everything the husband owned at death, including his share of any house, land, savings and business. The heirs can divide the actual property or agree to pay her the value of her share.",
      },
      {
        question: "If the husband leaves only daughters, is the wife's share still 1/8?",
        answer: 'Yes. Any child, son or daughter, reduces the wife to 1/8.',
      },
      {
        question: "Do the husband's parents reduce the wife's share?",
        answer: "No. Parents, brothers and sisters do not affect the wife's share at all. Only a child or a son's child does.",
      },
      {
        question: 'How do two wives share the inheritance?',
        answer:
          "They share one 1/8 (or one 1/4) equally. The share is not multiplied for each wife. With children, two wives get 1/16 each.",
      },
      {
        question: 'Is the widow entitled to anything before inheritance?',
        answer:
          "Her unpaid mahr is paid first as a debt. Her own property, including gifts he gave her, was never part of the estate.",
      },
      {
        question: "What is the husband's share if the wife dies?",
        answer: "A husband inherits 1/2 of his wife's estate if she leaves no child or son's child, and 1/4 if she does.",
      },
      {
        question: 'Can a husband leave all his property to his wife?',
        answer:
          "Not by will. A bequest to an heir, or of more than one-third, only takes effect if the other adult heirs agree after his death. He can give her property as a gift during his life, which is hers once she takes possession, but scholars warn against gifts made to deprive the other heirs.",
      },
    ],
    relatedCases: ['wife-son-daughter', 'wife-and-both-parents', 'radd-example'],
    relatedLessons: ['foundations-of-inheritance', 'spouses-in-faraid', 'awl', 'radd'],
  },
  {
    slug: 'daughter-share-in-inheritance',
    title: "Daughter's share in her father's property in Islam",
    metaTitle: "Daughter's Share in Father's Property in Islam | Miraath Guide",
    metaDescription:
      "A daughter's inheritance in Islam: 1/2 alone, 2/3 for two or more, half a son's share with brothers. Worked examples, why it's half, and her rights.",
    summary: "How much a daughter inherits from her father or mother, with and without brothers, and why her share is half of a son's.",
    quickAnswer:
      "One daughter with no brother inherits 1/2 of her parent's estate. Two or more daughters with no brother share 2/3 equally. If the deceased also left a son, sons and daughters share what remains after the other heirs, each daughter receiving half of each son's share. Her share is a fixed right: a will, a gift or family pressure cannot remove it.",
    sections: [
      {
        heading: "The Qur'anic rule",
        body:
          "[Surah An-Nisa, verse 11](https://quran.com/4/11) opens the inheritance verses with children: \"Allah instructs you concerning your children: for the male, what is equal to the share of two females. But if there are only daughters, two or more, for them is two-thirds of what is left; and if there is only one, for her is half.\"\n\nThe same rule applies whether the parent who died is the father or the mother, and whether the daughter is married or unmarried. Daughters are among the fixed-share heirs the Qur'an names; the lesson on [how fixed shares and the remainder fit together](/learn/foundations-of-inheritance) shows where that places them among the other heirs.",
      },
      {
        heading: "The daughter's share at a glance",
        body: 'Who else survives decides which of the three rules applies.',
        table: {
          headers: ['Situation', "Daughters' share"],
          rows: [
            ['One daughter, no son', '1/2 (fixed share)'],
            ['Two or more daughters, no son', '2/3, shared equally (fixed share)'],
            ['Daughters with one or more sons', 'Residuary: each daughter gets half of what each son gets'],
          ],
        },
      },
      {
        heading: 'Worked examples (estate of PKR 12,000,000)',
        body:
          'In each case the father has died and debts and bequests are already settled. The fractions are the same in any currency: on an estate of £240,000, one daughter alone receives £120,000 and two daughters £80,000 each. For more families worked through step by step, see [eight inheritance examples with amounts](/learn/worked-examples).',
        table: {
          headers: ['Family left behind', "Daughters' share", 'Everyone else'],
          rows: [
            ['Wife, 1 daughter, his father', '1/2 = 6,000,000', 'Wife 1,500,000; father 4,500,000 (1/6 plus the remainder)'],
            ['2 daughters, mother, father', '2/3 = 8,000,000 (4,000,000 each)', 'Mother 2,000,000; father 2,000,000'],
            ['1 son, 2 daughters', '3,000,000 each', 'Son 6,000,000'],
            ['Wife, 2 daughters, his full brother', '2/3 = 8,000,000 (4,000,000 each)', 'Wife 1,500,000; brother 2,500,000'],
            ['Wife and 1 daughter only', '7/8 = 10,500,000', 'Wife 1,500,000 (Radd returns the surplus to the daughter)'],
          ],
        },
      },
      {
        heading: "How to work out each child's share: the 2:1 counting method",
        body:
          "When sons and daughters inherit together, first give the fixed shares to the other heirs (such as the wife or the parents). Then count each son as 2 parts and each daughter as 1 part, and divide what is left by the total number of parts.\n\nFor example, a father leaves 2 sons and 2 daughters and no other heir, with a net estate of PKR 6,000,000. The parts are 2 + 2 + 1 + 1 = 6, so each part is worth PKR 1,000,000. Each son receives PKR 2,000,000 and each daughter PKR 1,000,000. If his wife were also alive, she would first take 1/8 (PKR 750,000) and the same six parts would share the remaining PKR 5,250,000. The lesson on [children and grandchildren in Faraid](/learn/children-and-grandchildren) covers every position a son, daughter or grandchild can take.",
      },
      {
        heading: 'Inheritance in Islam if there are only daughters',
        body:
          "The fourth example surprises many families (see the [wife, daughter and brother case](/common-cases/wife-daughter-and-brother)): when a man leaves daughters but no son, his brother receives what is left after the fixed shares. Daughters take fixed shares (1/2 or 2/3), and the remainder goes to the nearest male relative through the father's line, as the Prophet (peace be upon him) said: \"Give the fixed shares to those entitled to them, and whatever remains goes to the nearest male relative\" ([Sahih al-Bukhari 6732](https://sunnah.com/bukhari:6732)).\n\nIf the father's own father is alive, he takes that remainder instead of the brother. When there are two or more daughters and both of the deceased's parents are alive, the parents' two sixths use up the remainder exactly; see [two daughters with both parents](/common-cases/two-daughters-with-parents). If there is no brother, it passes to a nephew, then a paternal uncle, and so on. Only when no such relative exists is the surplus returned to the daughters through [Radd](/learn/radd).\n\nParents who want to provide more for their daughters can do so during their lifetime through gifts (hiba), which take effect immediately and are not inheritance. A bequest cannot be used, because a will in favour of an heir needs the other heirs' consent.",
      },
      {
        heading: "Daughter's share in her mother's property",
        body:
          "The same verse applies when the mother dies: one daughter alone takes 1/2, two or more share 2/3, and with a son each daughter takes half of each son's share. What changes is the spouse. The mother's husband (the daughter's father) takes 1/4 because she left children.\n\nFor example, a mother leaves her husband, one son and one daughter, and an estate of PKR 12,000,000. The husband takes 1/4: PKR 3,000,000. The children share the remaining 9,000,000 in a 2:1 ratio: the son PKR 6,000,000 and the daughter PKR 3,000,000.\n\nThe mother's jewellery, her mahr (paid or still owed to her), her savings and anything else in her own name form her estate. Her husband does not take them back because they came from him.",
      },
      {
        heading: "Dowry (jahez) does not reduce a daughter's share",
        body:
          "A common belief is that a daughter who received a dowry at her wedding has already had her share. She has not. Jahez is a gift from her parents during their lifetime. It belongs to her and is not counted against her inheritance.\n\nWhen her father or mother dies, she inherits her full share of the estate exactly like her brothers and sisters, however much she was given when she married.",
      },
      {
        heading: "Why a daughter's share is half of a son's",
        body:
          "The 2:1 ratio follows the financial duties Islamic law places on men. A son must pay mahr when he marries and must support his wife, children and, when they need it, his parents and unmarried sisters. A daughter has no such duty: her mahr, her inheritance and her earnings are hers alone, and her maintenance is owed to her by her father or husband.\n\nThe ratio is also not a rule for all women. A mother usually receives the same 1/6 as a father when the deceased has children, and [maternal brothers and sisters](/learn/full-and-half-siblings) always share equally. The [brother and sister guide](/guides/brother-and-sister-share-in-inheritance) looks at the same rule from the sister's side.",
      },
      {
        heading: 'Rights that are often ignored',
        body: "In many families, daughters' shares are delayed or quietly taken by brothers. The rules are clear:",
        bullets: [
          "Marriage does not cancel a daughter's share. A married daughter inherits exactly as an unmarried one does.",
          'A father cannot disinherit a daughter by will, and a bequest cannot reduce her share.',
          "Asking a sister to \"forgive\" her share under pressure is not a valid waiver. She should receive her share first; she is then free to gift it if she truly wishes.",
          "Qur'an 4:7 calls women's inheritance \"an obligatory share\". Withholding it means holding property that belongs to someone else.",
        ],
      },
      {
        heading: 'Can a daughter refuse or give up her share?',
        body:
          "Inheritance passes to every heir automatically at the moment of death. A daughter cannot be made to refuse it, and simply saying \"I forgive my share\" before the estate is divided does not transfer anything.\n\nWhat she can do, freely and after the death, is one of two things. She can take her share and then gift some or all of it to a brother or anyone else. Or the heirs can agree to a settlement (takharuj) in which she gives up her share in return for a payment or a particular asset. Either way, she should first know exactly what her share is worth.",
      },
    ],
    faqs: [
      {
        question: 'Does a married daughter get a share in her father\'s property?',
        answer: "Yes. Her marriage has no effect on her inheritance. She inherits exactly as she would if she were unmarried.",
      },
      {
        question: 'What does a daughter get if she has no brothers?',
        answer:
          "One daughter gets 1/2 and two or more daughters share 2/3. What remains after the other heirs goes to the nearest male relative on the father's side, or back to the daughters through Radd if there is none.",
      },
      {
        question: "Do a daughter's children inherit from their grandfather?",
        answer:
          "Not as primary heirs. In the Hanafi school a daughter's children are distant relatives (dhawil arham), who inherit only when no fixed-share or residuary heir exists. A grandparent can leave them up to one-third of the estate by bequest.",
      },
      {
        question: "Is the daughter's share the same from her mother's property?",
        answer: 'Yes. The same rules apply whether the parent who died is the father or the mother.',
      },
      {
        question: 'Does dowry count as part of a daughter\'s inheritance?',
        answer:
          'No. Jahez given at her wedding is a gift from her parents during their lifetime. She still inherits her full share when they die.',
      },
      {
        question: 'Can a father give his house to his son only?',
        answer:
          "Not through a will, which cannot favour one heir. A gift during his lifetime transfers ownership immediately, but scholars warn against favouring one child, based on the hadith of al-Nu'man ibn Bashir, in which the Prophet (peace be upon him) refused to witness a gift made to one child only.",
      },
    ],
    relatedCases: ['two-daughters-with-parents', 'wife-daughter-and-brother', 'parents-one-daughter', 'radd-example'],
    relatedLessons: ['foundations-of-inheritance', 'children-and-grandchildren', 'radd', 'hajb'],
  },
  {
    slug: 'inheritance-without-children',
    title: 'Inheritance in Islam if there are no children: who inherits?',
    metaTitle: 'Inheritance in Islam If No Children: Who Inherits and How Much',
    metaDescription:
      'Who inherits in Islam when a husband or wife dies with no children: the spouse, parents, brothers and sisters, the kalalah rule and worked examples.',
    summary: 'Who inherits, and how much, when a person dies leaving no children or grandchildren through a son.',
    quickAnswer:
      "With no children, the spouse's share rises (a husband takes 1/2, a wife 1/4) and the mother takes 1/3, or 1/6 if the deceased had two or more siblings. A living father takes everything that is left, and no brother or sister inherits. If there is no father or paternal grandfather either, the case becomes kalalah and the brothers and sisters inherit.",
    sections: [
      {
        heading: 'What "no children" means',
        body:
          "For inheritance, \"children\" means sons, daughters, and the children of sons however far down. If any of them survive, the normal rules with descendants apply. A daughter's children do not count: a person who leaves only a daughter's son is treated as leaving no children, and that grandson is a distant relative rather than a primary heir.",
      },
      {
        heading: 'How each share changes',
        body: 'Every heir whose share depends on children moves to the larger fraction:',
        table: {
          headers: ['Heir', 'With children', 'With no children'],
          rows: [
            ['Husband', '1/4', '1/2'],
            ['Wife (or wives together)', '1/8', '1/4'],
            ['Mother', '1/6', '1/3, or 1/6 if the deceased had two or more siblings'],
            ['Father', '1/6 (plus any remainder if there is no son)', 'Everything left after the fixed shares'],
            ['Brothers and sisters', 'Never inherit', "Inherit only if there is no father or paternal grandfather"],
          ],
        },
      },
      {
        heading: 'When a parent is alive',
        body:
          "A living father inherits as the residuary heir, taking whatever is left after the spouse and the mother. While he is alive, no brother or sister of the deceased inherits anything. In the Hanafi school the [paternal grandfather](/learn/parents-and-grandparents) does the same when the father has died.\n\nThe mother's share has two refinements. First, if the deceased had two or more brothers or sisters of any kind, her share is 1/6 instead of 1/3, even though those siblings may themselves inherit nothing. Second, when the only heirs are a spouse and both parents, the mother takes 1/3 of what is left after the spouse, not 1/3 of the whole estate. This is the [Umariyyatayn](/common-cases/wife-and-both-parents) ruling of Umar ibn al-Khattab, and it keeps the father's share at twice the mother's.",
      },
      {
        heading: 'If a husband dies without children',
        body:
          "His wife takes 1/4. If his father is alive, his mother takes 1/3 of what is left after the wife (or 1/6 if he had two or more siblings), and his father takes the rest. For an estate of PKR 12,000,000 with his wife and both parents: wife 3,000,000, mother 3,000,000 and father 6,000,000.\n\nIf his father has died, his brothers and sisters inherit alongside his mother. With his wife, his mother and two full brothers: wife 3,000,000, mother 2,000,000 and each brother 3,500,000. The full rules for the widow are in the [wife's share guide](/guides/wife-share-in-inheritance).",
      },
      {
        heading: 'If a wife dies without children',
        body:
          "Her husband takes 1/2. With her husband and both parents, the mother takes 1/3 of the remaining half and the father the rest: husband 6,000,000, mother 2,000,000 and father 4,000,000.\n\nIf her father has died and she leaves her husband, her mother and two full sisters, the fixed shares are 1/2, 1/6 and 2/3, which add up to more than the whole. [Awl](/common-cases/awl-example) reduces them in proportion to 3/8, 1/8 and 4/8: husband 4,500,000, mother 1,500,000 and each sister 3,000,000.\n\nHer mahr, jewellery and anything in her own name form her estate. Her husband takes his share of them like any other heir; he does not take them back whole.",
      },
      {
        heading: 'When neither child nor father survives: kalalah',
        body:
          "Surah An-Nisa uses the word [kalalah](/learn/kalalah) for a person who leaves neither a child nor a father, and verses [12](https://quran.com/4/12) and [176](https://quran.com/4/176) give the shares of brothers and sisters in that case:",
        bullets: [
          'Full brothers and sisters inherit as residuary heirs, a brother taking twice a sister. A full sister with no full brother takes 1/2, and two or more take 2/3.',
          "Paternal half-siblings (same father) inherit in the same way, but only when no full brother stands ahead of them. Paternal half-sisters also receive nothing when two or more full sisters take 2/3, unless a paternal half-brother is with them.",
          "Maternal half-siblings (same mother) take 1/6 for one and 1/3 shared equally for two or more, men and women alike.",
        ],
      },
      {
        heading: 'Worked examples (estate of PKR 12,000,000)',
        body: 'None of these deceased left a child. The fractions are the same in any currency: on an estate of £240,000, a childless husband\'s widow takes £60,000 and a childless wife\'s husband £120,000.',
        table: {
          headers: ['Family left behind', 'Shares'],
          rows: [
            ['Husband, father, mother', 'Husband 6,000,000; mother 2,000,000 (1/3 of the remainder); father 4,000,000'],
            ['Wife, mother, 2 full brothers', 'Wife 3,000,000; mother 2,000,000 (1/6 because of the siblings); brothers 3,500,000 each'],
            ['Husband and one full sister', 'Husband 6,000,000; sister 6,000,000'],
            ['Wife, mother, 1 maternal sister, 1 full brother', 'Wife 3,000,000; mother 2,000,000; maternal sister 2,000,000; full brother 5,000,000'],
            ['Wife and mother only', 'Wife 3,000,000; mother 9,000,000 (her 1/3 plus the surplus returned by Radd)'],
          ],
        },
      },
      {
        heading: 'When only a spouse survives',
        body:
          "If the only relative is a husband or wife, the spouse takes 1/2 or 1/4. Classically, the rest passes to distant relatives such as a daughter's children or a maternal uncle, and only then to the public treasury. Many later Hanafi scholars allow the remainder to be [returned](/learn/radd) to the spouse when no relative at all exists and there is no functioning treasury. This situation is outside the calculator's scope and should be taken to a scholar.",
      },
    ],
    faqs: [
      {
        question: 'Do brothers inherit if the parents are alive?',
        answer:
          "Not if the father is alive: he blocks every brother and sister. If only the mother is alive, brothers and sisters do inherit, and two or more of them reduce her share from 1/3 to 1/6.",
      },
      {
        question: 'Who gets the property if a married man dies with no children?',
        answer:
          "His wife takes 1/4. If his father is alive, his mother takes her share and the father takes the rest. If his father has died, his mother takes her share and his brothers and sisters share the remainder.",
      },
      {
        question: 'Does a wife get everything if there are no children?',
        answer:
          "No. She takes 1/4. The rest goes to his parents or, if they have died, to his brothers, sisters or other relatives on his father's side.",
      },
      {
        question: 'Do nephews inherit?',
        answer:
          "A brother's son inherits as a residuary heir only when there is no son, father, paternal grandfather or brother. Children of sisters are distant relatives and do not inherit while closer heirs exist.",
      },
      {
        question: 'Does an adopted child inherit if there are no other children?',
        answer:
          "No. Adoption does not create an inheritance tie in Islam (Qur'an 33:4-5), so an adopted son or daughter is not an heir even when there are no biological children. The adoptive parent can leave them up to one-third of the estate by bequest, or give them gifts during life.",
      },
      {
        question: 'Can someone with no children leave everything to charity?',
        answer:
          "Only one-third of the estate can be left by bequest, to charity or to non-heirs. The remaining two-thirds belongs to the heirs by right, unless no heir at all exists.",
      },
    ],
    relatedCases: ['wife-and-both-parents', 'siblings-in-kalalah', 'mother-and-full-sisters', 'awl-example'],
    relatedLessons: ['kalalah', 'parents-and-grandparents', 'full-and-half-siblings'],
  },
  {
    slug: 'brother-and-sister-share-in-inheritance',
    title: "Sister's share in property in Islam: how brothers and sisters inherit",
    metaTitle: 'Sister Share in Property in Islam: Brother and Sister Rules',
    metaDescription:
      "A sister's share in her father's and her brother's property in Islam: the 2:1 rule, sibling shares when there are no children, and worked examples.",
    summary: "How brothers and sisters share a parent's estate, and when they inherit from each other.",
    quickAnswer:
      "When a parent dies, sons and daughters share what is left after the spouse and parents in a 2:1 ratio: each brother receives twice what each sister receives. Brothers and sisters inherit from each other only when the deceased left no child and no father or paternal grandfather; even then, half-siblings through the mother share equally.",
    sections: [
      {
        heading: 'Two different questions',
        body:
          "\"Brother and sister share\" usually means one of two things. Most often it means children dividing a parent's estate. Sometimes it means siblings inheriting from [a brother or sister who has died](/guides/inheritance-without-children). The rules are different, so this guide takes them in turn.",
      },
      {
        heading: "Sister's share in her father's property: the 2:1 rule",
        body:
          "[Qur'an 4:11](https://quran.com/4/11): \"For the male, what is equal to the share of two females.\" After the fixed shares of the [surviving spouse](/guides/wife-share-in-inheritance) and [parents](/learn/parents-and-grandparents), the remainder is divided into units: two for each son, one for each daughter.\n\nTo find the amounts, count the units, divide the remainder by that number, and give each son two units and each daughter one. If there are only sisters and no brother, the rule changes: one sister (as a daughter) takes 1/2 and two or more share 2/3, as explained in the [daughter's share guide](/guides/daughter-share-in-inheritance). The same applies to her mother's property. The lesson on [how sons and daughters inherit](/learn/children-and-grandchildren) sets out each of these positions.\n\nThe fractions are the same in any currency: on an estate of £240,000 split between 2 brothers and 2 sisters, each brother receives £80,000 and each sister £40,000.",
        table: {
          caption: 'Estate of PKR 12,000,000',
          headers: ['Family left behind', 'Units', 'Shares'],
          rows: [
            ['2 sons, 2 daughters', '2 + 2 + 1 + 1 = 6', 'Each son 4,000,000; each daughter 2,000,000'],
            ['Wife, 2 sons, 2 daughters', '6 units share the 10,500,000 left after the wife', 'Wife 1,500,000; each son 3,500,000; each daughter 1,750,000'],
            ['1 son, 3 daughters', '2 + 1 + 1 + 1 = 5', 'Son 4,800,000; each daughter 2,400,000'],
          ],
        },
      },
      {
        heading: "Why a brother's share is double",
        body:
          "A brother carries financial duties his sister does not: he pays mahr, he must support his wife and children, and he is responsible for his parents and unmarried sisters when they are in need. A sister's wealth, including her inheritance, is hers alone. The larger share comes with those obligations.",
      },
      {
        heading: "Sister's share in her brother's property",
        body:
          "A brother or sister inherits from a deceased sibling only if the deceased left no son, no son's son, no father and no paternal grandfather. [A daughter](/guides/daughter-share-in-inheritance) does not block full or paternal siblings, but she does block [maternal siblings](/learn/full-and-half-siblings). When the deceased left no child and no father at all, the case is called [kalalah](/learn/kalalah).\n\nThere are three kinds of siblings, each with its own rule:",
        bullets: [
          'Full siblings (same mother and father): brothers take twice what sisters take. A full sister alone takes 1/2; two or more take 2/3.',
          'Paternal half-siblings (same father): follow the full siblings, but are blocked by a full brother. A full sister who inherits 1/2 leaves a paternal half-sister 1/6. When two or more full sisters take 2/3, paternal half-sisters receive nothing unless a paternal half-brother is with them, who makes them residuary.',
          'Maternal half-siblings (same mother): one takes 1/6; two or more share 1/3 equally, brothers and sisters alike.',
        ],
      },
      {
        heading: 'Worked examples: inheriting from a sibling (estate of PKR 12,000,000)',
        body: 'The deceased left no children and no father or paternal grandfather.',
        table: {
          headers: ['Siblings left behind', 'Shares'],
          rows: [
            ['1 full brother, 1 full sister', 'Brother 8,000,000; sister 4,000,000'],
            ['1 maternal brother, 1 maternal sister, 1 full brother', 'Maternal brother 2,000,000; maternal sister 2,000,000; full brother 8,000,000'],
            ['1 full sister, 1 paternal half-brother', 'Full sister 6,000,000 (1/2); half-brother 6,000,000 (the remainder)'],
            ['1 full brother, 1 paternal half-brother', 'Full brother 12,000,000; the half-brother is blocked'],
          ],
        },
      },
      {
        heading: 'When the brother also left a wife or a daughter',
        body:
          "A sister's share in her brother's estate depends on who else he left behind.\n\nWith a wife: a man leaves his wife and one full sister, and PKR 12,000,000. The wife takes 1/4 (no children): 3,000,000. The sister takes 1/2: 6,000,000. The remaining 3,000,000 has no residuary heir, so it returns to the sister through [Radd](/learn/radd), never to the wife. The sister receives 9,000,000 in all.\n\nWith a daughter: a man leaves one daughter and one full sister. The daughter takes 1/2: 6,000,000. The sister does not take a fixed share here. She [becomes a residuary heir alongside the daughter](/common-cases/sister-with-a-daughter) and takes the other 6,000,000. If he had also left a son, the son would block the sister completely.",
      },
      {
        heading: "Brother's share in his sister's property",
        body:
          "The same conditions apply in reverse. A brother inherits from his sister only if she left no son, no son's son, no father and no paternal grandfather. He has no fixed share: he takes whatever is left after the fixed-share heirs, and shares it 2:1 with any full sisters.\n\nFor example, a woman leaves her husband and one full brother, and PKR 12,000,000. With no children, the husband takes 1/2: 6,000,000. The brother takes the remaining 6,000,000. If she had also left a daughter, the husband would take 1/4 (3,000,000), the daughter 1/2 (6,000,000) and the brother the remaining 3,000,000.\n\nStep-brothers and step-sisters, who share no parent with the deceased, never inherit from each other. They are not relatives by blood.",
      },
      {
        heading: "A sister's share in practice",
        body:
          "In many families the house or land stays with the brothers and the sisters are expected to give up their share. Islamic law allows an heir to give up a share by agreement (takharuj), but only when she does so freely, knows exactly what she is giving up, and usually receives something in return. A share signed away under family pressure has not been validly given. The safest course is to give every sister her share first; she is then free to gift it.",
      },
    ],
    faqs: [
      {
        question: 'Do brothers and sisters get equal shares in Islam?',
        answer:
          "Not when they inherit from a parent: a brother takes twice a sister's share. Maternal half-siblings inheriting from each other are the exception and always share equally.",
      },
      {
        question: "Does a sister get a share in her parents' house?",
        answer:
          "Yes. The house is part of the estate, and each daughter's share applies to it like any other asset. The heirs can divide the house, sell it, or let the brothers buy out the sisters at full value.",
      },
      {
        question: 'Do brothers inherit if their brother has a daughter?',
        answer:
          "Full and paternal brothers do: the daughter takes her fixed share and the brothers take the remainder if there is no father, grandfather or son. Maternal brothers do not, because any child blocks them.",
      },
      {
        question: "What is a sister's share if her brother dies without children?",
        answer:
          "If he left no child, no son's child, no father and no paternal grandfather, one full sister takes 1/2 and two or more share 2/3. With a full brother, they share the remainder 2:1. His wife, if alive, takes 1/4 first.",
      },
      {
        question: 'Can parents give more to a son than a daughter during their lifetime?',
        answer:
          "Gifts during life are not inheritance, but scholars discourage favouring one child, following the hadith of al-Nu'man ibn Bashir. A will cannot be used to give one child more.",
      },
    ],
    relatedCases: ['wife-son-daughter', 'siblings-in-kalalah', 'sister-with-a-daughter'],
    relatedLessons: ['children-and-grandchildren', 'full-and-half-siblings', 'kalalah'],
  },
  {
    slug: 'husband-share-in-wife-property',
    title: "Husband's share in his wife's property in Islam",
    metaTitle: "Husband's Share in Wife's Property in Islam (1/2 or 1/4)",
    metaDescription:
      "How much a husband inherits from his wife in Islam: 1/2 or 1/4, her mahr and jewellery, his rights during marriage, divorce, and examples in PKR and £.",
    summary: "When a husband inherits half and when a quarter of his wife's estate, what counts as her property, and what he can claim while she is alive.",
    quickAnswer:
      "A husband inherits 1/2 of his wife's estate if she leaves no child or son's child, and 1/4 if she does, including children from an earlier marriage. Her estate includes her mahr, jewellery, dowry items and savings. While she is alive, marriage gives him no share in her property.",
    sections: [
      {
        heading: "The Qur'anic rule",
        body:
          "[Surah An-Nisa, verse 12](https://quran.com/4/12) begins with the husband: he receives \"half of what your wives leave if they have no child\", and one-fourth if they do, after any bequest or debt.\n\nTwo details decide most cases. First, \"child\" means any son or daughter of the wife, or a son's child, whether or not the husband is the father, so her children from an earlier marriage also reduce him to 1/4. Her daughter's children do not. Second, his fraction is taken from her net estate, after her funeral costs, her debts and any valid bequest.",
      },
      {
        heading: "The husband's share at a glance",
        body: 'His share only moves between two fractions. Awl, in the rare families where the fixed shares exceed the estate, is the only thing that can take it lower.',
        table: {
          caption: "Husband's share of a net estate",
          headers: ['Situation', 'Share', 'PKR 12,000,000', '£240,000'],
          rows: [
            ['Wife left no child or son\'s child', '1/2', '6,000,000', '£120,000'],
            ['Wife left a child or son\'s child', '1/4', '3,000,000', '£60,000'],
            ['With two daughters and her mother (Awl)', '3/13', '2,769,231', '£55,385'],
          ],
        },
      },
      {
        heading: 'Worked examples (estate of PKR 12,000,000)',
        body: "Each assumes the wife's funeral costs, debts and any bequest have already been paid.",
        table: {
          headers: ['Family the wife left', "Husband's share", 'Everyone else'],
          rows: [
            ['Husband, one son, one daughter', '1/4 = 3,000,000', 'Son 6,000,000; daughter 3,000,000'],
            ['Husband, her mother, one full brother', '1/2 = 6,000,000', 'Mother 4,000,000 (1/3, as one sibling does not reduce her); brother 2,000,000'],
            ['Husband and her son from an earlier marriage', '1/4 = 3,000,000', 'Son 9,000,000'],
            ['Husband, two daughters, her mother', '3/13 = 2,769,231', 'Daughters 3,692,308 each; mother 1,846,154 (Awl, rounded)'],
            ['Husband and one daughter', '1/4 = 3,000,000', 'Daughter 9,000,000 (her 1/2 plus the surplus through Radd)'],
          ],
        },
      },
      {
        heading: "What counts as the wife's property",
        body:
          "Everything she owned at her death is her estate, and the husband takes only his fraction of it:",
        bullets: [
          'Her mahr, once paid to her, including a house or plot given as mahr.',
          'Jewellery, whoever gave it to her, the husband included, once it was given to her as hers.',
          'Her dowry (jahez) and the gifts she received at her wedding.',
          'Her earnings, savings, investments and anything she inherited from her own parents.',
          'Her share of anything the couple owned jointly.',
        ],
      },
      {
        heading: 'Mahr after the wife dies',
        body:
          "A common belief is that mahr returns to the husband when his wife dies. It does not. Mahr given to her became her property, so it is divided among all her heirs. If a plot worth PKR 1,200,000 was her mahr and she leaves her husband, a son and a daughter, the husband takes 300,000 of its value, the son 600,000 and the daughter 300,000.\n\nIf he never paid her mahr, it is a debt he owes to her estate. Suppose he owed her PKR 1,000,000 and she left children: his own quarter of that sum is 250,000, so in practice he pays the remaining 750,000 to her other heirs.",
      },
      {
        heading: "Can a husband claim his wife's property while she is alive?",
        body:
          "No. Islamic law keeps a married couple's property separate. Her salary, savings, jewellery and any property in her name are hers alone, and she has no duty to spend them on the household; supporting the family is his obligation. He cannot sell or pledge her jewellery without her free consent, and money she lends him is a debt he must repay.\n\nThe same is true after a divorce: he has no claim on her property, and any unpaid mahr is still owed to her.",
      },
      {
        heading: 'When a husband does not inherit',
        body: 'He inherits only if the marriage still existed when she died. The exceptions to check are:',
        bullets: [
          'A revocable divorce (talaq raj\'i): he still inherits if she dies during her waiting period (iddah).',
          'An irrevocable divorce, or the end of the iddah after any divorce: he does not inherit.',
          'An invalid marriage (nikah fasid): no inheritance either way.',
          'A difference of religion: a Muslim husband does not inherit from a Christian or Jewish wife, though she may leave him up to one-third by bequest.',
          'If he unlawfully caused her death, he is excluded entirely.',
        ],
      },
      {
        heading: 'Calculate your own case',
        body:
          "For a larger family, [the Islamic inheritance calculator](/) asks only the questions that matter and shows each share with its reason. Choose \"female\" as the gender of the deceased and it treats the husband's share as described here.",
      },
    ],
    faqs: [
      {
        question: "Does a husband get half of his wife's property?",
        answer: 'Only if she leaves no child and no son\'s child. With any child, including one from an earlier marriage, he receives a quarter.',
      },
      {
        question: "Does the husband get his wife's jewellery after her death?",
        answer:
          "Not all of it. Her jewellery is part of her estate, and he takes only his 1/2 or 1/4 of its value. The rest belongs to her children, parents or other heirs.",
      },
      {
        question: 'Can a husband take back the mahr after his wife dies?',
        answer: 'No. Paid mahr was her property and is divided among her heirs. He inherits only his share of it like any other asset.',
      },
      {
        question: "Do the wife's children from a previous marriage reduce the husband's share?",
        answer: 'Yes. Any child of hers, from any husband, reduces him from 1/2 to 1/4.',
      },
      {
        question: 'Does the husband share in the surplus if the wife leaves only a daughter?',
        answer: 'No. He keeps his 1/4. The surplus after the fixed shares goes back to the daughter through Radd, never to a spouse.',
      },
    ],
    relatedCases: ['awl-example', 'radd-example', 'wife-son-daughter'],
    relatedLessons: ['spouses-in-faraid', 'estate-before-distribution', 'radd'],
  },
  {
    slug: 'islamic-inheritance-chart',
    title: "Islamic inheritance chart: every heir's share at a glance",
    metaTitle: 'Islamic Inheritance Chart: Hanafi Shares Table for Every Heir',
    metaDescription:
      "An Islamic inheritance chart (Hanafi): each heir's share with and without children, who excludes whom, the residuary order and how to read it, ready to print.",
    summary: "Every heir's share in one set of tables: spouses, parents, children, grandchildren, brothers and sisters, with who excludes them.",
    quickAnswer:
      "The tables below give each heir's share under Hanafi rules. Six fractions appear in the Qur'an: 1/2, 1/4, 1/8, 2/3, 1/3 and 1/6. Which one an heir receives depends mainly on whether the deceased left children and on which other relatives survive.",
    sections: [
      {
        heading: 'Chart 1: spouses, parents and grandparents',
        body: 'Read across from the heir. "Child" here means a son, a daughter or a son\'s child of the deceased.',
        table: {
          caption: 'Spouses, parents and grandparents (Hanafi)',
          headers: ['Heir', 'No child', 'With a child', 'Notes'],
          rows: [
            ['Husband', '1/2', '1/4', 'Never excluded'],
            ['Wife (or up to four wives together)', '1/4', '1/8', 'Never excluded; co-wives split one portion'],
            ['Father', 'Residue', '1/6 with a son; 1/6 + residue with only daughters', 'Excludes the grandfather and all brothers and sisters'],
            ['Mother', '1/3, or 1/6 with two or more siblings', '1/6', '1/3 of the remainder in Umariyyatayn'],
            ["Father's father", "Father's place", "Father's place", 'Only when the father has died; Umariyyatayn does not apply'],
            ['Grandmother', '1/6', '1/6', 'Only when the mother has died; two grandmothers share it'],
          ],
        },
      },
      {
        heading: 'Chart 2: children and grandchildren',
        body: "A son is never given a fraction. He takes the residue, and when there are daughters each one takes half of each son's portion.",
        table: {
          caption: 'Children and grandchildren through a son (Hanafi)',
          headers: ['Heir', 'One, with no brother', 'Two or more, with no brother', 'With a brother of the same level', 'Excluded by'],
          rows: [
            ['Son', 'Residue', 'Residue, shared equally', '—', 'No one'],
            ['Daughter', '1/2', '2/3 shared', 'Residue, 1 part to his 2', 'No one'],
            ["Son's son", 'Residue', 'Residue', '—', 'A son'],
            ["Son's daughter", '1/2 (1/6 beside one daughter)', '2/3 shared', "Residue with a son's son", "A son; or two daughters unless a son's son is with her"],
          ],
        },
      },
      {
        heading: 'Chart 3: brothers and sisters',
        body:
          'Siblings appear only when the deceased left no son, no son\'s son, no father and no paternal grandfather. Maternal siblings are also shut out by a daughter.',
        table: {
          caption: 'Brothers and sisters (Hanafi)',
          headers: ['Heir', 'One', 'Two or more', 'With a brother', 'Notes'],
          rows: [
            ['Full brother', 'Residue', 'Residue, shared', '—', 'Excludes paternal half-siblings and all nephews'],
            ['Full sister', '1/2', '2/3 shared', 'Residue, half a brother\'s part', 'Becomes residuary beside a daughter'],
            ['Paternal half-brother', 'Residue', 'Residue, shared', '—', 'Excluded by a full brother, or by a full sister made residuary by a daughter'],
            ['Paternal half-sister', '1/2 (1/6 beside one full sister)', '2/3 shared', 'Residue with her brother', 'Excluded by a full brother, or by two full sisters unless her brother is present'],
            ['Maternal half-brother or sister', '1/6', '1/3, men and women equally', 'Equal shares', 'Excluded by any child of the deceased, even a daughter'],
          ],
        },
      },
      {
        heading: 'Chart 4: who takes the residue',
        body:
          'When fixed shares leave something over, it goes to the first relative in this ranking who is alive. Everyone lower down is excluded.',
        table: {
          headers: ['Rank', 'Residuary heir'],
          rows: [
            ['1', 'Son, then son\'s son and lower'],
            ['2', 'Father, then paternal grandfather'],
            ['3', 'Full brother, then paternal half-brother'],
            ['4', "Full brother's son, then paternal half-brother's son"],
            ['5', 'Full paternal uncle, then paternal half-uncle'],
            ['6', "Paternal uncles' sons (cousins)"],
          ],
        },
      },
      {
        heading: 'Reading the chart: one example',
        body:
          "A man dies leaving his wife, his mother, a son and a daughter, and PKR 12,000,000 after debts. Chart 1 gives the wife 1/8 (there is a child): 1,500,000. It gives the mother 1/6: 2,000,000. Chart 2 says the son and daughter take the residue together, the son two parts and the daughter one: 8,500,000 shared as 5,666,667 and 2,833,333 (rounded). Chart 3 does not apply, because the son excludes all brothers and sisters.\n\nWhen the fractions you read off add up to more than the whole, apply [Awl](/learn/awl); when they add up to less and Chart 4 finds nobody, apply [Radd](/learn/radd). For those cases [the calculator](/) does the arithmetic for you.",
      },
      {
        heading: 'Printing or saving the chart',
        body:
          "To keep a copy, use your browser's print option and choose \"Save as PDF\". For worked family examples on paper, the free [family starter kit](/inheritance-guide) is a 36-page PDF that applies the same rules.",
      },
    ],
    faqs: [
      {
        question: 'What are the six fixed shares in Islamic inheritance?',
        answer: "One-half, one-quarter, one-eighth, two-thirds, one-third and one-sixth, all named in Surah An-Nisa. Umariyyatayn adds a seventh: one-third of the remainder.",
      },
      {
        question: 'Which school of law does this chart follow?',
        answer: 'The Hanafi school. The four Sunni schools agree on most of it; the clearest difference is that the Hanafi school lets the paternal grandfather exclude brothers and sisters.',
      },
      {
        question: 'Can I work out a case from the chart alone?',
        answer: 'For most families, yes. Cases where the shares exceed the estate (Awl) or fall short of it with no residuary heir (Radd) need one extra step, which the calculator applies automatically.',
      },
      {
        question: 'Does the chart apply to Shia inheritance?',
        answer: 'No. Jafari (Shia) law orders the heirs differently and does not use Awl, so this chart should not be used for it.',
      },
    ],
    relatedCases: ['wife-son-daughter', 'awl-example', 'parents-one-daughter'],
    relatedLessons: ['foundations-of-inheritance', 'hajb', 'worked-examples'],
  },
  {
    slug: 'islamic-will-wasiyyah',
    title: 'Wasiyyah in Islam: the Islamic will and its one-third limit',
    metaTitle: 'Wasiyyah in Islam: Islamic Will Rules, One-Third Limit, Types',
    metaDescription:
      'What a wasiyyah (Islamic will) is, the one-third limit, why it cannot favour an heir, the types of wasiyyah, how to write one, and a worked example.',
    summary: "What a Muslim's will can and cannot do, who it can help, and how to write one that works alongside the Faraid shares.",
    quickAnswer:
      "A wasiyyah is a Muslim's will. It can pass up to one-third of the estate, after debts, to people who are not heirs or to charity. The other two-thirds go by the fixed Faraid shares, which a will cannot change. A bequest above one-third, or to an heir, takes effect only if the adult heirs agree after the death.",
    sections: [
      {
        heading: 'What wasiyyah means',
        body:
          "Wasiyyah means an instruction someone leaves to be carried out after their death. In inheritance it usually means a bequest of property, but a wasiyyah can also cover non-financial wishes: who should wash and bury the body, who should look after young children, or which debts and trusts must be settled.\n\nBefore the inheritance verses, [Qur'an 2:180](https://quran.com/2/180) required a bequest to parents and relatives. Once Surah An-Nisa fixed each heir's share, the scholars held that this duty no longer applies to heirs; what remains is a bequest to others, which the inheritance verses mention repeatedly: the shares apply \"after any bequest or debt\".",
      },
      {
        heading: 'The one-third limit',
        body:
          "When Sa'd ibn Abi Waqqas, who was seriously ill, asked to give away most of his wealth, the Prophet (peace be upon him) allowed a third and added that a third is a lot, because leaving heirs well off is better than leaving them dependent on others (Sahih al-Bukhari).\n\nThe third is measured after funeral costs and debts, not on the gross estate. A bequest above it is cut back to one-third unless the adult heirs agree, after the death, to let the excess stand. Consent given while the person was still alive does not bind them.",
      },
      {
        heading: 'Can a will override Faraid?',
        body:
          "No. The Prophet (peace be upon him) said there is no bequest for an heir (Sunan Abi Dawud, Jami' al-Tirmidhi). A will cannot give a son more than a daughter, leave the house to one child, or cut a wife's share. In the Hanafi school such a bequest takes effect only if every other adult heir agrees after the death, and only to the extent of their own shares.\n\nWhat a will can do is provide for people the Faraid shares leave out, within one-third.",
      },
      {
        heading: 'Types of wasiyyah',
        body: "Scholars describe a bequest by its ruling, depending on the situation:",
        bullets: [
          'Obligatory (wajib): to settle what the person owes and others cannot prove, such as a trust held for someone, an unrecorded debt, or unpaid zakat, fidyah or a missed Hajj they want paid from the estate.',
          'Recommended (mustahabb): to relatives who do not inherit, such as orphaned grandchildren, or to charity, especially when the heirs are comfortably off.',
          'Permissible (mubah): to a non-heir who is not in need, such as a friend.',
          'Disliked (makruh): a large bequest when the estate is small and the heirs are poor.',
          'Forbidden (haram): a bequest meant to harm the heirs or to fund something sinful. Qur\'an 4:12 conditions bequests on causing no harm.',
        ],
      },
      {
        heading: 'Who a wasiyyah can help',
        body:
          "Because heirs already have fixed shares, a bequest is the tool for everyone else the person wants to provide for: grandchildren whose parent died first, an adopted child, step-children, a daughter-in-law who cared for them, non-Muslim relatives, a domestic worker, a mosque, school or charity. Each of these can receive part of the one-third; none of them inherits by right.",
      },
      {
        heading: 'Worked example',
        body:
          "A man leaves a wife, a son and a daughter, and PKR 9,000,000 after funeral costs and debts. His will leaves PKR 3,000,000 to an orphans' charity, exactly one-third, so it is paid in full. The remaining 6,000,000 is divided by Faraid: wife 1/8 = 750,000; son 3,500,000; daughter 1,750,000.\n\nIf the will had left PKR 4,000,000 to the charity, the bequest would be reduced to 3,000,000 unless all three heirs agreed, after his death, to let the extra 1,000,000 go.",
      },
      {
        heading: 'How to write a wasiyyah',
        body: 'A clear wasiyyah saves the family disputes. A simple structure:',
        bullets: [
          'List what you own and what you owe, including any unpaid mahr.',
          'Name an executor (wasi) you trust to carry it out.',
          'State any bequests to non-heirs or charity, keeping the total within one-third.',
          'State that everything else is to be divided among your heirs according to the Islamic shares.',
          'Add non-financial wishes: funeral, burial and guardianship of young children.',
          'Qur\'an 5:106 addresses witnesses to a bequest. As a practical step for the written will, sign and date it before two trustworthy adult witnesses, and review it after any birth, death, marriage or major purchase.',
        ],
      },
      {
        heading: 'If you live in the UK, US or Canada',
        body:
          "Without a valid will, an estate is divided under the local intestacy rules, not by Faraid. A Muslim who wants the Islamic shares applied usually needs a will drawn up under local law that leaves the estate in those proportions, with any bequest kept within one-third. The [calculator](/)'s result shows the shares such a will would follow. Have it drafted or checked by a local solicitor so that it is legally valid.",
      },
    ],
    faqs: [
      {
        question: 'Can I leave my house to one of my children in my will?',
        answer: 'Not by will, because a bequest to an heir needs the other heirs\' consent after your death. Each child receives their Faraid share instead.',
      },
      {
        question: 'Can I change or cancel my wasiyyah?',
        answer: 'Yes. A bequest only takes effect at death, so you can revoke or rewrite it at any time while you are alive.',
      },
      {
        question: 'Is it compulsory to write a wasiyyah?',
        answer:
          'It is obligatory when you hold trusts or owe debts or religious dues that others do not know about. Otherwise it is recommended, and for Muslims living where local law ignores Faraid, it is the only way to make sure the shares are followed.',
      },
      {
        question: 'Can I leave money to my grandchildren if their father has died?',
        answer: "Yes. They are not heirs while you have a living son, so they can receive up to one-third of your estate by bequest.",
      },
      {
        question: 'What happens if there is no will?',
        answer: 'In Islamic law, the whole estate after funeral costs and debts is divided by the Faraid shares. Under civil law in non-Muslim countries, the local intestacy rules apply instead.',
      },
    ],
    relatedCases: ['wife-son-daughter', 'two-daughters-with-parents'],
    relatedLessons: ['estate-before-distribution', 'children-and-grandchildren', 'foundations-of-inheritance'],
  },
  {
    slug: 'hiba-gift-vs-inheritance',
    title: 'Hiba in Islamic law: gifts during life and how they differ from inheritance',
    metaTitle: 'Hiba in Islamic Law: Conditions of a Valid Gift vs Inheritance',
    metaDescription:
      'What hiba is in Islamic law: the conditions of a valid gift, possession, fair gifts to children, deathbed gifts, and how a gift differs from inheritance.',
    summary: 'What makes a gift valid in Islamic law, how gifts to children should be shared, and why a gift is not the same as inheritance.',
    quickAnswer:
      "Hiba is a gift of property during the giver's lifetime, with nothing asked in return. It is complete once the giver offers it, the recipient accepts it and takes possession. A completed gift belongs to the recipient and is not part of the giver's estate, but a gift made during a final illness is treated like a bequest and limited to one-third.",
    sections: [
      {
        heading: 'What is hiba in Islam?',
        body:
          "Hiba is the transfer of ownership of something during life, immediately and without payment. Islam encourages gifts: the Prophet (peace be upon him) encouraged exchanging gifts so that people would love one another (al-Adab al-Mufrad 594). A gift can be anything the giver owns, from jewellery or cash to a house or a share in a business.\n\nThe important point for families is timing. Inheritance only begins at death and follows the fixed Faraid shares. A gift takes effect while the giver is alive, and the giver chooses who receives it, within the limits below.",
      },
      {
        heading: 'Conditions of a valid hiba',
        body: 'In the Hanafi school a gift is complete only when all of these are present:',
        bullets: [
          'An offer (ijab) by the giver, in words or by clear conduct.',
          'Acceptance (qabul) by the recipient, or by the guardian of a minor.',
          'Possession (qabd): the recipient, or their guardian, actually takes control. A house is handed over, keys and all; jewellery is given into the recipient\'s keeping. Until then the gift is only a promise.',
          'A giver who is an adult of sound mind and owns the property.',
          'Property that exists and is identified. A share in something that can be divided, such as half a plot, should be separated before it is handed over.',
        ],
      },
      {
        heading: 'Gifts that exist only on paper',
        body:
          "A frequent problem: a father transfers his house into his daughters' names but keeps living in it, collecting the rent and treating it as his own. Because possession never passed, many scholars treat such a gift as incomplete, and the house can end up back in his estate when he dies, to be divided among all his heirs.\n\nIf a parent genuinely wants to give a property, the recipient should take real control of it: live in it, rent it out in their own name, or hold the keys and documents. A gift made purely to deprive other heirs is also sinful, even when it is legally complete.",
      },
      {
        heading: 'Gifting property to children',
        body:
          "The Prophet (peace be upon him) refused to witness a gift that al-Nu'man ibn Bashir's father had made to one son only, and said: \"Fear Allah and be fair between your children\" (Sahih al-Bukhari and Sahih Muslim). Parents may give gifts, but should not favour one child without a good reason, such as illness or need.\n\nScholars differ on what fair means. The view given as fatwa in the Hanafi school, that of Abu Yusuf, is equal gifts to sons and daughters; Imam Muhammad held that gifts may follow the 2:1 inheritance ratio. On the first view, a father who sells a plot for PKR 1,200,000 and gives the money to his three sons and one daughter should give PKR 300,000 to each, not 400,000 to each son and nothing to his daughter.",
      },
      {
        heading: 'Hiba, inheritance and wasiyyah compared',
        body: 'The three are often confused, but they follow different rules.',
        table: {
          headers: ['', 'Hiba (gift)', 'Inheritance (mirath)', 'Wasiyyah (bequest)'],
          rows: [
            ['Takes effect', 'During life, on possession', 'At death', 'At death'],
            ['Amount', "Any amount of the giver's own property", 'Fixed Faraid shares', 'Up to one-third after debts'],
            ['Can go to an heir?', 'Yes, with fairness between children', 'Only heirs receive it', 'Only with the other heirs\' consent'],
            ['Can it be undone?', 'Usually not once completed (see below)', 'No', 'Yes, at any time before death'],
          ],
        },
      },
      {
        heading: 'Gifts made in a final illness',
        body:
          "A gift made during the illness from which the giver dies (marad al-mawt) is treated as a bequest, not a gift. It counts towards the one-third limit and cannot favour an heir without the other heirs' consent. A gift completed while the giver was in normal health is not affected by this rule, even if they died soon afterwards from something unrelated.",
      },
      {
        heading: 'Can a gift be taken back?',
        body:
          "Taking back a gift is strongly disliked: the Prophet (peace be upon him) compared it to a dog returning to its vomit (Sahih al-Bukhari). In the Hanafi school a completed gift cannot be revoked at all when it was given to a spouse or to a close blood relative such as a child, parent or sibling, when something was given in return, or once the gift has been sold, consumed or substantially changed.",
      },
      {
        heading: 'A gift stays with the person who received it',
        body:
          "When the recipient later dies, the gift is part of their estate, not the giver's. If a son gave his mother gold jewellery and she dies before him, the jewellery is hers and is divided among her heirs; he does not take it back. On jewellery worth PKR 2,000,000, if she leaves her husband, two sons and a daughter, the husband takes 500,000, each son 600,000 (the giver included) and the daughter 300,000.",
      },
    ],
    faqs: [
      {
        question: 'Can a father gift property to one child in Islam?',
        answer:
          'Legally the gift can be valid if possession passes, but favouring one child without a good reason goes against the instruction to be fair between children, and many scholars consider it sinful.',
      },
      {
        question: 'Can hiba be used to avoid the Faraid shares?',
        answer:
          'A genuine gift completed in good health is outside inheritance. A gift made only on paper, during a final illness, or with the aim of depriving heirs does not achieve this and can be treated as part of the estate or as a bequest.',
      },
      {
        question: 'Is dowry (jahez) a hiba?',
        answer: "Yes. It is a gift from the parents to their daughter and does not reduce her inheritance when they die.",
      },
      {
        question: 'Does a gift have to be registered or written down?',
        answer:
          'In Islamic law, offer, acceptance and possession make the gift. Writing it down and registering land transfers is still wise, and is often required by local law for property.',
      },
      {
        question: 'Is hiba the same as inheritance while alive?',
        answer:
          'No. There is no such thing as dividing inheritance while alive. Whatever a person gives during life is a gift, and inheritance begins only at death.',
      },
    ],
    relatedCases: ['two-daughters-with-parents', 'wife-son-daughter'],
    relatedLessons: ['estate-before-distribution', 'foundations-of-inheritance'],
  },
  {
    slug: 'who-cannot-inherit-in-islam',
    title: 'Who cannot inherit in Islam: impediments and relatives who are not heirs',
    metaTitle: 'Who Cannot Inherit in Islam? Impediments and Non-Heirs',
    metaDescription:
      'Who cannot inherit in Islam: impediments like killing and difference of religion, adopted and step-children, in-laws, and how to provide for them by bequest.',
    summary: 'The people Islamic law excludes from inheritance, why, and how a family can still provide for them.',
    quickAnswer:
      "Two impediments stop a relative from inheriting at all: unlawfully killing the deceased, and a difference of religion. Separately, some close people are not heirs because there is no blood or marriage tie, including adopted children, step-children, foster relatives and in-laws. Anyone who cannot inherit can still receive up to one-third of the estate by bequest, or gifts during life.",
    sections: [
      {
        heading: 'Three different reasons someone gets nothing',
        body:
          "When a relative receives nothing, it is usually for one of three reasons, and they work differently.\n\nAn impediment (mani') bars a person who would otherwise be an heir. They are treated as if they had died first, so they reduce no one's share.\n\nNo tie of inheritance: the person is close to the family but is not related by blood or by marriage to the deceased, so they were never an heir.\n\nBlocking ([hajb](/learn/hajb)): the person is an heir, but a nearer relative takes precedence, like a brother when there is a son. A blocked heir can still reduce someone else's share, which an excluded person cannot.",
      },
      {
        heading: 'Impediment 1: killing the deceased',
        body:
          "\"The killer does not inherit\" (Jami' al-Tirmidhi 2109; its chain is weak, but the ruling is supported by Sunan Abi Dawud 4564 and agreed on by scholarly consensus). An heir who kills the person they would inherit from loses their share, so that no one gains by hastening a death. In the Hanafi school this covers direct killing, including accidental killing, but not an indirect cause such as an accident on property the heir owned, and not a killing by a child or a person who is insane. A killing in lawful self-defence does not bar inheritance.",
      },
      {
        heading: 'Impediment 2: a difference of religion',
        body:
          "\"A Muslim does not inherit from a disbeliever, nor a disbeliever from a Muslim\" (Sahih al-Bukhari and Sahih Muslim). This applies in both directions:",
        bullets: [
          "A Christian or Jewish wife does not inherit from her Muslim husband, and he does not inherit from her.",
          'Children who have accepted Islam do not inherit from their non-Muslim parents, and the parents do not inherit from them.',
          'A non-Muslim relative can still receive up to one-third of a Muslim\'s estate by bequest, and gifts at any time.',
        ],
      },
      {
        heading: 'People who are not heirs at all',
        body: 'These people may be very close to the deceased, but Islamic law does not count them as heirs:',
        bullets: [
          "Adopted children. Qur'an 33:4-5 says adopted children keep their own fathers' names, so adoption creates no inheritance in either direction.",
          "Step-children and step-parents: a spouse's children from another marriage, or a parent's new spouse.",
          'Foster (milk) relatives. Breastfeeding creates marriage restrictions but no inheritance.',
          'In-laws: a daughter-in-law, son-in-law, or a spouse\'s parents and siblings.',
          'A former spouse whose divorce became final before the death.',
          'A child born outside marriage, in relation to the father and his family. The child inherits from the mother and her relatives, and they from the child.',
        ],
      },
      {
        heading: 'People who do inherit, though families often think not',
        body:
          "Some heirs are wrongly left out because of a belief rather than a rule. All of these inherit their full share: a married daughter; a daughter or sister who lives abroad; a disabled heir; a child who is still a minor; an heir who has not spoken to the family for years; and a child still in the womb at the time of death, whose share is set aside until the birth.",
      },
      {
        heading: 'Worked example: an adopted son',
        body:
          "A man dies leaving his wife, one brother, five sisters and an adopted son, with PKR 20,000,000 after debts. He had no biological children.\n\nThe adopted son is not an heir, so the wife takes 1/4 (no child): 5,000,000. The brother and sisters share the remaining 15,000,000 as residuary heirs, the brother taking two parts and each sister one. That is seven parts: the brother receives about 4,285,714 and each sister about 2,142,857.\n\nHad the man left a will giving his adopted son up to one-third (PKR 6,666,667 at most), that bequest would have been paid first and the shares worked out on the rest.",
      },
      {
        heading: 'How to provide for someone who cannot inherit',
        body:
          "A [wasiyyah](/guides/islamic-will-wasiyyah) of up to one-third of the estate, written while you are well, is the main tool: it can name an adopted child, step-children, a non-Muslim relative or a devoted carer. Gifts during life, completed by handing over possession, are the other. Heirs can also choose, once they have received their shares, to give part of them to such a person.",
      },
    ],
    faqs: [
      {
        question: 'Can an adopted child inherit in Islam?',
        answer: 'No. Adoption does not create an inheritance tie. The adoptive parent can leave the child up to one-third of the estate by bequest, or give gifts during life.',
      },
      {
        question: 'Can a non-Muslim inherit from a Muslim?',
        answer: 'No, and a Muslim does not inherit from a non-Muslim either. A bequest of up to one-third, or a gift, is allowed in both directions.',
      },
      {
        question: 'Can step-children inherit from a step-parent?',
        answer: 'No. They inherit only from their own parents. A step-parent can leave them something by bequest within one-third.',
      },
      {
        question: 'Does a daughter-in-law inherit from her father-in-law?',
        answer: 'No. She inherits from her own husband and her own family, not from his parents, however much she cared for them.',
      },
      {
        question: 'Does a child in the womb inherit?',
        answer: 'Yes, if born alive. A share is held back until the birth, and the final division is made once it is known whether the child is a boy or a girl.',
      },
    ],
    relatedCases: ['siblings-in-kalalah', 'wife-and-both-parents'],
    relatedLessons: ['foundations-of-inheritance', 'hajb', 'children-and-grandchildren'],
  },
];

/** The guides live on this build's release date (see release/release-schedule.json). */
export const GUIDES: Guide[] = ALL_GUIDES.filter((guide) => isPathReleased(`/guides/${guide.slug}`));
