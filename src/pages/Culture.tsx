import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, BookOpen, Sparkles, History, Music, Users, Star, Zap } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { getAllTerms } from '@/data';
import { useFanMode } from '@/context/FanModeContext';

const Culture = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const { themeColor } = useFanMode();
  const terms = getAllTerms();

  const filteredTerms = terms.filter(
    (term) =>
      term.term.toLowerCase().includes(searchQuery.toLowerCase()) ||
      term.definition.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const historyEras = [
    {
      era: 'Première Génération (1992-2005)',
      description: 'Les débuts de la K-Pop avec des groupes comme Seo Taiji and Boys, H.O.T. et S.E.S. C\'est l\'époque où l\'industrie du divertissement coréenne commence à se structurer.',
      highlights: ['Seo Taiji and Boys révolutionne la musique coréenne', 'Naissances des premiers idols groups', 'Développement des agences majeures'],
      color: '#8B5CF6',
    },
    {
      era: 'Deuxième Génération (2005-2012)',
      description: 'L\'expansion internationale commence avec des groupes comme TVXQ, Big Bang, Girls\' Generation et Super Junior. La K-Pop commence à attirer l\'attention en Asie.',
      highlights: ['TVXQ domine le Japon', 'Big Bang crée leur propre style', 'Girls\' Generation devient un phénomène national'],
      color: '#EC4899',
    },
    {
      era: 'Troisième Génération (2012-2018)',
      description: 'L\'explosion mondiale avec BTS, EXO, BLACKPINK et TWICE. La K-Pop devient un phénomène global avec des fandoms internationaux massifs.',
      highlights: ['Gangnam Style devient viral mondiallement', 'BTS conquiert les marchés occidentaux', 'BLACKPINK devient le plus grand girl group mondial'],
      color: '#00F0FF',
    },
    {
      era: 'Quatrième Génération (2018-Présent)',
      description: 'L\'ère du streaming et des réseaux sociaux avec Stray Kids, aespa, IVE et NewJeans. Les idols sont plus connectés que jamais avec leurs fans.',
      highlights: ['Stray Kids domine les charts internationaux', 'aespa introduit le concept metaverse', 'TikTok devient une plateforme majeure'],
      color: '#FFD600',
    },
  ];

  return (
    <div className="min-h-screen pt-24 pb-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-accent tracking-widest text-neon-cyan uppercase">
            Découvrir
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mt-2">
            Culture <span style={{ color: themeColor }}>K-Pop</span>
          </h1>
          <p className="text-white/60 mt-4 max-w-2xl mx-auto">
            Plonge dans l'univers fascinant de la K-Pop, de son histoire riche à son vocabulaire unique.
          </p>
        </motion.div>

        {/* History Section */}
        <section className="mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 mb-8"
          >
            <History className="w-6 h-6 text-neon-violet" />
            <h2 className="text-3xl font-display font-bold text-white">
              L'Histoire du K-Pop
            </h2>
          </motion.div>

          <div className="space-y-8">
            {historyEras.map((era, index) => (
              <motion.div
                key={era.era}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="neon-card p-6 lg:p-8"
                style={{ borderColor: `${era.color}30` }}
              >
                <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                  {/* Era Badge */}
                  <div 
                    className="flex-shrink-0 px-4 py-2 rounded-full text-sm font-semibold w-fit"
                    style={{ backgroundColor: `${era.color}20`, color: era.color }}
                  >
                    {era.era}
                  </div>

                  <div className="flex-1">
                    <p className="text-white/70 mb-4 leading-relaxed">
                      {era.description}
                    </p>

                    <div className="flex flex-wrap gap-3">
                      {era.highlights.map((highlight, i) => (
                        <span
                          key={i}
                          className="flex items-center gap-2 px-3 py-1.5 rounded-full text-sm bg-white/5 text-white/60"
                        >
                          <Star className="w-3 h-3" style={{ color: era.color }} />
                          {highlight}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Glossary Section */}
        <section>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8"
          >
            <div className="flex items-center gap-3">
              <BookOpen className="w-6 h-6 text-neon-pink" />
              <h2 className="text-3xl font-display font-bold text-white">
                Glossaire K-Pop
              </h2>
            </div>

            <div className="relative max-w-sm">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
              <Input
                type="text"
                placeholder="Rechercher un terme..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 py-5 rounded-full bg-white/5 border-white/10 text-white placeholder:text-white/40 focus:border-white/30"
              />
            </div>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-4">
            {filteredTerms.map((term, index) => (
              <motion.div
                key={term.term}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.02 }}
                className="neon-card p-5 hover:scale-[1.01] transition-transform duration-300"
              >
                <div className="flex items-start gap-4">
                  <div 
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: `${themeColor}20` }}
                  >
                    <Sparkles className="w-5 h-5" style={{ color: themeColor }} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-display font-bold text-white mb-1">
                      {term.term}
                    </h3>
                    <p className="text-sm text-white/70 mb-2">
                      {term.definition}
                    </p>
                    {term.example && (
                      <p className="text-xs text-white/50 italic">
                        Ex: {term.example}
                      </p>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {filteredTerms.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <BookOpen className="w-16 h-16 mx-auto text-white/20 mb-4" />
              <h3 className="text-xl font-display font-bold text-white mb-2">
                Aucun terme trouvé
              </h3>
              <p className="text-white/60">
                Essaie une autre recherche
              </p>
            </motion.div>
          )}
        </section>

        {/* Fun Facts Section */}
        <section className="mt-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 mb-8"
          >
            <Zap className="w-6 h-6 text-neon-gold" />
            <h2 className="text-3xl font-display font-bold text-white">
              Le Savais-Tu ?
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Music,
                title: 'Records de Streams',
                description: 'BTS détient le record du plus grand nombre de streams pour un groupe sur Spotify avec plus de 30 milliards d\'écoutes.',
                color: '#8B5CF6',
              },
              {
                icon: Users,
                title: 'Fandom Massif',
                description: 'L\'ARMY (fandom de BTS) est considéré comme l\'un des fandoms les plus actifs et organisés au monde.',
                color: '#EC4899',
              },
              {
                icon: Star,
                title: 'Training Intensif',
                description: 'Certains idols passent jusqu\'à 10 ans en tant que trainees avant de débuter officiellement.',
                color: '#00F0FF',
              },
              {
                icon: Zap,
                title: 'Chorégraphies Synchronisées',
                description: 'SEVENTEEN est célèbre pour avoir les chorégraphies les plus synchronisées du K-Pop avec 13 membres.',
                color: '#FFD600',
              },
              {
                icon: Music,
                title: 'Autoproduction',
                description: 'De nombreux groupes comme Stray Kids et (G)I-DLE participent activement à l\'écriture et la production de leurs chansons.',
                color: '#B14BFF',
              },
              {
                icon: Users,
                title: 'Global Reach',
                description: 'La K-Pop est écoutée dans plus de 180 pays et est devenue un phénomène culturel mondial.',
                color: '#FF4BD8',
              },
            ].map((fact, index) => (
              <motion.div
                key={fact.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="neon-card p-6"
                style={{ borderColor: `${fact.color}30` }}
              >
                <div 
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                  style={{ backgroundColor: `${fact.color}20` }}
                >
                  <fact.icon className="w-6 h-6" style={{ color: fact.color }} />
                </div>
                <h3 className="text-lg font-display font-bold text-white mb-2">
                  {fact.title}
                </h3>
                <p className="text-sm text-white/60">
                  {fact.description}
                </p>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Culture;
