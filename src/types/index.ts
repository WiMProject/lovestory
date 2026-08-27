// ============================================
// LoveStory — TypeScript Type Definitions
// ============================================

export interface User {
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string;
  createdAt: string;
  partnerId?: string;
  coupleId?: string;
  inviteCode?: string;
  pendingCoupleId?: string;
}

export interface Couple {
  id: string;
  user1Id: string;
  user2Id: string;
  user1Name: string;
  user2Name: string;
  relationshipStartDate: string; // ISO date string
  inviteCode: string;
  status: 'pending' | 'active';
  createdAt: string;
  lovePageSlug?: string;
}

export interface GalleryItem {
  id: string;
  url: string;
  caption?: string;
  date?: string;
  uploadedBy: string;
  uploadedAt: string;
}

export interface TimelineItem {
  id: string;
  title: string;
  description?: string;
  date: string;
  emoji?: string;
  addedBy: string;
}

export interface LoveLetter {
  id: string;
  from: string;
  fromName: string;
  message: string;
  isPrivate: boolean; // only partner can read
  createdAt: string;
}

export interface WishlistItem {
  id: string;
  text: string;
  done: boolean;
  addedBy: string;
  addedAt: string;
}

export interface Song {
  id: string;
  title: string;
  artist?: string;
  youtubeUrl?: string;
  spotifyUrl?: string;
  addedBy: string;
}

export interface LovePage {
  coupleId: string;
  slug: string;
  theme: LovePageTheme;
  heroPhoto?: string;
  title?: string;
  subtitle?: string;
  gallery: GalleryItem[];
  timeline: TimelineItem[];
  loveLetters: LoveLetter[];
  wishlist: WishlistItem[];
  songs: Song[];
  isPasswordProtected: boolean;
  password?: string;
  isPublic: boolean;
  updatedAt: string;
}

export interface LovePageTheme {
  primaryColor: string;
  accentColor: string;
  backgroundColor: string;
  fontStyle: 'romantic' | 'modern' | 'playful';
  decorationGif?: string;
}

export type Language = 'id' | 'en';

export interface MonthiversaryStats {
  monthlyDay: number;
  currentMonthNumber: number;
  nextMonthNumber: number;
  nextMonthDate: Date;
  daysUntilNext: number;
  isToday: boolean;
}

export interface RelationshipStats {
  days: number;
  months: number;
  years: number;
  nextAnniversaryDays: number;
  nextAnniversaryDate: Date;
  startDate: Date;
  monthiversary: MonthiversaryStats;
}
