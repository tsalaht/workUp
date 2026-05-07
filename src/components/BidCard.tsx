import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Bid } from '../types';
import { COLORS, SIZES, SHADOWS, CAIRO } from '../constants/theme';
import Avatar from './Avatar';
import StarRating from './StarRating';

const STATUS_CONFIG: Record<string, { label: string; color: string; bg: string }> = {
  pending: { label: 'قيد الانتظار', color: COLORS.warning, bg: COLORS.warningLight },
  accepted: { label: 'مقبول', color: COLORS.secondary, bg: COLORS.secondaryLight },
  rejected: { label: 'مرفوض', color: COLORS.error, bg: COLORS.errorLight },
};

interface Props {
  bid: Bid;
  showActions?: boolean;
  onAccept?: () => void;
  onReject?: () => void;
  onPress?: () => void;
}

const BidCard: React.FC<Props> = ({ bid, showActions, onAccept, onReject, onPress }) => {
  const status = STATUS_CONFIG[bid.status];
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={onPress ? 0.85 : 1}>
      {/* Header */}
      <View style={styles.header}>
        <View style={[styles.statusBadge, { backgroundColor: status.bg }]}>
          <Text style={[styles.statusText, { color: status.color }]}>{status.label}</Text>
        </View>
        <View style={styles.userRow}>
          <View style={styles.userInfo}>
            <Text style={styles.name}>{bid.freelancerName}</Text>
            <StarRating rating={bid.freelancerRating} size={12} showCount={false} />
          </View>
          <Avatar text={bid.freelancerAvatar} size={42} fontSize={16} />
        </View>
      </View>

      {/* Meta */}
      <View style={styles.metaRow}>
        <View style={styles.metaChip}>
          <Ionicons name="time-outline" size={13} color={COLORS.primary} />
          <Text style={styles.metaText}>{bid.deliveryDays} يوم</Text>
        </View>
        <View style={styles.metaChip}>
          <Ionicons name="calendar-outline" size={13} color={COLORS.primary} />
          <Text style={styles.metaText}>{bid.createdAt}</Text>
        </View>
        <Text style={styles.amount}>{bid.amount.toLocaleString()} دج</Text>
      </View>

      {/* Cover letter */}
      <Text style={styles.coverLabel}>رسالة التقديم:</Text>
      <Text style={styles.coverLetter} numberOfLines={3}>{bid.coverLetter}</Text>

      {/* Actions */}
      {showActions && bid.status === 'pending' && (
        <View style={styles.actions}>
          <TouchableOpacity style={styles.rejectBtn} onPress={onReject}>
            <Text style={styles.rejectText}>رفض</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.acceptBtn} onPress={onAccept}>
            <Ionicons name="checkmark" size={16} color={COLORS.white} />
            <Text style={styles.acceptText}>قبول العرض</Text>
          </TouchableOpacity>
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.md,
    marginBottom: SIZES.sm + 4,
    ...SHADOWS.medium,
  },
  header: { marginBottom: 10 },
  statusBadge: {
    alignSelf: 'flex-end',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 20,
    marginBottom: 8,
  },
  statusText: { fontFamily: CAIRO.bold, fontSize: 11 },
  userRow: { flexDirection: 'row-reverse', gap: 10, alignItems: 'center' },
  userInfo: { flex: 1, alignItems: 'flex-end' },
  name: { fontFamily: CAIRO.bold, fontSize: 15, color: COLORS.textDark, marginBottom: 3 },
  metaRow: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 10,
    backgroundColor: COLORS.background,
    borderRadius: SIZES.borderRadiusSm,
    padding: 10,
    marginBottom: 12,
  },
  metaChip: { flexDirection: 'row-reverse', alignItems: 'center', gap: 4 },
  metaText: { fontFamily: CAIRO.semiBold, fontSize: 12, color: COLORS.textMedium },
  amount: { marginLeft: 'auto' as any, fontFamily: CAIRO.extraBold, fontSize: 17, color: COLORS.primary },
  coverLabel: {
    fontFamily: CAIRO.regular,
    fontSize: 12,
    color: COLORS.textLight,
    textAlign: 'auto' as any,
    marginBottom: 4,
  },
  coverLetter: {
    fontFamily: CAIRO.regular,
    fontSize: 13,
    color: COLORS.textMedium,
    textAlign: 'auto' as any,
    lineHeight: 22,
    marginBottom: 12,
  },
  actions: { flexDirection: 'row-reverse', gap: 10 },
  acceptBtn: {
    flex: 1,
    backgroundColor: COLORS.secondary,
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 11,
    borderRadius: SIZES.borderRadiusSm,
  },
  acceptText: { fontFamily: CAIRO.bold, color: COLORS.white, fontSize: 14 },
  rejectBtn: {
    paddingHorizontal: 20,
    paddingVertical: 11,
    borderRadius: SIZES.borderRadiusSm,
    borderWidth: 1.5,
    borderColor: COLORS.error,
  },
  rejectText: { fontFamily: CAIRO.bold, color: COLORS.error, fontSize: 14 },
});

export default BidCard;
