import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button, SearchInput } from '../../../components';
import { MIN_QUERY_LENGTH, MAX_QUERY_LENGTH } from '../../../constants/app';
import { spacing } from '../../../styles';

interface Props {
  initialValue: string;
  onSearch: (query: string) => void;
}

export const HeaderSearchInput = ({ initialValue, onSearch }: Props) => {
  const [value, setValue] = useState(initialValue);
  const [error, setError] = useState('');

  const handleChangeText = (text: string) => {
    if (text.length <= MAX_QUERY_LENGTH) {
      setValue(text);
    }
    if (error) setError('');
  };

  const handleSubmit = () => {
    const trimmed = value.trim();
    if (trimmed.length < MIN_QUERY_LENGTH) {
      setError(`Enter at least ${MIN_QUERY_LENGTH} characters to search.`);
      return;
    }
    setError('');
    onSearch(trimmed);
  };

  return (
    <View style={styles.container}>
      <SearchInput
        value={value}
        onChangeText={handleChangeText}
        onSubmitEditing={handleSubmit}
        error={error}
        placeholder="Author, Book name or ISBN"
        inputStyle={styles.input}
      />
      <Button label="Search" onPress={handleSubmit} style={styles.button} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    flex: 1,
  },
  input: {
    height: 36,
    borderRadius: 8,
    fontSize: 14,
  },
  button: {
    height: 36,
    paddingHorizontal: spacing.md,
    borderRadius: 8,
  },
});
