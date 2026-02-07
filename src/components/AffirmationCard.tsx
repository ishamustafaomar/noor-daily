import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Share,
} from 'react-native';
import { colors, typography, spacing, borderRadius, shadows } from '../theme';
import { Affirmation } from '../data/affirmations';
import { useApp } from '../context/AppContext';

interface Props {
  affirmation: Affirmation;
  showCategory?: boolean;
}

export default function AffirmationCard({ affirmation, showCategory = true }: Props) {
  const { toggleFavorite, isFavorite } = useApp();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.95)).current;

  const favorited = isFavorite(affirmation.id);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 8,
        tension: 40,
        useNativeDriver: true,
      }),
    ]).start();
  }, [affirmation.id]);

  const handleFavorite = () => {
    toggleFavorite({
      id: affirmation.id,
      type: 'affirmation',
      content: affirmation.text,
      source: affirmation.source,
    });
  };

  const handleShare = async () => {
    try {
      const shareText = affirmation.source
        ? `"${affirmation.text}"\n\n— ${affirmation.source}\n\nShared from Noor Daily`
        : `"${affirmation.text}"\n\nShared from Noor Daily`;
      await Share.share({ message: shareText });
    } catch {}
  };

  return (
    <Animated.View
      style={[
        styles.container,
        { opacity: fadeAnim, transform: [{ scale: scaleAnim }] },
      ]}
    >
      {showCategory && (
        <View style={styles.categoryBadge}>
          <Text style={styles.categoryText}>
            {affirmation.category.charAt(0).toUpperCase() + affirmation.category.slice(1)}
          </Text>
        </View>
      )}

      <Text style={styles.affirmationText}>"{affirmation.text}"</Text>

      {affirmation.source && (
        <Text style={styles.sourceText}>— {affirmation.source}</Text>
      )}

      <View style={styles.actions}>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={handleFavorite}
          activeOpacity={0.7}
        >
          <Text style={styles.actionIcon}>{favorited ? '♥' : '♡'}</Text>
          <Text style={[styles.actionLabel, favorited && styles.actionLabelActive]}>
            {favorited ? 'Saved' : 'Save'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionButton}
          onPress={handleShare}
          activeOpacity={0.7}
        >
          <Text style={styles.actionIcon}>↗</Text>
          <Text style={styles.actionLabel}>Share</Text>
        </TouchableOpacity>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.xl,
    padding: spacing['2xl'],
    marginHorizontal: spacing.base,
    marginVertical: spacing.md,
    ...shadows.md,
  },
  categoryBadge: {
    backgroundColor: colors.surfaceAlt,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
    alignSelf: 'flex-start',
    marginBottom: spacing.lg,
  },
  categoryText: {
    fontSize: typography.size.xs,
    fontWeight: typography.weight.medium,
    color: colors.primary,
    letterSpacing: typography.letterSpacing.wide,
    textTransform: 'uppercase',
  },
  affirmationText: {
    fontSize: typography.size.xl,
    fontWeight: typography.weight.medium,
    color: colors.textPrimary,
    lineHeight: typography.size.xl * typography.lineHeight.relaxed,
    letterSpacing: typography.letterSpacing.tight,
  },
  sourceText: {
    fontSize: typography.size.sm,
    color: colors.textTertiary,
    marginTop: spacing.md,
    fontStyle: 'italic',
  },
  actions: {
    flexDirection: 'row',
    marginTop: spacing.xl,
    paddingTop: spacing.base,
    borderTopWidth: 1,
    borderTopColor: colors.borderLight,
    gap: spacing.lg,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
  },
  actionIcon: {
    fontSize: typography.size.md,
    color: colors.textSecondary,
  },
  actionLabel: {
    fontSize: typography.size.sm,
    color: colors.textSecondary,
    fontWeight: typography.weight.medium,
  },
  actionLabelActive: {
    color: colors.primary,
  },
});
