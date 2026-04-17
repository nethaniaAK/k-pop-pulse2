export interface Idol {
  id: string;
  name: string;
  koreanName: string;
  fullName: string;
  role: string;
  specialty: string;
  birthDate: string;
  nationality: string;
  height: string;
  funFacts: string[];
  image: string;
  gallery: string[];
  groupId: string;
  color: string;
}

export interface Group {
  id: string;
  name: string;
  koreanName: string;
  debutYear: number;
  memberCount: number;
  company: string;
  description: string;
  fullDescription: string;
  genres: string[];
  achievements: string[];
  members: string[];
  discography: Album[];
  videos: Video[];
  timeline: TimelineEvent[];
  image: string;
  banner: string;
  gallery: string[];
  color: string;
  socialLinks: {
    twitter?: string;
    instagram?: string;
    youtube?: string;
    spotify?: string;
  };
}

export interface Album {
  id: string;
  title: string;
  year: number;
  type: 'mini' | 'full' | 'single' | 'repackage';
  cover: string;
  tracks: string[];
}

export interface Video {
  id: string;
  title: string;
  thumbnail: string;
  duration: string;
  views: string;
  url: string;
}

export interface TimelineEvent {
  date: string;
  title: string;
  description: string;
  type: 'debut' | 'comeback' | 'award' | 'tour' | 'other';
}

export interface Quiz {
  id: string;
  title: string;
  description: string;
  questions: Question[];
}

export interface Question {
  id: string;
  text: string;
  options: {
    id: string;
    text: string;
    resultId: string;
  }[];
}

export interface QuizResult {
  id: string;
  idolId: string;
  description: string;
}

export interface KpopTerm {
  term: string;
  definition: string;
  example?: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: 'lightstick' | 'apparel' | 'accessories' | 'album';
  groupId?: string;
}

export interface UserProfile {
  biasId?: string;
  groupId?: string;
  badges: Badge[];
  quizResults: string[];
  favorites: {
    songs: string[];
    videos: string[];
    photos: string[];
  };
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlockedAt?: string;
}

export interface NavItem {
  label: string;
  href: string;
  icon?: string;
}
