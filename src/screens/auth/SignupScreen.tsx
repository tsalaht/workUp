import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView, Image,
  KeyboardAvoidingView, Platform, ActivityIndicator, StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOWS, CAIRO } from '../../constants/theme';
import { useApp } from '../../context/AppContext';
import { UserRole } from '../../types';
import InputField from '../../components/InputField';
import Toast from '../../components/Toast';

const LOGO = require('../../../assets/logo.png');

export default function SignupScreen({ navigation }: any) {
  const { register } = useApp();
  const [role, setRole] = useState<UserRole>('freelancer');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({ visible: false, message: '', type: 'success' as any });

  const showToast = (message: string, type: 'success' | 'error' = 'success') =>
    setToast({ visible: true, message, type });

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!name.trim() || name.trim().length < 3) errs.name = 'الاسم يجب أن يكون 3 أحرف على الأقل';
    if (!email.trim()) errs.email = 'البريد الإلكتروني مطلوب';
    else if (!/\S+@\S+\.\S+/.test(email)) errs.email = 'البريد الإلكتروني غير صحيح';
    if (!password) errs.password = 'كلمة المرور مطلوبة';
    else if (password.length < 6) errs.password = 'كلمة المرور 6 أحرف على الأقل';
    if (password !== confirmPassword) errs.confirmPassword = 'كلمتا المرور غير متطابقتين';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleRegister = async () => {
    if (!validate()) return;
    setLoading(true);
    const result = await register({
      name: name.trim(), email: email.trim(), password, role, phone, location,
    });
    setLoading(false);
    if (!result.success) showToast(result.message, 'error');
    else showToast('تم إنشاء حسابك بنجاح! مرحباً بك 🎉', 'success');
  };

  return (
    <KeyboardAvoidingView
      style={styles.root}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primaryDark} />
      <Toast
        visible={toast.visible}
        message={toast.message}
        type={toast.type}
        onHide={() => setToast((t) => ({ ...t, visible: false }))}
      />

      {/* ── Header ── */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color={COLORS.white} />
        </TouchableOpacity>
   <View style={{width:100,height:100,backgroundColor:COLORS.white,borderRadius:99999999999,justifyContent:'center',alignItems:'center',marginBottom:8,...SHADOWS.medium}}>

        <Image source={LOGO} style={styles.logo} resizeMode="contain" />
        </View>
        <Text style={styles.headerTitle}>إنشاء حساب جديد</Text>
        <Text style={styles.headerSub}>انضم إلى مجتمع AM Work</Text>
      </View>

      <ScrollView
        style={styles.body}
        contentContainerStyle={styles.bodyContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* ── Role selector ── */}
        <Text style={styles.sectionLabel}>أنا:</Text>
        <View style={styles.roleRow}>
          <TouchableOpacity
            style={[styles.roleCard, role === 'employer' && styles.roleCardActiveBlue]}
            onPress={() => setRole('employer')}
          >
            <Ionicons
              name="business-outline"
              size={28}
              color={role === 'employer' ? COLORS.white : COLORS.primary}
            />
            <Text style={[styles.roleTitle, role === 'employer' && styles.roleActiveTxt]}>صاحب عمل</Text>
            <Text style={[styles.roleSub, role === 'employer' && styles.roleSubActive]}>
              أنشر مشاريع وأشتري خدمات
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.roleCard, role === 'freelancer' && styles.roleCardActiveGreen]}
            onPress={() => setRole('freelancer')}
          >
            <Ionicons
              name="code-slash-outline"
              size={28}
              color={role === 'freelancer' ? COLORS.white : COLORS.secondary}
            />
            <Text style={[styles.roleTitle, role === 'freelancer' && styles.roleActiveTxt]}>مستقل</Text>
            <Text style={[styles.roleSub, role === 'freelancer' && styles.roleSubActive]}>
              أعرض خدماتي وأتقدم للمشاريع
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.divider} />

        <InputField
          label="الاسم الكامل"
          placeholder="محمد بن أحمد"
          value={name}
          onChangeText={setName}
          icon="person-outline"
          error={errors.name}
        />
        <InputField
          label="البريد الإلكتروني"
          placeholder="example@AM Work.dz"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          icon="mail-outline"
          error={errors.email}
        />
        <InputField
          label="رقم الهاتف (اختياري)"
          placeholder="+213 5XX XXX XXX"
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
          icon="call-outline"
        />
        <InputField
          label="الولاية / المدينة (اختياري)"
          placeholder="الجزائر العاصمة"
          value={location}
          onChangeText={setLocation}
          icon="location-outline"
        />
        <InputField
          label="كلمة المرور"
          placeholder="••••••••"
          value={password}
          onChangeText={setPassword}
          icon="lock-closed-outline"
          isPassword
          error={errors.password}
        />
        <InputField
          label="تأكيد كلمة المرور"
          placeholder="••••••••"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          icon="lock-closed-outline"
          isPassword
          error={errors.confirmPassword}
        />

        <View style={styles.termsRow}>
          <Text style={styles.termsText}>بإنشاء الحساب، أوافق على </Text>
          <TouchableOpacity>
            <Text style={styles.termsLink}>شروط الاستخدام</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={[styles.registerBtn, loading && styles.disabledBtn]}
          onPress={handleRegister}
          disabled={loading}
          activeOpacity={0.85}
        >
          {loading ? (
            <ActivityIndicator color={COLORS.white} />
          ) : (
            <>
              <Text style={styles.registerText}>إنشاء الحساب</Text>
              <Ionicons name="arrow-back" size={18} color={COLORS.white} />
            </>
          )}
        </TouchableOpacity>

        <View style={styles.loginRow}>
          <TouchableOpacity onPress={() => navigation.navigate('Login')}>
            <Text style={styles.loginLink}>تسجيل الدخول</Text>
          </TouchableOpacity>
          <Text style={styles.loginText}>لديك حساب؟</Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.background },

  header: {
    backgroundColor: COLORS.primaryDark,
    paddingTop: 50,
    paddingBottom: 24,
    paddingHorizontal: SIZES.md,
    alignItems: 'center',
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    gap: 4,
  },
  backBtn: { position: 'absolute', top: 50, right: SIZES.md, padding: 8 },
  logo: { width: 180, height: 84, },
  headerTitle: { fontFamily: CAIRO.extraBold, fontSize: 20, color: COLORS.white },
  headerSub: { fontFamily: CAIRO.regular, fontSize: 13, color: 'rgba(255,255,255,0.75)' },

  body: { flex: 1 },
  bodyContent: { padding: SIZES.md, paddingTop: SIZES.lg },

  sectionLabel: {
    fontFamily: CAIRO.bold,
    fontSize: 15,
    color: COLORS.textDark,
    textAlign: 'auto' as any,
    marginBottom: SIZES.sm,
  },
  roleRow: { flexDirection: 'row-reverse', gap: SIZES.sm, marginBottom: SIZES.md },
  roleCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: SIZES.borderRadius,
    borderWidth: 2,
    borderColor: COLORS.border,
    padding: SIZES.md,
    alignItems: 'center',
    gap: 6,
    ...SHADOWS.small,
  },
  roleCardActiveBlue: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  roleCardActiveGreen: { backgroundColor: COLORS.secondary, borderColor: COLORS.secondary },
  roleTitle: { fontFamily: CAIRO.bold, fontSize: 14, color: COLORS.textDark },
  roleActiveTxt: { color: COLORS.white },
  roleSub: { fontFamily: CAIRO.regular, fontSize: 11, color: COLORS.textLight, textAlign: 'center' },
  roleSubActive: { color: 'rgba(255,255,255,0.8)' },

  divider: { height: 1, backgroundColor: COLORS.border, marginBottom: SIZES.md },

  termsRow: {
    flexDirection: 'row-reverse',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginBottom: SIZES.md,
  },
  termsText: { fontFamily: CAIRO.regular, fontSize: 12, color: COLORS.textLight },
  termsLink: { fontFamily: CAIRO.semiBold, fontSize: 12, color: COLORS.primary },

  registerBtn: {
    backgroundColor: COLORS.primary,
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 15,
    borderRadius: SIZES.borderRadiusXl,
    marginBottom: SIZES.md,
    ...SHADOWS.medium,
  },
  disabledBtn: { opacity: 0.7 },
  registerText: { fontFamily: CAIRO.bold, color: COLORS.white, fontSize: 16 },

  loginRow: {
    flexDirection: 'row-reverse',
    justifyContent: 'center',
    gap: 6,
    paddingBottom: 28,
  },
  loginText: { fontFamily: CAIRO.regular, fontSize: 14, color: COLORS.textMedium },
  loginLink: { fontFamily: CAIRO.bold, fontSize: 14, color: COLORS.primary },
});
