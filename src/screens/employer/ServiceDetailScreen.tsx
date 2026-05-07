import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, StatusBar, Modal, ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOWS, CAIRO } from '../../constants/theme';
import { useApp } from '../../context/AppContext';
import Avatar from '../../components/Avatar';
import StarRating from '../../components/StarRating';
import Toast from '../../components/Toast';

export default function ServiceDetailScreen({ navigation, route }: any) {
  const { service } = route.params;
  const { currentUser, chats, sendMessage } = useApp();
  const [orderModal, setOrderModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({ visible: false, message: '', type: 'success' as any });

  const showToast = (message: string, type: 'success' | 'error' = 'success') =>
    setToast({ visible: true, message, type });

  const handleContact = async () => {
    if (!currentUser) return;
    const existing = chats.find(
      (c) => c.participants.includes(currentUser.id) && c.participants.includes(service.freelancerId)
    );
    await sendMessage(existing?.id || null, service.freelancerId, `مرحباً، أريد الاستفسار عن خدمة "${service.title}"`);
    navigation.navigate('ChatScreen', {
      chatId: existing?.id || null,
      recipientId: service.freelancerId,
      recipientName: service.freelancerName,
      recipientAvatar: service.freelancerAvatar,
    });
  };

  const handleOrder = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    setOrderModal(false);
    showToast('تم إرسال طلبك بنجاح! سيتواصل معك المستقل قريباً', 'success');
  };

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor={service.coverColor} />
      <Toast visible={toast.visible} message={toast.message} type={toast.type} onHide={() => setToast((t) => ({ ...t, visible: false }))} />

      <View style={[styles.cover, { backgroundColor: service.coverColor }]}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={22} color={COLORS.white} />
        </TouchableOpacity>
        <Ionicons name="briefcase-outline" size={64} color="rgba(255,255,255,0.8)" />
        <View style={styles.coverBadge}>
          <Text style={styles.coverBadgeText}>{service.category}</Text>
        </View>
      </View>

      <ScrollView style={styles.body} showsVerticalScrollIndicator={false}>
        <View style={styles.card}>
          <Text style={styles.title}>{service.title}</Text>

          <View style={styles.sellerRow}>
            <View style={styles.sellerInfo}>
              <Text style={styles.sellerName}>{service.freelancerName}</Text>
              <StarRating rating={service.rating} reviewCount={service.reviewCount} size={14} />
            </View>
            <Avatar text={service.freelancerAvatar} size={52} fontSize={20} />
          </View>

          <View style={styles.metricsRow}>
            <View style={styles.metricCard}>
              <Ionicons name="time-outline" size={20} color={COLORS.primary} />
              <Text style={styles.metricValue}>{service.deliveryDays}</Text>
              <Text style={styles.metricLabel}>يوم تسليم</Text>
            </View>
            <View style={styles.metricCard}>
              <Ionicons name="checkmark-circle-outline" size={20} color={COLORS.secondary} />
              <Text style={styles.metricValue}>{service.orders}</Text>
              <Text style={styles.metricLabel}>طلب منجز</Text>
            </View>
            <View style={styles.metricCard}>
              <Ionicons name="star-outline" size={20} color={COLORS.gold} />
              <Text style={styles.metricValue}>{service.rating > 0 ? service.rating.toFixed(1) : 'جديد'}</Text>
              <Text style={styles.metricLabel}>التقييم</Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>وصف الخدمة</Text>
          <Text style={styles.description}>{service.description}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>الكلمات المفتاحية</Text>
          <View style={styles.tagsWrap}>
            {service.tags.map((tag: string) => (
              <View key={tag} style={styles.tag}>
                <Text style={styles.tagText}>{tag}#</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={[styles.section, { marginBottom: 100 }]}>
          <Text style={styles.sectionTitle}>ما يشمله الطلب</Text>
          {['المراجعات غير المحدودة', 'ملفات المصدر', 'التسليم في الوقت المحدد', 'دعم ما بعد التسليم'].map((item) => (
            <View key={item} style={styles.includeRow}>
              <Text style={styles.includeText}>{item}</Text>
              <Ionicons name="checkmark-circle" size={18} color={COLORS.secondary} />
            </View>
          ))}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.contactBtn} onPress={handleContact} activeOpacity={0.85}>
          <Ionicons name="chatbubble-outline" size={18} color={COLORS.primary} />
          <Text style={styles.contactText}>تواصل</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.orderBtn} onPress={() => setOrderModal(true)} activeOpacity={0.85}>
          <Text style={styles.orderPrice}>{service.price.toLocaleString()} دج</Text>
          <Text style={styles.orderText}>اطلب الآن</Text>
        </TouchableOpacity>
      </View>

      <Modal visible={orderModal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>تأكيد الطلب</Text>
            <Text style={styles.modalSub}>{service.title}</Text>
            <View style={styles.modalRow}>
              <Text style={styles.modalValue}>{service.price.toLocaleString()} دج</Text>
              <Text style={styles.modalLabel}>قيمة الخدمة</Text>
            </View>
            <View style={styles.modalRow}>
              <Text style={styles.modalValue}>{service.deliveryDays} يوم</Text>
              <Text style={styles.modalLabel}>مدة التسليم</Text>
            </View>
            <View style={styles.modalActions}>
              <TouchableOpacity style={styles.cancelBtn} onPress={() => setOrderModal(false)}>
                <Text style={styles.cancelText}>إلغاء</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.confirmBtn} onPress={handleOrder} disabled={loading}>
                {loading
                  ? <ActivityIndicator color={COLORS.white} />
                  : <Text style={styles.confirmText}>تأكيد الطلب</Text>}
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.background },
  cover: { height: 200, alignItems: 'center', justifyContent: 'center' },
  backBtn: {
    position: 'absolute', top: 48, right: SIZES.md,
    backgroundColor: 'rgba(0,0,0,0.2)', borderRadius: 20, padding: 8,
  },
  coverBadge: {
    position: 'absolute', bottom: 14, right: SIZES.md,
    backgroundColor: 'rgba(0,0,0,0.3)', borderRadius: 20, paddingHorizontal: 12, paddingVertical: 4,
  },
  coverBadgeText: { fontFamily: CAIRO.semiBold, color: COLORS.white, fontSize: 12 },
  body: { flex: 1 },
  card: {
    backgroundColor: COLORS.white,
    margin: SIZES.md,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.md,
    ...SHADOWS.medium,
  },
  title: {
    fontFamily: CAIRO.extraBold,
    fontSize: 18,
    color: COLORS.textDark,
    textAlign: 'auto' as any,
    lineHeight: 26,
    marginBottom: SIZES.sm,
  },
  sellerRow: { flexDirection: 'row-reverse', alignItems: 'center', gap: 12, marginBottom: SIZES.md },
  sellerInfo: { flex: 1, alignItems: 'flex-end', gap: 4 },
  sellerName: { fontFamily: CAIRO.bold, fontSize: 15, color: COLORS.textDark },
  metricsRow: { flexDirection: 'row-reverse', gap: SIZES.sm },
  metricCard: {
    flex: 1,
    backgroundColor: COLORS.background,
    borderRadius: SIZES.borderRadiusSm,
    padding: SIZES.sm,
    alignItems: 'center',
    gap: 4,
  },
  metricValue: { fontFamily: CAIRO.extraBold, fontSize: 16, color: COLORS.textDark },
  metricLabel: { fontFamily: CAIRO.regular, fontSize: 10, color: COLORS.textLight },
  section: {
    backgroundColor: COLORS.white,
    marginHorizontal: SIZES.md,
    marginBottom: SIZES.sm,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.md,
    ...SHADOWS.small,
  },
  sectionTitle: {
    fontFamily: CAIRO.bold,
    fontSize: 15,
    color: COLORS.textDark,
    textAlign: 'auto' as any,
    marginBottom: 10,
  },
  description: { fontFamily: CAIRO.regular, fontSize: 14, color: COLORS.textMedium, textAlign: 'auto' as any, lineHeight: 24 },
  tagsWrap: { flexDirection: 'row-reverse', flexWrap: 'wrap', gap: 8 },
  tag: { backgroundColor: '#EFF6FF', borderRadius: 20, paddingHorizontal: 12, paddingVertical: 5 },
  tagText: { fontFamily: CAIRO.semiBold, fontSize: 12, color: COLORS.primary },
  includeRow: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
  },
  includeText: { flex: 1, fontFamily: CAIRO.regular, fontSize: 13, color: COLORS.textMedium, textAlign: 'auto' as any },
  footer: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    flexDirection: 'row-reverse',
    gap: SIZES.sm,
    padding: SIZES.md,
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    ...SHADOWS.large,
  },
  contactBtn: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 14,
    paddingHorizontal: SIZES.md,
    borderRadius: SIZES.borderRadiusSm,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
  },
  contactText: { fontFamily: CAIRO.bold, fontSize: 14, color: COLORS.primary },
  orderBtn: {
    flex: 1,
    backgroundColor: COLORS.primary,
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: SIZES.borderRadiusSm,
    ...SHADOWS.medium,
  },
  orderPrice: { fontFamily: CAIRO.regular, fontSize: 13, color: 'rgba(255,255,255,0.8)' },
  orderText: { fontFamily: CAIRO.bold, fontSize: 15, color: COLORS.white },
  modalOverlay: { flex: 1, backgroundColor: COLORS.overlay, justifyContent: 'flex-end' },
  modalCard: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    padding: SIZES.lg,
  },
  modalTitle: {
    fontFamily: CAIRO.extraBold,
    fontSize: 20,
    color: COLORS.textDark,
    textAlign: 'center',
    marginBottom: 4,
  },
  modalSub: {
    fontFamily: CAIRO.regular,
    fontSize: 13,
    color: COLORS.textLight,
    textAlign: 'center',
    marginBottom: SIZES.md,
  },
  modalRow: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
  },
  modalLabel: { fontFamily: CAIRO.regular, fontSize: 14, color: COLORS.textLight },
  modalValue: { fontFamily: CAIRO.bold, fontSize: 15, color: COLORS.textDark },
  modalActions: { flexDirection: 'row-reverse', gap: SIZES.sm, marginTop: SIZES.md },
  cancelBtn: {
    flex: 1, paddingVertical: 14, borderRadius: SIZES.borderRadiusSm,
    borderWidth: 1.5, borderColor: COLORS.border, alignItems: 'center',
  },
  cancelText: { fontFamily: CAIRO.semiBold, fontSize: 15, color: COLORS.textMedium },
  confirmBtn: {
    flex: 2, backgroundColor: COLORS.primary, paddingVertical: 14,
    borderRadius: SIZES.borderRadiusSm, alignItems: 'center', ...SHADOWS.small,
  },
  confirmText: { fontFamily: CAIRO.bold, fontSize: 15, color: COLORS.white },
});
