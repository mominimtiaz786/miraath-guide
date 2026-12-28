import { localizeSources } from '../content-localization.util';
import { SOURCE_REFERENCES } from './sources.data';

export const FR_SOURCE_REFERENCES = localizeSources(SOURCE_REFERENCES, {
  // Qur'an translations: Miraath Guide's own rendering of meaning; flagged for scholar review.
  'quran-4-11': {
    label: 'Coran 4:11',
    translation:
      'Allah vous recommande, au sujet de vos enfants : au garçon, une part équivalente à celle de deux filles. S’il n’y a que des filles, deux ou plus, elles reçoivent les deux tiers de ce que le défunt laisse ; s’il n’y en a qu’une, elle reçoit la moitié. Chacun de ses père et mère reçoit le sixième de ce qu’il laisse, s’il a un enfant. S’il n’a pas d’enfant et que ses père et mère héritent de lui, sa mère reçoit le tiers ; mais s’il a des frères et sœurs, sa mère reçoit le sixième. Tout cela après exécution du legs qu’il a fait, ou paiement d’une dette. Vos pères et vos enfants : vous ne savez pas lesquels d’entre eux vous sont les plus proches en utilité. Ce sont des parts fixées par Allah. Allah est Omniscient et Sage.',
    note: 'Base principale des parts des enfants, des parents et des parts fixes du père et de la mère.',
  },
  'quran-4-12': {
    label: 'Coran 4:12',
    translation:
      'À vous la moitié de ce que laissent vos épouses, si elles n’ont pas d’enfant ; si elles ont un enfant, à vous le quart de ce qu’elles laissent, après exécution du legs qu’elles ont fait, ou paiement d’une dette. À elles le quart de ce que vous laissez, si vous n’avez pas d’enfant ; si vous avez un enfant, à elles le huitième de ce que vous laissez, après exécution du legs que vous avez fait, ou paiement d’une dette. Si un homme ou une femme meurt sans père ni enfant (kalalah) et laisse un frère ou une sœur (du côté de la mère), à chacun d’eux le sixième ; s’ils sont plus nombreux, ils se partagent le tiers, après exécution du legs ou paiement d’une dette, sans que personne ne soit lésé. Tel est l’ordre d’Allah, et Allah est Omniscient et Indulgent.',
    note: 'Base principale des parts des époux et de la part fixe des frères et sœurs utérins.',
  },
  'quran-4-176': {
    label: 'Coran 4:176',
    translation:
      'Ils te demandent ce qui a été décrété. Dis : Allah vous donne Son décret au sujet du kalalah. Si un homme meurt sans enfant et qu’il a une sœur, à elle la moitié de ce qu’il laisse ; et lui hérite d’elle si elle n’a pas d’enfant. S’il y a deux sœurs, à elles les deux tiers de ce qu’il laisse. S’il y a des frères et des sœurs, hommes et femmes, à l’homme une part équivalente à celle de deux femmes. Allah vous l’expose clairement afin que vous ne vous égariez pas, et Allah connaît parfaitement toute chose.',
    note: 'Base principale des parts fixes des frères et sœurs germains et consanguins.',
  },
  'bukhari-6732': {
    label: 'Sahih al-Bukhari 6732',
    translation:
      'Le Prophète (paix et bénédictions sur lui) a dit : « Donnez les parts de l’héritage à ceux qui y ont droit, et ce qui reste doit être donné au parent mâle le plus proche du défunt. »',
    note: 'Base principale de la chaîne des héritiers résiduaires (asabah) et de son ordre.',
  },
  'bukhari-6736': {
    label: 'Sahih al-Bukhari 6736',
    translation:
      'Abdullah ibn Mas’ud fut interrogé au sujet d’une fille, d’une fille du fils et d’une sœur. Il dit : « Je jugerai à ce sujet selon le jugement du Prophète (paix et bénédictions sur lui) : la fille a la moitié, la fille du fils un sixième pour compléter les deux tiers, et ce qui reste revient à la sœur. »',
    note: 'Base permettant à une sœur de prendre le reliquat aux côtés d’une fille (asabah ma\'a al-ghayr), et à une fille du fils de compléter les deux tiers.',
  },
  'tirmidhi-2101': {
    label: 'Jami’ al-Tirmidhi 2101 (également Sunan Abi Dawud 2894)',
    translation:
      'Une grand-mère vint trouver Abu Bakr pour s’enquérir de son héritage. Al-Mughirah ibn Shu’bah témoigna que le Prophète (paix et bénédictions sur lui) avait donné un sixième à la grand-mère, Muhammad ibn Maslamah le confirma, et Abu Bakr lui donna un sixième.',
    note: 'Base du 1/6 de la grand-mère, partagé entre les grands-mères ayants droit ; la règle fait l’objet d’un consensus.',
  },
});
