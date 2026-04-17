import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { 
  ChevronRight, 
  Play, 
  Users, 
  Music, 
  TrendingUp,
  Sparkles,
  Zap,
  Heart
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { getAllGroups, getAllIdols } from '@/data';
import { useFanMode } from '@/context/FanModeContext';

const Home = () => {
  const { themeColor } = useFanMode();
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const groups = getAllGroups();
  const idols = getAllIdols();
  const featuredGroup = groups[0]; // Stray Kids
  const featuredIdol = idols[5]; // Felix

  const stats = [
    { label: 'Groupes', value: groups.length, icon: Users, color: '#B14BFF' },
    { label: 'Idols', value: idols.length, icon: Sparkles, color: '#FF4BD8' },
    { label: 'Chansons', value: '500+', icon: Music, color: '#00F0FF' },
    { label: 'Streams', value: '2.4B+', icon: TrendingUp, color: '#FFD600' },
  ];

  return (
    <div ref={containerRef} className="relative">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Glow */}
        <motion.div
          style={{ y }}
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
        >
          <div 
            className="w-[800px] h-[800px] rounded-full opacity-20 blur-[150px]"
            style={{ background: `radial-gradient(circle, ${themeColor} 0%, transparent 70%)` }}
          />
        </motion.div>

        {/* Hero Content */}
        <motion.div 
          style={{ opacity }}
          className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20"
        >
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="space-y-4"
              >
                <div className="flex items-center gap-2">
                  <Zap className="w-5 h-5 text-neon-gold" />
                  <span className="text-sm font-accent tracking-widest text-neon-gold uppercase">
                    Bienvenue dans l'univers
                  </span>
                </div>
                
                <h1 className="font-display font-black text-5xl sm:text-6xl lg:text-7xl text-white leading-[0.95] tracking-tight">
                  K-POP{' '}
                  <span 
                    className="block mt-2"
                    style={{ 
                      background: `linear-gradient(135deg, ${themeColor}, #FF4BD8)`,
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent'
                    }}
                  >
                    UNIVERSE
                  </span>
                </h1>
                
                <p className="text-xl text-white/70 max-w-lg">
                  Plonge dans l'univers étincelant de la K-Pop. Découvre tes groupes favoris, 
                  trouve ton bias et explore une expérience immersive unique.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="flex flex-wrap gap-4"
              >
                <Button
                  asChild
                  size="lg"
                  className="rounded-full px-8 py-6 text-lg font-semibold transition-all hover:scale-105"
                  style={{ backgroundColor: themeColor, color: '#0B0B10' }}
                >
                  <Link to="/groups">
                    Explorer les Groupes
                    <ChevronRight className="w-5 h-5 ml-2" />
                  </Link>
                </Button>
                
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="rounded-full px-8 py-6 text-lg font-semibold border-white/20 text-white hover:bg-white/10"
                >
                  <Link to="/quiz">
                    <Play className="w-5 h-5 mr-2" />
                    Faire le Quiz
                  </Link>
                </Button>
              </motion.div>

              {/* Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="grid grid-cols-4 gap-4 pt-8"
              >
                {stats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                    className="text-center"
                  >
                    <div 
                      className="w-10 h-10 mx-auto mb-2 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: `${stat.color}20` }}
                    >
                      <stat.icon className="w-5 h-5" style={{ color: stat.color }} />
                    </div>
                    <p className="text-2xl font-display font-bold text-white">
                      {stat.value}
                    </p>
                    <p className="text-xs text-white/50">{stat.label}</p>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {/* Right Content - Featured Card */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="relative"
            >
              <div 
                className="neon-card p-1 overflow-hidden"
                style={{ boxShadow: `0 0 60px ${themeColor}30` }}
              >
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
                  <img
                    src="/images/groups/straykids.jpg"
                    alt="Stray Kids"
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-transparent to-transparent" />
                  
                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <div className="flex items-center gap-2 mb-2">
                      <Sparkles className="w-4 h-4 text-neon-gold" />
                      <span className="text-xs font-accent tracking-wider text-neon-gold uppercase">
                        Groupe en Vedette
                      </span>
                    </div>
                    
                    <h2 className="text-3xl font-display font-bold text-white mb-2">
                      {featuredGroup.name}
                    </h2>
                    
                    <p className="text-sm text-white/70 mb-4 line-clamp-2">
                      {featuredGroup.description}
                    </p>
                    
                    <div className="flex items-center gap-3">
                      <Button
                        asChild
                        size="sm"
                        className="rounded-full"
                        style={{ backgroundColor: themeColor, color: '#0B0B10' }}
                      >
                        <Link to={`/groups/${featuredGroup.id}`}>
                          Découvrir
                          <ChevronRight className="w-4 h-4 ml-1" />
                        </Link>
                      </Button>
                      
                      <div className="flex items-center gap-1 text-white/60 text-sm">
                        <Users className="w-4 h-4" />
                        <span>{featuredGroup.memberCount} membres</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Elements */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-4 -right-4 w-20 h-20 rounded-2xl overflow-hidden border-2 border-white/20 shadow-xl"
              >
                <img
                  src="/images/idols/felix.jpg"
                  alt="Felix"
                  className="w-full h-full object-cover"
                />
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                className="absolute -bottom-4 -left-4 px-4 py-2 rounded-full bg-dark-panel border border-white/10 flex items-center gap-2"
              >
                <Heart className="w-4 h-4 text-neon-pink fill-neon-pink" />
                <span className="text-sm text-white">{featuredIdol.name}</span>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center gap-2"
          >
            <span className="text-xs text-white/40">Scroll pour explorer</span>
            <div className="w-6 h-10 rounded-full border-2 border-white/20 flex items-start justify-center p-2">
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="w-1.5 h-1.5 rounded-full"
                style={{ backgroundColor: themeColor }}
              />
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Featured Groups Section */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-sm font-accent tracking-widest text-neon-cyan uppercase">
              Découvrir
            </span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mt-2">
              Groupes Populaires
            </h2>
            <p className="text-white/60 mt-4 max-w-2xl mx-auto">
              Explore les plus grands groupes de K-Pop et découvre leur univers unique, 
              leurs membres talentueux et leurs hits incontournables.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {groups.slice(0, 6).map((group, index) => (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link to={`/groups/${group.id}`}>
                  <div 
                    className="neon-card group overflow-hidden hover:scale-[1.02] transition-transform duration-300"
                    style={{ 
                      boxShadow: `0 0 30px ${group.color}10`,
                      borderColor: `${group.color}30`
                    }}
                  >
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <img
                        src={group.image}
                        alt={group.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-dark-bg/50 to-transparent" />
                      
                      <div className="absolute bottom-0 left-0 right-0 p-5">
                        <h3 className="text-xl font-display font-bold text-white mb-1">
                          {group.name}
                        </h3>
                        <p className="text-sm text-white/60">{group.koreanName}</p>
                        
                        <div className="flex items-center gap-4 mt-3 text-xs text-white/50">
                          <span className="flex items-center gap-1">
                            <Users className="w-3 h-3" />
                            {group.memberCount} membres
                          </span>
                          <span>Depuis {group.debutYear}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Button
              asChild
              variant="outline"
              size="lg"
              className="rounded-full px-8 border-white/20 text-white hover:bg-white/10"
            >
              <Link to="/groups">
                Voir Tous les Groupes
                <ChevronRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Bias Picker CTA */}
      <section className="py-24 relative overflow-hidden">
        <div 
          className="absolute inset-0 opacity-10"
          style={{ 
            background: `radial-gradient(circle at 50% 50%, ${themeColor} 0%, transparent 50%)` 
          }}
        />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="neon-card p-8 md:p-12 lg:p-16 overflow-hidden">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <div className="flex items-center gap-2">
                  <Heart className="w-5 h-5 text-neon-pink" />
                  <span className="text-sm font-accent tracking-widest text-neon-pink uppercase">
                    Trouve ton Bias
                  </span>
                </div>
                
                <h2 className="text-4xl md:text-5xl font-display font-bold text-white">
                  Quel idol te{' '}
                  <span className="text-neon-pink">ressemble</span> ?
                </h2>
                
                <p className="text-lg text-white/70">
                  Réponds à notre quiz personnalisé pour découvrir quel idol partage 
                  ta personnalité, tes goûts et ton style de vie.
                </p>
                
                <Button
                  asChild
                  size="lg"
                  className="rounded-full px-8 py-6 text-lg font-semibold bg-neon-pink text-white hover:bg-neon-pink/90 transition-all hover:scale-105"
                >
                  <Link to="/quiz">
                    Faire le Quiz
                    <ChevronRight className="w-5 h-5 ml-2" />
                  </Link>
                </Button>
              </div>

              <div className="relative">
                <div className="grid grid-cols-2 gap-4">
                  {idols.slice(0, 4).map((idol, index) => (
                    <motion.div
                      key={idol.id}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className={`aspect-square rounded-2xl overflow-hidden ${
                        index % 2 === 1 ? 'mt-8' : ''
                      }`}
                      style={{ boxShadow: `0 0 30px ${idol.color}30` }}
                    >
                      <img
                        src={idol.image}
                        alt={idol.name}
                        className="w-full h-full object-cover"
                      />
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-sm font-accent tracking-widest text-neon-violet uppercase">
              Fonctionnalités
            </span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mt-2">
              Une Expérience Complète
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Users,
                title: 'Groupes',
                description: 'Découvre les profils complets de tes groupes favoris avec leurs membres, discographie et actualités.',
                color: '#B14BFF',
                href: '/groups',
              },
              {
                icon: Music,
                title: 'Vidéos',
                description: 'Regarde les clips vidéos, performances live et contenus exclusifs de tes idols préférés.',
                color: '#FF4BD8',
                href: '/videos',
              },
              {
                icon: Sparkles,
                title: 'Culture K-Pop',
                description: 'Apprends tout sur la culture K-Pop, du glossaire aux histoires fascinantes de l\'industrie.',
                color: '#00F0FF',
                href: '/culture',
              },
              {
                icon: Heart,
                title: 'Mode Fan',
                description: 'Personnalise ton expérience en choisissant ton bias et collectionne des badges exclusifs.',
                color: '#FFD600',
                href: '/quiz',
              },
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link to={feature.href}>
                  <div 
                    className="neon-card p-6 h-full hover:scale-[1.02] transition-transform duration-300"
                    style={{ borderColor: `${feature.color}30` }}
                  >
                    <div 
                      className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                      style={{ backgroundColor: `${feature.color}20` }}
                    >
                      <feature.icon className="w-6 h-6" style={{ color: feature.color }} />
                    </div>
                    
                    <h3 className="text-xl font-display font-bold text-white mb-2">
                      {feature.title}
                    </h3>
                    
                    <p className="text-sm text-white/60">
                      {feature.description}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="neon-card p-8 md:p-12 lg:p-16 text-center relative overflow-hidden"
          >
            <div 
              className="absolute inset-0 opacity-20"
              style={{ 
                background: `radial-gradient(circle at 50% 50%, ${themeColor} 0%, transparent 60%)` 
              }}
            />
            
            <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
                Rejoins la <span style={{ color: themeColor }}>Fandom</span>
              </h2>
              
              <p className="text-white/70 mb-8">
                Inscris-toi pour recevoir les dernières actualités sur les comebacks, 
                les concerts et les exclusivités de tes groupes favoris.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Ton email"
                  className="flex-1 px-6 py-4 rounded-full bg-white/5 border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:border-white/30 transition-colors"
                />
                <Button
                  size="lg"
                  className="rounded-full px-8 py-4 font-semibold transition-all hover:scale-105"
                  style={{ backgroundColor: themeColor, color: '#0B0B10' }}
                >
                  S'inscrire
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
