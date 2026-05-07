import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, StatusBar, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOWS, CAIRO } from '../../constants/theme';
import { useApp } from '../../context/AppContext';
import EmptyState from '../../components/EmptyState';
import ScreenHeader from '../../components/ScreenHeader';
import Toast from '../../components/Toast';
import StarRating from '../../components/StarRating';

export default function MyServicesScreen({ navigation }: any) {
  const { currentUser, getServicesForFreelancer, deleteService } = useApp();
  const myServices = currentUser ? getServicesForFreelancer(currentUser.id) : [];
  const [toast, setToast] = useState({ visible: false, message: '', type: 'success' as any });

  const handleDelete = (serviceId: string, title: string) => {
    Alert.alert(
      'حذف الخدمة',
      `هل أنت متأكد من حذف "${title}"؟`,
      [
        { text: 'تراجع', style: 'cancel' },
        {
          text: 'حذف',
          style: 'destructive',
          onPress: async () => {
            await deleteService(serviceId);
            setToast({ visible: true, message: 'تم حذف الخدمة', type: 'success' });
          },
        },
      ]
    );
  };

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />
      <Toast visible={toast.visible} message={toast.message} type={toast.type} onHide={() => setToast((t) => ({ ...t, visible: false }))} />
      <ScreenHeader
        title="خدماتي"
        rightAction={{ icon: 'add-circle-outline', onPress: () => navigation.navigate('CreateService') }}
      />

      <View style={styles.summary}>
        <View style={styles.summaryItem}>
          <Text style={styles.summaryVal}>{myServices.length}</Text>
          <Text style={styles.summaryLbl}>إجمالي الخدمات</Text>
        </View>
        <View style={styles.summaryDiv} />
        <View style={styles.summaryItem}>
          <Text style={[styles.summaryVal, { color: COLORS.secondary }]}>
            {myServices.filter((s) => s.isActive).length}
          </Text>
          <Text style={styles.summaryLbl}>نشطة</Text>
        </View>
        <View style={styles.summaryDiv} />
        <View style={styles.summaryItem}>
          <Text style={[styles.summaryVal, { color: COLORS.primary }]}>
            {myServices.reduce((sum, s) => sum + s.orders, 0)}
          </Text>
          <Text style={styles.summaryLbl}>إجمالي الطلبات</Text>
        </View>
      </View>

      <FlatList
        data={myServices}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <EmptyState
            icon="layers-outline"
            title="لا توجد خدمات بعد"
            subtitle="أضف خدمتك الأولى وابدأ في كسب الدخل"
          />
        }
        renderItem={({ item }) => (
          <View style={styles.serviceCard}>
            <View style={[styles.coverStrip, { backgroundColor: item.coverColor }]}>
              <Ionicons name="briefcase-outline" size={24} color="rgba(255,255,255,0.9)" />
            </View>
            <View style={styles.cardBody}>
              <View style={styles.cardHeader}>
 
                <View style={{  width:"100%",alignItems:"flex-start" }} >
               <View style={[
                  styles.activeBadge,
                  { backgroundColor: item.isActive ? COLORS.secondaryLight : COLORS.borderLight },
                ]}>
                  <Text style={[
                    styles.activeText,
                    { color: item.isActive ? COLORS.secondary : COLORS.textLight },
                  ]}>
                    {item.isActive ? 'نشطة' : 'متوقفة'}
                  </Text>
                </View>
                </View>
                <Text style={styles.serviceTitle} numberOfLines={1}>{item.title}</Text>
              </View>
              <View style={styles.serviceStats}>
                <View style={styles.statChip}>
                  <Ionicons name="bag-outline" size={12} color={COLORS.primary} />
                  <Text style={styles.statText}>{item.orders} طلب</Text>
                </View>
                <View style={styles.statChip}>
                  <Ionicons name="time-outline" size={12} color={COLORS.primary} />
                  <Text style={styles.statText}>{item.deliveryDays} يوم</Text>
                </View>
                <StarRating rating={item.rating} reviewCount={item.reviewCount} size={12} />
                <Text style={styles.price}>{item.price.toLocaleString()} دج</Text>
              </View>
              <View style={styles.cardActions}>
                <TouchableOpacity
                  style={styles.deleteBtn}
                  onPress={() => handleDelete(item.id, item.title)}
                >
                  <Ionicons name="trash-outline" size={16} color={COLORS.error} />
                  <Text style={styles.deleteBtnText}>حذف</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.editBtn}
                  onPress={() => navigation.navigate('CreateService', { service: item })}
                >
                  <Ionicons name="create-outline" size={16} color={COLORS.primary} />
                  <Text style={styles.editBtnText}>تعديل</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}
      />

      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('CreateService')}
        activeOpacity={0.85}
      >
        <Ionicons name="add" size={28} color={COLORS.white} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.background },
  summary: {
    flexDirection: 'row-reverse',
    backgroundColor: COLORS.white,
    padding: SIZES.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  summaryItem: { flex: 1, alignItems: 'center' },
  summaryVal: { fontFamily: CAIRO.extraBold, fontSize: 22, color: COLORS.textDark },
  summaryLbl: { fontFamily: CAIRO.regular, fontSize: 11, color: COLORS.textLight, marginTop: 2 },
  summaryDiv: { width: 1, backgroundColor: COLORS.border },
  list: { padding: SIZES.md, paddingBottom: 80 },
  serviceCard: {
    backgroundColor: COLORS.white,
    borderRadius: SIZES.borderRadius,
    marginBottom: SIZES.sm + 4,
    overflow: 'hidden',
    flexDirection: 'row',
    ...SHADOWS.medium,
  },
  coverStrip: {
    width: 60,
    borderTopRightRadius: SIZES.borderRadius,
    borderBottomRightRadius: SIZES.borderRadius,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SIZES.sm,
  },
  cardBody: { flex: 1, padding: SIZES.sm + 4 },
  cardHeader: { alignItems: 'flex-start', marginBottom: SIZES.sm },
  activeBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 20,
    marginBottom: 6,

  },
  activeText: { fontFamily: CAIRO.bold, fontSize: 10 },
  serviceTitle: { fontFamily: CAIRO.bold, fontSize: 14, color: COLORS.textDark, textAlign: 'auto' as any },
  serviceStats: { flexDirection: 'row-reverse', gap: 8, alignItems: 'center', marginBottom: SIZES.sm },
  statChip: { flexDirection: 'row-reverse', alignItems: 'center', gap: 3 },
  statText: { fontFamily: CAIRO.regular, fontSize: 11, color: COLORS.textMedium },
  price: { marginLeft: 'auto' as any, fontFamily: CAIRO.extraBold, fontSize: 14, color: COLORS.secondary },
  cardActions: {
    flexDirection: 'row',
    gap: SIZES.sm,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderLight,
    paddingTop: SIZES.sm,
    alignItems: "flex-start",
  },
  editBtn: {
    flexDirection: 'row-reverse', alignItems: 'center', gap: 4,
    paddingHorizontal: 12, paddingVertical: 6, backgroundColor: '#EFF6FF', borderRadius: 20,
  },
  editBtnText: { fontFamily: CAIRO.semiBold, fontSize: 12, color: COLORS.primary },
  deleteBtn: {
    flexDirection: 'row-reverse', alignItems: 'center', gap: 4,
    paddingHorizontal: 12, paddingVertical: 6, backgroundColor: COLORS.errorLight, borderRadius: 20,
  },
  deleteBtnText: { fontFamily: CAIRO.semiBold, fontSize: 12, color: COLORS.error },
  fab: {
    position: 'absolute', bottom: 20, left: SIZES.md,
    width: 56, height: 56, borderRadius: 28,
    backgroundColor: COLORS.secondary,
    alignItems: 'center', justifyContent: 'center',
    ...SHADOWS.large,
  },
});
