import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ChevronLeft, 
  Users, 
  Calendar, 
  Music, 
  Trophy, 
  Play, 
  ExternalLink,
  Heart,
  Share2,
  Eye
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { getGroupById, getIdolsByGroup } from '@/data';
import { useFanMode } from '@/context/FanModeContext';

const GroupDetail = () => {
  const { groupId } = useParams<{ groupId: string }>();
  const group = groupId ? getGroupById(groupId) : undefined;
  const members = groupId ? getIdolsByGroup(groupId) : [];
  const { setGroup, groupId: selectedGroupId, addBadge } = useFanMode();

  if (!group) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-display font-bold text-white mb-4">
            Groupe non trouvé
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

  const isSelectedGroup = selectedGroupId === group.id;

  const handleSelectGroup = () => {
    setGroup(group.id);
    addBadge({
      id: `fan-${group.id}`,
      name: `Fan de ${group.name}`,
      description: `Tu as choisi ${group.name} comme ton groupe favori !`,
      icon: 'Heart',
    });
  };

  return (
    <div className="min-h-screen pt-20 pb-32">
      {/* Hero Banner */}
      <div className="relative h-[50vh] lg:h-[60vh] overflow-hidden">
        <img
          src={group.banner || group.image}
          alt={group.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-dark-bg/50 to-transparent" />
        
        {/* Back Button */}
        <div className="absolute top-6 left-4 sm:left-8">
          <Button
            asChild
            variant="outline"
            size="sm"
            className="rounded-full bg-dark-bg/50 backdrop-blur-sm border-white/20 text-white hover:bg-white/10"
          >
            <Link to="/groups">
              <ChevronLeft className="w-4 h-4 mr-1" />
              Retour
            </Link>
          </Button>
        </div>

        {/* Group Info Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-8">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col sm:flex-row sm:items-end gap-4 sm:gap-6"
            >
              {/* Group Image */}
              <div 
                className="w-24 h-24 sm:w-32 sm:h-32 rounded-2xl overflow-hidden border-2 flex-shrink-0"
                style={{ borderColor: group.color }}
              >
                <img
                  src={group.image}
                  alt={group.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Info */}
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-white/10 text-white/70">
                    {group.company}
                  </span>
                  <span className="text-sm text-white/50">
                    Depuis {group.debutYear}
                  </span>
                </div>
                
                <h1 className="text-3xl sm:text-5xl font-display font-bold text-white mb-1">
                  {group.name}
                </h1>
                <p className="text-lg text-white/60">{group.koreanName}</p>
              </div>

              {/* Actions */}
              <div className="flex gap-3">
                <Button
                  onClick={handleSelectGroup}
                  className={`rounded-full px-6 ${
                    isSelectedGroup
                      ? 'bg-neon-pink text-white'
                      : ''
                  }`}
                  style={!isSelectedGroup ? { backgroundColor: group.color, color: '#0B0B10' } : {}}
                >
                  <Heart className={`w-4 h-4 mr-2 ${isSelectedGroup ? 'fill-current' : ''}`} />
                  {isSelectedGroup ? 'Mon Groupe' : 'Choisir'}
                </Button>
                
                <Button
                  variant="outline"
                  size="icon"
                  className="rounded-full border-white/20 text-white hover:bg-white/10"
                >
                  <Share2 className="w-4 h-4" />
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs defaultValue="overview" className="space-y-8">
          <TabsList className="bg-white/5 border border-white/10 p-1 rounded-full">
            <TabsTrigger value="overview" className="rounded-full data-[state=active]:bg-white/10">
              Aperçu
            </TabsTrigger>
            <TabsTrigger value="members" className="rounded-full data-[state=active]:bg-white/10">
              Membres
            </TabsTrigger>
            <TabsTrigger value="discography" className="rounded-full data-[state=active]:bg-white/10">
              Discographie
            </TabsTrigger>
            <TabsTrigger value="videos" className="rounded-full data-[state=active]:bg-white/10">
              Vidéos
            </TabsTrigger>
            <TabsTrigger value="timeline" className="rounded-full data-[state=active]:bg-white/10">
              Timeline
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-8">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Description */}
              <div className="lg:col-span-2 space-y-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="neon-card p-6"
                >
                  <h2 className="text-xl font-display font-bold text-white mb-4">
                    À propos
                  </h2>
                  <p className="text-white/70 leading-relaxed">
                    {group.fullDescription}
                  </p>
                </motion.div>

                {/* Achievements */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="neon-card p-6"
                >
                  <div className="flex items-center gap-2 mb-4">
                    <Trophy className="w-5 h-5 text-neon-gold" />
                    <h2 className="text-xl font-display font-bold text-white">
                      Réalisations
                    </h2>
                  </div>
                  <ul className="space-y-3">
                    {group.achievements.map((achievement, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-3 text-white/70"
                      >
                        <span 
                          className="w-2 h-2 rounded-full mt-2 flex-shrink-0"
                          style={{ backgroundColor: group.color }}
                        />
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Quick Stats */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="neon-card p-6"
                >
                  <h3 className="text-lg font-display font-bold text-white mb-4">
                    Statistiques
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-white/60">
                        <Users className="w-4 h-4" />
                        <span>Membres</span>
                      </div>
                      <span className="text-white font-semibold">{group.memberCount}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-white/60">
                        <Calendar className="w-4 h-4" />
                        <span>Début</span>
                      </div>
                      <span className="text-white font-semibold">{group.debutYear}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-white/60">
                        <Music className="w-4 h-4" />
                        <span>Albums</span>
                      </div>
                      <span className="text-white font-semibold">{group.discography.length}</span>
                    </div>
                  </div>
                </motion.div>

                {/* Genres */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="neon-card p-6"
                >
                  <h3 className="text-lg font-display font-bold text-white mb-4">
                    Genres
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {group.genres.map((genre) => (
                      <span
                        key={genre}
                        className="px-3 py-1.5 rounded-full text-sm bg-white/5 text-white/70"
                      >
                        {genre}
                      </span>
                    ))}
                  </div>
                </motion.div>

                {/* Social Links */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="neon-card p-6"
                >
                  <h3 className="text-lg font-display font-bold text-white mb-4">
                    Réseaux Sociaux
                  </h3>
                  <div className="space-y-2">
                    {group.socialLinks.youtube && (
                      <a
                        href={group.socialLinks.youtube}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors group"
                      >
                        <span className="text-white/70 group-hover:text-white">YouTube</span>
                        <ExternalLink className="w-4 h-4 text-white/40" />
                      </a>
                    )}
                    {group.socialLinks.spotify && (
                      <a
                        href={group.socialLinks.spotify}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors group"
                      >
                        <span className="text-white/70 group-hover:text-white">Spotify</span>
                        <ExternalLink className="w-4 h-4 text-white/40" />
                      </a>
                    )}
                    {group.socialLinks.instagram && (
                      <a
                        href={group.socialLinks.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors group"
                      >
                        <span className="text-white/70 group-hover:text-white">Instagram</span>
                        <ExternalLink className="w-4 h-4 text-white/40" />
                      </a>
                    )}
                    {group.socialLinks.twitter && (
                      <a
                        href={group.socialLinks.twitter}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors group"
                      >
                        <span className="text-white/70 group-hover:text-white">Twitter</span>
                        <ExternalLink className="w-4 h-4 text-white/40" />
                      </a>
                    )}
                  </div>
                </motion.div>
              </div>
            </div>
          </TabsContent>

          {/* Members Tab */}
          <TabsContent value="members">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {members.map((member, index) => (
                <motion.div
                  key={member.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Link to={`/idols/${member.id}`}>
                    <div 
                      className="neon-card group overflow-hidden hover:scale-[1.02] transition-transform duration-300"
                      style={{ borderColor: `${member.color}30` }}
                    >
                      <div className="relative aspect-[3/4] overflow-hidden">
                        <img
                          src={member.image}
                          alt={member.name}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-transparent to-transparent" />
                        
                        <div className="absolute bottom-0 left-0 right-0 p-4">
                          <h3 className="text-lg font-display font-bold text-white">
                            {member.name}
                          </h3>
                          <p className="text-sm text-white/60">{member.koreanName}</p>
                          <p className="text-xs text-white/50 mt-1">{member.role}</p>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          {/* Discography Tab */}
          <TabsContent value="discography">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {group.discography.map((album, index) => (
                <motion.div
                  key={album.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="neon-card p-4 hover:scale-[1.02] transition-transform duration-300"
                >
                  <div className="flex gap-4">
                    <div 
                      className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0"
                      style={{ boxShadow: `0 0 20px ${group.color}30` }}
                    >
                      <img
                        src={album.cover}
                        alt={album.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-display font-bold text-white">
                        {album.title}
                      </h3>
                      <p className="text-sm text-white/60">{album.year}</p>
                      <span className="inline-block mt-2 px-2 py-0.5 text-xs rounded bg-white/10 text-white/60">
                        {album.type}
                      </span>
                    </div>
                  </div>
                  
                  <div className="mt-4 pt-4 border-t border-white/10">
                    <p className="text-xs text-white/40 mb-2">Titres phares :</p>
                    <div className="flex flex-wrap gap-2">
                      {album.tracks.slice(0, 3).map((track) => (
                        <span key={track} className="text-sm text-white/60">
                          {track}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          {/* Videos Tab */}
          <TabsContent value="videos">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {group.videos.map((video, index) => (
                <motion.div
                  key={video.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="neon-card group overflow-hidden hover:scale-[1.02] transition-transform duration-300"
                >
                  <a 
                    href={video.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block"
                  >
                    <div className="relative aspect-video overflow-hidden">
                      <img
                        src={video.thumbnail}
                        alt={video.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <div 
                          className="w-16 h-16 rounded-full flex items-center justify-center"
                          style={{ backgroundColor: group.color }}
                        >
                          <Play className="w-6 h-6 text-dark-bg ml-1" />
                        </div>
                      </div>
                      <div className="absolute bottom-2 right-2 px-2 py-1 rounded bg-black/60 text-xs text-white">
                        {video.duration}
                      </div>
                    </div>
                    
                    <div className="p-4">
                      <h3 className="text-lg font-display font-bold text-white group-hover:text-opacity-80 transition-colors">
                        {video.title}
                      </h3>
                      <div className="flex items-center gap-4 mt-2 text-sm text-white/50">
                        <span className="flex items-center gap-1">
                          <Eye className="w-4 h-4" />
                          {video.views}
                        </span>
                      </div>
                    </div>
                  </a>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          {/* Timeline Tab */}
          <TabsContent value="timeline">
            <div className="space-y-6">
              {group.timeline.map((event, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="flex gap-6"
                >
                  {/* Date */}
                  <div className="flex-shrink-0 w-24 text-right">
                    <span className="text-sm font-medium" style={{ color: group.color }}>
                      {new Date(event.date).toLocaleDateString('fr-FR', {
                        month: 'short',
                        year: 'numeric',
                      })}
                    </span>
                  </div>
                  
                  {/* Line */}
                  <div className="flex-shrink-0 flex flex-col items-center">
                    <div 
                      className="w-4 h-4 rounded-full border-2"
                      style={{ borderColor: group.color, backgroundColor: `${group.color}30` }}
                    />
                    {index < group.timeline.length - 1 && (
                      <div className="w-0.5 flex-1 bg-white/10 mt-2" />
                    )}
                  </div>
                  
                  {/* Content */}
                  <div className="neon-card p-4 flex-1 -mt-2">
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`px-2 py-0.5 text-xs rounded ${
                        event.type === 'debut' ? 'bg-neon-violet/20 text-neon-violet' :
                        event.type === 'comeback' ? 'bg-neon-pink/20 text-neon-pink' :
                        event.type === 'award' ? 'bg-neon-gold/20 text-neon-gold' :
                        event.type === 'tour' ? 'bg-neon-cyan/20 text-neon-cyan' :
                        'bg-white/10 text-white/60'
                      }`}>
                        {event.type === 'debut' ? 'Début' :
                         event.type === 'comeback' ? 'Comeback' :
                         event.type === 'award' ? 'Award' :
                         event.type === 'tour' ? 'Tour' : 'Autre'}
                      </span>
                    </div>
                    <h3 className="text-lg font-display font-bold text-white">
                      {event.title}
                    </h3>
                    <p className="text-sm text-white/60 mt-1">
                      {event.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default GroupDetail;
