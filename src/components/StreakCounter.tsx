import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
} from 'react-native';
import { colors, typography, spacing, borderRadius, shadows } from '../theme';
import { useApp } from '../context/AppContext';

// Encouraging messages — mercy-based, no guilt
const STREAK_MESSAGES = {
  first: 'Welcome to your first reflection. Bismillah!',
  building: 'MashaAllah, you\'re building a beautiful habit.',
  strong: 'SubhanAllah — consistency is beloved to Allah.',
  returning: 'Welcome back. Every return to Allah is honored.',
  notYet: 'Take a moment to reflect today.',
};

function getStreakMessage(streak: number, hasCheckedIn: boolean): string {
  if (!hasCheckedIn) return STREAK_MESSAGES.notYet;
  if (streak === 1) return STREAK_MESSAGES.first;
  if (streak <= 7) return STREAK_MESSAGES.building;
  return STREAK_MESSAGES.strong;
}

export default function StreakCounter() {
  const { streak, hasCheckedInToday, checkIn } = useApp();
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();
  }, []);

  const handleCheckIn = async () => {
    if (hasCheckedInToday) return;

    // Gentle haptic-like animation
    Animated.sequence([
      Animated.spring(scaleAnim, {
        toValue: 1.05,
        friction: 3,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 5,
        useNativeDriver: true,
      }),
    ]).start();

    await checkIn();
  };

  const message = getStreakMessage(streak.currentStreak, hasCheckedInToday);

  return (
    <Animated.View
      style={[styles.container, { opacity: fadeAnim, transform: [{ scale: scaleAnim }] }]}
    >
      <View style={styles.streakRow}>
        <View style={styles.streakInfo}>
          <Text style={styles.streakNumber}>{streak.currentStreak}</Text>
          <Text style={styles.streakLabel}>
            {streak.currentStreak === 1 ? 'day' : 'days'}
          </Text>
        </View>

        <View style={styles.dividerVertical} />

        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{streak.longestStreak}</Text>
            <Text style={styles.statLabel}>Best</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{streak.totalCheckIns}</Text>
            <Text style={styles.statLabel}>Total</Text>
          </View>
        </View>
      </View>

      <Text style={styles.message}>{message}</Text>

      {!hasCheckedInToday && (
        <TouchableOpacity
          style={styles.checkInButton}
          onPress={handleCheckIn}
          activeOpacity={0.8}
        >
          <Text style={styles.checkInText}>I reflected today</Text>
        </TouchableOpacity>
      )}

      {hasCheckedInToday && (
        <View style={styles.checkedIn}>
          <Text style={styles.checkedInIcon}>✓</Text>
          <Text style={styles.checkedInText}>Reflected today</Text>
        </View>
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.xl,
    padding: spacing.xl,
    marginHorizontal: spacing.base,
    marginVertical: spacing.sm,
    ...shadows.sm,
  },
  streakRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  streakInfo: {
    alignItems: 'center',
    minWidth: 80,
  },
  streakNumber: {
    fontSize: typography.size['3xl'],
    fontWeight: typography.weight.bold,
    color: colors.primary,
  },
  streakLabel: {
    fontSize: typography.size.sm,
    color: colors.textTertiary,
    fontWeight: typography.weight.medium,
    marginTop: -2,
  },
  dividerVertical: {
    width: 1,
    height: 40,
    backgroundColor: colors.borderLight,
    marginHorizontal: spacing.lg,
  },
  statsContainer: {
    flexDirection: 'row',
    gap: spacing.xl,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: typography.size.lg,
    fontWeight: typography.weight.semiBold,
    color: colors.textPrimary,
  },
  statLabel: {
    fontSize: typography.size.xs,
    color: colors.textTertiary,
    fontWeight: typography.weight.medium,
  },
  message: {
    fontSize: typography.size.sm,
    color: colors.textSecondary,
    marginTop: spacing.base,
    fontStyle: 'italic',
    textAlign: 'center',
  },
  checkInButton: {
    backgroundColor: colors.primary,
    borderRadius: borderRadius.full,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    marginTop: spacing.base,
    alignItems: 'center',
  },
  checkInText: {
    fontSize: typography.size.base,
    fontWeight: typography.weight.semiBold,
    color: colors.textOnPrimary,
  },
  checkedIn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.base,
    gap: spacing.xs,
  },
  checkedInIcon: {
    fontSize: typography.size.base,
    color: colors.success,
    fontWeight: typography.weight.bold,
  },
  checkedInText: {
    fontSize: typography.size.sm,
    color: colors.success,
    fontWeight: typography.weight.medium,
  },
});
