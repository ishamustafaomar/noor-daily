import React, { useMemo } from 'react';
import { View, ScrollView, Text, StyleSheet, RefreshControl } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, typography, spacing } from '../theme';
import { affirmations, getFreeAffirmations } from '../data/affirmations';
import { getDailyIndex, getTimeGreeting, formatDisplayDate, getTodayKey } from '../utils/dateUtils';
import { useApp } from '../context/AppContext';
import AffirmationCard from '../components/AffirmationCard';
import StreakCounter from '../components/StreakCounter';
import GeometricAccent from '../components/GeometricAccent';

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const { isPremium, isLoading } = useApp();
  const [refreshing, setRefreshing] = React.useState(false);

  const todayKey = getTodayKey();
  const greeting = getTimeGreeting();
  const displayDate = formatDisplayDate(todayKey);

  // Get today's affirmation
  const dailyAffirmation = useMemo(() => {
    const pool = isPremium ? affirmations : getFreeAffirmations();
    const index = getDailyIndex(pool.length);
    return pool[index];
  }, [todayKey, isPremium]);

  // Get a bonus affirmation (different from daily)
  const bonusAffirmation = useMemo(() => {
    const pool = isPremium ? affirmations : getFreeAffirmations();
    const index = getDailyIndex(pool.length, todayKey + '-bonus');
    // Make sure it's different from the daily
    if (pool[index].id === dailyAffirmation.id) {
      return pool[(index + 1) % pool.length];
    }
    return pool[index];
  }, [todayKey, isPremium, dailyAffirmation.id]);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 500);
  }, []);

  if (isLoading) {
    return (
      <View style={[styles.loadingContainer, { paddingTop: insets.top }]}>
        <Text style={styles.loadingText}>Bismillah...</Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: insets.bottom + 100 }}
      showsVerticalScrollIndicator={false}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          tintColor={colors.primary}
        />
      }
    >
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + spacing.lg }]}>
        <Text style={styles.appName}>Noor Daily</Text>
        <Text style={styles.greeting}>{greeting}</Text>
        <Text style={styles.date}>{displayDate}</Text>
      </View>

      <GeometricAccent color={colors.primary} />

      {/* Streak */}
      <StreakCounter />

      {/* Section label */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Today's Affirmation</Text>
      </View>

      {/* Daily Affirmation */}
      <AffirmationCard affirmation={dailyAffirmation} />

      {/* Bonus */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Another Reminder</Text>
      </View>

      <AffirmationCard affirmation={bonusAffirmation} />

      {/* Disclaimer */}
      <View style={styles.disclaimer}>
        <Text style={styles.disclaimerText}>
          This app provides spiritual reminders and encouragement.{'\n'}
          It is not a substitute for professional mental health care.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: typography.size.lg,
    color: colors.textSecondary,
    fontStyle: 'italic',
  },
  header: {
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.base,
  },
  appName: {
    fontSize: typography.size.sm,
    fontWeight: typography.weight.semiBold,
    color: colors.primary,
    letterSpacing: typography.letterSpacing.wider,
    textTransform: 'uppercase',
    marginBottom: spacing.xs,
  },
  greeting: {
    fontSize: typography.size['3xl'],
    fontWeight: typography.weight.bold,
    color: colors.textPrimary,
    letterSpacing: typography.letterSpacing.tight,
  },
  date: {
    fontSize: typography.size.base,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  sectionHeader: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xl,
    paddingBottom: spacing.xs,
  },
  sectionTitle: {
    fontSize: typography.size.sm,
    fontWeight: typography.weight.semiBold,
    color: colors.textTertiary,
    letterSpacing: typography.letterSpacing.wider,
    textTransform: 'uppercase',
  },
  disclaimer: {
    paddingHorizontal: spacing['2xl'],
    paddingVertical: spacing['2xl'],
    alignItems: 'center',
  },
  disclaimerText: {
    fontSize: typography.size.xs,
    color: colors.textTertiary,
    textAlign: 'center',
    lineHeight: typography.size.xs * typography.lineHeight.relaxed,
  },
});
