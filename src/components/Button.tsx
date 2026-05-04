import React from 'react';
import { Pressable, StyleSheet, Text, ViewStyle } from 'react-native';

import { colors, spacing, typography } from '../styles';

interface Props {
  label: string;
  onPress: () => void;
  style?: ViewStyle;
}

export const Button = ({ label, onPress, style }: Props) => {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.button,
        pressed && styles.buttonPressed,
        style,
      ]}
      onPress={onPress}
    >
      <Text style={typography.button}>{label}</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    height: 52,
    paddingHorizontal: 22,
    backgroundColor: colors.primary,
    borderRadius: spacing.md,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
  },
  buttonPressed: {
    opacity: 0.75,
  },
});
