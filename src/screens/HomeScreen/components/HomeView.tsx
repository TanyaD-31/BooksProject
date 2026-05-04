import React from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button, SearchInput } from '../../../components';
import { colors, spacing } from '../../../styles';
import { RecentSearches } from './RecentSearches';
import { TopicsSection } from './TopicsSection';

interface Props {
  query: string;
  onChangeText: (text: string) => void;
  onSearch: () => void;
  inputError: string;
  searchHistory: string[];
  onHistoryPress: (value: string) => void;
  onHistoryRemovePress: (value: string) => void;
  onTopicPress: (topic: string) => void;
}

export const HomeView = ({
  query,
  onChangeText,
  onSearch,
  inputError,
  searchHistory,
  onHistoryPress,
  onHistoryRemovePress,
  onTopicPress,
}: Props) => {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Image
            style={styles.appIcon}
            source={require('../../../assets/bookFinder.png')}
          />
          <View style={styles.headerCenter}>
            <Text style={styles.appName}>BookFinder</Text>
            <Text style={styles.appTagline}>Search 30M+ books</Text>
          </View>
        </View>

        <View style={styles.title}>
          <Text style={styles.titleText}>
            {'Find your\n'}
            <Text style={styles.titleAccent}>next</Text>
            {' chapter.'}
          </Text>
        </View>

        <View style={styles.searchRow}>
          <SearchInput
            value={query}
            onChangeText={onChangeText}
            onSubmitEditing={onSearch}
            error={inputError}
          />
          <Button label="Search" onPress={onSearch} />
        </View>

        <RecentSearches
          searchHistory={searchHistory}
          onHistoryPress={onHistoryPress}
          onHistoryRemovePress={onHistoryRemovePress}
        />
        <TopicsSection onTopicPress={onTopicPress} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingHorizontal: spacing.xxl,
    paddingBottom: spacing.huge,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: spacing.md,
    marginBottom: spacing.xl,
  },
  appIcon: {
    width: 60,
    height: 60,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
  },
  headerCenter: {
    flex: 1,
  },
  appName: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.textDark,
  },
  appTagline: {
    fontSize: 11,
    color: colors.textLight,
  },
  title: {
    marginBottom: spacing.xl,
  },
  titleText: {
    fontSize: 36,
    fontWeight: '800',
    color: colors.textDark,
    lineHeight: 44,
    letterSpacing: -0.5,
  },
  titleAccent: {
    color: colors.primary,
  },

  searchRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
});
