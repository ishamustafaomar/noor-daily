import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, typography, spacing, borderRadius, shadows } from '../theme';
import { useApp } from '../context/AppContext';
import {
  categoryLabels,
  getAffirmationsByCategory,
  getCategories,
} from '../data/affirmations';
import AffirmationCard from '../components/AffirmationCard';

// Collection theme colors for visual variety
const collectionColors: Record<string, { bg: string; accent: string }> = {
  tawakkul: { bg: '#EEF2EB', accent: '#5B7553' },
  sabr: { bg: '#EDE7DC', accent: '#8B7355' },
  shukr: { bg: '#F5EFE5', accent: '#C4A77D' },
  taqwa: { bg: '#E8EDE8', accent: '#4A6741' },
  mercy: { bg: '#F0E8E8', accent: '#9B7070' },
  strength: { bg: '#E8ECF0', accent: '#5A6E82' },
  provision: { bg: '#F5F0E5', accent: '#8B7D55' },
  prayer: { bg: '#EBF0EE', accent: '#5B7553' },
  gratitude: { bg: '#F5EFE5', accent: '#C4A77D' },
  anxiety: { bg: '#E8F0EE', accent: '#5B8B7A' },
  hardship: { bg: '#EDE7DC', accent: '#8B7355' },
  hope: { bg: '#F0EBE3', accent: '#7A9970' },
};

interface CollectionViewProps {
  category: string;
  onBack: () => void;
}

function CollectionView({ category, onBack }: CollectionViewProps) {
  const insets = useSafeAreaInsets();
  const { isPremium } = useApp();
  const allAffirmations = getAffirmationsByCategory(category);
  const displayAffirmations = isPremium
    ? allAffirmations
    : allAffirmations.filter((a) => !a.isPremium);

  const premiumCount = allAffirmations.filter((a) => a.isPremium).length;

  return (
    <View style={styles.container}>
      <View style={[styles.collectionHeader, { paddingTop: insets.top + spacing.md }]}>
        <TouchableOpacity onPress={onBack} activeOpacity={0.7}>
          <Text style={styles.backButton}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.collectionTitle}>
          {categoryLabels[category] || category}
        </Text>
        <Text style={styles.collectionCount}>
          {displayAffirmations.length} affirmations
          {!isPremium && premiumCount > 0 && ` (+${premiumCount} premium)`}
        </Text>
      </View>

      <FlatList
        data={displayAffirmations}
        renderItem={({ item }) => (
          <AffirmationCard affirmation={item} showCategory={false} />
        )}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: insets.bottom + 100 }}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

export default function CollectionsScreen() {
  const insets = useSafeAreaInsets();
  const { isPremium } = useApp();
  const [selectedCategory, setSelectedCategory] = React.useState<string | null>(null);
  const categories = getCategories();

  if (selectedCategory) {
    return (
      <CollectionView
        category={selectedCategory}
        onBack={() => setSelectedCategory(null)}
      />
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: insets.bottom + 100 }}
      showsVerticalScrollIndicator={false}
    >
      <View style={[styles.header, { paddingTop: insets.top + spacing.lg }]}>
        <Text style={styles.headerTitle}>Collections</Text>
        <Text style={styles.headerSubtitle}>
          Browse themed affirmations
        </Text>
      </View>

      {/* Premium banner */}
      {!isPremium && (
        <View style={styles.premiumBanner}>
          <Text style={styles.premiumIcon}>✦</Text>
          <View style={styles.premiumTextContainer}>
            <Text style={styles.premiumTitle}>Unlock All Collections</Text>
            <Text style={styles.premiumSubtitle}>
              Get access to the full library with premium
            </Text>
          </View>
        </View>
      )}

      {/* Collection Grid */}
      <View style={styles.grid}>
        {categories.map((category) => {
          const colorScheme = collectionColors[category] || {
            bg: colors.surfaceAlt,
            accent: colors.primary,
          };
          const count = getAffirmationsByCategory(category).length;
          const freeCount = getAffirmationsByCategory(category).filter(
            (a) => !a.isPremium
          ).length;

          return (
            <TouchableOpacity
              key={category}
              style={[styles.collectionCard, { backgroundColor: colorScheme.bg }]}
              onPress={() => setSelectedCategory(category)}
              activeOpacity={0.7}
            >
              <Text style={[styles.collectionIcon, { color: colorScheme.accent }]}>
                {getCategoryIcon(category)}
              </Text>
              <Text style={[styles.collectionName, { color: colorScheme.accent }]}>
                {categoryLabels[category] || category}
              </Text>
              <Text style={styles.collectionItemCount}>
                {isPremium ? count : freeCount} affirmations
              </Text>
              {!isPremium && count > freeCount && (
                <View style={styles.premiumBadge}>
                  <Text style={styles.premiumBadgeText}>
                    +{count - freeCount} premium
                  </Text>
                </View>
              )}
            </TouchableOpacity>
          );
        })}
      </View>
    </ScrollView>
  );
}

function getCategoryIcon(category: string): string {
  const icons: Record<string, string> = {
    tawakkul: '🤲',
    sabr: '🌿',
    shukr: '✦',
    taqwa: '🕌',
    mercy: '💚',
    strength: '⛰',
    provision: '🌾',
    prayer: '📿',
    gratitude: '☀',
    anxiety: '🕊',
    hardship: '🌧',
    hope: '🌅',
  };
  return icons[category] || '✦';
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
  premiumBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.premiumGoldLight,
    marginHorizontal: spacing.base,
    borderRadius: borderRadius.lg,
    padding: spacing.base,
    marginBottom: spacing.lg,
    gap: spacing.md,
  },
  premiumIcon: {
    fontSize: typography.size.xl,
    color: colors.premiumGold,
  },
  premiumTextContainer: {
    flex: 1,
  },
  premiumTitle: {
    fontSize: typography.size.base,
    fontWeight: typography.weight.semiBold,
    color: colors.accentMuted,
  },
  premiumSubtitle: {
    fontSize: typography.size.sm,
    color: colors.textSecondary,
    marginTop: 2,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: spacing.md,
    gap: spacing.md,
  },
  collectionCard: {
    width: '47%',
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    minHeight: 140,
    justifyContent: 'flex-end',
    ...shadows.sm,
  },
  collectionIcon: {
    fontSize: typography.size['2xl'],
    marginBottom: spacing.sm,
  },
  collectionName: {
    fontSize: typography.size.base,
    fontWeight: typography.weight.semiBold,
  },
  collectionItemCount: {
    fontSize: typography.size.xs,
    color: colors.textTertiary,
    marginTop: 2,
  },
  premiumBadge: {
    marginTop: spacing.xs,
  },
  premiumBadgeText: {
    fontSize: typography.size.xs,
    color: colors.premiumGold,
    fontWeight: typography.weight.medium,
  },
  // Collection View styles
  collectionHeader: {
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.base,
  },
  backButton: {
    fontSize: typography.size.base,
    color: colors.primary,
    fontWeight: typography.weight.medium,
    marginBottom: spacing.md,
  },
  collectionTitle: {
    fontSize: typography.size['2xl'],
    fontWeight: typography.weight.bold,
    color: colors.textPrimary,
  },
  collectionCount: {
    fontSize: typography.size.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
});
