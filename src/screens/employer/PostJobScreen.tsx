import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, StatusBar, ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOWS, CAIRO } from '../../constants/theme';
import { useApp } from '../../context/AppContext';
import { CATEGORIES } from '../../data/mockData';
import InputField from '../../components/InputField';
import ScreenHeader from '../../components/ScreenHeader';
import Toast from '../../components/Toast';

const LEVELS = [
  { value: 'beginner', label: 'مبتدئ', desc: 'مشروع بسيط، لا يتطلب خبرة كبيرة' },
  { value: 'intermediate', label: 'متوسط', desc: 'يتطلب خبرة لا تقل عن سنتين' },
  { value: 'expert', label: 'خبير', desc: 'مشروع متقدم يتطلب خبرة واسعة' },
];

export default function PostJobScreen({ navigation }: any) {
  const { currentUser, addJob } = useApp();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [budget, setBudget] = useState('');
  const [deadline, setDeadline] = useState('');
  const [level, setLevel] = useState<'beginner' | 'intermediate' | 'expert'>('intermediate');
  const [skillInput, setSkillInput] = useState('');
  const [skills, setSkills] = useState<string[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({ visible: false, message: '', type: 'success' as any });

  const showToast = (msg: string, type: 'success' | 'error' = 'success') =>
    setToast({ visible: true, message: msg, type });

  const addSkill = () => {
    if (skillInput.trim() && !skills.includes(skillInput.trim())) {
      setSkills([...skills, skillInput.trim()]);
      setSkillInput('');
    }
  };

  const removeSkill = (skill: string) => setSkills(skills.filter((s) => s !== skill));

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!title.trim() || title.trim().length < 5) errs.title = 'العنوان يجب أن يكون 5 أحرف على الأقل';
    if (!description.trim() || description.trim().length < 20) errs.description = 'الوصف يجب أن يكون 20 حرفاً على الأقل';
    if (!category) errs.category = 'يرجى اختيار الفئة';
    if (!budget || isNaN(Number(budget)) || Number(budget) <= 0) errs.budget = 'يرجى إدخال ميزانية صحيحة';
    if (!deadline.trim()) errs.deadline = 'يرجى تحديد الموعد النهائي';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate() || !currentUser) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    await addJob({
      title: title.trim(),
      description: description.trim(),
      category,
      budget: Number(budget),
      budgetType: 'fixed',
      deadline,
      employerId: currentUser.id,
      employerName: currentUser.name,
      employerAvatar: currentUser.avatar,
      skills,
      status: 'open',
      level,
    });
    setLoading(false);
    showToast('تم نشر مشروعك بنجاح! 🎉', 'success');
    setTimeout(() => navigation.goBack(), 2000);
  };

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />
      <Toast visible={toast.visible} message={toast.message} type={toast.type} onHide={() => setToast((t) => ({ ...t, visible: false }))} />
      <ScreenHeader title="نشر مشروع جديد" onBack={() => navigation.goBack()} />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.infoCard}>
          <Ionicons name="information-circle-outline" size={20} color={COLORS.primary} />
          <Text style={styles.infoText}>كلما كان وصفك أوضح، كلما حصلت على عروض أفضل وأسرع</Text>
        </View>

        <InputField
          label="عنوان المشروع"
          placeholder="مثال: تطوير متجر إلكتروني بـ WooCommerce"
          value={title}
          onChangeText={setTitle}
          error={errors.title}
          multiline={false}
        />

        <View style={styles.fieldWrap}>
          <Text style={styles.fieldLabel}>
            وصف المشروع <Text style={styles.required}>*</Text>
          </Text>
          <InputField
            label=""
            placeholder="اشرح المشروع بالتفصيل: ماذا تريد؟ ما المطلوب تحديداً؟ ما هي توقعاتك؟"
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={5}
            error={errors.description}
            style={{ minHeight: 100, textAlignVertical: 'top' } as any}
          />
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.fieldLabel}>
            الفئة <Text style={styles.required}>*</Text>
          </Text>
          {errors.category && <Text style={styles.errorText}>{errors.category}</Text>}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8, paddingVertical: 8 }}>
            {CATEGORIES.map((cat) => (
              <TouchableOpacity
                key={cat}
                style={[styles.catChip, category === cat && styles.catChipActive]}
                onPress={() => setCategory(cat)}
              >
                <Text style={[styles.catText, category === cat && styles.catTextActive]}>{cat}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <View style={styles.row}>
          <View style={{ flex: 1 }}>
            <InputField
              label="الميزانية (دج)"
              placeholder="50000"
              value={budget}
              onChangeText={setBudget}
              keyboardType="numeric"
              error={errors.budget}
            />
          </View>
          <View style={{ flex: 1 }}>
            <InputField
              label="الموعد النهائي"
              placeholder="2025-07-31"
              value={deadline}
              onChangeText={setDeadline}
              error={errors.deadline}
            />
          </View>
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.fieldLabel}>مستوى الخبرة المطلوب</Text>
          {LEVELS.map((l) => (
            <TouchableOpacity
              key={l.value}
              style={[styles.levelCard, level === l.value && styles.levelCardActive]}
              onPress={() => setLevel(l.value as any)}
            >
                 <View style={styles.levelInfo}>
                <Text style={[styles.levelLabel, level === l.value && { color: COLORS.primary }]}>{l.label}</Text>
                <Text style={styles.levelDesc}>{l.desc}</Text>
              </View>
              <View style={[styles.levelRadio, level === l.value && styles.levelRadioActive]}>
                {level === l.value && <View style={styles.levelRadioDot} />}
              </View>
           
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.fieldLabel}>المهارات المطلوبة</Text>
          <View style={styles.skillInputRow}>
            <TouchableOpacity style={styles.addSkillBtn} onPress={addSkill}>
              <Ionicons name="add" size={20} color={COLORS.white} />
            </TouchableOpacity>
            <View style={{ flex: 1 }}>
              <InputField
                label=""
                placeholder="مثال: React Native"
                value={skillInput}
                onChangeText={setSkillInput}
                onSubmitEditing={addSkill}
                returnKeyType="done"
                wrapperStyle={{ marginBottom: 0 }}
              />
            </View>
          </View>
          {skills.length > 0 && (
            <View style={styles.skillsWrap}>
              {skills.map((s) => (
                <TouchableOpacity key={s} style={styles.skillTag} onPress={() => removeSkill(s)}>
                  <Ionicons name="close" size={12} color={COLORS.primary} />
                  <Text style={styles.skillText}>{s}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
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
              <Text style={styles.submitText}>نشر المشروع</Text>
              <Ionicons name="rocket-outline" size={20} color={COLORS.white} />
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
  infoCard: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#EFF6FF',
    borderRadius: SIZES.borderRadiusSm,
    padding: SIZES.sm + 4,
    marginBottom: SIZES.md,
    borderLeftWidth: 3,
    borderLeftColor: COLORS.primary,
  },
  infoText: {
    flex: 1,
    fontFamily: CAIRO.regular,
    fontSize: 13,
    color: COLORS.textMedium,
    textAlign: 'auto' as any,
    lineHeight: 20,
  },
  fieldWrap: { marginBottom: 0 },
  fieldGroup: { marginBottom: SIZES.md },
  fieldLabel: {
    fontFamily: CAIRO.semiBold,
    fontSize: 13,
    color: COLORS.textMedium,
    textAlign: 'auto' as any,
    marginBottom: 8,
  },
  required: { color: COLORS.error },
  errorText: { fontFamily: CAIRO.regular, fontSize: 12, color: COLORS.error, textAlign: 'auto' as any, marginBottom: 4 },
  catChip: {
    paddingHorizontal: SIZES.md, paddingVertical: 8,
    borderRadius: 20, backgroundColor: COLORS.white,
    borderWidth: 1.5, borderColor: COLORS.border,
  },
  catChipActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  catText: { fontFamily: CAIRO.semiBold, fontSize: 13, color: COLORS.textMedium },
  catTextActive: { color: COLORS.white },
  row: { flexDirection: 'row-reverse', gap: SIZES.sm },
  levelCard: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 12,
    backgroundColor: COLORS.white,
    borderRadius: SIZES.borderRadiusSm,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    padding: SIZES.sm + 4,
    marginBottom: SIZES.sm,
  },
  levelCardActive: { borderColor: COLORS.primary, backgroundColor: '#EFF6FF' },
  levelRadio: {
    width: 20, height: 20, borderRadius: 10,
    borderWidth: 2, borderColor: COLORS.border,
    alignItems: 'center', justifyContent: 'center',
  },
  levelRadioActive: { borderColor: COLORS.primary },
  levelRadioDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: COLORS.primary },
  levelInfo: { flex: 1,  },
  levelLabel: { fontFamily: CAIRO.bold, fontSize: 14, color: COLORS.textDark },
  levelDesc: { fontFamily: CAIRO.regular, fontSize: 12, color: COLORS.textLight, marginTop: 2 },
  skillInputRow: { flexDirection: 'row-reverse', gap: SIZES.sm, alignItems: 'flex-end' },
  addSkillBtn: {
    width: 50, height: 50, borderRadius: SIZES.borderRadiusSm,
    backgroundColor: COLORS.primary, alignItems: 'center', justifyContent: 'center',
  },
  skillsWrap: { flexDirection: 'row-reverse', flexWrap: 'wrap', gap: 8, marginTop: 4 },
  skillTag: {
    flexDirection: 'row-reverse', alignItems: 'center', gap: 5,
    backgroundColor: '#EFF6FF', borderRadius: 20,
    paddingHorizontal: 10, paddingVertical: 5,
    borderWidth: 1, borderColor: COLORS.primary + '40',
  },
  skillText: { fontFamily: CAIRO.semiBold, fontSize: 13, color: COLORS.primary },
  submitBtn: {
    backgroundColor: COLORS.primary,
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    paddingVertical: 16,
    borderRadius: SIZES.borderRadiusXl,
    marginTop: SIZES.md,
    ...SHADOWS.medium,
  },
  disabledBtn: { opacity: 0.7 },
  submitText: { fontFamily: CAIRO.bold, color: COLORS.white, fontSize: 16 },
});
