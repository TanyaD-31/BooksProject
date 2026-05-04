import React, { useCallback, useEffect, useLayoutEffect, useRef } from 'react';
import { StyleSheet, View } from 'react-native';

import { useBookSearch, useSnackbar } from '../../hooks';
import { useCache } from '../../cache';
import { LoadingIndicator, Snackbar } from '../../components';
import { SnackbarType } from '../../enums';
import { MESSAGES } from '../../constants/app';
import type {
  BookListScreenNavigationProp,
  BookListScreenRouteProp,
  BookSearchResult,
} from '../../types';
import { BookListView } from './components/BookListView';
import { HeaderSearchInput } from './components/HeaderSearchInput';

interface Props {
  navigation: BookListScreenNavigationProp;
  route: BookListScreenRouteProp;
}

export const BookListScreen = ({ navigation, route }: Props) => {
  const { query } = route.params;
  const {
    result,
    isLoading,
    isInternetConnectionSlow,
    error,
    page,
    fetchBooksList,
    goToPage,
  } = useBookSearch();
  const { isHydrated } = useCache();
  const { show: showSnackbar, snackbarProps } = useSnackbar();

  const handleSearch = useCallback(
    (newQuery: string) => {
      fetchBooksList(newQuery);
      navigation.setParams({ query: newQuery });
    },
    [fetchBooksList, navigation],
  );

  const handleSearchRef = useRef(handleSearch);
  useEffect(() => {
    handleSearchRef.current = handleSearch;
  }, [handleSearch]);

  useLayoutEffect(() => {
    navigation.setOptions({
      headerTitle: () => (
        <HeaderSearchInput
          initialValue={query}
          onSearch={q => handleSearchRef.current(q)}
        />
      ),
    });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [navigation]);

  useEffect(() => {
    if (!isHydrated) return;
    if (!result && !isLoading) fetchBooksList(query);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query, isHydrated]);

  useEffect(() => {
    if (error) showSnackbar({ message: MESSAGES.ERROR_SEARCH, type: SnackbarType.ERROR });
  }, [error, showSnackbar]);

  useEffect(() => {
    if (isInternetConnectionSlow) showSnackbar({});
  }, [isInternetConnectionSlow, showSnackbar]);

  const navigateToBookDetails = useCallback(
    (book: BookSearchResult) => {
      navigation.navigate('BookDetail', {
        bookKey: book.key,
        authorNames: book.author_name,
        authorKeys: book.author_key,
        firstPublishYear: book.first_publish_year,
        editionCount: book.edition_count,
        pageCount: book.number_of_pages_median,
      });
    },
    [navigation],
  );

  const handleAuthorPress = useCallback(
    (book: BookSearchResult, index: number) => {
      const authorKey = book.author_key?.[index]?.replace('/authors/', '');
      if (authorKey) navigation.navigate('AuthorDetail', { authorKey });
    },
    [navigation],
  );

  return (
    <View style={styles.screen}>
      {isLoading ? (
        <LoadingIndicator />
      ) : (
        <BookListView
          results={result?.results ?? []}
          query={query}
          page={page}
          totalPages={result?.totalPages ?? 0}
          totalResults={result?.totalResults ?? 0}
          onCardPress={navigateToBookDetails}
          onAuthorPress={handleAuthorPress}
          onPageChange={goToPage}
        />
      )}

      <Snackbar {...snackbarProps} />
    </View>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1 },
});
