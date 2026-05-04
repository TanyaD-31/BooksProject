import React, { useMemo } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { colors, spacing, typography } from '../../../styles';
import { AuthorDetail, AuthorWork } from '../../../interfaces';
import { AuthorAvatar } from './AuthorAvatar';

interface Props {
  authorImage: string | null;
  author: AuthorDetail | null;
  works: Array<AuthorWork>;
  bio: string;
}

const getInitials = (name: string): string => {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};

const formatLifeDates = (birth?: string, death?: string): string | null => {
  if (!birth && !death) return null;
  return [birth, death].filter(Boolean).join(' – ');
};

export const AuthorDetailView = ({
  authorImage,
  author,
  works,
  bio,
}: Props) => {
  const initials = useMemo(
    () => (author?.name ? getInitials(author.name) : ''),
    [author?.name],
  );

  const lifeDates = useMemo(
    () => formatLifeDates(author?.birth_date, author?.death_date),
    [author?.birth_date, author?.death_date],
  );

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.avatarSection}>
        <AuthorAvatar authorImage={authorImage} initials={initials} />
      </View>

      <View style={styles.nameSection}>
        <Text style={[typography.title, styles.authorName]}>
          {author?.name ?? ''}
        </Text>
        {lifeDates ? (
          <Text style={typography.subtitle}>{lifeDates}</Text>
        ) : null}
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>
            {works.length > 0 ? works.length : '—'}
          </Text>
          <Text style={styles.statLabel}>WORKS</Text>
        </View>
      </View>

      {bio ? (
        <View style={styles.section}>
          <Text style={[typography.title, styles.sectionTitle]}>Biography</Text>
          <Text style={typography.body}>{bio}</Text>
        </View>
      ) : null}

      {works.length > 0 ? (
        <View style={styles.section}>
          <Text style={[typography.title, styles.sectionTitle]}>
            Selected works
          </Text>
          {works.map(work => (
            <View key={work.key} style={styles.workItem}>
              <View style={styles.workDot} />
              <Text style={[typography.body, styles.workTitle]}>
                {work.title}
              </Text>
            </View>
          ))}
        </View>
      ) : null}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingBottom: spacing.huge,
  },

  avatarSection: {
    backgroundColor: colors.coverPlaceholder,
    alignItems: 'center',
    paddingTop: spacing.xxl,
    paddingBottom: spacing.lg,
    marginBottom: spacing.xxl,
  },
  nameSection: {
    alignItems: 'center',
    paddingHorizontal: spacing.xxl,
    marginBottom: spacing.xxl,
  },
  authorName: {
    textAlign: 'center',
    marginBottom: spacing.xs,
  },

  statsRow: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: colors.border,
    marginHorizontal: spacing.xxl,
    marginBottom: spacing.xxl,
    paddingVertical: spacing.lg,
  },
  statItem: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'baseline',
    flex: 1,
    gap: spacing.xs,
  },
  statValue: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.textDark,
  },
  statLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: colors.textLight,
    letterSpacing: 0.5,
  },

  section: {
    marginTop: spacing.xxl,
    paddingHorizontal: spacing.xxl,
  },
  sectionTitle: {
    marginBottom: spacing.md,
  },

  workItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  workDot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: colors.primary,
    marginTop: 9,
  },
  workTitle: {
    flex: 1,
  },
});
