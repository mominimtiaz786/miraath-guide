import { SourcesPageContent } from './sources-page-content';

export const SOURCES_PAGE_CONTENT_FR: SourcesPageContent = {
  eyebrow: 'SOURCES',
  heading: 'Les versets du Coran et les hadiths sur l’héritage',
  body: 'Chaque part que calcule Miraath Guide repose sur un verset du Coran, un hadith ou la position documentée de l’école hanafite. Cette page les recense et explique à quoi sert chacun d’eux.',
  quranHeading: 'Ce que dit le Coran sur l’héritage',
  quranBody:
    'Le Coran fixe les parts d’héritage dans trois versets de la sourate An-Nisa : 4:11 pour les enfants et les parents, 4:12 pour les maris, les épouses et les frères et sœurs utérins, et 4:176 pour les frères et sœurs lorsqu’il n’y a ni enfant ni père. Il qualifie ces parts d’obligation venant d’Allah (4:11) et de limites qu’Il a fixées (4:13), et il donne aux femmes une part qui leur revient de plein droit (4:7).',
  shareTableCaption: 'Quel verset ou quel hadith fixe chaque part',
  shareTableHeaders: ['Héritier', 'Part', 'Source'],
  shareSources: [
    { heir: 'Fils et filles ensemble', share: 'Reliquat, un fils prenant le double d’une fille', source: 'Coran 4:11' },
    { heir: 'Fille sans fils', share: '1/2 seule, 2/3 pour deux ou plus', source: 'Coran 4:11' },
    { heir: 'Père', share: '1/6 avec un fils ; 1/6 plus le reliquat avec des filles seulement ; le reliquat sans enfant', source: 'Coran 4:11 et Bukhari 6732' },
    { heir: 'Mère', share: '1/6 avec un enfant ou deux frères et sœurs ou plus ; sinon 1/3 (du reliquat, avec un conjoint et le père)', source: 'Coran 4:11 ; Umariyyatayn : décision d’Omar' },
    { heir: 'Mari', share: '1/2, ou 1/4 avec un enfant', source: 'Coran 4:12' },
    { heir: 'Épouse ou épouses', share: '1/4, ou 1/8 avec un enfant', source: 'Coran 4:12' },
    { heir: 'Frères et sœurs utérins', share: '1/6 pour un seul, 1/3 partagé à égalité entre deux ou plus', source: 'Coran 4:12' },
    { heir: 'Sœurs germaines ou consanguines', share: '1/2 seule, 2/3 pour deux ou plus', source: 'Coran 4:176' },
    { heir: 'Frères et sœurs ensemble', share: 'Reliquat, un frère prenant le double d’une sœur', source: 'Coran 4:176' },
    { heir: 'Parent de sexe masculin le plus proche (asabah)', share: 'Tout ce qui reste après les parts fixes', source: 'Bukhari 6732' },
    { heir: 'Grand-mère', share: '1/6', source: 'Abu Dawud 2894 et Tirmidhi 2101, récit d’al-Mughirah ; consensus' },
    { heir: 'Legs (wasiyyah)', share: 'Jusqu’à 1/3, pas en faveur d’un héritier', source: "Bukhari (Sa'd ibn Abi Waqqas) ; Abu Dawud et Tirmidhi" },
  ],
  versesHeading: 'Les trois versets de l’héritage',
  versesBody:
    'Presque toutes les parts fixes du Faraid proviennent de trois versets de la sourate An-Nisa. Le verset 11 traite des enfants et des parents, le verset 12 des conjoints et des frères et sœurs utérins, et le verset 176 des frères et sœurs germains et consanguins lorsque le défunt ne laisse ni enfant ni père.',
  usedForLabel: 'Utilisé pour :',
  readWithTafsir: 'Lire {{label}} avec traduction et tafsir',
  otherVersesHeading: 'Autres versets sur lesquels reposent les règles',
  otherVerses: [
    {
      title: 'Coran 4:7',
      url: 'https://quran.com/4/7',
      detail:
        'Ce verset énonce que les hommes ont une part de ce que laissent les parents et les proches, et que les femmes ont aussi une part de ce que laissent les parents et les proches, que ce soit peu ou beaucoup : une part obligatoire.',
      usedFor: 'Le principe selon lequel les femmes héritent de plein droit ; c’est pourquoi le calculateur ne traite jamais une fille, une épouse, une mère ou une sœur comme facultative.',
    },
    {
      title: 'Coran 4:8',
      url: 'https://quran.com/4/8',
      detail:
        'Ce verset indique que, lorsque des proches, des orphelins et des nécessiteux sont présents au partage, il convient de leur en donner quelque chose et de leur adresser des paroles bienveillantes.',
      usedFor: 'Un rappel que les héritiers peuvent donner volontairement quelque chose aux proches qui n’héritent pas. Cela ne modifie la part fixe de personne.',
    },
    {
      title: 'Coran 4:13-14',
      url: 'https://quran.com/4/13-14',
      detail: 'Les versets qui concluent le passage sur l’héritage et qui qualifient les parts de limites fixées par Allah.',
      usedFor: 'Pourquoi les parts fixes ne peuvent être modifiées ni par un accord familial ni par un testament.',
    },
    {
      title: 'Coran 33:4-5',
      url: 'https://quran.com/33/4-5',
      detail: 'Ces versets indiquent que les enfants adoptés doivent être appelés du nom de leur père biologique.',
      usedFor: 'Pourquoi un enfant adopté n’est pas héritier. Une personne peut néanmoins léguer à un enfant adopté jusqu’au tiers de la succession.',
    },
  ],
  hadithHeading: 'Les hadiths sur l’héritage en islam',
  hadithBody:
    'La Sunna complète ce que les versets laissent ouvert : qui prend le reliquat, la limite des legs et la part de la grand-mère.',
  hadith: [
    {
      title: 'Sahih al-Bukhari 6732',
      url: 'https://sunnah.com/bukhari:6732',
      detailSourceId: 'bukhari-6732',
      usedFor: 'L’ordre des héritiers résiduaires (asabah) : après les parts fixes, le reliquat revient au parent de sexe masculin le plus proche par la lignée masculine.',
    },
    {
      title: "Sahih al-Bukhari, Livre des testaments : le hadith de Sa'd ibn Abi Waqqas",
      detail: "Le Prophète (paix et bénédictions sur lui) a permis à Sa'd de léguer le tiers de ses biens et a dit que le tiers, c’est beaucoup.",
      usedFor: 'Le plafond du tiers pour un legs (wasiyyah), appliqué avant les parts du Faraid.',
    },
    {
      title: "Sunan Abi Dawud et Jami' al-Tirmidhi, Livre des testaments : « Pas de legs en faveur d’un héritier »",
      detail: 'Un legs ne peut pas être fait à une personne qui hérite déjà d’une part fixe ou résiduaire.',
      usedFor: 'Pourquoi un testament ne peut pas augmenter la part d’un héritier. Dans l’école hanafite, un tel legs ne prend effet que si les autres héritiers majeurs y consentent après le décès.',
    },
    {
      title: 'Sahih al-Bukhari et Sahih Muslim : « Le musulman n’hérite pas du mécréant, ni le mécréant du musulman »',
      detail: 'La différence de religion empêche l’héritage dans les deux sens.',
      usedFor: 'L’un des empêchements à l’héritage (mawani). Le calculateur suppose que chaque héritier que vous saisissez a droit à l’héritage et ne vérifie pas les empêchements.',
    },
    {
      title: 'Sunan Abi Dawud 2894 et Jami’ al-Tirmidhi 2101, Livre des successions : le récit d’al-Mughirah ibn Shu’bah',
      detail:
        'Abu Bakr donna le sixième à la grand-mère après qu’al-Mughirah et Muhammad ibn Maslamah eurent témoigné que le Prophète (paix et bénédictions sur lui) l’avait fait.',
      usedFor: 'Le 1/6 de la grand-mère, partagé entre les grands-mères ayant droit à l’héritage. Les savants discutent de la chaîne de transmission du récit d’Abu Dawud ; la règle elle-même fait l’objet d’un consensus.',
    },
  ],
  classicalHeading: 'Les ouvrages hanafites classiques',
  classicalBody:
    'Là où les écoles de droit islamique divergent, Miraath Guide suit la position hanafite telle qu’elle est exposée dans la littérature successorale classique. Ce sont les ouvrages de référence pour quiconque veut vérifier une règle à sa source.',
  classicalWorks: [
    {
      title: 'Al-Sirajiyyah (al-Faraid al-Sirajiyyah), Siraj al-Din al-Sajawandi',
      detail: 'Le manuel hanafite de référence sur l’héritage, enseigné depuis des siècles dans les madrasas d’Asie du Sud et du monde arabe.',
      usedFor: 'L’ordre des héritiers, les règles d’exclusion (hajb), le \'awl (réduction proportionnelle des parts), le radd (redistribution du reliquat) et la structure des cas que suit le calculateur.',
    },
    {
      title: 'Al-Sharifiyyah, al-Sayyid al-Sharif al-Jurjani',
      detail: 'Le commentaire classique d’al-Sirajiyyah.',
      usedFor: 'Les explications des cas les plus difficiles, notamment les Umariyyatayn et les sœurs qui deviennent résiduaires avec des filles.',
    },
    {
      title: "Radd al-Muhtar 'ala al-Durr al-Mukhtar (Hashiyat Ibn 'Abidin), Livre des successions",
      detail: "L’ouvrage de référence hanafite tardif le plus utilisé, dû à Ibn 'Abidin al-Shami.",
      usedFor: 'Les positions sur lesquelles l’école hanafite donne ses fatwas, comme l’exclusion de tous les frères et sœurs par le grand-père paternel.',
    },
  ],
  faqHeading: 'Questions sur les versets de l’héritage',
  faqs: [
    {
      question: 'Quelle sourate du Coran traite de l’héritage ?',
      answer:
        'La sourate An-Nisa (chapitre 4). Les versets 11, 12 et 176 fixent les parts, et les versets 7, 8, 13 et 14 en posent les principes : les femmes héritent de plein droit, et les parts sont des limites fixées par Allah.',
    },
    {
      question: 'Combien de versets du Coran portent sur l’héritage ?',
      answer:
        'Trois versets fixent presque toutes les parts : An-Nisa 4:11, 4:12 et 4:176. Quelques autres versets, comme 4:7, 4:8 et 4:13-14, en donnent les principes. Les autres détails viennent des hadiths.',
    },
    {
      question: 'Que dit le Coran sur l’héritage d’un fils et d’une fille ?',
      answer:
        'Le verset 4:11 du Coran dit qu’au garçon revient une part équivalente à celle de deux filles. En l’absence de fils, une fille seule reçoit la moitié, et deux filles ou plus se partagent les deux tiers.',
    },
  ],
  appliedHeading: 'Comment les sources sont appliquées',
  appliedBody:
    'Chaque règle du calculateur a été rédigée à partir de ces sources, puis testée sur des exemples classiques résolus, comme les Umariyyatayn et le cas de la Minbariyya. L’ensemble des règles, y compris les cas que le calculateur ne traite pas, est décrit sur la [page de méthodologie](/methodology).',
  reportBody:
    'Si vous trouvez une règle qui ne correspond pas à ces sources, merci de [la signaler](/contact). Les corrections sont vérifiées et publiées sur le site.',
  articleHeadline: 'Les versets du Coran et les hadiths sur l’héritage',
};
