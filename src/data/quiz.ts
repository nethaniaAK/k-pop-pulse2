import type { Quiz, QuizResult } from '@/types';

export const biasQuiz: Quiz = {
  id: 'bias-quiz',
  title: 'Quel idol te ressemble ?',
  description: 'Réponds à ces questions pour découvrir quel idol partage ta personnalité !',
  questions: [
    {
      id: 'q1',
      text: 'Comment décrirais-tu ta personnalité ?',
      options: [
        { id: 'q1a', text: 'Leader naturel et protecteur', resultId: 'bang-chan' },
        { id: 'q1b', text: 'Créatif et artistique', resultId: 'hyunjin' },
        { id: 'q1c', text: 'Énergique et drôle', resultId: 'han' },
        { id: 'q1d', text: 'Doux et attentionné', resultId: 'felix' },
      ],
    },
    {
      id: 'q2',
      text: 'Quelle est ta passion principale ?',
      options: [
        { id: 'q2a', text: 'La musique et la production', resultId: 'bang-chan' },
        { id: 'q2b', text: 'La danse et la performance', resultId: 'hyunjin' },
        { id: 'q2c', text: 'Le chant et les ballades', resultId: 'seungmin' },
        { id: 'q2d', text: 'Les jeux vidéo et la technologie', resultId: 'changbin' },
      ],
    },
    {
      id: 'q3',
      text: 'Comment passes-tu ton temps libre ?',
      options: [
        { id: 'q3a', text: 'À faire du sport', resultId: 'changbin' },
        { id: 'q3b', text: 'À dessiner ou peindre', resultId: 'hyunjin' },
        { id: 'q3c', text: 'À regarder des films', resultId: 'felix' },
        { id: 'q3d', text: 'À faire des blagues aux autres', resultId: 'han' },
      ],
    },
    {
      id: 'q4',
      text: 'Quel est ton style vestimentaire ?',
      options: [
        { id: 'q4a', text: 'Confortable et décontracté', resultId: 'felix' },
        { id: 'q4b', text: 'Élégant et tendance', resultId: 'hyunjin' },
        { id: 'q4c', text: 'Sportif et pratique', resultId: 'bang-chan' },
        { id: 'q4d', text: 'Unique et coloré', resultId: 'han' },
      ],
    },
    {
      id: 'q5',
      text: 'Quelle qualité te décrit le mieux ?',
      options: [
        { id: 'q5a', text: 'La loyauté', resultId: 'bang-chan' },
        { id: 'q5b', text: 'La créativité', resultId: 'hyunjin' },
        { id: 'q5c', text: 'L\'humour', resultId: 'han' },
        { id: 'q5d', text: 'La douceur', resultId: 'felix' },
      ],
    },
  ],
};

export const quizResults: QuizResult[] = [
  {
    id: 'bang-chan',
    idolId: 'bang-chan',
    description: 'Tu es un leader né, protecteur et dévoué. Comme Bang Chan, tu prends soin de ceux que tu aimes et tu travailles dur pour atteindre tes objectifs. Ta créativité et ta détermination sont tes plus grands atouts.',
  },
  {
    id: 'hyunjin',
    idolId: 'hyunjin',
    description: 'Tu es artistique, élégant et passionné. Comme Hyunjin, tu exprimes tes émotions à travers l\'art et tu as un sens aigu de l\'esthétique. Ta sensibilité artistique te rend unique.',
  },
  {
    id: 'felix',
    idolId: 'felix',
    description: 'Tu es doux, attentionné et lumineux. Comme Felix, tu apportes de la joie partout où tu vas. Ta gentillesse naturelle et ta voix unique font de toi quelqu\'un de spécial.',
  },
  {
    id: 'han',
    idolId: 'han',
    description: 'Tu es drôle, créatif et plein d\'énergie. Comme Han, tu sais faire rire les gens et tu as une imagination débordante. Ta personnalité charismatique attire tout le monde.',
  },
  {
    id: 'changbin',
    idolId: 'changbin',
    description: 'Tu es déterminé, fort et loyal. Comme Changbin, tu ne recules devant rien pour protéger ceux que tu aimes. Ta passion et ton énergie sont contagieuses.',
  },
  {
    id: 'seungmin',
    idolId: 'seungmin',
    description: 'Tu es mature, calme et artistique. Comme Seungmin, tu as une âme d\'artiste et tu apprécies les belles choses. Ta voix douce et ta personnalité stable te définissent.',
  },
];

export const getQuizResult = (resultId: string) => {
  return quizResults.find(result => result.id === resultId);
};
