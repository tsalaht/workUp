import React, { useState } from 'react';
import {
  View, Text, StyleSheet, FlatList, TouchableOpacity, StatusBar, Modal, ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOWS, CAIRO } from '../../constants/theme';
import { useApp } from '../../context/AppContext';
import BidCard from '../../components/BidCard';
import EmptyState from '../../components/EmptyState';
import ScreenHeader from '../../components/ScreenHeader';
import Toast from '../../components/Toast';

export default function ViewBidsScreen({ navigation, route }: any) {
  const { job } = route.params;
  const { getBidsForJob, updateBidStatus, updateJobStatus, sendMessage, chats, currentUser } = useApp();
  const bids = getBidsForJob(job.id);
  const [confirmModal, setConfirmModal] = useState<{
    visible: boolean; bidId: string; action: 'accept' | 'reject';
  }>({ visible: false, bidId: '', action: 'accept' });
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({ visible: false, message: '', type: 'success' as any });

  const showToast = (msg: string, type: 'success' | 'error' = 'success') =>
    setToast({ visible: true, message: msg, type });

  const handleAction = async () => {
    setLoading(true);
    await updateBidStatus(
      confirmModal.bidId,
      confirmModal.action === 'accept' ? 'accepted' : 'rejected'
    );
    if (confirmModal.action === 'accept') {
      await updateJobStatus(job.id, 'in_progress');
    }
    setLoading(false);
    setConfirmModal({ visible: false, bidId: '', action: 'accept' });
    showToast(
      confirmModal.action === 'accept' ? 'تم قبول العرض بنجاح!' : 'تم رفض العرض',
      confirmModal.action === 'accept' ? 'success' : 'error'
    );
  };

  const handleContact = async (
    freelancerId: string,
    freelancerName: string,
    freelancerAvatar: string
  ) => {
    if (!currentUser) return;
    const existing = chats.find(
      (c) => c.participants.includes(currentUser.id) && c.participants.includes(freelancerId)
    );
    await sendMessage(
      existing?.id || null,
      freelancerId,
      `مرحباً، اطلعت على عرضك للمشروع "${job.title}"`
    );
    navigation.navigate('ChatScreen', {
      chatId: existing?.id || null,
      recipientId: freelancerId,
      recipientName: freelancerName,
      recipientAvatar: freelancerAvatar,
    });
  };

  const pendingBids = bids.filter((b) => b.status === 'pending');
  const acceptedBids = bids.filter((b) => b.status === 'accepted');

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />
      <Toast visible={toast.visible} message={toast.message} type={toast.type} onHide={() => setToast((t) => ({ ...t, visible: false }))} />
      <ScreenHeader title="العروض المستلمة" subtitle={job.title} onBack={() => navigation.goBack()} />

      <View style={styles.jobSummary}>
        <View style={styles.summaryItem}>
          <Text style={styles.summaryValue}>{bids.length}</Text>
          <Text style={styles.summaryLabel}>إجمالي العروض</Text>
        </View>
        <View style={styles.summaryDivider} />
        <View style={styles.summaryItem}>
          <Text style={[styles.summaryValue, { color: COLORS.warning }]}>{pendingBids.length}</Text>
          <Text style={styles.summaryLabel}>قيد الانتظار</Text>
        </View>
        <View style={styles.summaryDivider} />
        <View style={styles.summaryItem}>
          <Text style={[styles.summaryValue, { color: COLORS.secondary }]}>{acceptedBids.length}</Text>
          <Text style={styles.summaryLabel}>مقبول</Text>
        </View>
        <View style={styles.summaryDivider} />
        <View style={styles.summaryItem}>
          <Text style={styles.summaryValue}>{job.budget.toLocaleString()}</Text>
          <Text style={styles.summaryLabel}>ميزانية (دج)</Text>
        </View>
      </View>

      <FlatList
        data={bids}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <EmptyState
            icon="document-text-outline"
            title="لا توجد عروض بعد"
            subtitle="انتظر قليلاً، سيتقدم المستقلون المهتمون قريباً"
          />
        }
        renderItem={({ item }) => (
          <BidCard
            bid={item}
            showActions={item.status === 'pending'}
            onAccept={() => setConfirmModal({ visible: true, bidId: item.id, action: 'accept' })}
            onReject={() => setConfirmModal({ visible: true, bidId: item.id, action: 'reject' })}
            onPress={() => handleContact(item.freelancerId, item.freelancerName, item.freelancerAvatar)}
          />
        )}
      />

      <Modal visible={confirmModal.visible} transparent animationType="fade">
        <View style={styles.overlay}>
          <View style={styles.modal}>
            <Ionicons
              name={confirmModal.action === 'accept' ? 'checkmark-circle-outline' : 'close-circle-outline'}
              size={52}
              color={confirmModal.action === 'accept' ? COLORS.secondary : COLORS.error}
            />
            <Text style={styles.modalTitle}>
              {confirmModal.action === 'accept' ? 'قبول العرض' : 'رفض العرض'}
            </Text>
            <Text style={styles.modalText}>
              {confirmModal.action === 'accept'
                ? 'هل أنت متأكد من قبول هذا العرض؟ سيتم إغلاق المشروع أمام عروض أخرى.'
                : 'هل أنت متأكد من رفض هذا العرض؟'}
            </Text>
            <View style={styles.modalActions}>
              <TouchableOpacity
                style={styles.cancelBtn}
                onPress={() => setConfirmModal({ visible: false, bidId: '', action: 'accept' })}
              >
                <Text style={styles.cancelText}>تراجع</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.confirmBtn,
                  { backgroundColor: confirmModal.action === 'accept' ? COLORS.secondary : COLORS.error },
                ]}
                onPress={handleAction}
                disabled={loading}
              >
                {loading
                  ? <ActivityIndicator color={COLORS.white} />
                  : <Text style={styles.confirmText}>{confirmModal.action === 'accept' ? 'قبول' : 'رفض'}</Text>}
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
  jobSummary: {
    flexDirection: 'row-reverse',
    backgroundColor: COLORS.white,
    padding: SIZES.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  summaryItem: { flex: 1, alignItems: 'center' },
  summaryValue: { fontFamily: CAIRO.extraBold, fontSize: 18, color: COLORS.textDark },
  summaryLabel: { fontFamily: CAIRO.regular, fontSize: 10, color: COLORS.textLight, marginTop: 2 },
  summaryDivider: { width: 1, backgroundColor: COLORS.border },
  list: { padding: SIZES.md },
  overlay: { flex: 1, backgroundColor: COLORS.overlay, alignItems: 'center', justifyContent: 'center' },
  modal: {
    backgroundColor: COLORS.white,
    borderRadius: SIZES.borderRadiusLg,
    padding: SIZES.lg,
    margin: SIZES.md,
    alignItems: 'center',
    gap: SIZES.sm,
    ...SHADOWS.large,
  },
  modalTitle: { fontFamily: CAIRO.extraBold, fontSize: 20, color: COLORS.textDark },
  modalText: {
    fontFamily: CAIRO.regular,
    fontSize: 14,
    color: COLORS.textMedium,
    textAlign: 'center',
    lineHeight: 22,
  },
  modalActions: { flexDirection: 'row-reverse', gap: SIZES.sm, width: '100%', marginTop: SIZES.sm },
  cancelBtn: {
    flex: 1, paddingVertical: 13, borderRadius: SIZES.borderRadiusSm,
    borderWidth: 1.5, borderColor: COLORS.border, alignItems: 'center',
  },
  cancelText: { fontFamily: CAIRO.semiBold, fontSize: 14, color: COLORS.textMedium },
  confirmBtn: { flex: 1, paddingVertical: 13, borderRadius: SIZES.borderRadiusSm, alignItems: 'center' },
  confirmText: { fontFamily: CAIRO.bold, fontSize: 14, color: COLORS.white },
});
