import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, StatusBar, Modal, ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOWS, CAIRO } from '../../constants/theme';
import { useApp } from '../../context/AppContext';
import Avatar from '../../components/Avatar';
import StarRating from '../../components/StarRating';
import InputField from '../../components/InputField';
import Toast from '../../components/Toast';

export default function ProfileScreen({ navigation }: any) {
  const { currentUser, updateUser, logout } = useApp();
  const [editModal, setEditModal] = useState(false);
  const [name, setName] = useState(currentUser?.name || '');
  const [bio, setBio] = useState(currentUser?.bio || '');
  const [phone, setPhone] = useState(currentUser?.phone || '');
  const [location, setLocation] = useState(currentUser?.location || '');
  const [loading, setLoading] = useState(false);
  const [logoutModal, setLogoutModal] = useState(false);
  const [toast, setToast] = useState({ visible: false, message: '', type: 'success' as any });

  const showToast = (msg: string, type: 'success' | 'error' = 'success') =>
    setToast({ visible: true, message: msg, type });

  const handleSave = async () => {
    if (!currentUser || !name.trim()) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 600));
    await updateUser({
      ...currentUser,
      name: name.trim(),
      bio: bio.trim(),
      phone: phone.trim(),
      location: location.trim(),
      avatar: name.trim().charAt(0),
    });
    setLoading(false);
    setEditModal(false);
    showToast('تم تحديث الملف الشخصي بنجاح!', 'success');
  };

  const handleLogout = async () => {
    setLogoutModal(false);
    await logout();
  };

  if (!currentUser) return null;

  const isFreelancer = currentUser.role === 'freelancer';
  const roleColor = isFreelancer ? COLORS.secondary : COLORS.primary;
  const roleLabel = isFreelancer ? 'مستقل' : 'صاحب عمل';
  const roleIcon = isFreelancer ? 'code-slash-outline' : 'business-outline';

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor={roleColor} />
      <Toast visible={toast.visible} message={toast.message} type={toast.type} onHide={() => setToast((t) => ({ ...t, visible: false }))} />

      <View style={[styles.header, { backgroundColor: roleColor }]}>
        <TouchableOpacity style={styles.editBtn} onPress={() => setEditModal(true)}>
          <Ionicons name="create-outline" size={20} color={COLORS.white} />
        </TouchableOpacity>
        <View style={styles.avatarWrap}>
          <Avatar text={currentUser.avatar} size={80} fontSize={30} />
          <View style={[styles.roleBadge, { backgroundColor: COLORS.white }]}>
            <Ionicons name={roleIcon as any} size={14} color={roleColor} />
          </View>
        </View>
        <Text style={styles.name}>{currentUser.name}</Text>
        <Text style={styles.roleText}>{roleLabel}</Text>
        {currentUser.location ? (
          <View style={styles.locationRow}>
            <Ionicons name="location-outline" size={14} color="rgba(255,255,255,0.8)" />
            <Text style={styles.locationText}>{currentUser.location}</Text>
          </View>
        ) : null}
      </View>

      <ScrollView style={styles.body} showsVerticalScrollIndicator={false}>
        <View style={styles.statsCard}>
          <View style={styles.statItem}>
            <Ionicons name="star" size={18} color={COLORS.gold} />
            <Text style={styles.statVal}>{currentUser.rating > 0 ? currentUser.rating.toFixed(1) : 'جديد'}</Text>
            <Text style={styles.statLbl}>التقييم</Text>
          </View>
          <View style={styles.statDiv} />
          <View style={styles.statItem}>
            <Ionicons name="checkmark-circle-outline" size={18} color={COLORS.secondary} />
            <Text style={styles.statVal}>{currentUser.completedProjects}</Text>
            <Text style={styles.statLbl}>مكتملة</Text>
          </View>
          <View style={styles.statDiv} />
          <View style={styles.statItem}>
            <Ionicons name="people-outline" size={18} color={COLORS.primary} />
            <Text style={styles.statVal}>{currentUser.reviewCount}</Text>
            <Text style={styles.statLbl}>تقييم</Text>
          </View>
          <View style={styles.statDiv} />
          <View style={styles.statItem}>
            <Ionicons name="wallet-outline" size={18} color={roleColor} />
            <Text style={styles.statVal}>{(currentUser.balance / 1000).toFixed(0)}k</Text>
            <Text style={styles.statLbl}>دج</Text>
          </View>
        </View>

        {currentUser.bio ? (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>نبذة عني</Text>
            <Text style={styles.bioText}>{currentUser.bio}</Text>
          </View>
        ) : null}

        {isFreelancer && currentUser.skills.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>المهارات</Text>
            <View style={styles.skillsWrap}>
              {currentUser.skills.map((skill) => (
                <View key={skill} style={[styles.skillChip, { borderColor: roleColor }]}>
                  <Text style={[styles.skillText, { color: roleColor }]}>{skill}</Text>
                </View>
              ))}
            </View>
          </View>
        )}

        <View style={styles.infoSection}>
          <Text style={styles.sectionTitle}>معلومات الحساب</Text>
          <View style={styles.infoRow}>
            <Text style={styles.infoVal}>{currentUser.email}</Text>
            <View style={styles.infoLabel}>
              <Ionicons name="mail-outline" size={16} color={COLORS.textLight} />
              <Text style={styles.infoLabelText}>البريد الإلكتروني</Text>
            </View>
          </View>
          {currentUser.phone ? (
            <View style={styles.infoRow}>
              <Text style={styles.infoVal}>{currentUser.phone}</Text>
              <View style={styles.infoLabel}>
                <Ionicons name="call-outline" size={16} color={COLORS.textLight} />
                <Text style={styles.infoLabelText}>الهاتف</Text>
              </View>
            </View>
          ) : null}
          <View style={styles.infoRow}>
            <Text style={styles.infoVal}>{currentUser.joinDate}</Text>
            <View style={styles.infoLabel}>
              <Ionicons name="calendar-outline" size={16} color={COLORS.textLight} />
              <Text style={styles.infoLabelText}>تاريخ الانضمام</Text>
            </View>
          </View>
        </View>

        <TouchableOpacity
          style={styles.logoutBtn}
          onPress={() => setLogoutModal(true)}
          activeOpacity={0.85}
        >
          <Ionicons name="log-out-outline" size={20} color={COLORS.error} />
          <Text style={styles.logoutText}>تسجيل الخروج</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Edit Modal */}
      <Modal visible={editModal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <View style={styles.modalHeader}>
              <TouchableOpacity onPress={() => setEditModal(false)}>
                <Ionicons name="close" size={24} color={COLORS.textMedium} />
              </TouchableOpacity>
              <Text style={styles.modalTitle}>تعديل الملف الشخصي</Text>
              <View style={{ width: 24 }} />
            </View>
            <ScrollView showsVerticalScrollIndicator={false}>
              <InputField label="الاسم الكامل" value={name} onChangeText={setName} placeholder="اسمك الكامل" icon="person-outline" />
              <InputField label="رقم الهاتف" value={phone} onChangeText={setPhone} placeholder="+213 5XX XXX XXX" icon="call-outline" keyboardType="phone-pad" />
              <InputField label="الولاية / المدينة" value={location} onChangeText={setLocation} placeholder="الجزائر العاصمة" icon="location-outline" />
              <InputField label="نبذة عني" value={bio} onChangeText={setBio} placeholder="اشرح خبرتك ومهاراتك..." multiline numberOfLines={4} style={{ minHeight: 80, textAlignVertical: 'top' } as any} />
              <TouchableOpacity
                style={[styles.saveBtn, { backgroundColor: roleColor }]}
                onPress={handleSave}
                disabled={loading}
              >
                {loading
                  ? <ActivityIndicator color={COLORS.white} />
                  : <Text style={styles.saveBtnText}>حفظ التغييرات</Text>}
              </TouchableOpacity>
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* Logout Modal */}
      <Modal visible={logoutModal} transparent animationType="fade">
        <View style={styles.confirmOverlay}>
          <View style={styles.confirmCard}>
            <Ionicons name="log-out-outline" size={48} color={COLORS.error} />
            <Text style={styles.confirmTitle}>تسجيل الخروج</Text>
            <Text style={styles.confirmText}>هل أنت متأكد من تسجيل الخروج من حسابك؟</Text>
            <View style={styles.confirmActions}>
              <TouchableOpacity style={styles.cancelBtn} onPress={() => setLogoutModal(false)}>
                <Text style={styles.cancelText}>تراجع</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.logoutConfirmBtn} onPress={handleLogout}>
                <Text style={styles.logoutConfirmText}>خروج</Text>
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
  header: { paddingTop: 50, paddingBottom: SIZES.lg, alignItems: 'center', gap: SIZES.sm },
  editBtn: { position: 'absolute', top: 50, left: SIZES.md, padding: 8 },
  avatarWrap: { position: 'relative' },
  roleBadge: {
    position: 'absolute', bottom: 0, right: 0,
    width: 28, height: 28, borderRadius: 14,
    alignItems: 'center', justifyContent: 'center',
    ...SHADOWS.small,
  },
  name: { fontFamily: CAIRO.extraBold, fontSize: 22, color: COLORS.white },
  roleText: { fontFamily: CAIRO.semiBold, fontSize: 13, color: 'rgba(255,255,255,0.8)' },
  locationRow: { flexDirection: 'row-reverse', alignItems: 'center', gap: 4 },
  locationText: { fontFamily: CAIRO.regular, fontSize: 12, color: 'rgba(255,255,255,0.75)' },
  body: { flex: 1 },
  statsCard: {
    flexDirection: 'row-reverse',
    backgroundColor: COLORS.white,
    margin: SIZES.md,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.md,
    ...SHADOWS.medium,
  },
  statItem: { flex: 1, alignItems: 'center', gap: 4 },
  statVal: { fontFamily: CAIRO.extraBold, fontSize: 16, color: COLORS.textDark },
  statLbl: { fontFamily: CAIRO.regular, fontSize: 10, color: COLORS.textLight },
  statDiv: { width: 1, backgroundColor: COLORS.border },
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
  bioText: { fontFamily: CAIRO.regular, fontSize: 14, color: COLORS.textMedium, textAlign: 'auto' as any, lineHeight: 22 },
  skillsWrap: { flexDirection: 'row-reverse', flexWrap: 'wrap', gap: 8 },
  skillChip: { borderRadius: 20, borderWidth: 1.5, paddingHorizontal: 12, paddingVertical: 5 },
  skillText: { fontFamily: CAIRO.semiBold, fontSize: 12 },
  infoSection: {
    backgroundColor: COLORS.white,
    marginHorizontal: SIZES.md,
    marginBottom: SIZES.sm,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.md,
    ...SHADOWS.small,
  },
  infoRow: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
  },
  infoLabel: { flexDirection: 'row-reverse', alignItems: 'center', gap: 6 },
  infoLabelText: { fontFamily: CAIRO.regular, fontSize: 13, color: COLORS.textLight },
  infoVal: { fontFamily: CAIRO.semiBold, fontSize: 13, color: COLORS.textDark },
  logoutBtn: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    margin: SIZES.md,
    marginBottom: 30,
    padding: SIZES.md,
    borderRadius: SIZES.borderRadius,
    borderWidth: 1.5,
    borderColor: COLORS.error,
    backgroundColor: COLORS.white,
  },
  logoutText: { fontFamily: CAIRO.bold, fontSize: 15, color: COLORS.error },
  modalOverlay: { flex: 1, backgroundColor: COLORS.overlay, justifyContent: 'flex-end' },
  modalCard: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    padding: SIZES.md,
    maxHeight: '85%',
  },
  modalHeader: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SIZES.md,
  },
  modalTitle: { fontFamily: CAIRO.extraBold, fontSize: 18, color: COLORS.textDark },
  saveBtn: {
    paddingVertical: 15,
    borderRadius: SIZES.borderRadiusXl,
    alignItems: 'center',
    marginVertical: SIZES.md,
    ...SHADOWS.medium,
  },
  saveBtnText: { fontFamily: CAIRO.bold, color: COLORS.white, fontSize: 16 },
  confirmOverlay: { flex: 1, backgroundColor: COLORS.overlay, alignItems: 'center', justifyContent: 'center' },
  confirmCard: {
    backgroundColor: COLORS.white,
    borderRadius: SIZES.borderRadiusLg,
    padding: SIZES.lg,
    margin: SIZES.md,
    alignItems: 'center',
    gap: SIZES.sm,
    ...SHADOWS.large,
  },
  confirmTitle: { fontFamily: CAIRO.extraBold, fontSize: 20, color: COLORS.textDark },
  confirmText: {
    fontFamily: CAIRO.regular,
    fontSize: 14,
    color: COLORS.textMedium,
    textAlign: 'center',
    lineHeight: 22,
  },
  confirmActions: { flexDirection: 'row-reverse', gap: SIZES.sm, width: '100%', marginTop: SIZES.sm },
  cancelBtn: {
    flex: 1, paddingVertical: 13, borderRadius: SIZES.borderRadiusSm,
    borderWidth: 1.5, borderColor: COLORS.border, alignItems: 'center',
  },
  cancelText: { fontFamily: CAIRO.semiBold, fontSize: 14, color: COLORS.textMedium },
  logoutConfirmBtn: {
    flex: 1, backgroundColor: COLORS.error,
    paddingVertical: 13, borderRadius: SIZES.borderRadiusSm, alignItems: 'center',
  },
  logoutConfirmText: { fontFamily: CAIRO.bold, fontSize: 14, color: COLORS.white },
});
