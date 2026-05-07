import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Service } from '../types';
import { COLORS, SIZES, SHADOWS, CAIRO } from '../constants/theme';
import Avatar from './Avatar';
import StarRating from './StarRating';

interface Props {
  service: Service;
  onPress: () => void;
  compact?: boolean;
}

const ServiceCard: React.FC<Props> = ({ service, onPress, compact = false }) => (
  <TouchableOpacity
    style={[styles.card, compact && styles.compactCard]}
    onPress={onPress}
    activeOpacity={0.85}
  >
    {/* Cover */}
    <View style={[styles.cover, { backgroundColor: service.coverColor }]}>
      <Ionicons name="briefcase-outline" size={32} color="rgba(255,255,255,0.9)" />
      <View style={styles.categoryBadge}>
        <Text style={styles.categoryText}>{service.category}</Text>
      </View>
    </View>

    {/* Body */}
    <View style={styles.body}>
      <Text style={styles.title} numberOfLines={2}>{service.title}</Text>

      <View style={styles.sellerRow}>
        <Avatar text={service.freelancerAvatar} size={26} fontSize={11} />
        <Text style={styles.sellerName}>{service.freelancerName}</Text>
      </View>

      <View style={styles.footer}>
        <View>
          <Text style={styles.priceLabel}>يبدأ من</Text>
          <Text style={styles.price}>{service.price.toLocaleString()} دج</Text>
        </View>
        <View style={styles.ratingWrap}>
          <StarRating rating={service.rating} reviewCount={service.reviewCount} size={12} />
          <Text style={styles.ordersText}>{service.orders} طلب</Text>
        </View>
      </View>
    </View>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderRadius: SIZES.borderRadius,
    marginBottom: SIZES.md,
    ...SHADOWS.medium,
    overflow: 'hidden',
  },
  compactCard: { width: 220, marginRight: SIZES.sm, marginBottom: 0 },
  cover: { height: 120, alignItems: 'center', justifyContent: 'center' },
  categoryBadge: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    backgroundColor: 'rgba(0,0,0,0.35)',
    borderRadius: 20,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  categoryText: { fontFamily: CAIRO.semiBold, color: COLORS.white, fontSize: 10 },
  body: { padding: SIZES.sm + 4 },
  title: {
    fontFamily: CAIRO.bold,
    fontSize: 14,
    color: COLORS.textDark,
    textAlign: 'auto' as any,
    marginBottom: 8,
    lineHeight: 22,
  },
  sellerRow: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 6,
    marginBottom: 10,
  },
  sellerName: { fontFamily: CAIRO.regular, fontSize: 12, color: COLORS.textLight },
  footer: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    borderTopWidth: 1,
    borderTopColor: COLORS.borderLight,
    paddingTop: 8,
  },
  priceLabel: { fontFamily: CAIRO.regular, fontSize: 10, color: COLORS.textLight, textAlign: 'auto' as any },
  price: { fontFamily: CAIRO.extraBold, fontSize: 15, color: COLORS.primary, textAlign: 'auto' as any },
  ratingWrap: { alignItems: 'flex-end', gap: 2 },
  ordersText: { fontFamily: CAIRO.regular, fontSize: 10, color: COLORS.textLight },
});

export default ServiceCard;
