/**
 * Offline-first storage service using AsyncStorage
 */

import AsyncStorage from '@react-native-async-storage/async-storage';

const KEYS = {
  STREAK_DATA: '@noor_streak_data',
  FAVORITES: '@noor_favorites',
  CHECK_IN_HISTORY: '@noor_checkin_history',
  NOTIFICATION_SETTINGS: '@noor_notification_settings',
  PREMIUM_STATUS: '@noor_premium_status',
  ONBOARDING_COMPLETE: '@noor_onboarding_complete',
};

// --- Streak Data ---

export interface StreakData {
  currentStreak: number;
  longestStreak: number;
  lastCheckInDate: string | null;
  totalCheckIns: number;
}

const DEFAULT_STREAK: StreakData = {
  currentStreak: 0,
  longestStreak: 0,
  lastCheckInDate: null,
  totalCheckIns: 0,
};

export async function getStreakData(): Promise<StreakData> {
  try {
    const data = await AsyncStorage.getItem(KEYS.STREAK_DATA);
    return data ? JSON.parse(data) : DEFAULT_STREAK;
  } catch {
    return DEFAULT_STREAK;
  }
}

export async function saveStreakData(data: StreakData): Promise<void> {
  try {
    await AsyncStorage.setItem(KEYS.STREAK_DATA, JSON.stringify(data));
  } catch (error) {
    console.error('Failed to save streak data:', error);
  }
}

// --- Favorites ---

export interface FavoriteItem {
  id: string;
  type: 'affirmation' | 'verse' | 'dua';
  content: string;
  arabic?: string;
  source?: string;
  savedAt: string;
}

export async function getFavorites(): Promise<FavoriteItem[]> {
  try {
    const data = await AsyncStorage.getItem(KEYS.FAVORITES);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export async function saveFavorite(item: FavoriteItem): Promise<FavoriteItem[]> {
  try {
    const favorites = await getFavorites();
    const exists = favorites.some((f) => f.id === item.id);
    if (!exists) {
      favorites.unshift(item);
      await AsyncStorage.setItem(KEYS.FAVORITES, JSON.stringify(favorites));
    }
    return favorites;
  } catch {
    return [];
  }
}

export async function removeFavorite(id: string): Promise<FavoriteItem[]> {
  try {
    const favorites = await getFavorites();
    const updated = favorites.filter((f) => f.id !== id);
    await AsyncStorage.setItem(KEYS.FAVORITES, JSON.stringify(updated));
    return updated;
  } catch {
    return [];
  }
}

export async function isFavorited(id: string): Promise<boolean> {
  const favorites = await getFavorites();
  return favorites.some((f) => f.id === id);
}

// --- Check-in History ---

export async function getCheckInHistory(): Promise<string[]> {
  try {
    const data = await AsyncStorage.getItem(KEYS.CHECK_IN_HISTORY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export async function addCheckIn(dateKey: string): Promise<string[]> {
  try {
    const history = await getCheckInHistory();
    if (!history.includes(dateKey)) {
      history.push(dateKey);
      // Keep last 365 days only
      const trimmed = history.slice(-365);
      await AsyncStorage.setItem(KEYS.CHECK_IN_HISTORY, JSON.stringify(trimmed));
      return trimmed;
    }
    return history;
  } catch {
    return [];
  }
}

// --- Notification Settings ---

export interface NotificationSettings {
  enabled: boolean;
  morningEnabled: boolean;
  morningTime: string; // HH:MM
  eveningEnabled: boolean;
  eveningTime: string; // HH:MM
  customEnabled: boolean;
  customTime: string;  // HH:MM
}

const DEFAULT_NOTIFICATION_SETTINGS: NotificationSettings = {
  enabled: false,
  morningEnabled: true,
  morningTime: '07:00',
  eveningEnabled: true,
  eveningTime: '20:00',
  customEnabled: false,
  customTime: '12:00',
};

export async function getNotificationSettings(): Promise<NotificationSettings> {
  try {
    const data = await AsyncStorage.getItem(KEYS.NOTIFICATION_SETTINGS);
    return data ? JSON.parse(data) : DEFAULT_NOTIFICATION_SETTINGS;
  } catch {
    return DEFAULT_NOTIFICATION_SETTINGS;
  }
}

export async function saveNotificationSettings(
  settings: NotificationSettings
): Promise<void> {
  try {
    await AsyncStorage.setItem(KEYS.NOTIFICATION_SETTINGS, JSON.stringify(settings));
  } catch (error) {
    console.error('Failed to save notification settings:', error);
  }
}

// --- Premium Status ---

export interface PremiumStatus {
  isPremium: boolean;
  purchaseDate?: string;
  expiryDate?: string;
}

export async function getPremiumStatus(): Promise<PremiumStatus> {
  try {
    const data = await AsyncStorage.getItem(KEYS.PREMIUM_STATUS);
    return data ? JSON.parse(data) : { isPremium: false };
  } catch {
    return { isPremium: false };
  }
}

export async function savePremiumStatus(status: PremiumStatus): Promise<void> {
  try {
    await AsyncStorage.setItem(KEYS.PREMIUM_STATUS, JSON.stringify(status));
  } catch (error) {
    console.error('Failed to save premium status:', error);
  }
}

// --- Onboarding ---

export async function isOnboardingComplete(): Promise<boolean> {
  try {
    const data = await AsyncStorage.getItem(KEYS.ONBOARDING_COMPLETE);
    return data === 'true';
  } catch {
    return false;
  }
}

export async function setOnboardingComplete(): Promise<void> {
  try {
    await AsyncStorage.setItem(KEYS.ONBOARDING_COMPLETE, 'true');
  } catch (error) {
    console.error('Failed to save onboarding status:', error);
  }
}
