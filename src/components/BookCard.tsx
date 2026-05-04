import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, spacing } from '../styles';
import { CoverSize } from '../enums';
import { CoverImage } from './CoverImage';
import type { BookSearchResult } from '../types';

interface Props {
  book: BookSearchResult;
  onPress: () => void;
  onAuthorPress: (index: number) => void;
}

export const BookCard = ({ book, onPress, onAuthorPress }: Props) => {
  const metaParts = [
    book.first_publish_year ? `pub. ${book.first_publish_year}` : undefined,
    book.edition_count
      ? `${book.edition_count} edition${book.edition_count !== 1 ? 's' : ''}`
      : undefined,
  ].filter(Boolean);

  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
      onPress={onPress}
    >
      <CoverImage
        coverId={book.cover_i}
        size={CoverSize.SMALL}
        style={styles.cover}
      />
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={2}>
          {book.title}
        </Text>
        {book.author_name ? (
          <View style={styles.authorRow}>
            {book.author_name.slice(0, 2).map((name, authorIndex) => (
              <React.Fragment key={name + authorIndex}>
                {authorIndex > 0 ? <Text style={styles.authorSeparator}>, </Text> : null}
                <Pressable onPress={() => onAuthorPress(authorIndex)}>
                  <Text style={styles.author}>{name}</Text>
                </Pressable>
              </React.Fragment>
            ))}
          </View>
        ) : null}
        {metaParts.length > 0 ? (
          <Text style={styles.meta} numberOfLines={1}>
            {metaParts.join(' • ')}
          </Text>
        ) : null}
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 12,
    marginBottom: spacing.md,
    padding: spacing.md,
    gap: spacing.md,
    elevation: 1,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 1 },
  },
  cardPressed: {
    opacity: 0.8,
  },
  cover: {
    width: 56,
    height: 80,
    borderRadius: 4,
    flexShrink: 0,
  },
  info: {
    flex: 1,
    gap: spacing.xs,
  },
  title: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.textDark,
    lineHeight: 23,
  },
  authorRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
  },
  author: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.primary,
  },
  authorSeparator: {
    fontSize: 14,
    color: colors.primary,
  },
  meta: {
    fontSize: 12,
    color: colors.textLight,
  },
});
