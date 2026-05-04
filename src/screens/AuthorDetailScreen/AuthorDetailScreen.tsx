import React, { useEffect, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';

import { getAuthorBio, getAuthorPhotoUrl } from '../../api/openLibrary';
import { useAuthorDetail, useSnackbar } from '../../hooks';
import { useCache } from '../../cache';
import { LoadingIndicator, Snackbar } from '../../components';
import { CoverSize, SnackbarType } from '../../enums';
import { MESSAGES } from '../../constants/app';
import type { AuthorDetailScreenRouteProp } from '../../types';
import { AuthorDetailView } from './components/AuthorDetailView';

interface Props {
  route: AuthorDetailScreenRouteProp;
}

export const AuthorDetailScreen = ({ route }: Props) => {
  const { authorKey } = route.params;

  const {
    author,
    works,
    isLoading,
    isInternetConnectionSlow,
    error,
    fetchAuthorDetail,
  } = useAuthorDetail();
  const { isHydrated } = useCache();
  const { show: showSnackbar, snackbarProps } = useSnackbar();

  useEffect(() => {
    if (!isHydrated) return;
    if (!author && !isLoading) fetchAuthorDetail(authorKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authorKey, isHydrated]);

  useEffect(() => {
    if (error) showSnackbar({ message: MESSAGES.ERROR_AUTHOR_DETAIL, type: SnackbarType.ERROR });
  }, [error, showSnackbar]);

  useEffect(() => {
    if (isInternetConnectionSlow) showSnackbar({});
  }, [isInternetConnectionSlow, showSnackbar]);

  const photoId = useMemo(
    () => author?.photos?.find(id => id > 0),
    [author?.photos],
  );

  const bio = useMemo(() => getAuthorBio(author?.bio), [author?.bio]);

  const authorImage = useMemo(
    () => (photoId ? getAuthorPhotoUrl(photoId, CoverSize.LARGE) : null),
    [photoId],
  );

  return (
    <View style={styles.screen}>
      {isLoading ? (
        <LoadingIndicator />
      ) : (
        <AuthorDetailView
          authorImage={authorImage}
          author={author}
          works={works}
          bio={bio}
        />
      )}

      <Snackbar {...snackbarProps} />
    </View>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1 },
});
