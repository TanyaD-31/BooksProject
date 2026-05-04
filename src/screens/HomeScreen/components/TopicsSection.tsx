import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { colors, spacing, typography } from '../../../styles';
import { TOPICS } from '../../../constants/topics';

interface Props {
  onTopicPress: (topic: string) => void;
}

export const TopicsSection = ({ onTopicPress }: Props) => {
  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <View>
          <Text style={typography.title}>Browse by topic</Text>
          <Text style={styles.sectionSubtitle}>Pick a category to explore</Text>
        </View>
      </View>

      <View style={styles.grid}>
        {TOPICS.map(topic => (
          <TouchableOpacity
            key={topic}
            style={styles.card}
            onPress={() => onTopicPress(topic)}
            activeOpacity={0.7}
          >
            <View style={styles.cardAccent} />
            <Text style={styles.cardLabel}>{topic}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  section: {
    marginTop: spacing.xxxl,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.lg,
  },
  sectionSubtitle: {
    fontSize: 13,
    color: colors.textLight,
    marginTop: 2,
  },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  card: {
    width: '47%',
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 1 },
    elevation: 1,
  },
  cardAccent: {
    width: 24,
    height: 3,
    backgroundColor: colors.primary,
    borderRadius: 2,
    marginBottom: spacing.sm,
  },
  cardLabel: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textDark,
    marginBottom: 2,
  },
});
