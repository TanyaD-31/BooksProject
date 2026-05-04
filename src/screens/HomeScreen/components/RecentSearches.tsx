import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Chip } from '../../../components';
import { ChipVariant } from '../../../enums';
import { colors, spacing } from '../../../styles';

interface Props {
  searchHistory: string[];
  onHistoryPress: (value: string) => void;
  onHistoryRemovePress: (value: string) => void;
}

const RECENT_SEARCH_DISPLAY_LIMIT = 3;

export const RecentSearches = ({
  searchHistory,
  onHistoryPress,
  onHistoryRemovePress,
}: Props) => {
  if (searchHistory.length === 0) return null;

  return (
    <View style={styles.recentRow}>
      <Text style={styles.recentLabel}>Recent</Text>
      {searchHistory.slice(0, RECENT_SEARCH_DISPLAY_LIMIT).map(query => (
        <Chip
          key={query}
          label={query}
          variant={ChipVariant.FILLED}
          onPress={() => onHistoryPress(query)}
          onClosePress={() => onHistoryRemovePress(query)}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  recentRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  recentLabel: {
    fontSize: 13,
    color: colors.textMedium,
    fontWeight: '500',
  },
});
