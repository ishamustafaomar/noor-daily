/**
 * Noor Daily Design System
 * Soft, calming Islamic-inspired palette with clean typography
 */

export const colors = {
  // Primary palette - warm neutrals & sage
  primary: '#5B7553',        // Muted sage green
  primaryLight: '#7A9970',   // Lighter sage
  primaryDark: '#3E5237',    // Dark sage

  // Background tones
  background: '#FAF7F2',     // Warm cream
  surface: '#FFFFFF',        // Clean white cards
  surfaceAlt: '#F3EDE4',    // Warm beige surface
  surfaceMuted: '#EDE7DC',   // Deeper beige

  // Text
  textPrimary: '#2C2C2C',   // Near-black
  textSecondary: '#6B6B6B', // Muted gray
  textTertiary: '#9B9B9B',  // Light gray
  textOnPrimary: '#FFFFFF', // White text on primary

  // Accent
  accent: '#C4A77D',        // Warm gold
  accentLight: '#DFC9A3',   // Light gold
  accentMuted: '#B89B6A',   // Deeper gold

  // Semantic
  success: '#6B9E6B',       // Gentle green
  warning: '#D4A847',       // Soft amber
  error: '#C27C7C',         // Soft red
  info: '#7B9DB7',          // Soft blue

  // Borders & dividers
  border: '#E8E2D9',        // Warm border
  borderLight: '#F0EBE3',   // Very light border
  divider: '#EDE7DC',       // Divider color

  // Overlay
  overlay: 'rgba(44, 44, 44, 0.5)',
  overlayLight: 'rgba(44, 44, 44, 0.15)',

  // Premium
  premiumGold: '#C4A77D',
  premiumGoldLight: '#F5EFE5',
};

export const typography = {
  // Font families (system fonts, clean and readable)
  fontFamily: {
    regular: 'System',
    medium: 'System',
    semiBold: 'System',
    bold: 'System',
  },

  // Font sizes
  size: {
    xs: 11,
    sm: 13,
    base: 15,
    md: 17,
    lg: 20,
    xl: 24,
    '2xl': 28,
    '3xl': 34,
    '4xl': 40,
  },

  // Line heights
  lineHeight: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.7,
    loose: 2.0,
  },

  // Font weights
  weight: {
    regular: '400' as const,
    medium: '500' as const,
    semiBold: '600' as const,
    bold: '700' as const,
  },

  // Letter spacing
  letterSpacing: {
    tight: -0.5,
    normal: 0,
    wide: 0.5,
    wider: 1,
    widest: 2,
  },
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  base: 16,
  lg: 20,
  xl: 24,
  '2xl': 32,
  '3xl': 40,
  '4xl': 48,
  '5xl': 64,
};

export const borderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  '2xl': 24,
  full: 999,
};

export const shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 5,
  },
};

const theme = {
  colors,
  typography,
  spacing,
  borderRadius,
  shadows,
};

export default theme;
