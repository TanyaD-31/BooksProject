import React, { useEffect, useRef } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';

import { colors, spacing } from '../../../styles';
import { BookCard, Pagination } from '../../../components';
import { BookSearchResult } from '../../../interfaces';

interface Props {
  query: string;
  results: Array<BookSearchResult>;
  page: number;
  totalPages: number;
  totalResults: number;
  onCardPress: (book: BookSearchResult) => void;
  onAuthorPress: (book: BookSearchResult, index: number) => void;
  onPageChange: (page: number) => void;
}

export const BookListView = ({
  query,
  results,
  page,
  totalPages,
  totalResults,
  onCardPress,
  onAuthorPress,
  onPageChange,
}: Props) => {
  const listRef = useRef<FlatList>(null);

  useEffect(() => {
    listRef.current?.scrollToOffset({ offset: 0, animated: false });
  }, [page]);

  return (
    <FlatList
      ref={listRef}
      data={results}
      keyExtractor={item => item.key}
      style={styles.container}
      contentContainerStyle={styles.list}
      ListHeaderComponent={
        <View style={styles.header}>
          <View>
            <Text style={styles.resultCount}>
              {totalResults} result{totalResults !== 1 ? 's' : ''}
            </Text>
            <Text style={styles.resultQuery}>for "{query}"</Text>
          </View>
          <Text style={styles.viewLabel}>LIST</Text>
        </View>
      }
      ListEmptyComponent={
        <View style={styles.empty}>
          <Text style={styles.emptyText}>No books found.</Text>
        </View>
      }
      ListFooterComponent={
        <Pagination
          page={page}
          totalPages={totalPages}
          onPageChange={onPageChange}
        />
      }
      renderItem={({ item }) => (
        <BookCard
          book={item}
          onPress={() => onCardPress(item)}
          onAuthorPress={index => onAuthorPress(item, index)}
        />
      )}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  list: {
    padding: spacing.lg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.lg,
  },
  resultCount: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.textDark,
    letterSpacing: -0.3,
  },
  resultQuery: {
    fontSize: 13,
    color: colors.textLight,
    marginTop: 2,
  },
  viewLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.textLight,
    letterSpacing: 1,
    marginTop: 4,
  },
  empty: {
    alignItems: 'center',
    marginTop: 60,
  },
  emptyText: {
    fontSize: 15,
    color: colors.textMedium,
    lineHeight: 25,
  },
});
