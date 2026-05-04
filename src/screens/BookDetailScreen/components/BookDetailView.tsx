import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { Chip, CoverImage } from '../../../components';
import { ChipVariant, CoverSize, ImageResizeMode } from '../../../enums';
import { colors, spacing, typography } from '../../../styles';

interface Props {
  title: string;
  coverId: number | undefined;
  authors: Array<{ key: string; name: string }>;
  description: string;
  subjects: string[];
  firstPublishYear?: number;
  editionCount?: number;
  pageCount?: number;
  onAuthorPress: (authorKey: string) => void;
}

export const BookDetailView = ({
  title,
  coverId,
  authors,
  description,
  subjects,
  firstPublishYear,
  editionCount,
  pageCount,
  onAuthorPress,
}: Props) => {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.coverSection}>
        <CoverImage
          coverId={coverId}
          size={CoverSize.LARGE}
          resizeMode={ImageResizeMode.CONTAIN}
          style={styles.cover}
        />
      </View>

      <View style={styles.body}>
        <Text style={[typography.title, styles.title]}>{title}</Text>

        {authors.length > 0 ? (
          <View style={styles.authorRow}>
            <Text style={typography.subtitle}>by </Text>
            {authors.map((author, authorIndex) => (
              <React.Fragment key={author.key}>
                {authorIndex > 0 ? (
                  <Text style={typography.subtitle}>, </Text>
                ) : null}
                <Pressable onPress={() => onAuthorPress(author.key)}>
                  <Text style={styles.authorLink}>{author.name}</Text>
                </Pressable>
              </React.Fragment>
            ))}
          </View>
        ) : null}

        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{firstPublishYear ?? '—'}</Text>
            <Text style={styles.statLabel}>PUBLISHED</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{pageCount ?? '—'}</Text>
            <Text style={styles.statLabel}>PAGES</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{editionCount ?? '—'}</Text>
            <Text style={styles.statLabel}>EDITIONS</Text>
          </View>
        </View>

        {description ? (
          <View style={styles.section}>
            <Text style={[typography.title, styles.sectionTitle]}>
              About this book
            </Text>
            <Text style={typography.body}>{description}</Text>
          </View>
        ) : null}

        {subjects.length > 0 ? (
          <View style={styles.section}>
            <Text style={[typography.title, styles.sectionTitle]}>
              Subjects
            </Text>
            <View style={styles.chipRow}>
              {subjects.map(subject => (
                <Chip
                  key={subject}
                  label={subject}
                  variant={ChipVariant.OUTLINED}
                />
              ))}
            </View>
          </View>
        ) : null}
      </View>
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

  coverSection: {
    backgroundColor: colors.coverPlaceholder,
    alignItems: 'center',
    paddingVertical: spacing.xxl,
  },
  cover: {
    width: 160,
    height: 220,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 8,
  },

  body: {
    paddingHorizontal: spacing.xxl,
    paddingTop: spacing.xl,
  },

  title: {
    textAlign: 'center',
    marginBottom: spacing.sm,
  },

  authorRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  authorLink: {
    fontSize: 15,
    color: colors.primary,
    fontWeight: '500',
  },

  statsRow: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: colors.border,
    paddingVertical: spacing.lg,
    marginBottom: spacing.xxl,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
    gap: spacing.xs,
  },
  statDivider: {
    width: 1,
    backgroundColor: colors.border,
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
  },
  sectionTitle: {
    marginBottom: spacing.md,
  },

  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
});
