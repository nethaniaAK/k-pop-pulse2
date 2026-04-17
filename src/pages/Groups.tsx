import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, Users, Calendar, Music, ChevronRight, Filter } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { getAllGroups } from '@/data';
import { useFanMode } from '@/context/FanModeContext';

const Groups = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'boy' | 'girl'>('all');
  const { themeColor } = useFanMode();

  const groups = getAllGroups();

  const filteredGroups = groups.filter((group) => {
    const matchesSearch = 
      group.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      group.koreanName.includes(searchQuery);
    
    if (selectedFilter === 'all') return matchesSearch;
    if (selectedFilter === 'boy') return matchesSearch && ['bts', 'stray-kids', 'seventeen'].includes(group.id);
    if (selectedFilter === 'girl') return matchesSearch && ['blackpink', 'twice', 'aespa', 'ive'].includes(group.id);
    
    return matchesSearch;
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
          <span className="text-sm font-accent tracking-widest text-neon-violet uppercase">
            Explorer
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mt-2">
            Tous les <span style={{ color: themeColor }}>Groupes</span>
          </h1>
          <p className="text-white/60 mt-4 max-w-2xl mx-auto">
            Découvre les plus grands groupes de K-Pop, leurs membres talentueux, 
            leurs discographies et leurs moments forts.
          </p>
        </motion.div>

        {/* Search and Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-col sm:flex-row gap-4 mb-12"
        >
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
            <Input
              type="text"
              placeholder="Rechercher un groupe..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 py-6 rounded-full bg-white/5 border-white/10 text-white placeholder:text-white/40 focus:border-white/30"
            />
          </div>
          
          <div className="flex gap-2">
            {[
              { id: 'all', label: 'Tous' },
              { id: 'boy', label: 'Boy Groups' },
              { id: 'girl', label: 'Girl Groups' },
            ].map((filter) => (
              <Button
                key={filter.id}
                variant={selectedFilter === filter.id ? 'default' : 'outline'}
                onClick={() => setSelectedFilter(filter.id as typeof selectedFilter)}
                className={`rounded-full px-6 ${
                  selectedFilter === filter.id
                    ? 'text-dark-bg'
                    : 'border-white/20 text-white hover:bg-white/10'
                }`}
                style={selectedFilter === filter.id ? { backgroundColor: themeColor } : {}}
              >
                {filter.label}
              </Button>
            ))}
          </div>
        </motion.div>

        {/* Groups Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGroups.map((group, index) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + index * 0.05 }}
            >
              <Link to={`/groups/${group.id}`}>
                <div 
                  className="neon-card group overflow-hidden hover:scale-[1.02] transition-all duration-300"
                  style={{ 
                    boxShadow: `0 0 30px ${group.color}10`,
                    borderColor: `${group.color}30`
                  }}
                >
                  {/* Image */}
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img
                      src={group.image}
                      alt={group.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-dark-bg/30 to-transparent" />
                    
                    {/* Company Badge */}
                    <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-dark-bg/80 backdrop-blur-sm border border-white/10">
                      <span className="text-xs text-white/70">{group.company}</span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h2 className="text-2xl font-display font-bold text-white group-hover:text-opacity-80 transition-colors">
                          {group.name}
                        </h2>
                        <p className="text-sm text-white/50">{group.koreanName}</p>
                      </div>
                      <div 
                        className="w-10 h-10 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: `${group.color}20` }}
                      >
                        <ChevronRight className="w-5 h-5" style={{ color: group.color }} />
                      </div>
                    </div>

                    <p className="text-sm text-white/60 line-clamp-2 mb-4">
                      {group.description}
                    </p>

                    {/* Stats */}
                    <div className="flex items-center gap-4 text-sm text-white/50">
                      <div className="flex items-center gap-1.5">
                        <Users className="w-4 h-4" />
                        <span>{group.memberCount} membres</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4" />
                        <span>{group.debutYear}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Music className="w-4 h-4" />
                        <span>{group.discography.length} albums</span>
                      </div>
                    </div>

                    {/* Genres */}
                    <div className="flex flex-wrap gap-2 mt-4">
                      {group.genres.slice(0, 3).map((genre) => (
                        <span
                          key={genre}
                          className="px-3 py-1 text-xs rounded-full bg-white/5 text-white/60"
                        >
                          {genre}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Empty State */}
        {filteredGroups.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <Filter className="w-16 h-16 mx-auto text-white/20 mb-4" />
            <h3 className="text-xl font-display font-bold text-white mb-2">
              Aucun groupe trouvé
            </h3>
            <p className="text-white/60">
              Essaie une autre recherche ou change tes filtres
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Groups;
