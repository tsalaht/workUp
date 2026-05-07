import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  ActivityIndicator, StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOWS, CAIRO } from '../../constants/theme';
import { useApp } from '../../context/AppContext';
import InputField from '../../components/InputField';
import ScreenHeader from '../../components/ScreenHeader';
import Toast from '../../components/Toast';

export default function SubmitProposalScreen({ navigation, route }: any) {
  const { job } = route.params;
  const { currentUser, submitBid } = useApp();
  const [amount, setAmount] = useState('');
  const [deliveryDays, setDeliveryDays] = useState('');
  const [coverLetter, setCoverLetter] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({ visible: false, message: '', type: 'success' as any });

  const showToast = (msg: string, type: 'success' | 'error' = 'success') =>
    setToast({ visible: true, message: msg, type });

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!amount || isNaN(Number(amount)) || Number(amount) <= 0) errs.amount = 'يرجى إدخال مبلغ صحيح';
    if (Number(amount) > job.budget * 1.5)
      errs.amount = `المبلغ يتجاوز الميزانية بشكل كبير (${job.budget.toLocaleString()} دج)`;
    if (!deliveryDays || isNaN(Number(deliveryDays)) || Number(deliveryDays) <= 0)
      errs.deliveryDays = 'يرجى إدخال عدد أيام صحيح';
    if (!coverLetter.trim() || coverLetter.trim().length < 30)
      errs.coverLetter = 'رسالة التقديم يجب أن تكون 30 حرفاً على الأقل';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate() || !currentUser) return;
    setLoading(true);
    const result = await submitBid({
      jobId: job.id,
      jobTitle: job.title,
      freelancerId: currentUser.id,
      freelancerName: currentUser.name,
      freelancerAvatar: currentUser.avatar,
      freelancerRating: currentUser.rating,
      amount: Number(amount),
      deliveryDays: Number(deliveryDays),
      coverLetter: coverLetter.trim(),
    });
    setLoading(false);
    if (result.success) {
      showToast('تم إرسال عرضك بنجاح! سيتواصل معك صاحب المشروع قريباً', 'success');
      setTimeout(() => navigation.goBack(), 2500);
    } else {
      showToast(result.message, 'error');
    }
  };

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />
      <Toast visible={toast.visible} message={toast.message} type={toast.type} onHide={() => setToast((t) => ({ ...t, visible: false }))} />
      <ScreenHeader title="تقديم عرض سعر" onBack={() => navigation.goBack()} />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.jobSummary}>
          <Text style={styles.jobLabel}>المشروع:</Text>
          <Text style={styles.jobTitle}>{job.title}</Text>
          <View style={styles.jobMeta}>
            <View style={styles.metaChip}>
              <Ionicons name="cash-outline" size={13} color={COLORS.secondary} />
              <Text style={styles.metaText}>الميزانية: {job.budget.toLocaleString()} دج</Text>
            </View>
            <View style={styles.metaChip}>
              <Ionicons name="people-outline" size={13} color={COLORS.primary} />
              <Text style={styles.metaText}>{job.bidsCount} عرض مقدَّم</Text>
            </View>
          </View>
        </View>

        <View style={styles.tipsCard}>
          <Text style={styles.tipsTitle}>نصائح لعرض ناجح:</Text>
          {[
            'اشرح كيف ستحل المشكلة، لا فقط خبرتك',
            'حدد مبلغاً واقعياً ومبرراً',
            'اكتب رسالة شخصية وليست نموذجية',
          ].map((tip, i) => (
            <View key={i} style={styles.tipRow}>
              <Text style={styles.tipText}>{tip}</Text>
              <Ionicons name="bulb-outline" size={14} color={COLORS.warning} />
            </View>
          ))}
        </View>

        <View style={styles.row}>
          <View style={{ flex: 1 }}>
            <InputField
              label="عرضك (دج)"
              placeholder={job.budget.toString()}
              value={amount}
              onChangeText={setAmount}
              keyboardType="numeric"
              error={errors.amount}
            />
          </View>
          <View style={{ flex: 1 }}>
            <InputField
              label="مدة التسليم (يوم)"
              placeholder="14"
              value={deliveryDays}
              onChangeText={setDeliveryDays}
              keyboardType="numeric"
              error={errors.deliveryDays}
            />
          </View>
        </View>

        {amount && Number(amount) > 0 && (
          <View style={[
            styles.priceComparison,
            { backgroundColor: Number(amount) <= job.budget ? COLORS.secondaryLight : COLORS.warningLight },
          ]}>
            <Ionicons
              name={Number(amount) <= job.budget ? 'checkmark-circle-outline' : 'warning-outline'}
              size={16}
              color={Number(amount) <= job.budget ? COLORS.secondary : COLORS.warning}
            />
            <Text style={[
              styles.priceCompText,
              { color: Number(amount) <= job.budget ? COLORS.secondaryDark : COLORS.warning },
            ]}>
              {Number(amount) <= job.budget
                ? `عرضك ضمن الميزانية. تفاوت: ${(job.budget - Number(amount)).toLocaleString()} دج`
                : `عرضك يتجاوز الميزانية بـ ${(Number(amount) - job.budget).toLocaleString()} دج`}
            </Text>
          </View>
        )}

        <View style={styles.fieldGroup}>
          <Text style={styles.fieldLabel}>
            رسالة التقديم <Text style={styles.required}>*</Text>
          </Text>
          <Text style={styles.fieldHint}>اشرح سبب اهتمامك، خبرتك ذات الصلة، وكيف ستنجز المشروع</Text>
          <InputField
            label=""
            placeholder="مرحباً، أنا [اسمك] ومتخصص في [المجال]..."
            value={coverLetter}
            onChangeText={setCoverLetter}
            multiline
            numberOfLines={7}
            error={errors.coverLetter}
            style={{ minHeight: 140, textAlignVertical: 'top' } as any}
          />
          <Text style={[styles.charCount, { color: coverLetter.length >= 30 ? COLORS.secondary : COLORS.textLight }]}>
            {coverLetter.length} حرف {coverLetter.length >= 30 ? '✓' : '(الحد الأدنى 30)'}
          </Text>
        </View>

        <TouchableOpacity
          style={[styles.submitBtn, loading && styles.disabledBtn]}
          onPress={handleSubmit}
          disabled={loading}
          activeOpacity={0.85}
        >
          {loading ? (
            <ActivityIndicator color={COLORS.white} />
          ) : (
            <>
              <Text style={styles.submitText}>إرسال العرض</Text>
              <Ionicons name="send-outline" size={20} color={COLORS.white} />
            </>
          )}
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: SIZES.md, paddingBottom: 40 },
  jobSummary: {
    backgroundColor: COLORS.white,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.md,
    marginBottom: SIZES.md,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.secondary,
    ...SHADOWS.small,
  },
  jobLabel: { fontFamily: CAIRO.regular, fontSize: 11, color: COLORS.textLight, textAlign: 'auto' as any },
  jobTitle: {
    fontFamily: CAIRO.bold,
    fontSize: 15,
    color: COLORS.textDark,
    textAlign: 'auto' as any,
    marginVertical: 4,
    lineHeight: 22,
  },
  jobMeta: { flexDirection: 'row-reverse', gap: SIZES.sm, marginTop: 4 },
  metaChip: { flexDirection: 'row-reverse', alignItems: 'center', gap: 4 },
  metaText: { fontFamily: CAIRO.regular, fontSize: 12, color: COLORS.textMedium },
  tipsCard: {
    backgroundColor: COLORS.warningLight,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.md,
    marginBottom: SIZES.md,
  },
  tipsTitle: { fontFamily: CAIRO.bold, fontSize: 13, color: COLORS.textDark, textAlign: 'auto' as any, marginBottom: 8 },
  tipRow: { flexDirection: 'row-reverse', alignItems: 'center', gap: 8, marginBottom: 5 },
  tipText: { flex: 1, fontFamily: CAIRO.regular, fontSize: 12, color: COLORS.textMedium, textAlign: 'auto' as any, lineHeight: 18 },
  row: { flexDirection: 'row-reverse', gap: SIZES.sm },
  priceComparison: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 8,
    borderRadius: SIZES.borderRadiusSm,
    padding: SIZES.sm + 4,
    marginBottom: SIZES.md,
    marginTop: -SIZES.sm,
  },
  priceCompText: {
    fontFamily: CAIRO.semiBold,
    fontSize: 12,
    flex: 1,
    textAlign: 'auto' as any,
  },
  fieldGroup: { marginBottom: SIZES.md },
  fieldLabel: {
    fontFamily: CAIRO.semiBold,
    fontSize: 13,
    color: COLORS.textMedium,
    textAlign: 'auto' as any,
    marginBottom: 4,
  },
  fieldHint: {
    fontFamily: CAIRO.regular,
    fontSize: 12,
    color: COLORS.textLight,
    textAlign: 'auto' as any,
    marginBottom: 8,
    lineHeight: 18,
  },
  required: { color: COLORS.error },
  charCount: { fontFamily: CAIRO.regular, fontSize: 12, textAlign: 'auto' as any, marginTop: -8 },
  submitBtn: {
    backgroundColor: COLORS.secondary,
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    paddingVertical: 16,
    borderRadius: SIZES.borderRadiusXl,
    marginTop: SIZES.sm,
    ...SHADOWS.medium,
  },
  disabledBtn: { opacity: 0.7 },
  submitText: { fontFamily: CAIRO.bold, color: COLORS.white, fontSize: 16 },
});
