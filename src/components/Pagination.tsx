import React, { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, spacing, typography } from '../styles';

interface Props {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const MAX_VISIBLE = 5;

const getVisiblePages = (current: number, total: number): number[] => {
  const start = Math.max(1, Math.min(current - 2, total - MAX_VISIBLE + 1));
  const end = Math.min(total, start + MAX_VISIBLE - 1);
  return Array.from({ length: end - start + 1 }, (_unused, index) => start + index);
};

export const Pagination = ({ page, totalPages, onPageChange }: Props) => {
  const visiblePages = useMemo(
    () => getVisiblePages(page, totalPages),
    [page, totalPages],
  );

  if (totalPages <= 1) return null;

  return (
    <View style={styles.container}>
      <Pressable
        onPress={() => onPageChange(page - 1)}
        disabled={page === 1}
        style={[styles.arrow, page === 1 && styles.disabled]}
        hitSlop={8}
      >
        <Text style={[typography.body, styles.arrowText]}>←</Text>
      </Pressable>

      <View style={styles.pages}>
        {visiblePages.map(pageNumber => (
          <Pressable
            key={pageNumber}
            onPress={() => onPageChange(pageNumber)}
            style={[styles.pageBtn, pageNumber === page && styles.pageBtnActive]}
          >
            <Text
              style={[
                typography.body,
                styles.pageText,
                pageNumber === page && styles.pageTextActive,
              ]}
            >
              {pageNumber}
            </Text>
          </Pressable>
        ))}
      </View>

      <Pressable
        onPress={() => onPageChange(page + 1)}
        disabled={page === totalPages}
        style={[styles.arrow, page === totalPages && styles.disabled]}
        hitSlop={8}
      >
        <Text style={[typography.body, styles.arrowText]}>→</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.lg,
    gap: spacing.sm,
  },
  arrow: {
    width: 36,
    height: 36,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  arrowText: {
    color: colors.primary,
    fontWeight: '600',
  },
  disabled: {
    borderColor: colors.border,
    opacity: 0.4,
  },
  pages: {
    flexDirection: 'row',
    gap: spacing.xs,
  },
  pageBtn: {
    minWidth: 36,
    height: 36,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.sm,
  },
  pageBtnActive: {
    backgroundColor: colors.primary,
  },
  pageText: {
    color: colors.primary,
    fontWeight: '500',
  },
  pageTextActive: {
    color: colors.white,
    fontWeight: '700',
  },
});
