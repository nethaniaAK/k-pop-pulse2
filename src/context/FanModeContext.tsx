import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import type { Badge, UserProfile } from '@/types';

interface FanModeContextType {
  biasId: string | null;
  groupId: string | null;
  badges: Badge[];
  favorites: {
    songs: string[];
    videos: string[];
    photos: string[];
  };
  quizResults: string[];
  setBias: (idolId: string | null) => void;
  setGroup: (groupId: string | null) => void;
  addBadge: (badge: Badge) => void;
  addToFavorites: (type: 'songs' | 'videos' | 'photos', id: string) => void;
  removeFromFavorites: (type: 'songs' | 'videos' | 'photos', id: string) => void;
  addQuizResult: (resultId: string) => void;
  isFavorite: (type: 'songs' | 'videos' | 'photos', id: string) => boolean;
  themeColor: string;
}

const defaultBadges: Badge[] = [
  {
    id: 'welcome',
    name: 'Welcome to the Fandom',
    description: 'Rejoins K-Pop Universe pour la première fois',
    icon: 'Star',
    unlockedAt: new Date().toISOString(),
  },
];

const FanModeContext = createContext<FanModeContextType | undefined>(undefined);

export const FanModeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [biasId, setBiasId] = useState<string | null>(null);
  const [groupId, setGroupId] = useState<string | null>(null);
  const [badges, setBadges] = useState<Badge[]>(defaultBadges);
  const [favorites, setFavorites] = useState({
    songs: [] as string[],
    videos: [] as string[],
    photos: [] as string[],
  });
  const [quizResults, setQuizResults] = useState<string[]>([]);
  const [themeColor, setThemeColor] = useState('#B14BFF');

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('kpop-universe-profile');
    if (saved) {
      try {
        const profile: UserProfile = JSON.parse(saved);
        setBiasId(profile.biasId || null);
        setGroupId(profile.groupId || null);
        setBadges(profile.badges.length > 0 ? profile.badges : defaultBadges);
        setFavorites(profile.favorites);
        setQuizResults(profile.quizResults);
      } catch {
        console.error('Failed to load profile');
      }
    }
  }, []);

  // Save to localStorage on changes
  useEffect(() => {
    const profile: UserProfile = {
      biasId: biasId || undefined,
      groupId: groupId || undefined,
      badges,
      favorites,
      quizResults,
    };
    localStorage.setItem('kpop-universe-profile', JSON.stringify(profile));
  }, [biasId, groupId, badges, favorites, quizResults]);

  const setBias = useCallback((id: string | null) => {
    setBiasId(id);
    // Update theme color based on idol
    if (id) {
      const idolColors: Record<string, string> = {
        'bang-chan': '#B14BFF',
        'felix': '#00F0FF',
        'hyunjin': '#FFD600',
        'han': '#B14BFF',
        'changbin': '#00F0FF',
        'seungmin': '#FFD600',
        'leeknow': '#FF4BD8',
        'i-n': '#FF4BD8',
        'rm': '#8B5CF6',
        'jungkook': '#34D399',
        'jimin': '#60A5FA',
        'v': '#A78BFA',
        'jisoo': '#FF4BD8',
        'jennie': '#EC4899',
        'rose': '#A855F7',
        'lisa': '#F59E0B',
      };
      setThemeColor(idolColors[id] || '#B14BFF');
    }
  }, []);

  const setGroup = useCallback((id: string | null) => {
    setGroupId(id);
  }, []);

  const addBadge = useCallback((badge: Badge) => {
    setBadges(prev => {
      if (prev.find(b => b.id === badge.id)) return prev;
      return [...prev, { ...badge, unlockedAt: new Date().toISOString() }];
    });
  }, []);

  const addToFavorites = useCallback((type: 'songs' | 'videos' | 'photos', id: string) => {
    setFavorites(prev => ({
      ...prev,
      [type]: [...prev[type], id],
    }));
  }, []);

  const removeFromFavorites = useCallback((type: 'songs' | 'videos' | 'photos', id: string) => {
    setFavorites(prev => ({
      ...prev,
      [type]: prev[type].filter(item => item !== id),
    }));
  }, []);

  const addQuizResult = useCallback((resultId: string) => {
    setQuizResults(prev => {
      if (prev.includes(resultId)) return prev;
      return [...prev, resultId];
    });
  }, []);

  const isFavorite = useCallback((type: 'songs' | 'videos' | 'photos', id: string) => {
    return favorites[type].includes(id);
  }, [favorites]);

  return (
    <FanModeContext.Provider
      value={{
        biasId,
        groupId,
        badges,
        favorites,
        quizResults,
        setBias,
        setGroup,
        addBadge,
        addToFavorites,
        removeFromFavorites,
        addQuizResult,
        isFavorite,
        themeColor,
      }}
    >
      {children}
    </FanModeContext.Provider>
  );
};

export const useFanMode = () => {
  const context = useContext(FanModeContext);
  if (context === undefined) {
    throw new Error('useFanMode must be used within a FanModeProvider');
  }
  return context;
};
