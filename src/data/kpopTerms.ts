import type { KpopTerm } from '@/types';

export const kpopTerms: KpopTerm[] = [
  {
    term: 'Bias',
    definition: 'Ton idole préféré(e) dans un groupe ou dans l\'ensemble du K-Pop. C\'est la personne que tu soutiens le plus et que tu suis attentivement.',
    example: 'Mon bias dans Stray Kids est Felix car j\'adore sa voix profonde.',
  },
  {
    term: 'Bias Wrecker',
    definition: 'Un autre membre du groupe qui menace la position de ton bias, qui attire ton attention et pourrait devenir ton nouveau favori.',
    example: 'Hyunjin est mon bias wrecker, il attire toujours mon attention !',
  },
  {
    term: 'Comeback',
    definition: 'Le retour d\'un artiste ou groupe avec de nouvelles chansons, généralement accompagné d\'un album et de promotions sur les émissions musicales.',
    example: 'Le comeback de BTS est prévu pour le mois prochain avec un nouvel album.',
  },
  {
    term: 'Trainee',
    definition: 'Une personne en formation dans une agence de K-Pop avant de faire ses débuts officiels. La période de trainee peut durer de quelques mois à plusieurs années.',
    example: 'Lisa était trainee chez YG Entertainment pendant 5 ans avant de débuter.',
  },
  {
    term: 'Lightstick',
    definition: 'Un bâton lumineux officiel utilisé par les fans lors des concerts pour soutenir leur groupe favori. Chaque groupe a son design unique.',
    example: 'J\'ai acheté le lightstick officiel de BLACKPINK pour le concert.',
  },
  {
    term: 'Maknae',
    definition: 'Le/La plus jeune membre d\'un groupe. Le maknae est souvent chouchouté par les autres membres.',
    example: 'I.N est le maknae de Stray Kids, il a 4 ans de moins que le leader.',
  },
  {
    term: 'Hyung/Oppa',
    definition: 'Termes coréens utilisés par les plus jeunes pour s\'adresser aux plus âgés. Hyung (par un garçon) / Oppa (par une fille) pour les hommes plus âgés.',
    example: 'Jungkook appelle Jin "hyung" car il est plus âgé que lui.',
  },
  {
    term: 'Unnie/Noona',
    definition: 'Termes coréens utilisés pour s\'adresser aux femmes plus âgées. Unnie (par une fille) / Noona (par un garçon).',
    example: 'Lisa appelle Jisoo "unnie" car elle est la plus âgée du groupe.',
  },
  {
    term: 'Fancam',
    definition: 'Une vidéo focalisée sur un membre spécifique lors d\'une performance. Les fancams sont très populaires sur les réseaux sociaux.',
    example: 'La fancam de Lisa lors de "How You Like That" est devenue virale.',
  },
  {
    term: 'Daesang',
    definition: 'Le prix le plus prestigieux lors des cérémonies de remise de prix coréennes. C\'est l\'équivalent du "Grand Prix" ou "Album de l\'année".',
    example: 'BTS a remporté le Daesang aux MAMA Awards pour la troisième année consécutive.',
  },
  {
    term: 'All-Kill (AK)',
    definition: 'Lorsqu\'une chanson atteint la première place sur tous les charts musicaux coréens en même temps.',
    example: 'La nouvelle chanson de aespa a réalisé un Perfect All-Kill en quelques heures.',
  },
  {
    term: 'Line',
    definition: 'Un sous-groupe au sein d\'un groupe basé sur certaines caractéristiques comme l\'âge (maknae line) ou la spécialité (vocal line).',
    example: 'La dance line de TWICE comprend Momo, Mina et Tzuyu.',
  },
  {
    term: 'Ending Fairy',
    definition: 'Le membre qui termine une performance en regardant la caméra avec un close-up, créant un moment mémorable.',
    example: 'V est souvent choisi comme ending fairy grâce à ses expressions.',
  },
  {
    term: 'Aegyo',
    definition: 'Comportement mignon et enfantin, souvent demandé aux idols lors des émissions pour faire fondre les fans.',
    example: 'Les fans ont demandé à Felix de faire de l\'aegyo pendant le fansign.',
  },
  {
    term: 'Fanmeet/Fansign',
    definition: 'Événement où les fans peuvent rencontrer leurs idols en personne, obtenir des autographes et interagir brièvement.',
    example: 'J\'ai gagné une place au fansign de Stray Kids grâce à un tirage au sort.',
  },
  {
    term: 'Sasaeng',
    definition: 'Fan obsessionnel qui suit les idols dans leur vie privée de manière invasive et inappropriée. Ce comportement est condamné.',
    example: 'Les sasaengs ont suivi l\'idol jusqu\'à son domicile, violant son intimité.',
  },
  {
    term: 'Stan',
    definition: 'Être un fan passionné et dévoué d\'un artiste ou groupe. Vient du titre de la chanson d\'Eminem.',
    example: 'Je stan TWICE depuis leur début en 2015.',
  },
  {
    term: 'Ultimate Bias',
    definition: 'Ton idole absolu(e), celle que tu aimes par-dessus tout, souvent dans l\'ensemble du K-Pop et pas seulement dans un groupe.',
    example: 'Mon ultimate bias est Jungkook, je le soutiens depuis des années.',
  },
  {
    term: 'VLive',
    definition: 'Plateforme de streaming live où les idols interagissent avec leurs fans en direct. A été remplacée par Weverse.',
    example: 'Les membres font souvent des VLive pour discuter avec leurs fans.',
  },
  {
    term: 'Weverse',
    definition: 'Plateforme officielle où les fans peuvent interagir avec les artistes, acheter des produits dérivés et accéder à du contenu exclusif.',
    example: 'J\'ai acheté le membership sur Weverse pour avoir accès au contenu exclusif.',
  },
];

export const getAllTerms = () => kpopTerms;

export const getTermByName = (term: string) => {
  return kpopTerms.find(t => t.term.toLowerCase() === term.toLowerCase());
};
