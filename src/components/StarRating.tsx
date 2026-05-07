import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, CAIRO } from '../constants/theme';

interface Props {
  rating: number;
  reviewCount?: number;
  size?: number;
  showCount?: boolean;
}

const StarRating: React.FC<Props> = ({ rating, reviewCount, size = 14, showCount = true }) => {
  return (
    <View style={styles.row}>
      <Ionicons name="star" size={size} color={COLORS.gold} />
      <Text style={[styles.rating, { fontSize: size, fontFamily: CAIRO.bold }]}>
        {rating > 0 ? rating.toFixed(1) : 'جديد'}
      </Text>
      {showCount && reviewCount !== undefined && reviewCount > 0 && (
        <Text style={[styles.count, { fontSize: size - 2, fontFamily: CAIRO.regular }]}>
          ({reviewCount})
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  rating: { color: COLORS.textDark },
  count: { color: COLORS.textLight },
});

export default StarRating;
