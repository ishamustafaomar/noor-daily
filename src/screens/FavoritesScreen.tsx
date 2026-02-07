import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Share,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, typography, spacing, borderRadius, shadows } from '../theme';
import { useApp } from '../context/AppContext';
import { FavoriteItem } from '../services/storage';

type FilterType = 'all' | 'affirmation' | 'verse' | 'dua';

const filterLabels: Record<FilterType, string> = {
  all: 'All',
  affirmation: 'Affirmations',
  verse: 'Verses',
  dua: "Du'as",
};

export default function FavoritesScreen() {
  const insets = useSafeAreaInsets();
  const { favorites, toggleFavorite } = useApp();
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');

  const filteredFavorites = useMemo(() => {
    if (activeFilter === 'all') return favorites;
    return favorites.filter((f) => f.type === activeFilter);
  }, [favorites, activeFilter]);

  const handleShare = async (item: FavoriteItem) => {
    try {
      let message = `"${item.content}"`;
      if (item.arabic) message = `${item.arabic}\n\n${message}`;
      if (item.source) message += `\n\n— ${item.source}`;
      message += '\n\nShared from Noor Daily';
      await Share.share({ message });
    } catch {}
  };

  const handleRemove = (item: FavoriteItem) => {
    toggleFavorite({
      id: item.id,
      type: item.type,
      content: item.content,
      arabic: item.arabic,
      source: item.source,
    });
  };

  const renderItem = ({ item }: { item: FavoriteItem }) => (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <View style={styles.typeBadge}>
          <Text style={styles.typeBadgeText}>
            {item.type === 'dua' ? "Du'a" : item.type.charAt(0).toUpperCase() + item.type.slice(1)}
          </Text>
        </View>
      </View>

      {item.arabic && (
        <Text style={styles.arabicText}>{item.arabic}</Text>
      )}

      <Text style={styles.contentText}>"{item.content}"</Text>

      {item.source && (
        <Text style={styles.sourceText}>— {item.source}</Text>
      )}

      <View style={styles.cardActions}>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => handleShare(item)}
          activeOpacity={0.7}
        >
          <Text style={styles.actionIcon}>↗</Text>
          <Text style={styles.actionLabel}>Share</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => handleRemove(item)}
          activeOpacity={0.7}
        >
          <Text style={[styles.actionIcon, styles.removeIcon]}>✕</Text>
          <Text style={[styles.actionLabel, styles.removeLabel]}>Remove</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyIcon}>♡</Text>
      <Text style={styles.emptyTitle}>No saved items yet</Text>
      <Text style={styles.emptySubtitle}>
        Tap the heart icon on any affirmation, verse,{'\n'}or du'a to save it here.
      </Text>
    </View>
  );

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Favorites</Text>
        <Text style={styles.headerSubtitle}>
          {favorites.length} saved {favorites.length === 1 ? 'item' : 'items'}
        </Text>
      </View>

      {/* Filter Tabs */}
      {favorites.length > 0 && (
        <View style={styles.filterContainer}>
          {(Object.keys(filterLabels) as FilterType[]).map((filter) => (
            <TouchableOpacity
              key={filter}
              style={[
                styles.filterTab,
                activeFilter === filter && styles.filterTabActive,
              ]}
              onPress={() => setActiveFilter(filter)}
              activeOpacity={0.7}
            >
              <Text
                style={[
                  styles.filterText,
                  activeFilter === filter && styles.filterTextActive,
                ]}
              >
                {filterLabels[filter]}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      )}

      {/* List */}
      <FlatList
        data={filteredFavorites}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={renderEmpty}
        contentContainerStyle={[
          styles.listContent,
          { paddingBottom: insets.bottom + 100 },
        ]}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.lg,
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
  filterContainer: {
    flexDirection: 'row',
    paddingHorizontal: spacing.base,
    paddingBottom: spacing.base,
    gap: spacing.sm,
  },
  filterTab: {
    paddingHorizontal: spacing.base,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    backgroundColor: colors.surfaceAlt,
  },
  filterTabActive: {
    backgroundColor: colors.primary,
  },
  filterText: {
    fontSize: typography.size.sm,
    fontWeight: typography.weight.medium,
    color: colors.textSecondary,
  },
  filterTextActive: {
    color: colors.textOnPrimary,
  },
  listContent: {
    paddingHorizontal: spacing.base,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.xl,
    marginBottom: spacing.md,
    ...shadows.sm,
  },
  cardHeader: {
    marginBottom: spacing.md,
  },
  typeBadge: {
    backgroundColor: colors.surfaceAlt,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
    alignSelf: 'flex-start',
  },
  typeBadgeText: {
    fontSize: typography.size.xs,
    fontWeight: typography.weight.medium,
    color: colors.primary,
    textTransform: 'uppercase',
    letterSpacing: typography.letterSpacing.wide,
  },
  arabicText: {
    fontSize: typography.size.xl,
    color: colors.textPrimary,
    textAlign: 'center',
    lineHeight: typography.size.xl * typography.lineHeight.loose,
    writingDirection: 'rtl',
    marginBottom: spacing.md,
  },
  contentText: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.medium,
    color: colors.textPrimary,
    lineHeight: typography.size.md * typography.lineHeight.relaxed,
  },
  sourceText: {
    fontSize: typography.size.sm,
    color: colors.textTertiary,
    marginTop: spacing.sm,
    fontStyle: 'italic',
  },
  cardActions: {
    flexDirection: 'row',
    marginTop: spacing.base,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.borderLight,
    gap: spacing.lg,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingVertical: spacing.xs,
  },
  actionIcon: {
    fontSize: typography.size.base,
    color: colors.textSecondary,
  },
  actionLabel: {
    fontSize: typography.size.sm,
    color: colors.textSecondary,
    fontWeight: typography.weight.medium,
  },
  removeIcon: {
    color: colors.error,
  },
  removeLabel: {
    color: colors.error,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing['5xl'],
    paddingHorizontal: spacing['2xl'],
  },
  emptyIcon: {
    fontSize: 48,
    color: colors.borderLight,
    marginBottom: spacing.lg,
  },
  emptyTitle: {
    fontSize: typography.size.lg,
    fontWeight: typography.weight.semiBold,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  emptySubtitle: {
    fontSize: typography.size.base,
    color: colors.textTertiary,
    textAlign: 'center',
    lineHeight: typography.size.base * typography.lineHeight.relaxed,
  },
});
