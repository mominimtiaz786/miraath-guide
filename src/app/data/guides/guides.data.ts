import { Guide } from './guide.model';

/**
 * Long-form English guides that answer specific inheritance searches.
 * Every worked example uses an estate of PKR 12,000,000 and was checked by
 * hand against the calculator's Hanafi rules: shares in each example add up
 * to exactly the whole estate.
 */
export const GUIDES: Guide[] = [
  {
    slug: 'wife-share-in-inheritance',
    title: "Wife's share in inheritance in Islam",
    metaTitle: "Wife's Share in Inheritance in Islam (1/4 or 1/8) | Miraath Guide",
    metaDescription:
      "How much a wife inherits from her husband in Islam: 1/8 with children, 1/4 without, how co-wives share it, and worked examples with real amounts.",
    summary: "When a wife inherits 1/8 and when she inherits 1/4, how co-wives share it, and what reduces or protects it.",
    quickAnswer:
      "A wife inherits 1/8 of her husband's estate if he leaves a child or a son's child, and 1/4 if he leaves none. If he leaves more than one wife, they share that single 1/8 or 1/4 equally. No relative can block her share, and her unpaid mahr is paid from the estate as a debt before any share is calculated.",
    sections: [
      {
        heading: "The Qur'anic rule",
        body:
          "The wife's share is set out in [Surah An-Nisa, verse 12](https://quran.com/4/12): \"And for the wives is one-fourth of what you leave if you have no child. But if you have a child, then for them is one-eighth of what you leave, after any bequest you make or debt.\"\n\nTwo things in the verse decide the whole calculation. First, the only question that matters is whether the husband left a child. Her share does not change because his parents, brothers or sisters are alive. Second, the share is taken from what remains after debts and any valid bequest, not from the gross estate.",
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
          "Each example assumes the funeral costs, debts (including any unpaid mahr) and bequests have already been paid, leaving PKR 12,000,000 to distribute.",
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
        heading: 'Can anything reduce or cancel her share?',
        body:
          "No relative can block a wife. Her share only moves between the two Qur'anic fractions.\n\nThe one adjustment that can reduce it is [Awl](/learn/awl). When the fixed shares add up to more than the whole estate, every fixed share is scaled down by the same ratio, the wife's included. In the last example above, the shares add up to 27/24 of the estate, so her 1/8 becomes 3/27.\n\nThe opposite adjustment, [Radd](/learn/radd), does not increase her share. When fixed shares leave a surplus and there is no residuary heir, the surplus is returned to the blood relatives, not to the spouse. A wife who survives alongside only a daughter [keeps 1/8](/common-cases/radd-example) while the daughter takes the remaining 7/8.",
      },
      {
        heading: 'Mahr, gifts and jointly owned property',
        body:
          "Unpaid mahr is [a debt](/learn/estate-before-distribution) the husband owed her. It is paid in full from the estate before inheritance is calculated, and she then also takes her inheritance share from what remains. The two are separate rights.\n\nAnything the husband gave her during his life, such as jewellery or a house put in her name, is already her property and is not part of his estate. Property the couple owned jointly is split first: only the husband's portion is inherited.",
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
          "If the family is larger than the examples above, [the calculator](/calculator) asks only the questions that matter and shows the rule behind each share. You enter the number of wives once, and the 1/8 or 1/4 is split between them automatically.",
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
    ],
    relatedCases: ['wife-son-daughter', 'wife-and-both-parents', 'radd-example'],
    relatedLessons: ['spouses-in-faraid', 'awl', 'radd'],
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
          "[Surah An-Nisa, verse 11](https://quran.com/4/11) opens the inheritance verses with children: \"Allah instructs you concerning your children: for the male, what is equal to the share of two females. But if there are only daughters, two or more, for them is two-thirds of what is left; and if there is only one, for her is half.\"\n\nThe same rule applies whether the parent who died is the father or the mother, and whether the daughter is married or unmarried.",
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
        body: 'In each case the father has died and debts and bequests are already settled.',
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
        heading: "Why the uncle inherits when there are only daughters",
        body:
          "The fourth example surprises many families (see the [wife, daughter and brother case](/common-cases/wife-daughter-and-brother)): when a man leaves daughters but no son, his brother receives what is left after the fixed shares. Daughters take fixed shares (1/2 or 2/3), and the remainder goes to the nearest male relative through the father's line, as the Prophet (peace be upon him) said: \"Give the fixed shares to those entitled to them, and whatever remains goes to the nearest male relative\" ([Sahih al-Bukhari 6732](https://sunnah.com/bukhari:6732)).\n\nIf the father's own father is alive, he takes that remainder instead of the brother. If there is no brother, it passes to a nephew, then a paternal uncle, and so on. Only when no such relative exists is the surplus returned to the daughters through [Radd](/learn/radd).\n\nParents who want to provide more for their daughters can do so during their lifetime through gifts (hiba), which take effect immediately and are not inheritance. A bequest cannot be used, because a will in favour of an heir needs the other heirs' consent.",
      },
      {
        heading: "Why a daughter's share is half of a son's",
        body:
          "The 2:1 ratio follows the financial duties Islamic law places on men. A son must pay mahr when he marries and must support his wife, children and, when they need it, his parents and unmarried sisters. A daughter has no such duty: her mahr, her inheritance and her earnings are hers alone, and her maintenance is owed to her by her father or husband.\n\nThe ratio is also not a rule for all women. A mother usually receives the same 1/6 as a father when the deceased has children, and [maternal brothers and sisters](/learn/full-and-half-siblings) always share equally.",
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
        question: 'Can a father give his house to his son only?',
        answer:
          "Not through a will, which cannot favour one heir. A gift during his lifetime transfers ownership immediately, but scholars warn against favouring one child, based on the hadith of al-Nu'man ibn Bashir, in which the Prophet (peace be upon him) refused to witness a gift made to one child only.",
      },
    ],
    relatedCases: ['two-daughters-with-parents', 'wife-daughter-and-brother', 'parents-one-daughter', 'radd-example'],
    relatedLessons: ['children-and-grandchildren', 'radd', 'hajb'],
  },
  {
    slug: 'inheritance-without-children',
    title: 'Islamic inheritance when the deceased has no children',
    metaTitle: 'Islamic Inheritance With No Children: Who Inherits? | Miraath Guide',
    metaDescription:
      'Who inherits in Islam when someone dies with no children: spouse, parents, brothers and sisters. Shares, the kalalah rule, and worked examples.',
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
        heading: 'When neither child nor father survives: kalalah',
        body:
          "Surah An-Nisa uses the word [kalalah](/learn/kalalah) for a person who leaves neither a child nor a father, and verses [12](https://quran.com/4/12) and [176](https://quran.com/4/176) give the shares of brothers and sisters in that case:",
        bullets: [
          'Full brothers and sisters inherit as residuary heirs, a brother taking twice a sister. A full sister with no full brother takes 1/2, and two or more take 2/3.',
          "Paternal half-siblings (same father) inherit in the same way, but only when no full brother stands ahead of them.",
          "Maternal half-siblings (same mother) take 1/6 for one and 1/3 shared equally for two or more, men and women alike.",
        ],
      },
      {
        heading: 'Worked examples (estate of PKR 12,000,000)',
        body: 'None of these deceased left a child.',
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
    title: "Brother and sister's share in inheritance in Islam",
    metaTitle: 'Brother and Sister Share in Property in Islam | Miraath Guide',
    metaDescription:
      "How property is divided between brothers and sisters in Islam: the 2:1 rule for children, sibling shares when there are no children, and examples.",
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
        heading: "Dividing a parent's estate: the 2:1 rule",
        body:
          "[Qur'an 4:11](https://quran.com/4/11): \"For the male, what is equal to the share of two females.\" After the fixed shares of the [surviving spouse](/guides/wife-share-in-inheritance) and [parents](/learn/parents-and-grandparents), the remainder is divided into units: two for each son, one for each daughter.\n\nTo find the amounts, count the units, divide the remainder by that number, and give each son two units and each daughter one.",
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
        heading: 'When siblings inherit from each other',
        body:
          "A brother or sister inherits from a deceased sibling only if the deceased left no son, no son's son, no father and no paternal grandfather. [A daughter](/guides/daughter-share-in-inheritance) does not block full or paternal siblings, but she does block [maternal siblings](/learn/full-and-half-siblings).\n\nThere are three kinds of siblings, each with its own rule:",
        bullets: [
          'Full siblings (same mother and father): brothers take twice what sisters take. A full sister alone takes 1/2; two or more take 2/3.',
          'Paternal half-siblings (same father): follow the full siblings, but are blocked by a full brother. A full sister who inherits 1/2 leaves a paternal half-sister 1/6.',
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
        question: 'Can parents give more to a son than a daughter during their lifetime?',
        answer:
          "Gifts during life are not inheritance, but scholars discourage favouring one child, following the hadith of al-Nu'man ibn Bashir. A will cannot be used to give one child more.",
      },
    ],
    relatedCases: ['wife-son-daughter', 'siblings-in-kalalah', 'sister-with-a-daughter'],
    relatedLessons: ['children-and-grandchildren', 'full-and-half-siblings', 'kalalah'],
  },
];
