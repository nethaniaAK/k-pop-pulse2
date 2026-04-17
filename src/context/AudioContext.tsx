import React, { createContext, useContext, useState, useCallback } from 'react';

interface Song {
  id: string;
  title: string;
  artist: string;
  cover: string;
  url: string;
}

interface AudioContextType {
  isPlaying: boolean;
  currentSong: Song | null;
  playlist: Song[];
  currentIndex: number;
  volume: number;
  play: () => void;
  pause: () => void;
  toggle: () => void;
  next: () => void;
  previous: () => void;
  playSong: (song: Song) => void;
  setVolume: (volume: number) => void;
  addToPlaylist: (song: Song) => void;
  removeFromPlaylist: (songId: string) => void;
}

const defaultPlaylist: Song[] = [
  {
    id: '1',
    title: 'S-Class',
    artist: 'Stray Kids',
    cover: '/images/albums/5star.jpg',
    url: 'https://example.com/sclass.mp3',
  },
  {
    id: '2',
    title: 'Dynamite',
    artist: 'BTS',
    cover: '/images/albums/be.jpg',
    url: 'https://example.com/dynamite.mp3',
  },
  {
    id: '3',
    title: 'DDU-DU DDU-DU',
    artist: 'BLACKPINK',
    cover: '/images/albums/squareup.jpg',
    url: 'https://example.com/ddudu.mp3',
  },
  {
    id: '4',
    title: 'LOVE DIVE',
    artist: 'IVE',
    cover: '/images/albums/lovedive.jpg',
    url: 'https://example.com/lovedive.mp3',
  },
  {
    id: '5',
    title: 'Spicy',
    artist: 'aespa',
    cover: '/images/albums/myworld.jpg',
    url: 'https://example.com/spicy.mp3',
  },
];

const AudioContext = createContext<AudioContextType | undefined>(undefined);

export const AudioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSong, setCurrentSong] = useState<Song | null>(defaultPlaylist[0]);
  const [playlist, setPlaylist] = useState<Song[]>(defaultPlaylist);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [volume, setVolumeState] = useState(0.7);

  const play = useCallback(() => {
    setIsPlaying(true);
  }, []);

  const pause = useCallback(() => {
    setIsPlaying(false);
  }, []);

  const toggle = useCallback(() => {
    setIsPlaying(prev => !prev);
  }, []);

  const next = useCallback(() => {
    const nextIndex = (currentIndex + 1) % playlist.length;
    setCurrentIndex(nextIndex);
    setCurrentSong(playlist[nextIndex]);
    setIsPlaying(true);
  }, [currentIndex, playlist]);

  const previous = useCallback(() => {
    const prevIndex = currentIndex === 0 ? playlist.length - 1 : currentIndex - 1;
    setCurrentIndex(prevIndex);
    setCurrentSong(playlist[prevIndex]);
    setIsPlaying(true);
  }, [currentIndex, playlist]);

  const playSong = useCallback((song: Song) => {
    const index = playlist.findIndex(s => s.id === song.id);
    if (index !== -1) {
      setCurrentIndex(index);
    } else {
      setPlaylist(prev => [...prev, song]);
      setCurrentIndex(playlist.length);
    }
    setCurrentSong(song);
    setIsPlaying(true);
  }, [playlist]);

  const setVolume = useCallback((newVolume: number) => {
    setVolumeState(Math.max(0, Math.min(1, newVolume)));
  }, []);

  const addToPlaylist = useCallback((song: Song) => {
    setPlaylist(prev => {
      if (prev.find(s => s.id === song.id)) return prev;
      return [...prev, song];
    });
  }, []);

  const removeFromPlaylist = useCallback((songId: string) => {
    setPlaylist(prev => prev.filter(s => s.id !== songId));
  }, []);

  return (
    <AudioContext.Provider
      value={{
        isPlaying,
        currentSong,
        playlist,
        currentIndex,
        volume,
        play,
        pause,
        toggle,
        next,
        previous,
        playSong,
        setVolume,
        addToPlaylist,
        removeFromPlaylist,
      }}
    >
      {children}
    </AudioContext.Provider>
  );
};

export const useAudio = () => {
  const context = useContext(AudioContext);
  if (context === undefined) {
    throw new Error('useAudio must be used within an AudioProvider');
  }
  return context;
};
