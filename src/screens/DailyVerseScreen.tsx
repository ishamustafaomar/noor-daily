import React, { useMemo, useState } from 'react';
import {
  View,
  ScrollView,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, typography, spacing, borderRadius } from '../theme';
import { verses } from '../data/verses';
import { duas } from '../data/duas';
import { getDailyIndex, getTodayKey } from '../utils/dateUtils';
import VerseCard from '../components/VerseCard';
import DuaCard from '../components/DuaCard';
import GeometricAccent from '../components/GeometricAccent';

type Tab = 'verse' | 'dua';

export default function DailyVerseScreen() {
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState<Tab>('verse');

  const todayKey = getTodayKey();

  const dailyVerse = useMemo(() => {
    const index = getDailyIndex(verses.length);
    return verses[index];
  }, [todayKey]);

  const dailyDua = useMemo(() => {
    const index = getDailyIndex(duas.length);
    return duas[index];
  }, [todayKey]);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: insets.bottom + 100 }}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + spacing.lg }]}>
        <Text style={styles.headerTitle}>Daily Wisdom</Text>
        <Text style={styles.headerSubtitle}>
          A verse and du'a for your day
        </Text>
      </View>

      {/* Tab Switcher */}
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'verse' && styles.tabActive]}
          onPress={() => setActiveTab('verse')}
          activeOpacity={0.7}
        >
          <Text style={[styles.tabText, activeTab === 'verse' && styles.tabTextActive]}>
            Qur'anic Verse
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'dua' && styles.tabActive]}
          onPress={() => setActiveTab('dua')}
          activeOpacity={0.7}
        >
          <Text style={[styles.tabText, activeTab === 'dua' && styles.tabTextActive]}>
            Du'a
          </Text>
        </TouchableOpacity>
      </View>

      <GeometricAccent color={colors.accent} />

      {/* Content */}
      {activeTab === 'verse' ? (
        <VerseCard verse={dailyVerse} />
      ) : (
        <DuaCard dua={dailyDua} />
      )}

      {/* Additional wisdom note */}
      <View style={styles.wisdomNote}>
        <Text style={styles.wisdomNoteText}>
          New content every day. Save your favorites to revisit them anytime.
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
  header: {
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.base,
  },
  headerTitle: {
    fontSize: typography.size['2xl'],
    fontWeight: typography.weight.bold,
    color: colors.textPrimary,
    letterSpacing: typography.letterSpacing.tight,
  },
  headerSubtitle: {
    fontSize: typography.size.base,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  tabContainer: {
    flexDirection: 'row',
    marginHorizontal: spacing.base,
    backgroundColor: colors.surfaceAlt,
    borderRadius: borderRadius.full,
    padding: spacing.xs,
  },
  tab: {
    flex: 1,
    paddingVertical: spacing.md,
    alignItems: 'center',
    borderRadius: borderRadius.full,
  },
  tabActive: {
    backgroundColor: colors.surface,
  },
  tabText: {
    fontSize: typography.size.base,
    fontWeight: typography.weight.medium,
    color: colors.textTertiary,
  },
  tabTextActive: {
    color: colors.primary,
    fontWeight: typography.weight.semiBold,
  },
  wisdomNote: {
    paddingHorizontal: spacing['2xl'],
    paddingVertical: spacing.xl,
    alignItems: 'center',
  },
  wisdomNoteText: {
    fontSize: typography.size.sm,
    color: colors.textTertiary,
    textAlign: 'center',
    fontStyle: 'italic',
  },
});
