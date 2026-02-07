import React from 'react';
import { View, StyleSheet } from 'react-native';
import { colors, spacing } from '../theme';

/**
 * Subtle Islamic geometric accent pattern
 * Uses simple geometric shapes to evoke Islamic art without images
 */
interface Props {
  style?: object;
  color?: string;
}

export default function GeometricAccent({ style, color = colors.borderLight }: Props) {
  return (
    <View style={[styles.container, style]}>
      <View style={styles.row}>
        {[0, 1, 2, 3, 4].map((i) => (
          <View key={i} style={styles.diamondWrapper}>
            <View
              style={[
                styles.diamond,
                { backgroundColor: color, opacity: i === 2 ? 0.6 : 0.3 },
              ]}
            />
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: spacing.md,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  diamondWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  diamond: {
    width: 6,
    height: 6,
    transform: [{ rotate: '45deg' }],
    borderRadius: 1,
  },
});
