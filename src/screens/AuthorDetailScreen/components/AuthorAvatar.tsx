import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

import { ImageResizeMode } from '../../../enums';
import { colors } from '../../../styles';

interface Props {
  authorImage: string | null;
  initials: string;
}

export const AuthorAvatar = ({ authorImage, initials }: Props) => {
  if (authorImage) {
    return (
      <Image
        source={{ uri: authorImage }}
        style={styles.avatarImage}
        resizeMode={ImageResizeMode.COVER}
      />
    );
  }

  return (
    <View style={styles.avatarPlaceholder}>
      <Text style={styles.initialsText}>{initials}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  avatarImage: {
    width: 150,
    height: 150,
    borderRadius: 75,
  },
  avatarPlaceholder: {
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: colors.coverPlaceholder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  initialsText: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.textMedium,
  },
});
