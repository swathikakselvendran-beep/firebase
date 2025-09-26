export interface UserProfile {
  id: string;
  name: string;
  avatarUrl: string;
  xp: number;
  totalCoins: number;
  positiveActionsCount: number;
}

export interface DailyLog {
  id: string;
  date: Date;
  moodRating: number;
  activities: string;
  stressBusterActivity?: string;
}
