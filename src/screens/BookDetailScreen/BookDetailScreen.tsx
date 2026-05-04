import React, { useCallback, useEffect, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { getDescription } from '../../api/openLibrary';
import { useBookDetail, useSnackbar } from '../../hooks';
import { useCache } from '../../cache';
import { LoadingIndicator, Snackbar } from '../../components';
import { SnackbarType } from '../../enums';
import { MESSAGES } from '../../constants/app';
import type {
  BookDetailScreenRouteProp,
  RootStackParamList,
} from '../../types';
import { BookDetailView } from './components/BookDetailView';

interface Props {
  route: BookDetailScreenRouteProp;
}

export const BookDetailScreen = ({ route }: Props) => {
  const {
    bookKey,
    authorNames,
    authorKeys,
    firstPublishYear,
    editionCount,
    pageCount,
  } = route.params;
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { isHydrated } = useCache();
  const {
    detail,
    isLoading,
    isInternetConnectionSlow,
    error,
    fetchBookDetail,
  } = useBookDetail();
  const { show: showSnackbar, snackbarProps } = useSnackbar();

  useEffect(() => {
    if (!isHydrated) return;
    if (!detail && !isLoading) fetchBookDetail(bookKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bookKey, isHydrated]);

  useEffect(() => {
    if (error) showSnackbar({ message: MESSAGES.ERROR_BOOK_DETAIL, type: SnackbarType.ERROR });
  }, [error, showSnackbar]);

  useEffect(() => {
    if (isInternetConnectionSlow) showSnackbar({});
  }, [isInternetConnectionSlow, showSnackbar]);

  const handleAuthorPress = useCallback(
    (authorKey: string) => {
      navigation.navigate('AuthorDetail', { authorKey });
    },
    [navigation],
  );

  const coverId = useMemo(() => detail?.covers?.[0], [detail?.covers]);

  const description = useMemo(
    () => getDescription(detail?.description),
    [detail?.description],
  );

  const subjects = useMemo(
    () => detail?.subjects?.slice(0, 10) ?? [],
    [detail?.subjects],
  );

  const authors = useMemo(() => {
    if (authorNames?.length && authorKeys?.length) {
      return authorNames
        .map((name, authorIndex) => ({
          name,
          key: (authorKeys[authorIndex] ?? '').replace('/authors/', ''),
        }))
        .filter(author => author.key);
    }
    return (
      detail?.authors?.map(({ author }) => {
        const key = author.key.replace('/authors/', '');
        return { key, name: key };
      }) ?? []
    );
  }, [authorNames, authorKeys, detail?.authors]);

  return (
    <View style={styles.screen}>
      {isLoading ? (
        <LoadingIndicator />
      ) : (
        <BookDetailView
          title={detail?.title ?? ''}
          coverId={coverId}
          authors={authors}
          description={description}
          subjects={subjects}
          firstPublishYear={firstPublishYear}
          editionCount={editionCount}
          pageCount={pageCount}
          onAuthorPress={handleAuthorPress}
        />
      )}

      <Snackbar {...snackbarProps} />
    </View>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1 },
});
