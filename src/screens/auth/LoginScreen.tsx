import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView, Image,
  KeyboardAvoidingView, Platform, ActivityIndicator, StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOWS, CAIRO } from '../../constants/theme';
import { useApp } from '../../context/AppContext';
import InputField from '../../components/InputField';
import Toast from '../../components/Toast';

const LOGO = require('../../../assets/logo.png');

export default function LoginScreen({ navigation }: any) {
  const { login } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({ visible: false, message: '', type: 'success' as any });

  const showToast = (message: string, type: 'success' | 'error' = 'success') =>
    setToast({ visible: true, message, type });

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!email.trim()) errs.email = 'البريد الإلكتروني مطلوب';
    else if (!/\S+@\S+\.\S+/.test(email)) errs.email = 'البريد الإلكتروني غير صحيح';
    if (!password) errs.password = 'كلمة المرور مطلوبة';
    else if (password.length < 6) errs.password = 'كلمة المرور يجب أن تكون 6 أحرف على الأقل';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleLogin = async () => {
    if (!validate()) return;
    setLoading(true);
    const result = await login(email.trim(), password);
    setLoading(false);
    if (!result.success) showToast(result.message, 'error');
  };

  const demoLogin = async (userEmail: string) => {
    setLoading(true);
    const result = await login(userEmail, '123456');
    setLoading(false);
    if (!result.success) showToast(result.message, 'error');
  };

  return (
    <KeyboardAvoidingView style={styles.root} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />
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

        {/* Logo */}
        <View style={{width:100,height:100,backgroundColor:COLORS.white,borderRadius:99999999999,justifyContent:'center',alignItems:'center',marginBottom:8,...SHADOWS.medium}}>

        <Image source={LOGO} style={styles.logo} resizeMode="contain" />
        </View>
        <Text style={styles.headerSub}>سجّل دخولك للمتابعة</Text>
      </View>

      <ScrollView
        style={styles.body}
        contentContainerStyle={styles.bodyContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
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
          label="كلمة المرور"
          placeholder="••••••••"
          value={password}
          onChangeText={setPassword}
          icon="lock-closed-outline"
          isPassword
          error={errors.password}
    
        />

        <TouchableOpacity style={styles.forgotBtn}>
          <Text style={styles.forgotText}>نسيت كلمة المرور؟</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.loginBtn, loading && styles.disabledBtn]}
          onPress={handleLogin}
          disabled={loading}
          activeOpacity={0.85}
        >
          {loading ? (
            <ActivityIndicator color={COLORS.white} />
          ) : (
            <>
              <Text style={styles.loginText}>تسجيل الدخول</Text>
              <Ionicons name="arrow-back" size={18} color={COLORS.white} />
            </>
          )}
        </TouchableOpacity>

        {/* Divider */}
        <View style={styles.dividerRow}>
          <View style={styles.divider} />
          <Text style={styles.dividerText}>أو جرّب الحسابات التجريبية</Text>
          <View style={styles.divider} />
        </View>

        {/* Demo accounts */}
        <Text style={styles.demoTitle}>حسابات جاهزة للعرض أمام الأساتذة:</Text>
        <View style={styles.demoCards}>
          <TouchableOpacity
            style={[styles.demoCard, { borderColor: COLORS.primary }]}
            onPress={() => demoLogin('ahmed@AM Work.dz')}
          >
            <Ionicons name="business-outline" size={22} color={COLORS.primary} />
            <Text style={[styles.demoCardTitle, { color: COLORS.primary }]}>صاحب عمل</Text>
            <Text style={styles.demoCardSub}>علاء طير</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.demoCard, { borderColor: COLORS.secondary }]}
            onPress={() => demoLogin('youcef@AM Work.dz')}
          >
            <Ionicons name="code-slash-outline" size={22} color={COLORS.secondary} />
            <Text style={[styles.demoCardTitle, { color: COLORS.secondary }]}>مستقل</Text>
            <Text style={styles.demoCardSub}>صلاح ثابت</Text>
          </TouchableOpacity>
        </View>

        {/* Sign up link */}
        <View style={styles.signupRow}>
          <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
            <Text style={styles.signupLink}>إنشاء حساب جديد</Text>
          </TouchableOpacity>
          <Text style={styles.signupText}>ليس لديك حساب؟</Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.background },

  /* ── Header ── */
  header: {
    backgroundColor: COLORS.primary,
    paddingTop: 50,
    paddingBottom: 36,
    alignItems: 'center',
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  backBtn: { position: 'absolute', top: 50, right: SIZES.md, padding: 8 },
  logo: { width: 180, height: 84, },
  headerSub: {
    fontFamily: CAIRO.regular,
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
  },

  /* ── Body ── */
  body: { flex: 1 },
  bodyContent: { padding: SIZES.md, paddingTop: SIZES.xl },

  forgotBtn: { alignItems: 'flex-end', marginTop: -8, marginBottom: SIZES.md },
  forgotText: { fontFamily: CAIRO.semiBold, fontSize: 13, color: COLORS.primary,alignSelf:'flex-start' },

  loginBtn: {
    backgroundColor: COLORS.primary,
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 15,
    borderRadius: SIZES.borderRadiusXl,
    marginBottom: SIZES.lg,
    ...SHADOWS.medium,
  },
  disabledBtn: { opacity: 0.7 },
  loginText: { fontFamily: CAIRO.bold, color: COLORS.white, fontSize: 16 },

  /* ── Divider ── */
  dividerRow: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 10,
    marginBottom: SIZES.md,
  },
  divider: { flex: 1, height: 1, backgroundColor: COLORS.border },
  dividerText: { fontFamily: CAIRO.regular, fontSize: 12, color: COLORS.textLight },

  /* ── Demo ── */
  demoTitle: {
    fontFamily: CAIRO.semiBold,
    fontSize: 13,
    color: COLORS.textMedium,
    textAlign: 'auto' as any,
    marginBottom: SIZES.sm,
  },
  demoCards: { flexDirection: 'row-reverse', gap: SIZES.sm, marginBottom: SIZES.lg },
  demoCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: SIZES.borderRadius,
    borderWidth: 2,
    padding: SIZES.sm + 4,
    alignItems: 'center',
    gap: 6,
    ...SHADOWS.small,
  },
  demoCardTitle: { fontFamily: CAIRO.bold, fontSize: 13 },
  demoCardSub: { fontFamily: CAIRO.regular, fontSize: 11, color: COLORS.textLight },

  /* ── Signup link ── */
  signupRow: {
    flexDirection: 'row-reverse',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    paddingBottom: 28,
  },
  signupText: { fontFamily: CAIRO.regular, fontSize: 14, color: COLORS.textMedium },
  signupLink: { fontFamily: CAIRO.bold, fontSize: 14, color: COLORS.primary ,},
});
