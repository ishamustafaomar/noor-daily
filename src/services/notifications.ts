/**
 * Notification service for daily Islamic reminders
 * Uses expo-notifications for scheduling
 */

import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import { NotificationSettings } from './storage';

// Calming, Islamic notification messages
const MORNING_MESSAGES = [
  'Bismillah. A new day of blessings awaits you.',
  'Begin your day with gratitude — Alhamdulillah for another morning.',
  'Your daily reminder of Allah\'s mercy is ready.',
  'SubhanAllah — every morning is a fresh start.',
  'A new day, a new chance to draw closer to Allah.',
  'Start your morning with a moment of dhikr and reflection.',
  'Allah is the best planner. Trust in His design for today.',
  'May this morning bring you peace and barakah.',
];

const EVENING_MESSAGES = [
  'End your day with reflection and gratitude.',
  'Take a moment to thank Allah for today\'s blessings.',
  'Your evening reminder is waiting — a moment of peace.',
  'Reflect on today with shukr. Tomorrow is another gift.',
  'As the day ends, remember: Allah\'s mercy never sleeps.',
  'A quiet moment of du\'a before you rest.',
  'Alhamdulillah for today. Rest knowing Allah watches over you.',
  'Close your day with remembrance of Allah.',
];

const CUSTOM_MESSAGES = [
  'A gentle reminder to pause and remember Allah.',
  'Your daily affirmation is ready. Take a moment for yourself.',
  'Breathe, reflect, and remember — Allah is always near.',
  'Time for a spiritual pause. Your daily noor awaits.',
];

/** Configure notification handler */
export function configureNotifications(): void {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowAlert: true,
      shouldPlaySound: false,
      shouldSetBadge: false,
      shouldShowBanner: true,
      shouldShowList: true,
    }),
  });
}

/** Request notification permissions */
export async function requestPermissions(): Promise<boolean> {
  const { status: existingStatus } = await Notifications.getPermissionsAsync();

  let finalStatus = existingStatus;

  if (existingStatus !== 'granted') {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }

  if (finalStatus !== 'granted') {
    return false;
  }

  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('daily-reminders', {
      name: 'Daily Reminders',
      importance: Notifications.AndroidImportance.DEFAULT,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#5B7553',
    });
  }

  return true;
}

/** Schedule all notifications based on settings */
export async function scheduleNotifications(
  settings: NotificationSettings
): Promise<void> {
  // Cancel all existing notifications first
  await Notifications.cancelAllScheduledNotificationsAsync();

  if (!settings.enabled) return;

  const hasPermission = await requestPermissions();
  if (!hasPermission) return;

  if (settings.morningEnabled) {
    await scheduleDailyNotification(
      settings.morningTime,
      MORNING_MESSAGES,
      'morning-reminder'
    );
  }

  if (settings.eveningEnabled) {
    await scheduleDailyNotification(
      settings.eveningTime,
      EVENING_MESSAGES,
      'evening-reminder'
    );
  }

  if (settings.customEnabled) {
    await scheduleDailyNotification(
      settings.customTime,
      CUSTOM_MESSAGES,
      'custom-reminder'
    );
  }
}

/** Schedule a single daily notification */
async function scheduleDailyNotification(
  time: string,
  messages: string[],
  identifier: string
): Promise<void> {
  const [hours, minutes] = time.split(':').map(Number);
  const message = messages[Math.floor(Math.random() * messages.length)];

  await Notifications.scheduleNotificationAsync({
    content: {
      title: 'Noor Daily',
      body: message,
      data: { type: identifier },
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DAILY,
      hour: hours,
      minute: minutes,
    },
    identifier,
  });
}

/** Cancel all scheduled notifications */
export async function cancelAllNotifications(): Promise<void> {
  await Notifications.cancelAllScheduledNotificationsAsync();
}
