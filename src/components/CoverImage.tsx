import React from 'react';
import {
  Image,
  ImageStyle,
  StyleProp,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import { getCoverUrl } from '../api/openLibrary';
import { colors } from '../styles';
import { ImageResizeMode, CoverSize } from '../enums';

interface Props {
  coverId?: number;
  size: CoverSize;
  resizeMode?: ImageResizeMode;
  style?: StyleProp<ViewStyle>;
}

export const CoverImage = ({
  coverId,
  size,
  resizeMode = ImageResizeMode.COVER,
  style,
}: Props) => {
  if (coverId) {
    return (
      <Image
        style={[styles.base, style] as StyleProp<ImageStyle>}
        source={{ uri: getCoverUrl(coverId, size) }}
        resizeMode={resizeMode}
      />
    );
  }

  return (
    <View style={[styles.base, styles.placeholder, style]}>
      <Text style={styles.placeholderText}>No{'\n'}Cover</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  base: {
    backgroundColor: colors.coverPlaceholder,
  },
  placeholder: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    fontSize: 10,
    color: colors.textLight,
    textAlign: 'center',
  },
});
