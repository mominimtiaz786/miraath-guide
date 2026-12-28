import { GlossaryTerm } from './glossary-term.model';

/**
 * English glossary (the source for every locale). Terms missing from a translated file fall back to English.
 * Arabic spellings are shared by all locales; check them in the final translation review.
 */
export const GLOSSARY_TERMS: GlossaryTerm[] = [
  // --- Basics ---
  {
    id: 'faraid',
    term: 'Faraid',
    romanUrdu: 'Faraid',
    arabic: 'الفرائض',
    icon: 'BookOpenCheck',
    category: 'basics',
    definition:
      "The Islamic science of inheritance (ilm al-faraid). The word is the plural of farida, an obligatory portion: the fixed Qur'anic shares and the rules for dividing an estate among the heirs.",
    lessonSlug: 'foundations-of-inheritance',
  },
  {
    id: 'mirath',
    term: 'Mirath',
    romanUrdu: 'Mirath / Wirasat',
    arabic: 'الميراث',
    icon: 'FileText',
    category: 'basics',
    definition:
      'Inheritance: the property that passes to the heirs and the right to receive it. In Urdu the same idea is usually called wirasat or miras.',
  },
  {
    id: 'tarikah',
    term: 'Tarikah',
    romanUrdu: 'Tarka',
    arabic: 'التركة',
    icon: 'WalletCards',
    category: 'basics',
    definition:
      'Everything the deceased owned at the moment of death: property, money, gold, business shares and debts owed to them. Funeral costs, debts and any valid bequest are paid from it before the heirs receive anything.',
    lessonSlug: 'estate-before-distribution',
  },
  {
    id: 'muwarrith',
    term: 'Muwarrith',
    romanUrdu: 'Murris',
    arabic: 'المورث',
    icon: 'User',
    category: 'basics',
    definition: 'The person who has died and whose estate is being divided.',
  },
  {
    id: 'warith',
    term: 'Warith',
    romanUrdu: 'Waris',
    arabic: 'الوارث',
    icon: 'UserCheck',
    category: 'basics',
    definition:
      'An heir: a relative or spouse who is alive at the moment of death and entitled to a share. The plural is waratha (Urdu: wurasa).',
  },

  // --- Types of heirs ---
  {
    id: 'fard',
    term: 'Fard (plural Furud)',
    romanUrdu: 'Farz',
    arabic: 'الفرض',
    icon: 'ChartPie',
    category: 'heirs',
    definition:
      "A fixed share named in the Qur'an. There are six: 1/2, 1/4, 1/8, 2/3, 1/3 and 1/6. Umariyyatayn adds a seventh, one-third of the remainder.",
  },
  {
    id: 'ashab-al-furud',
    term: 'Ashab al-Furud',
    romanUrdu: 'Ashab-ul-Furooz',
    arabic: 'أصحاب الفروض',
    icon: 'BookOpenCheck',
    category: 'heirs',
    definition:
      "Heirs with a fixed share. Hanafi texts list twelve: husband, wife, father, paternal grandfather, mother, grandmother, daughter, son's daughter, full sister, paternal half-sister, and maternal half-brother and half-sister.",
    lessonSlug: 'foundations-of-inheritance',
  },
  {
    id: 'asabah',
    term: 'Asabah',
    romanUrdu: 'Asba',
    arabic: 'العصبة',
    icon: 'Network',
    category: 'heirs',
    definition:
      'Residuary heirs, who take whatever remains after the fixed shares, or the whole estate if no one has a fixed share. A son is the clearest example; the father becomes residuary when there is no son.',
    lessonSlug: 'children-and-grandchildren',
  },
  {
    id: 'asabah-bi-nafsihi',
    term: 'Asabah bi-nafsihi',
    romanUrdu: 'Asba binafsihi',
    arabic: 'العصبة بالنفس',
    icon: 'Network',
    category: 'heirs',
    definition:
      "'Residuary in his own right': male relatives linked to the deceased through men only, in this order: sons and their sons, then the father and grandfather, then brothers and their sons, then paternal uncles and their sons. A nearer group excludes a further one.",
  },
  {
    id: 'asabah-bil-ghayr',
    term: 'Asabah bil-ghayr',
    romanUrdu: 'Asba bilghair',
    arabic: 'العصبة بالغير',
    icon: 'UsersRound',
    category: 'heirs',
    definition:
      "'Residuary through another': a woman who inherits the remainder alongside her brother instead of taking a fixed share, such as a daughter with a son or a sister with a brother. Each man takes twice what each woman takes.",
  },
  {
    id: 'asabah-maa-al-ghayr',
    term: "Asabah ma'a al-ghayr",
    romanUrdu: 'Asba maal ghair',
    arabic: 'العصبة مع الغير',
    icon: 'Network',
    category: 'heirs',
    definition:
      "'Residuary with another': full or paternal half-sisters who become residuary heirs because a daughter or son's daughter is present, taking what is left after the daughter's fixed share.",
  },
  {
    id: 'dhawil-al-arham',
    term: 'Dhawil al-Arham',
    romanUrdu: 'Zawil Arham',
    arabic: 'ذوو الأرحام',
    icon: 'Network',
    category: 'heirs',
    definition:
      "Distant relatives who are neither fixed-share nor residuary heirs, such as a daughter's children, a sister's children and maternal uncles. In the Hanafi school they inherit only when no other heir except a spouse exists. The calculator does not divide estates among them.",
  },

  // --- Blocking and exclusion ---
  {
    id: 'hajb',
    term: 'Hajb',
    romanUrdu: 'Hajb',
    arabic: 'الحجب',
    icon: 'Shield',
    category: 'blocking',
    definition:
      'Blocking: a nearer relative removing or reducing the share of a more distant one. For example, a living father blocks the paternal grandfather entirely.',
    lessonSlug: 'hajb',
  },
  {
    id: 'hajb-hirman',
    term: 'Hajb al-hirman',
    romanUrdu: 'Hajb-e-hirman',
    arabic: 'حجب الحرمان',
    icon: 'UserX',
    category: 'blocking',
    definition:
      'Total exclusion, as when a son excludes the deceased\'s brothers and sisters. Six heirs can never be totally excluded: the husband, wife, father, mother, son and daughter.',
    lessonSlug: 'hajb',
  },
  {
    id: 'hajb-nuqsan',
    term: 'Hajb al-nuqsan',
    romanUrdu: 'Hajb-e-nuqsan',
    arabic: 'حجب النقصان',
    icon: 'Minus',
    category: 'blocking',
    definition:
      "Partial blocking that reduces a share instead of removing it. A child reduces the wife from 1/4 to 1/8, and two or more siblings reduce the mother from 1/3 to 1/6 even when they inherit nothing themselves.",
    lessonSlug: 'hajb',
  },
  {
    id: 'mawani-al-irth',
    term: "Mawani' al-irth",
    romanUrdu: 'Mawane-e-irs',
    arabic: 'موانع الإرث',
    icon: 'UserRoundX',
    category: 'blocking',
    definition:
      'Impediments that stop a relative inheriting at all: killing the deceased and a difference of religion between the deceased and the heir (and, historically, slavery). The calculator assumes every heir you enter is eligible.',
  },
  {
    id: 'kalalah',
    term: 'Kalalah',
    romanUrdu: 'Kalalah',
    arabic: 'الكلالة',
    icon: 'GitBranch',
    category: 'blocking',
    definition:
      "A person who dies leaving no child or son's descendant and no father (in the Hanafi school, no paternal grandfather either). The fixed sibling shares in Qur'an 4:12 and 4:176 apply in this situation. Full and paternal siblings may also inherit a residue alongside daughters or son's daughters under the fiqh rules.",
    lessonSlug: 'kalalah',
  },

  // --- Calculating the shares ---
  {
    id: 'asl-al-masala',
    term: "Asl al-mas'ala",
    romanUrdu: 'Asl-e-masla',
    arabic: 'أصل المسألة',
    icon: 'Calculator',
    category: 'calculation',
    definition:
      'The base number of a case: the smallest number that every fixed share divides into. There are seven possible bases: 2, 3, 4, 6, 8, 12 and 24.',
  },
  {
    id: 'tashih',
    term: 'Tashih',
    romanUrdu: 'Tasheeh',
    arabic: 'التصحيح',
    icon: 'Calculator',
    category: 'calculation',
    definition:
      'Correcting the base number when a group of heirs cannot divide its parts equally, for example 3 parts among 2 sisters. The base is multiplied so that every heir receives a whole number of parts.',
  },
  {
    id: 'awl',
    term: 'Awl',
    romanUrdu: 'Aul',
    arabic: 'العول',
    icon: 'Scale',
    category: 'calculation',
    definition:
      'Proportional reduction when the fixed shares add up to more than the whole estate. The base is raised (6 can become 7, 8, 9 or 10; 12 can become 13, 15 or 17; 24 can become 27), so every fixed share, including the spouse\'s, shrinks by the same ratio.',
    lessonSlug: 'awl',
  },
  {
    id: 'radd',
    term: 'Radd',
    romanUrdu: 'Radd',
    arabic: 'الرد',
    icon: 'ChartPie',
    category: 'calculation',
    definition:
      'Return of the surplus: when the fixed shares leave a remainder and there is no residuary heir, the remainder goes back to the fixed-share blood relatives in proportion to their shares. The spouse does not take part.',
    lessonSlug: 'radd',
  },

  // --- Named special cases ---
  {
    id: 'umariyyatayn',
    term: 'Umariyyatayn',
    romanUrdu: 'Umariyyatayn',
    arabic: 'العمريتان',
    icon: 'UsersRound',
    category: 'special',
    definition:
      "'The two cases of Umar': when a spouse and both parents are the only heirs, the mother receives one-third of what remains after the spouse's share, not one-third of the whole estate.",
  },
  {
    id: 'mushtaraka',
    term: 'Mushtaraka',
    romanUrdu: 'Mushtaraka',
    arabic: 'المشتركة',
    icon: 'Users',
    category: 'special',
    definition:
      'A woman leaves her husband, her mother, two or more maternal siblings and a full brother. The fixed shares use up the estate. In the Hanafi school the full brother receives nothing; the Shafi\'i and Maliki schools let him share the maternal siblings\' third.',
  },
  {
    id: 'minbariyya',
    term: 'Minbariyya',
    romanUrdu: 'Minbariya',
    arabic: 'المنبرية',
    icon: 'Scale',
    category: 'special',
    definition:
      "A man leaves his wife, two daughters and both parents. The base of 24 is raised to 27 by Awl, so the wife's eighth becomes a ninth. The name comes from the report that Ali answered the question from the pulpit (minbar).",
  },
  {
    id: 'munasakha',
    term: 'Munasakha',
    romanUrdu: 'Munasakha',
    arabic: 'المناسخة',
    icon: 'GitBranch',
    category: 'special',
    definition:
      "When an heir dies before the estate is divided. Their share becomes part of their own estate, so each death is worked out in turn and the second estate is divided among the second person's heirs.",
  },

  // --- Before the estate is divided ---
  {
    id: 'wasiyyah',
    term: 'Wasiyyah',
    romanUrdu: 'Wasiyat',
    arabic: 'الوصية',
    icon: 'FileText',
    category: 'estate',
    definition:
      "A bequest of up to one-third of the estate, paid after debts and before the Faraid shares. A bequest to an heir, or above one-third, needs the other heirs' consent after the death. Enter the estate net of any bequest in the calculator.",
    lessonSlug: 'estate-before-distribution',
  },
  {
    id: 'mahr',
    term: 'Mahr',
    romanUrdu: 'Haq mehr',
    arabic: 'المهر',
    icon: 'Heart',
    category: 'estate',
    definition:
      "The dower a husband owes his wife. If any of it is unpaid when he dies, it is a debt on his estate, paid to her in full before division and on top of her share as his widow.",
    lessonSlug: 'estate-before-distribution',
  },
  {
    id: 'hiba',
    term: 'Hiba',
    romanUrdu: 'Hiba',
    arabic: 'الهبة',
    icon: 'Tag',
    category: 'estate',
    definition:
      'A gift made during life. It belongs to the recipient once possession is handed over, so it is not part of the estate. A gift made during a final illness is treated like a bequest and limited to one-third.',
  },
  {
    id: 'takharuj',
    term: 'Takharuj',
    romanUrdu: 'Takharuj',
    arabic: 'التخارج',
    icon: 'UserRoundX',
    category: 'estate',
    definition:
      'An agreed withdrawal: after the death, an heir gives up their share in return for a payment or a specific asset, with the consent of the other heirs. It must be free choice, not pressure.',
  },
];
