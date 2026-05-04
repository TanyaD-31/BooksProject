import { StyleSheet } from 'react-native';
import { colors } from './colors';

export const typography = StyleSheet.create({
  // Screen-level headings
  screenTitle: {
    fontSize: 38,
    fontWeight: '800',
    color: colors.primary,
    letterSpacing: -0.5,
  },
  screenSubtitle: {
    fontSize: 16,
    color: colors.textLight,
  },

  // List card heading
  cardTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textDark,
    lineHeight: 21,
  },

  // Section heading inside a detail page
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.textDark,
    lineHeight: 32,
    letterSpacing: -0.3,
  },

  subtitle: {
    fontSize: 15,
    color: colors.textMedium,
  },

  // Body / description text
  body: {
    fontSize: 16,
    color: colors.textMedium,
    lineHeight: 25,
  },

  // Small metadata (year, edition count, result count)
  caption: {
    fontSize: 12,
    color: colors.textLight,
  },
  resultCount: {
    fontSize: 13,
    color: colors.textLight,
  },

  // Chip labels

  chipLabel: {
    fontSize: 12,
    color: colors.primary,
  },

  // Button label
  button: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.white,
  },
});
