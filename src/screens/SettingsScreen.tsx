import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Switch,
  TouchableOpacity,
  Alert,
  Platform,
  Linking,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, typography, spacing, borderRadius, shadows } from '../theme';
import { useApp } from '../context/AppContext';
import { requestPermissions } from '../services/notifications';

export default function SettingsScreen() {
  const insets = useSafeAreaInsets();
  const { notificationSettings, updateNotificationSettings, streak, isPremium } = useApp();

  const handleToggleNotifications = useCallback(async (enabled: boolean) => {
    if (enabled) {
      const granted = await requestPermissions();
      if (!granted) {
        Alert.alert(
          'Notifications Permission',
          'Please enable notifications in your device settings to receive daily reminders.',
          [
            { text: 'Cancel', style: 'cancel' },
            {
              text: 'Open Settings',
              onPress: () => {
                if (Platform.OS === 'ios') {
                  Linking.openURL('app-settings:');
                }
              },
            },
          ]
        );
        return;
      }
    }
    await updateNotificationSettings({ ...notificationSettings, enabled });
  }, [notificationSettings, updateNotificationSettings]);

  const handleToggleMorning = useCallback(async (morningEnabled: boolean) => {
    await updateNotificationSettings({ ...notificationSettings, morningEnabled });
  }, [notificationSettings, updateNotificationSettings]);

  const handleToggleEvening = useCallback(async (eveningEnabled: boolean) => {
    await updateNotificationSettings({ ...notificationSettings, eveningEnabled });
  }, [notificationSettings, updateNotificationSettings]);

  const handleToggleCustom = useCallback(async (customEnabled: boolean) => {
    await updateNotificationSettings({ ...notificationSettings, customEnabled });
  }, [notificationSettings, updateNotificationSettings]);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: insets.bottom + 100 }}
      showsVerticalScrollIndicator={false}
    >
      <View style={[styles.header, { paddingTop: insets.top + spacing.lg }]}>
        <Text style={styles.headerTitle}>Settings</Text>
      </View>

      {/* Stats Summary */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>YOUR JOURNEY</Text>
        <View style={styles.statsCard}>
          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Current Streak</Text>
            <Text style={styles.statValue}>{streak.currentStreak} days</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Longest Streak</Text>
            <Text style={styles.statValue}>{streak.longestStreak} days</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Total Reflections</Text>
            <Text style={styles.statValue}>{streak.totalCheckIns}</Text>
          </View>
        </View>
      </View>

      {/* Notifications */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>REMINDERS</Text>
        <View style={styles.card}>
          <View style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingLabel}>Daily Reminders</Text>
              <Text style={styles.settingDescription}>
                Receive gentle reminders to reflect
              </Text>
            </View>
            <Switch
              value={notificationSettings.enabled}
              onValueChange={handleToggleNotifications}
              trackColor={{ false: colors.surfaceMuted, true: colors.primaryLight }}
              thumbColor={notificationSettings.enabled ? colors.primary : colors.textTertiary}
            />
          </View>

          {notificationSettings.enabled && (
            <>
              <View style={styles.divider} />
              <View style={styles.settingRow}>
                <View style={styles.settingInfo}>
                  <Text style={styles.settingLabel}>Morning</Text>
                  <Text style={styles.settingDescription}>
                    {notificationSettings.morningTime}
                  </Text>
                </View>
                <Switch
                  value={notificationSettings.morningEnabled}
                  onValueChange={handleToggleMorning}
                  trackColor={{ false: colors.surfaceMuted, true: colors.primaryLight }}
                  thumbColor={notificationSettings.morningEnabled ? colors.primary : colors.textTertiary}
                />
              </View>

              <View style={styles.divider} />
              <View style={styles.settingRow}>
                <View style={styles.settingInfo}>
                  <Text style={styles.settingLabel}>Evening</Text>
                  <Text style={styles.settingDescription}>
                    {notificationSettings.eveningTime}
                  </Text>
                </View>
                <Switch
                  value={notificationSettings.eveningEnabled}
                  onValueChange={handleToggleEvening}
                  trackColor={{ false: colors.surfaceMuted, true: colors.primaryLight }}
                  thumbColor={notificationSettings.eveningEnabled ? colors.primary : colors.textTertiary}
                />
              </View>

              <View style={styles.divider} />
              <View style={styles.settingRow}>
                <View style={styles.settingInfo}>
                  <Text style={styles.settingLabel}>Custom Time</Text>
                  <Text style={styles.settingDescription}>
                    {notificationSettings.customTime}
                  </Text>
                </View>
                <Switch
                  value={notificationSettings.customEnabled}
                  onValueChange={handleToggleCustom}
                  trackColor={{ false: colors.surfaceMuted, true: colors.primaryLight }}
                  thumbColor={notificationSettings.customEnabled ? colors.primary : colors.textTertiary}
                />
              </View>
            </>
          )}
        </View>
      </View>

      {/* Premium Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>PREMIUM</Text>
        <TouchableOpacity style={styles.premiumCard} activeOpacity={0.8}>
          <Text style={styles.premiumCardIcon}>✦</Text>
          <Text style={styles.premiumCardTitle}>
            {isPremium ? 'You\'re a Premium Member' : 'Noor Daily Premium'}
          </Text>
          <Text style={styles.premiumCardDescription}>
            {isPremium
              ? 'Thank you for supporting Noor Daily. You have access to all features.'
              : 'Unlock the full affirmation library, themed collections, and unlimited favorites.'}
          </Text>
          {!isPremium && (
            <View style={styles.premiumFeatures}>
              <Text style={styles.premiumFeature}>• Full affirmation library</Text>
              <Text style={styles.premiumFeature}>• Themed collections (Anxiety, Gratitude, Trust in Allah, etc.)</Text>
              <Text style={styles.premiumFeature}>• Unlimited favorites</Text>
            </View>
          )}
          {!isPremium && (
            <View style={styles.premiumButton}>
              <Text style={styles.premiumButtonText}>Coming Soon</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      {/* About */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>ABOUT</Text>
        <View style={styles.card}>
          <View style={styles.aboutRow}>
            <Text style={styles.aboutLabel}>App</Text>
            <Text style={styles.aboutValue}>Noor Daily</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.aboutRow}>
            <Text style={styles.aboutLabel}>Version</Text>
            <Text style={styles.aboutValue}>1.0.0</Text>
          </View>
        </View>
      </View>

      {/* Disclaimer */}
      <View style={styles.disclaimerSection}>
        <Text style={styles.disclaimerTitle}>Disclaimer</Text>
        <Text style={styles.disclaimerText}>
          This app provides spiritual reminders and encouragement rooted in the Qur'an and authentic hadith. It is not a substitute for professional mental health care. If you are experiencing mental health difficulties, please seek help from a qualified professional.
        </Text>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Made with sincerity for the ummah
        </Text>
        <Text style={styles.footerBismillah}>بسم الله الرحمن الرحيم</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.xl,
  },
  headerTitle: {
    fontSize: typography.size['2xl'],
    fontWeight: typography.weight.bold,
    color: colors.textPrimary,
    letterSpacing: typography.letterSpacing.tight,
  },
  section: {
    paddingHorizontal: spacing.base,
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    fontSize: typography.size.xs,
    fontWeight: typography.weight.semiBold,
    color: colors.textTertiary,
    letterSpacing: typography.letterSpacing.widest,
    marginBottom: spacing.sm,
    paddingHorizontal: spacing.sm,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    ...shadows.sm,
  },
  statsCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.base,
    ...shadows.sm,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.sm,
  },
  statLabel: {
    fontSize: typography.size.base,
    color: colors.textSecondary,
  },
  statValue: {
    fontSize: typography.size.base,
    fontWeight: typography.weight.semiBold,
    color: colors.textPrimary,
  },
  divider: {
    height: 1,
    backgroundColor: colors.borderLight,
    marginHorizontal: spacing.sm,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.base,
    paddingHorizontal: spacing.base,
  },
  settingInfo: {
    flex: 1,
    marginRight: spacing.base,
  },
  settingLabel: {
    fontSize: typography.size.base,
    fontWeight: typography.weight.medium,
    color: colors.textPrimary,
  },
  settingDescription: {
    fontSize: typography.size.sm,
    color: colors.textTertiary,
    marginTop: 2,
  },
  premiumCard: {
    backgroundColor: colors.premiumGoldLight,
    borderRadius: borderRadius.lg,
    padding: spacing.xl,
    borderWidth: 1,
    borderColor: colors.accentLight,
  },
  premiumCardIcon: {
    fontSize: typography.size['2xl'],
    color: colors.premiumGold,
    marginBottom: spacing.sm,
  },
  premiumCardTitle: {
    fontSize: typography.size.lg,
    fontWeight: typography.weight.bold,
    color: colors.accentMuted,
    marginBottom: spacing.sm,
  },
  premiumCardDescription: {
    fontSize: typography.size.base,
    color: colors.textSecondary,
    lineHeight: typography.size.base * typography.lineHeight.relaxed,
  },
  premiumFeatures: {
    marginTop: spacing.base,
    gap: spacing.xs,
  },
  premiumFeature: {
    fontSize: typography.size.sm,
    color: colors.textSecondary,
    lineHeight: typography.size.sm * typography.lineHeight.relaxed,
  },
  premiumButton: {
    backgroundColor: colors.premiumGold,
    borderRadius: borderRadius.full,
    paddingVertical: spacing.md,
    alignItems: 'center',
    marginTop: spacing.lg,
  },
  premiumButtonText: {
    fontSize: typography.size.base,
    fontWeight: typography.weight.semiBold,
    color: colors.textOnPrimary,
  },
  aboutRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.base,
    paddingHorizontal: spacing.base,
  },
  aboutLabel: {
    fontSize: typography.size.base,
    color: colors.textSecondary,
  },
  aboutValue: {
    fontSize: typography.size.base,
    fontWeight: typography.weight.medium,
    color: colors.textPrimary,
  },
  disclaimerSection: {
    paddingHorizontal: spacing.xl,
    marginBottom: spacing.xl,
  },
  disclaimerTitle: {
    fontSize: typography.size.sm,
    fontWeight: typography.weight.semiBold,
    color: colors.textTertiary,
    marginBottom: spacing.sm,
  },
  disclaimerText: {
    fontSize: typography.size.sm,
    color: colors.textTertiary,
    lineHeight: typography.size.sm * typography.lineHeight.relaxed,
  },
  footer: {
    alignItems: 'center',
    paddingVertical: spacing['2xl'],
    paddingHorizontal: spacing.xl,
  },
  footerText: {
    fontSize: typography.size.sm,
    color: colors.textTertiary,
    fontStyle: 'italic',
  },
  footerBismillah: {
    fontSize: typography.size.lg,
    color: colors.textTertiary,
    marginTop: spacing.sm,
  },
});
