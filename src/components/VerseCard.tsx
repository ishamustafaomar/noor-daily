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
import { Verse } from '../data/verses';
import { useApp } from '../context/AppContext';

interface Props {
  verse: Verse;
}

export default function VerseCard({ verse }: Props) {
  const { toggleFavorite, isFavorite } = useApp();
  const fadeAnim = useRef(new Animated.Value(0)).current;

  const favorited = isFavorite(verse.id);

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, [verse.id]);

  const handleFavorite = () => {
    toggleFavorite({
      id: verse.id,
      type: 'verse',
      content: verse.translation,
      arabic: verse.arabic,
      source: verse.reference,
    });
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: `${verse.arabic}\n\n"${verse.translation}"\n\n— ${verse.reference}\n\n${verse.reflection}\n\nShared from Noor Daily`,
      });
    } catch {}
  };

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      {/* Arabic Text */}
      <View style={styles.arabicContainer}>
        <Text style={styles.arabicText}>{verse.arabic}</Text>
      </View>

      {/* Decorative divider */}
      <View style={styles.divider}>
        <View style={styles.dividerLine} />
        <Text style={styles.dividerDot}>✦</Text>
        <View style={styles.dividerLine} />
      </View>

      {/* Translation */}
      <Text style={styles.translationText}>"{verse.translation}"</Text>

      {/* Reference */}
      <Text style={styles.referenceText}>{verse.reference}</Text>

      {/* Reflection */}
      <View style={styles.reflectionContainer}>
        <Text style={styles.reflectionLabel}>Reflection</Text>
        <Text style={styles.reflectionText}>{verse.reflection}</Text>
      </View>

      {/* Actions */}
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
  arabicContainer: {
    paddingVertical: spacing.lg,
    alignItems: 'center',
  },
  arabicText: {
    fontSize: typography.size['2xl'],
    color: colors.textPrimary,
    textAlign: 'center',
    lineHeight: typography.size['2xl'] * typography.lineHeight.loose,
    writingDirection: 'rtl',
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: spacing.base,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: colors.borderLight,
  },
  dividerDot: {
    marginHorizontal: spacing.md,
    color: colors.accent,
    fontSize: typography.size.sm,
  },
  translationText: {
    fontSize: typography.size.lg,
    fontWeight: typography.weight.medium,
    color: colors.textPrimary,
    lineHeight: typography.size.lg * typography.lineHeight.relaxed,
    textAlign: 'center',
  },
  referenceText: {
    fontSize: typography.size.sm,
    color: colors.primary,
    textAlign: 'center',
    marginTop: spacing.sm,
    fontWeight: typography.weight.medium,
  },
  reflectionContainer: {
    backgroundColor: colors.surfaceAlt,
    borderRadius: borderRadius.md,
    padding: spacing.base,
    marginTop: spacing.lg,
  },
  reflectionLabel: {
    fontSize: typography.size.xs,
    fontWeight: typography.weight.semiBold,
    color: colors.primary,
    letterSpacing: typography.letterSpacing.wider,
    textTransform: 'uppercase',
    marginBottom: spacing.xs,
  },
  reflectionText: {
    fontSize: typography.size.base,
    color: colors.textSecondary,
    lineHeight: typography.size.base * typography.lineHeight.relaxed,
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
