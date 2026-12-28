import { SourceReference } from '../../core/models/source-reference.model';
import { NISA_4_11, NISA_4_12, NISA_4_176 } from './quran-text';

export const SOURCE_REFERENCES: Record<string, SourceReference> = {
  'quran-4-11': {
    id: 'quran-4-11',
    url: 'https://quran.com/4/11',
    label: "Qur'an 4:11",
    arabic: NISA_4_11,
    // Translation of meaning (Miraath Guide's own rendering, checked against Pickthall and Abdel Haleem).
    translation:
      "Allah instructs you concerning your children: for a male, the like of the share of two females. If there are only daughters, two or more, they receive two-thirds of what he leaves; if there is only one, she receives half. Each of his parents receives a sixth of what he leaves if he has a child. If he has no child and his parents are his heirs, his mother receives a third; but if he has siblings, his mother receives a sixth. All this comes after any bequest he has made, or any debt. Your parents and your children: you do not know which of them is nearer to you in benefit. These are shares ordained by Allah. Allah is All-Knowing, All-Wise.",
    note: 'Primary basis for the shares of children, parents, and the father/mother fixed shares.',
  },
  'quran-4-12': {
    id: 'quran-4-12',
    url: 'https://quran.com/4/12',
    label: "Qur'an 4:12",
    arabic: NISA_4_12,
    translation:
      "You receive half of what your wives leave if they have no child; but if they have a child, you receive a quarter of what they leave, after any bequest they have made, or any debt. Your wives receive a quarter of what you leave if you have no child; but if you have a child, they receive an eighth of what you leave, after any bequest you have made, or any debt. If a man or a woman leaves neither parent nor child (kalalah) and has a brother or a sister (through the mother), each of them receives a sixth; if there are more than that, they share in a third, after any bequest made, or any debt, without harm being done to anyone. This is a command from Allah; Allah is All-Knowing, Forbearing.",
    note: 'Primary basis for spousal shares and the maternal-sibling (uterine) fixed share.',
  },
  'quran-4-176': {
    id: 'quran-4-176',
    url: 'https://quran.com/4/176',
    label: "Qur'an 4:176",
    arabic: NISA_4_176,
    translation:
      "They ask you for a ruling. Say: Allah gives you His ruling concerning kalalah. If a man dies leaving no child and he has a sister, she receives half of what he leaves; and he inherits from her if she has no child. If there are two sisters, they receive two-thirds of what he leaves. If there are brothers and sisters, men and women, the male receives the like of the share of two females. Allah makes this clear to you so that you do not go astray, and Allah has full knowledge of all things.",
    note: 'Primary basis for full and paternal half-sibling fixed shares.',
  },
  'bukhari-6732': {
    id: 'bukhari-6732',
    url: 'https://sunnah.com/bukhari:6732',
    label: 'Sahih al-Bukhari 6732',
    translation:
      'The Prophet (peace be upon him) said: "Give the fixed shares to those entitled to them, and whatever remains goes to the nearest male relative."',
    note: 'Primary basis for the residuary (asabah) chain and its ordering.',
  },
  'bukhari-6736': {
    id: 'bukhari-6736',
    url: 'https://sunnah.com/bukhari:6736',
    label: 'Sahih al-Bukhari 6736',
    translation:
      'Abdullah ibn Mas\'ud was asked about a daughter, a son\'s daughter and a sister. He said: "I will judge in it by the judgement of the Prophet (peace be upon him): the daughter has half, the son\'s daughter a sixth, completing two-thirds, and what remains is for the sister."',
    note: "Basis for a sister taking the residue alongside a daughter (asabah ma'a al-ghayr), and for a son's daughter completing two-thirds.",
  },
  'tirmidhi-2101': {
    id: 'tirmidhi-2101',
    url: 'https://sunnah.com/tirmidhi:2101',
    label: "Jami' al-Tirmidhi 2101 (also Sunan Abi Dawud 2894)",
    translation:
      "A grandmother came to Abu Bakr asking about her inheritance. Al-Mughirah ibn Shu'bah testified that the Prophet (peace be upon him) had given the grandmother one-sixth, Muhammad ibn Maslamah confirmed it, and Abu Bakr gave her one-sixth.",
    note: "Basis for the grandmother's 1/6, shared between eligible grandmothers; the ruling is agreed on by consensus.",
  },
};
