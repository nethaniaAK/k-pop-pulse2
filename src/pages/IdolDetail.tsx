import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ChevronLeft, 
  Calendar, 
  MapPin, 
  Ruler, 
  Star,
  Heart,
  Share2,
  Music,
  Sparkles
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { getIdolById, getGroupById } from '@/data';
import { useFanMode } from '@/context/FanModeContext';

const IdolDetail = () => {
  const { idolId } = useParams<{ idolId: string }>();
  const idol = idolId ? getIdolById(idolId) : undefined;
  const group = idol ? getGroupById(idol.groupId) : undefined;
  const { setBias, biasId, addBadge } = useFanMode();

  if (!idol || !group) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-display font-bold text-white mb-4">
            Idol non trouvé
          </h1>
          <Button asChild variant="outline" className="rounded-full">
            <Link to="/groups">
              <ChevronLeft className="w-4 h-4 mr-2" />
              Retour aux groupes
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  const isBias = biasId === idol.id;

  const handleSetBias = () => {
    setBias(idol.id);
    addBadge({
      id: `bias-${idol.id}`,
      name: `Bias : ${idol.name}`,
      description: `Tu as choisi ${idol.name} comme ton bias ultime !`,
      icon: 'Heart',
    });
  };

  return (
    <div className="min-h-screen pt-20 pb-32">
      {/* Hero Section */}
      <div className="relative h-[70vh] overflow-hidden">
        <img
          src={idol.image}
          alt={idol.name}
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-dark-bg/30 to-transparent" />
        
        {/* Back Button */}
        <div className="absolute top-6 left-4 sm:left-8">
          <Button
            asChild
            variant="outline"
            size="sm"
            className="rounded-full bg-dark-bg/50 backdrop-blur-sm border-white/20 text-white hover:bg-white/10"
          >
            <Link to={`/groups/${group.id}`}>
              <ChevronLeft className="w-4 h-4 mr-1" />
              Retour à {group.name}
            </Link>
          </Button>
        </div>

        {/* Actions */}
        <div className="absolute top-6 right-4 sm:right-8 flex gap-3">
          <Button
            onClick={handleSetBias}
            className={`rounded-full px-6 ${
              isBias
                ? 'bg-neon-pink text-white'
                : ''
            }`}
            style={!isBias ? { backgroundColor: idol.color, color: '#0B0B10' } : {}}
          >
            <Heart className={`w-4 h-4 mr-2 ${isBias ? 'fill-current' : ''}`} />
            {isBias ? 'Mon Bias' : 'Choisir comme Bias'}
          </Button>
          
          <Button
            variant="outline"
            size="icon"
            className="rounded-full border-white/20 text-white hover:bg-white/10"
          >
            <Share2 className="w-4 h-4" />
          </Button>
        </div>

        {/* Name Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-8">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="flex items-center gap-3 mb-2">
                <Link 
                  to={`/groups/${group.id}`}
                  className="px-3 py-1 rounded-full bg-white/10 text-white/70 text-sm hover:bg-white/20 transition-colors"
                >
                  {group.name}
                </Link>
                <span 
                  className="px-3 py-1 rounded-full text-sm"
                  style={{ backgroundColor: `${idol.color}30`, color: idol.color }}
                >
                  {idol.role.split(',')[0]}
                </span>
              </div>
              
              <h1 className="text-5xl sm:text-7xl font-display font-bold text-white mb-2">
                {idol.name}
              </h1>
              <p className="text-2xl text-white/60">{idol.koreanName}</p>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs defaultValue="profile" className="space-y-8">
          <TabsList className="bg-white/5 border border-white/10 p-1 rounded-full">
            <TabsTrigger value="profile" className="rounded-full data-[state=active]:bg-white/10">
              Profil
            </TabsTrigger>
            <TabsTrigger value="gallery" className="rounded-full data-[state=active]:bg-white/10">
              Galerie
            </TabsTrigger>
            <TabsTrigger value="funfacts" className="rounded-full data-[state=active]:bg-white/10">
              Fun Facts
            </TabsTrigger>
          </TabsList>

          {/* Profile Tab */}
          <TabsContent value="profile">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Main Info */}
              <div className="lg:col-span-2 space-y-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="neon-card p-6"
                >
                  <h2 className="text-xl font-display font-bold text-white mb-4">
                    Informations
                  </h2>
                  
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <div 
                          className="w-10 h-10 rounded-xl flex items-center justify-center"
                          style={{ backgroundColor: `${idol.color}20` }}
                        >
                          <Calendar className="w-5 h-5" style={{ color: idol.color }} />
                        </div>
                        <div>
                          <p className="text-xs text-white/50">Date de naissance</p>
                          <p className="text-white">
                            {new Date(idol.birthDate).toLocaleDateString('fr-FR', {
                              day: 'numeric',
                              month: 'long',
                              year: 'numeric',
                            })}
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-3">
                        <div 
                          className="w-10 h-10 rounded-xl flex items-center justify-center"
                          style={{ backgroundColor: `${idol.color}20` }}
                        >
                          <MapPin className="w-5 h-5" style={{ color: idol.color }} />
                        </div>
                        <div>
                          <p className="text-xs text-white/50">Nationalité</p>
                          <p className="text-white">{idol.nationality}</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <div 
                          className="w-10 h-10 rounded-xl flex items-center justify-center"
                          style={{ backgroundColor: `${idol.color}20` }}
                        >
                          <Ruler className="w-5 h-5" style={{ color: idol.color }} />
                        </div>
                        <div>
                          <p className="text-xs text-white/50">Taille</p>
                          <p className="text-white">{idol.height}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-3">
                        <div 
                          className="w-10 h-10 rounded-xl flex items-center justify-center"
                          style={{ backgroundColor: `${idol.color}20` }}
                        >
                          <Star className="w-5 h-5" style={{ color: idol.color }} />
                        </div>
                        <div>
                          <p className="text-xs text-white/50">Spécialité</p>
                          <p className="text-white">{idol.specialty}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Role */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="neon-card p-6"
                >
                  <h2 className="text-xl font-display font-bold text-white mb-4">
                    Rôle dans le groupe
                  </h2>
                  <p className="text-white/70">{idol.role}</p>
                </motion.div>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Group Card */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="neon-card p-6"
                >
                  <h3 className="text-lg font-display font-bold text-white mb-4">
                    Groupe
                  </h3>
                  <Link to={`/groups/${group.id}`}>
                    <div className="flex items-center gap-4 group">
                      <div 
                        className="w-16 h-16 rounded-xl overflow-hidden"
                        style={{ boxShadow: `0 0 20px ${group.color}40` }}
                      >
                        <img
                          src={group.image}
                          alt={group.name}
                          className="w-full h-full object-cover transition-transform group-hover:scale-110"
                        />
                      </div>
                      <div>
                        <p className="text-white font-semibold group-hover:text-opacity-80 transition-colors">
                          {group.name}
                        </p>
                        <p className="text-sm text-white/50">{group.koreanName}</p>
                      </div>
                    </div>
                  </Link>
                </motion.div>

                {/* Quick Actions */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="neon-card p-6"
                >
                  <h3 className="text-lg font-display font-bold text-white mb-4">
                    Actions
                  </h3>
                  <div className="space-y-2">
                    <Button
                      onClick={handleSetBias}
                      className="w-full rounded-full"
                      style={{ backgroundColor: idol.color, color: '#0B0B10' }}
                    >
                      <Heart className={`w-4 h-4 mr-2 ${isBias ? 'fill-current' : ''}`} />
                      {isBias ? 'Déjà ton Bias' : 'Définir comme Bias'}
                    </Button>
                    
                    <Button
                      asChild
                      variant="outline"
                      className="w-full rounded-full border-white/20 text-white hover:bg-white/10"
                    >
                      <Link to={`/groups/${group.id}`}>
                        <Music className="w-4 h-4 mr-2" />
                        Voir le groupe
                      </Link>
                    </Button>
                  </div>
                </motion.div>
              </div>
            </div>
          </TabsContent>

          {/* Gallery Tab */}
          <TabsContent value="gallery">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {idol.gallery.map((image, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  className="neon-card overflow-hidden group"
                >
                  <div className="aspect-square overflow-hidden">
                    <img
                      src={image}
                      alt={`${idol.name} ${index + 1}`}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          {/* Fun Facts Tab */}
          <TabsContent value="funfacts">
            <div className="grid gap-4">
              {idol.funFacts.map((fact, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="neon-card p-6 flex items-start gap-4"
                >
                  <div 
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: `${idol.color}20` }}
                  >
                    <Sparkles className="w-5 h-5" style={{ color: idol.color }} />
                  </div>
                  <p className="text-white/70">{fact}</p>
                </motion.div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default IdolDetail;
