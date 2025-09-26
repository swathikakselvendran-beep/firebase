import type { UserProfile, DailyLog } from './types';
import { PlaceHolderImages } from './placeholder-images';

const userAvatar = PlaceHolderImages.find(p => p.id === 'user-avatar');

export const mockUser: UserProfile = {
  id: 'user123',
  name: 'Alex',
  avatarUrl: userAvatar?.imageUrl ?? "https://picsum.photos/seed/mindbloom-avatar/100/100",
  xp: 1250,
  totalCoins: 340,
  positiveActionsCount: 42,
};

// Generate mock logs for the past 7 days
export const mockDailyLogs: DailyLog[] = Array.from({ length: 7 }).map((_, i) => {
  const date = new Date();
  date.setDate(date.getDate() - (6 - i));
  const moodRating = Math.floor(Math.random() * 5) + 5; // Moods between 5 and 9
  return {
    id: `log${i + 1}`,
    date,
    moodRating,
    activities: 'Work, gym, reading',
    stressBusterActivity: i % 2 === 0 ? 'Meditation' : 'Walking',
  };
});
