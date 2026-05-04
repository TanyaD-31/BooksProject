import React, { useCallback, useState } from 'react';
import { Keyboard } from 'react-native';

import { useCache } from '../../cache';
import { MIN_QUERY_LENGTH, MAX_QUERY_LENGTH } from '../../constants/app';
import type { HomeScreenNavigationProp } from '../../types';
import { HomeView } from './components/HomeView';

interface Props {
  navigation: HomeScreenNavigationProp;
}

export const HomeScreen = ({ navigation }: Props) => {
  const [query, setQuery] = useState('');
  const [inputError, setInputError] = useState('');
  const { state, dispatch } = useCache();

  const handleChangeText = useCallback((text: string) => {
    if (text.length <= MAX_QUERY_LENGTH) {
      setQuery(text);
    }
    if (inputError) setInputError('');
  }, [inputError]);

  const handleSearch = useCallback(() => {
    const trimmed = query.trim();
    if (trimmed.length < MIN_QUERY_LENGTH) {
      setInputError(`Enter at least ${MIN_QUERY_LENGTH} characters to search.`);
      return;
    }
    setInputError('');
    Keyboard.dismiss();
    dispatch({ type: 'ADD_SEARCH_HISTORY', query: trimmed });
    setQuery('');
    navigation.navigate('BookList', { query: trimmed });
  }, [query, dispatch, navigation]);

  const handleHistoryPress = useCallback(
    (value: string) => {
      Keyboard.dismiss();
      dispatch({ type: 'ADD_SEARCH_HISTORY', query: value });
      navigation.navigate('BookList', { query: value });
    },
    [dispatch, navigation],
  );

  const handleHistoryRemovePress = useCallback(
    (value: string) => {
      Keyboard.dismiss();
      dispatch({ type: 'REMOVE_FROM_SEARCH_HISTORY', value: value });
    },
    [dispatch],
  );

  const handleTopicPress = useCallback(
    (topic: string) => {
      Keyboard.dismiss();
      navigation.navigate('BookList', { query: topic });
    },
    [navigation],
  );

  return (
    <HomeView
      query={query}
      onChangeText={handleChangeText}
      onSearch={handleSearch}
      inputError={inputError}
      searchHistory={state.searchHistory}
      onHistoryPress={handleHistoryPress}
      onHistoryRemovePress={handleHistoryRemovePress}
      onTopicPress={handleTopicPress}
    />
  );
};
