import { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Eye, Clock, TrendingUp, Music, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { getAllGroups } from '@/data';
import { useFanMode } from '@/context/FanModeContext';

const Videos = () => {
  const [selectedGroup, setSelectedGroup] = useState<string | null>(null);
  const { themeColor } = useFanMode();

  const groups = getAllGroups();
  const allVideos = groups.flatMap((group) =>
    group.videos.map((video) => ({ ...video, groupName: group.name, groupColor: group.color }))
  );

  const filteredVideos = selectedGroup
    ? allVideos.filter((v) => v.groupName === groups.find((g) => g.id === selectedGroup)?.name)
    : allVideos;

  // Sort by views (simplified)
  const sortedVideos = [...filteredVideos].sort((a, b) => {
    const viewsA = parseFloat(a.views.replace(/[BMK]/g, '')) * (a.views.includes('B') ? 1000 : a.views.includes('M') ? 1 : 0.001);
    const viewsB = parseFloat(b.views.replace(/[BMK]/g, '')) * (b.views.includes('B') ? 1000 : b.views.includes('M') ? 1 : 0.001);
    return viewsB - viewsA;
  });

  return (
    <div className="min-h-screen pt-24 pb-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <span className="text-sm font-accent tracking-widest text-neon-pink uppercase">
            Regarder
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mt-2">
            Vidéos <span style={{ color: themeColor }}>Populaires</span>
          </h1>
          <p className="text-white/60 mt-4 max-w-2xl mx-auto">
            Découvre les clips vidéos, performances et contenus exclusifs de tes groupes favoris.
          </p>
        </motion.div>

        {/* Group Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex gap-2 overflow-x-auto pb-4 mb-8 scrollbar-hide"
        >
          <Button
            variant={selectedGroup === null ? 'default' : 'outline'}
            onClick={() => setSelectedGroup(null)}
            className={`rounded-full px-6 whitespace-nowrap ${
              selectedGroup === null
                ? 'text-dark-bg'
                : 'border-white/20 text-white hover:bg-white/10'
            }`}
            style={selectedGroup === null ? { backgroundColor: themeColor } : {}}
          >
            <TrendingUp className="w-4 h-4 mr-2" />
            Tous
          </Button>
          
          {groups.map((group) => (
            <Button
              key={group.id}
              variant={selectedGroup === group.id ? 'default' : 'outline'}
              onClick={() => setSelectedGroup(group.id)}
              className={`rounded-full px-6 whitespace-nowrap ${
                selectedGroup === group.id
                  ? 'text-dark-bg'
                  : 'border-white/20 text-white hover:bg-white/10'
              }`}
              style={selectedGroup === group.id ? { backgroundColor: group.color } : {}}
            >
              {group.name}
            </Button>
          ))}
        </motion.div>

        {/* Featured Video */}
        {!selectedGroup && sortedVideos.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-12"
          >
            <div className="flex items-center gap-2 mb-4">
              <Star className="w-5 h-5 text-neon-gold" />
              <h2 className="text-xl font-display font-bold text-white">
                Vidéo en Vedette
              </h2>
            </div>
            
            <a
              href={sortedVideos[0].url}
              target="_blank"
              rel="noopener noreferrer"
              className="block neon-card overflow-hidden group"
            >
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={sortedVideos[0].thumbnail}
                  alt={sortedVideos[0].title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-dark-bg/20 to-transparent" />
                
                {/* Play Button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div 
                    className="w-20 h-20 rounded-full flex items-center justify-center transition-transform group-hover:scale-110"
                    style={{ backgroundColor: sortedVideos[0].groupColor }}
                  >
                    <Play className="w-8 h-8 text-dark-bg ml-1" />
                  </div>
                </div>

                {/* Info */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <span 
                    className="inline-block px-3 py-1 rounded-full text-sm font-medium mb-3"
                    style={{ backgroundColor: `${sortedVideos[0].groupColor}30`, color: sortedVideos[0].groupColor }}
                  >
                    {sortedVideos[0].groupName}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-display font-bold text-white mb-2">
                    {sortedVideos[0].title}
                  </h3>
                  <div className="flex items-center gap-4 text-white/60">
                    <span className="flex items-center gap-1">
                      <Eye className="w-4 h-4" />
                      {sortedVideos[0].views} vues
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {sortedVideos[0].duration}
                    </span>
                  </div>
                </div>
              </div>
            </a>
          </motion.div>
        )}

        {/* Videos Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedVideos.slice(selectedGroup ? 0 : 1).map((video, index) => (
            <motion.div
              key={`${video.groupName}-${video.id}`}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + index * 0.05 }}
            >
              <a
                href={video.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block neon-card overflow-hidden group hover:scale-[1.02] transition-transform duration-300"
              >
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div 
                      className="w-14 h-14 rounded-full flex items-center justify-center"
                      style={{ backgroundColor: video.groupColor }}
                    >
                      <Play className="w-6 h-6 text-dark-bg ml-0.5" />
                    </div>
                  </div>
                  <div className="absolute bottom-2 right-2 px-2 py-1 rounded bg-black/60 text-xs text-white">
                    {video.duration}
                  </div>
                </div>

                <div className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span 
                      className="text-xs font-medium"
                      style={{ color: video.groupColor }}
                    >
                      {video.groupName}
                    </span>
                  </div>
                  <h3 className="text-lg font-display font-bold text-white group-hover:text-opacity-80 transition-colors line-clamp-1">
                    {video.title}
                  </h3>
                  <div className="flex items-center gap-3 mt-2 text-sm text-white/50">
                    <span className="flex items-center gap-1">
                      <Eye className="w-3 h-3" />
                      {video.views}
                    </span>
                  </div>
                </div>
              </a>
            </motion.div>
          ))}
        </div>

        {/* Empty State */}
        {sortedVideos.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <Music className="w-16 h-16 mx-auto text-white/20 mb-4" />
            <h3 className="text-xl font-display font-bold text-white mb-2">
              Aucune vidéo trouvée
            </h3>
            <p className="text-white/60">
              Sélectionne un autre groupe pour voir ses vidéos
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Videos;
