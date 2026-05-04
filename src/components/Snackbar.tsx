import React, { useEffect, useRef } from 'react';
import { Animated, Pressable, StyleSheet, Text } from 'react-native';

import { SnackbarType } from '../enums';
import { colors, spacing, typography } from '../styles';

interface Props {
  message: string;
  visible: boolean;
  type: SnackbarType;
  onDismiss: () => void;
}

export const Snackbar = ({ message, visible, type, onDismiss }: Props) => {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(24)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: visible ? 1 : 0,
        duration: 220,
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: visible ? 0 : 24,
        duration: 220,
        useNativeDriver: true,
      }),
    ]).start();
  }, [visible, opacity, translateY]);

  return (
    <Animated.View
      pointerEvents={visible ? 'auto' : 'none'}
      style={[
        styles.container,
        type === SnackbarType.ERROR ? styles.error : styles.warning,
        { opacity, transform: [{ translateY }] },
      ]}
    >
      <Text style={[typography.body, styles.message]} numberOfLines={2}>
        {message}
      </Text>
      <Pressable onPress={onDismiss} hitSlop={8} style={styles.dismiss}>
        <Text style={styles.dismissText}>✕</Text>
      </Pressable>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: spacing.xl,
    left: spacing.lg,
    right: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 10,
    paddingVertical: spacing.md,
    paddingLeft: spacing.lg,
    paddingRight: spacing.sm,
    elevation: 6,
    shadowColor: '#000',
    shadowOpacity: 0.18,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },
  error: {
    backgroundColor: colors.error,
  },
  warning: {
    backgroundColor: colors.accent,
  },
  message: {
    flex: 1,
    color: colors.white,
  },
  dismiss: {
    paddingHorizontal: spacing.sm,
  },
  dismissText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: '600',
  },
});
