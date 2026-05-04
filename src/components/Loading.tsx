import React from 'react';
import { ActivityIndicator, StyleSheet } from 'react-native';

import { colors, spacing } from '../styles';

export const LoadingIndicator = () => {
  return (
    <ActivityIndicator
      color={colors.primary}
      size="large"
      style={styles.loader}
    />
  );
};

const styles = StyleSheet.create({
  loader: {
    marginTop: spacing.xxxl,
  },
});
