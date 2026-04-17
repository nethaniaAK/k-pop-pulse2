import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Volume2, 
  VolumeX,
  Music,
  ChevronUp,
  ChevronDown,
  Heart,
  ListMusic
} from 'lucide-react';
import { useAudio } from '@/context/AudioContext';
import { useFanMode } from '@/context/FanModeContext';
import { Slider } from '@/components/ui/slider';

const AudioPlayer = () => {
  const {
    isPlaying,
    currentSong,
    playlist,
    volume,
    toggle,
    next,
    previous,
    setVolume,
  } = useAudio();
  const { isFavorite, addToFavorites, removeFromFavorites, themeColor } = useFanMode();
  const [isExpanded, setIsExpanded] = useState(false);
  const [showPlaylist, setShowPlaylist] = useState(false);

  const isMuted = volume === 0;
  const isCurrentSongFavorite = currentSong ? isFavorite('songs', currentSong.id) : false;

  const handleVolumeChange = (value: number[]) => {
    setVolume(value[0] / 100);
  };

  const toggleFavorite = () => {
    if (!currentSong) return;
    if (isCurrentSongFavorite) {
      removeFromFavorites('songs', currentSong.id);
    } else {
      addToFavorites('songs', currentSong.id);
    }
  };

  if (!currentSong) return null;

  return (
    <>
      {/* Main Player */}
      <motion.div
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        className="fixed bottom-4 left-4 right-4 lg:left-auto lg:right-4 lg:w-96 z-50"
      >
        <div 
          className="neon-card overflow-hidden"
          style={{ borderColor: `${themeColor}30` }}
        >
          {/* Progress Bar */}
          <div className="h-1 bg-white/10">
            <motion.div
              className="h-full"
              style={{ backgroundColor: themeColor }}
              animate={{ width: isPlaying ? '100%' : '30%' }}
              transition={{ duration: isPlaying ? 30 : 0.3, ease: 'linear' }}
            />
          </div>

          <div className="p-3">
            {/* Collapsed View */}
            <div className="flex items-center gap-3">
              {/* Album Art */}
              <div 
                className="w-12 h-12 rounded-xl overflow-hidden flex-shrink-0 relative"
                style={{ boxShadow: `0 0 20px ${themeColor}40` }}
              >
                <img
                  src={currentSong.cover}
                  alt={currentSong.title}
                  className="w-full h-full object-cover"
                />
                {isPlaying && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                    <div className="flex gap-0.5">
                      {[1, 2, 3].map((i) => (
                        <motion.div
                          key={i}
                          className="w-1 rounded-full"
                          style={{ backgroundColor: themeColor }}
                          animate={{ height: [8, 20, 8] }}
                          transition={{
                            duration: 0.5,
                            repeat: Infinity,
                            delay: i * 0.1,
                          }}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Song Info */}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-white truncate">
                  {currentSong.title}
                </p>
                <p className="text-xs text-white/60 truncate">
                  {currentSong.artist}
                </p>
              </div>

              {/* Controls */}
              <div className="flex items-center gap-1">
                <button
                  onClick={previous}
                  className="p-2 rounded-full hover:bg-white/10 text-white/70 hover:text-white transition-colors"
                >
                  <SkipBack className="w-4 h-4" />
                </button>
                
                <button
                  onClick={toggle}
                  className="p-2.5 rounded-full text-dark-bg transition-transform hover:scale-110"
                  style={{ backgroundColor: themeColor }}
                >
                  {isPlaying ? (
                    <Pause className="w-5 h-5" />
                  ) : (
                    <Play className="w-5 h-5 ml-0.5" />
                  )}
                </button>
                
                <button
                  onClick={next}
                  className="p-2 rounded-full hover:bg-white/10 text-white/70 hover:text-white transition-colors"
                >
                  <SkipForward className="w-4 h-4" />
                </button>
              </div>

              {/* Expand Button */}
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="p-2 rounded-full hover:bg-white/10 text-white/60 hover:text-white transition-colors lg:hidden"
              >
                {isExpanded ? (
                  <ChevronDown className="w-4 h-4" />
                ) : (
                  <ChevronUp className="w-4 h-4" />
                )}
              </button>
            </div>

            {/* Expanded View */}
            <AnimatePresence>
              {isExpanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="pt-4 space-y-4">
                    {/* Volume Control */}
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => setVolume(isMuted ? 0.7 : 0)}
                        className="text-white/60 hover:text-white transition-colors"
                      >
                        {isMuted ? (
                          <VolumeX className="w-5 h-5" />
                        ) : (
                          <Volume2 className="w-5 h-5" />
                        )}
                      </button>
                      <Slider
                        value={[volume * 100]}
                        onValueChange={handleVolumeChange}
                        max={100}
                        step={1}
                        className="flex-1"
                      />
                      <span className="text-xs text-white/60 w-10 text-right">
                        {Math.round(volume * 100)}%
                      </span>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2">
                      <button
                        onClick={toggleFavorite}
                        className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-xl text-sm font-medium transition-all ${
                          isCurrentSongFavorite
                            ? 'bg-neon-pink/20 text-neon-pink'
                            : 'bg-white/5 text-white/70 hover:bg-white/10'
                        }`}
                      >
                        <Heart 
                          className="w-4 h-4" 
                          fill={isCurrentSongFavorite ? 'currentColor' : 'none'} 
                        />
                        {isCurrentSongFavorite ? 'Favori' : 'Ajouter'}
                      </button>
                      
                      <button
                        onClick={() => setShowPlaylist(!showPlaylist)}
                        className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-xl text-sm font-medium transition-all ${
                          showPlaylist
                            ? 'bg-white/20 text-white'
                            : 'bg-white/5 text-white/70 hover:bg-white/10'
                        }`}
                      >
                        <ListMusic className="w-4 h-4" />
                        Playlist
                      </button>
                    </div>

                    {/* Playlist */}
                    <AnimatePresence>
                      {showPlaylist && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="max-h-48 overflow-y-auto scrollbar-hide space-y-1">
                            {playlist.map((song, index) => (
                              <div
                                key={song.id}
                                className={`flex items-center gap-3 p-2 rounded-xl transition-colors ${
                                  song.id === currentSong.id
                                    ? 'bg-white/10'
                                    : 'hover:bg-white/5'
                                }`}
                              >
                                <span className="text-xs text-white/40 w-4">
                                  {index + 1}
                                </span>
                                <img
                                  src={song.cover}
                                  alt={song.title}
                                  className="w-8 h-8 rounded-lg object-cover"
                                />
                                <div className="flex-1 min-w-0">
                                  <p className={`text-sm truncate ${
                                    song.id === currentSong.id ? 'text-white' : 'text-white/70'
                                  }`}>
                                    {song.title}
                                  </p>
                                  <p className="text-xs text-white/50 truncate">
                                    {song.artist}
                                  </p>
                                </div>
                                {song.id === currentSong.id && isPlaying && (
                                  <Music 
                                    className="w-4 h-4 animate-pulse" 
                                    style={{ color: themeColor }}
                                  />
                                )}
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </>
  );
};

export default AudioPlayer;
