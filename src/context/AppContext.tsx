/**
 * Central app state management
 * Handles streaks, favorites, check-ins, and premium status
 */

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import {
  StreakData,
  FavoriteItem,
  NotificationSettings,
  PremiumStatus,
  getStreakData,
  saveStreakData,
  getFavorites,
  saveFavorite,
  removeFavorite,
  getNotificationSettings,
  saveNotificationSettings,
  getPremiumStatus,
  addCheckIn,
} from '../services/storage';
import { scheduleNotifications } from '../services/notifications';
import { getTodayKey, getYesterdayKey, areConsecutiveDays } from '../utils/dateUtils';

interface AppState {
  // Streak
  streak: StreakData;
  hasCheckedInToday: boolean;
  checkIn: () => Promise<void>;

  // Favorites
  favorites: FavoriteItem[];
  toggleFavorite: (item: Omit<FavoriteItem, 'savedAt'>) => Promise<void>;
  isFavorite: (id: string) => boolean;

  // Notifications
  notificationSettings: NotificationSettings;
  updateNotificationSettings: (settings: NotificationSettings) => Promise<void>;

  // Premium
  premiumStatus: PremiumStatus;
  isPremium: boolean;

  // Loading
  isLoading: boolean;
}

const AppContext = createContext<AppState | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [streak, setStreak] = useState<StreakData>({
    currentStreak: 0,
    longestStreak: 0,
    lastCheckInDate: null,
    totalCheckIns: 0,
  });
  const [hasCheckedInToday, setHasCheckedInToday] = useState(false);
  const [favorites, setFavorites] = useState<FavoriteItem[]>([]);
  const [notificationSettings, setNotificationSettings] = useState<NotificationSettings>({
    enabled: false,
    morningEnabled: true,
    morningTime: '07:00',
    eveningEnabled: true,
    eveningTime: '20:00',
    customEnabled: false,
    customTime: '12:00',
  });
  const [premiumStatus, setPremiumStatus] = useState<PremiumStatus>({ isPremium: false });
  const [isLoading, setIsLoading] = useState(true);

  // Load all data on mount
  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    try {
      const [streakData, favData, notifData, premData] = await Promise.all([
        getStreakData(),
        getFavorites(),
        getNotificationSettings(),
        getPremiumStatus(),
      ]);

      setStreak(streakData);
      setFavorites(favData);
      setNotificationSettings(notifData);
      setPremiumStatus(premData);

      // Check if already checked in today
      const today = getTodayKey();
      setHasCheckedInToday(streakData.lastCheckInDate === today);
    } catch (error) {
      console.error('Failed to load app data:', error);
    } finally {
      setIsLoading(false);
    }
  }

  const checkIn = useCallback(async () => {
    const today = getTodayKey();

    if (streak.lastCheckInDate === today) return; // Already checked in

    let newStreak = { ...streak };
    const yesterday = getYesterdayKey();

    if (
      streak.lastCheckInDate === null ||
      areConsecutiveDays(streak.lastCheckInDate, today)
    ) {
      // Continue or start streak
      newStreak.currentStreak += 1;
    } else if (streak.lastCheckInDate !== yesterday) {
      // Streak broken — reset with kindness
      newStreak.currentStreak = 1;
    }

    newStreak.lastCheckInDate = today;
    newStreak.totalCheckIns += 1;

    if (newStreak.currentStreak > newStreak.longestStreak) {
      newStreak.longestStreak = newStreak.currentStreak;
    }

    setStreak(newStreak);
    setHasCheckedInToday(true);
    await saveStreakData(newStreak);
    await addCheckIn(today);
  }, [streak]);

  const toggleFavorite = useCallback(
    async (item: Omit<FavoriteItem, 'savedAt'>) => {
      const exists = favorites.some((f) => f.id === item.id);

      if (exists) {
        const updated = await removeFavorite(item.id);
        setFavorites(updated);
      } else {
        const fullItem: FavoriteItem = {
          ...item,
          savedAt: new Date().toISOString(),
        };
        const updated = await saveFavorite(fullItem);
        setFavorites(updated);
      }
    },
    [favorites]
  );

  const isFavorite = useCallback(
    (id: string) => favorites.some((f) => f.id === id),
    [favorites]
  );

  const updateNotificationSettings = useCallback(
    async (settings: NotificationSettings) => {
      setNotificationSettings(settings);
      await saveNotificationSettings(settings);
      await scheduleNotifications(settings);
    },
    []
  );

  const value: AppState = {
    streak,
    hasCheckedInToday,
    checkIn,
    favorites,
    toggleFavorite,
    isFavorite,
    notificationSettings,
    updateNotificationSettings,
    premiumStatus,
    isPremium: premiumStatus.isPremium,
    isLoading,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppState {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
