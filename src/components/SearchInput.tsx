import React from 'react';
import { Pressable, StyleSheet, Text, TextInput, TextStyle, View } from 'react-native';

import { colors, spacing } from '../styles';

interface Props {
  value: string;
  onChangeText: (text: string) => void;
  onSubmitEditing: () => void;
  error?: string;
  placeholder?: string;
  inputStyle?: TextStyle;
}

export const SearchInput = ({
  value,
  onChangeText,
  onSubmitEditing,
  error = '',
  placeholder = 'Author, Book name or ISBN',
  inputStyle,
}: Props) => {
  const borderRadius = inputStyle?.borderRadius ?? 14;

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.inputWrapper,
          { borderRadius },
          error ? styles.wrapperError : null,
        ]}
      >
        <TextInput
          style={[styles.input, inputStyle]}
          placeholder={placeholder}
          placeholderTextColor={colors.textLight}
          value={value}
          onChangeText={onChangeText}
          onSubmitEditing={onSubmitEditing}
          returnKeyType="search"
          autoCorrect={false}
          autoCapitalize="none"
        />
        {value.length > 0 && (
          <Pressable style={styles.clearButton} onPress={() => onChangeText('')}>
            <Text style={styles.clearIcon}>✕</Text>
          </Pressable>
        )}
      </View>
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  wrapperError: {
    borderColor: colors.error,
  },
  input: {
    flex: 1,
    height: 52,
    paddingHorizontal: spacing.lg,
    fontSize: 15,
    color: colors.textDark,
  },
  clearButton: {
    paddingHorizontal: spacing.md,
    alignSelf: 'stretch',
    justifyContent: 'center',
  },
  clearIcon: {
    fontSize: 14,
    color: colors.textLight,
  },
  errorText: {
    fontSize: 13,
    color: colors.error,
    marginTop: spacing.xs,
  },
});
