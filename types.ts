export enum Pillar {
  HEALTH = 'Healthy Living',
  GROWTH = 'Personal Growth',
  SPIRITUAL = 'Spiritual Practice',
  CAREER = 'Career Growth',
}

export interface TrackerEntry {
  id: string;
  date: string;
  pillar: Pillar;
  activity: string;
  duration: number; // in minutes
  notes?: string;
  // Specific fields
  focusLevel?: number; // 1-5 for spiritual
  valueTakeaway?: string; // for growth
}

export interface EventItem {
  id: string;
  date: string;
  title: string;
  venue: string;
  link?: string;
}

export interface JournalEntry {
  id: string;
  date: string; // ISO string
  title: string;
  content: string;
  imageUrl?: string;
  location?: {
    lat: number;
    lng: number;
    name?: string;
  };
}

export interface WeeklyReflection {
  id: string;
  weekStartDate: string;
  bestPillar: Pillar;
  needsAttentionPillar: Pillar;
  actionableChanges: string[];
  score: number;
}
