import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, spacing, typography } from '../styles';
import { ChipVariant } from '../enums';

interface Props {
  label: string;
  variant?: ChipVariant;
  onPress?: () => void;
  onClosePress?: () => void;
}

export const Chip = ({
  label,
  variant = ChipVariant.FILLED,
  onPress,
  onClosePress,
}: Props) => {
  const content = (
    <View
      style={[
        styles.chip,
        variant === ChipVariant.OUTLINED && styles.chipOutlined,
      ]}
    >
      <Text style={typography.chipLabel}>{label}</Text>
      {onClosePress ? (
        <Pressable style={styles.close} onPress={onClosePress}>
          <Text style={styles.closeIcon}>x</Text>
        </Pressable>
      ) : null}
    </View>
  );

  if (onPress) {
    return (
      <Pressable onPress={onPress} style={styles.pressable}>
        {content}
      </Pressable>
    );
  }

  return content;
};

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    backgroundColor: colors.chipPrimaryBackground,
    paddingHorizontal: spacing.md,
    paddingVertical: 5,
    borderRadius: spacing.xl,
    alignItems: 'center',
  },
  chipOutlined: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  pressable: {
    opacity: 1,
  },
  close: {
    marginLeft: spacing.md,
  },
  closeIcon: {
    fontSize: 12,
  },
});
