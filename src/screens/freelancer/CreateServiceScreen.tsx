import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator, StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOWS, CAIRO } from '../../constants/theme';
import { useApp } from '../../context/AppContext';
import { CATEGORIES } from '../../data/mockData';
import InputField from '../../components/InputField';
import ScreenHeader from '../../components/ScreenHeader';
import Toast from '../../components/Toast';

const COVER_COLORS = ['#1B4F8A', '#10B981', '#8B5CF6', '#EC4899', '#F59E0B', '#EF4444', '#0EA5E9', '#6366F1'];
const DELIVERY_OPTIONS = [1, 3, 5, 7, 14, 21, 30];

export default function CreateServiceScreen({ navigation, route }: any) {
  const existingService = route.params?.service;
  const { currentUser, addService, updateService } = useApp();

  const [title, setTitle] = useState(existingService?.title || '');
  const [description, setDescription] = useState(existingService?.description || '');
  const [category, setCategory] = useState(existingService?.category || '');
  const [price, setPrice] = useState(existingService?.price?.toString() || '');
  const [deliveryDays, setDeliveryDays] = useState(existingService?.deliveryDays || 7);
  const [coverColor, setCoverColor] = useState(existingService?.coverColor || COVER_COLORS[0]);
  const [tagInput, setTagInput] = useState('');
  const [tags, setTags] = useState<string[]>(existingService?.tags || []);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({ visible: false, message: '', type: 'success' as any });

  const addTag = () => {
    if (tagInput.trim() && !tags.includes(tagInput.trim()) && tags.length < 5) {
      setTags([...tags, tagInput.trim()]);
      setTagInput('');
    }
  };

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!title.trim() || title.trim().length < 5) errs.title = 'العنوان يجب أن يكون 5 أحرف على الأقل';
    if (!description.trim() || description.trim().length < 30)
      errs.description = 'الوصف يجب أن يكون 30 حرفاً على الأقل';
    if (!category) errs.category = 'يرجى اختيار الفئة';
    if (!price || isNaN(Number(price)) || Number(price) < 500)
      errs.price = 'السعر يجب أن يكون 500 دج على الأقل';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate() || !currentUser) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));

    if (existingService) {
      await updateService({
        ...existingService,
        title: title.trim(),
        description: description.trim(),
        category,
        price: Number(price),
        deliveryDays,
        coverColor,
        tags,
      });
    } else {
      await addService({
        title: title.trim(),
        description: description.trim(),
        category,
        price: Number(price),
        deliveryDays,
        freelancerId: currentUser.id,
        freelancerName: currentUser.name,
        freelancerAvatar: currentUser.avatar,
        coverColor,
        tags,
        isActive: true,
      });
    }
    setLoading(false);
    setToast({
      visible: true,
      message: existingService ? 'تم تحديث الخدمة بنجاح!' : 'تم نشر الخدمة بنجاح! 🎉',
      type: 'success',
    });
    setTimeout(() => navigation.goBack(), 2000);
  };

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />
      <Toast visible={toast.visible} message={toast.message} type={toast.type} onHide={() => setToast((t) => ({ ...t, visible: false }))} />
      <ScreenHeader
        title={existingService ? 'تعديل الخدمة' : 'إضافة خدمة جديدة'}
        onBack={() => navigation.goBack()}
      />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={[styles.previewCard, { backgroundColor: coverColor }]}>
          <Ionicons name="briefcase-outline" size={40} color="rgba(255,255,255,0.8)" />
          <Text style={styles.previewTitle} numberOfLines={2}>{title || 'عنوان الخدمة'}</Text>
          {price ? <Text style={styles.previewPrice}>{Number(price).toLocaleString()} دج</Text> : null}
        </View>

        <View style={styles.colorPicker}>
          <Text style={styles.fieldLabel}>لون الغلاف:</Text>
          <View style={styles.colorsRow}>
            {COVER_COLORS.map((c) => (
              <TouchableOpacity
                key={c}
                style={[styles.colorDot, { backgroundColor: c }, coverColor === c && styles.colorDotActive]}
                onPress={() => setCoverColor(c)}
              >
                {coverColor === c && <Ionicons name="checkmark" size={14} color={COLORS.white} />}
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <InputField
          label="عنوان الخدمة"
          placeholder="مثال: تصميم شعار احترافي لعلامتك التجارية"
          value={title}
          onChangeText={setTitle}
          error={errors.title}
        />

        <InputField
          label="وصف الخدمة"
          placeholder="اشرح ما تقدمه، ما يميزك، وما يحصل عليه العميل..."
          value={description}
          onChangeText={setDescription}
          multiline
          numberOfLines={5}
          error={errors.description}
          style={{ minHeight: 100, textAlignVertical: 'top' } as any}
        />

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
              label="سعر الخدمة (دج)"
              placeholder="5000"
              value={price}
              onChangeText={setPrice}
              keyboardType="numeric"
              error={errors.price}
            />
          </View>
          <View style={{ flex: 1 }}>
            <View style={styles.deliveryGroup}>
              <Text style={styles.fieldLabel}>مدة التسليم</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
                {DELIVERY_OPTIONS.map((d) => (
                  <TouchableOpacity
                    key={d}
                    style={[styles.dayChip, deliveryDays === d && styles.dayChipActive]}
                    onPress={() => setDeliveryDays(d)}
                  >
                    <Text style={[styles.dayText, deliveryDays === d && styles.dayTextActive]}>{d}د</Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          </View>
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.fieldLabel}>الكلمات المفتاحية (حتى 5)</Text>
          <View style={styles.tagInputRow}>
            <TouchableOpacity
              style={styles.addTagBtn}
              onPress={addTag}
              disabled={tags.length >= 5}
            >
              <Ionicons name="add" size={20} color={COLORS.white} />
            </TouchableOpacity>
            <InputField
              label=""
              placeholder="مثال: تصميم"
              value={tagInput}
              onChangeText={setTagInput}
              onSubmitEditing={addTag}
              returnKeyType="done"
              style={{ flex: 1 } as any}
            />
          </View>
          {tags.length > 0 && (
            <View style={styles.tagsWrap}>
              {tags.map((t) => (
                <TouchableOpacity
                  key={t}
                  style={styles.tagChip}
                  onPress={() => setTags(tags.filter((x) => x !== t))}
                >
                  <Ionicons name="close" size={12} color={COLORS.secondary} />
                  <Text style={styles.tagText}>{t}</Text>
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
              <Text style={styles.submitText}>{existingService ? 'حفظ التعديلات' : 'نشر الخدمة'}</Text>
              <Ionicons
                name={existingService ? 'save-outline' : 'rocket-outline'}
                size={20}
                color={COLORS.white}
              />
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
  previewCard: {
    height: 140,
    borderRadius: SIZES.borderRadius,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginBottom: SIZES.md,
    ...SHADOWS.medium,
  },
  previewTitle: {
    fontFamily: CAIRO.bold,
    color: COLORS.white,
    fontSize: 15,
    textAlign: 'center',
    paddingHorizontal: SIZES.md,
  },
  previewPrice: { fontFamily: CAIRO.semiBold, color: 'rgba(255,255,255,0.9)', fontSize: 13 },
  colorPicker: { marginBottom: SIZES.md },
  colorsRow: { flexDirection: 'row-reverse', gap: SIZES.sm, marginTop: 6, flexWrap: 'wrap' },
  colorDot: {
    width: 34, height: 34, borderRadius: 17,
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 2, borderColor: 'transparent',
  },
  colorDotActive: { borderColor: COLORS.textDark },
  fieldGroup: { marginBottom: SIZES.md },
  fieldLabel: {
    fontFamily: CAIRO.semiBold,
    fontSize: 13,
    color: COLORS.textMedium,
    textAlign: 'auto' as any,
    marginBottom: 4,
  },
  required: { color: COLORS.error },
  errorText: { fontFamily: CAIRO.regular, fontSize: 12, color: COLORS.error, textAlign: 'auto' as any, marginBottom: 4 },
  catChip: {
    paddingHorizontal: SIZES.md, paddingVertical: 8,
    borderRadius: 20, backgroundColor: COLORS.white,
    borderWidth: 1.5, borderColor: COLORS.border,
  },
  catChipActive: { backgroundColor: COLORS.secondary, borderColor: COLORS.secondary },
  catText: { fontFamily: CAIRO.semiBold, fontSize: 13, color: COLORS.textMedium },
  catTextActive: { color: COLORS.white },
  row: { flexDirection: 'row-reverse', gap: SIZES.sm },
  deliveryGroup: { flex: 1 },
  dayChip: {
    paddingHorizontal: 12, paddingVertical: 8, borderRadius: 20,
    backgroundColor: COLORS.white, borderWidth: 1.5, borderColor: COLORS.border,
  },
  dayChipActive: { backgroundColor: COLORS.secondary, borderColor: COLORS.secondary },
  dayText: { fontFamily: CAIRO.semiBold, fontSize: 13, color: COLORS.textMedium },
  dayTextActive: { color: COLORS.white },
  tagInputRow: { flexDirection: 'row-reverse', gap: SIZES.sm, alignItems: 'flex-end' },
  addTagBtn: {
    width: 50, height: 50, borderRadius: SIZES.borderRadiusSm,
    backgroundColor: COLORS.secondary, alignItems: 'center', justifyContent: 'center',
  },
  tagsWrap: { flexDirection: 'row-reverse', flexWrap: 'wrap', gap: 8, marginTop: 4 },
  tagChip: {
    flexDirection: 'row-reverse', alignItems: 'center', gap: 5,
    backgroundColor: COLORS.secondaryLight, borderRadius: 20,
    paddingHorizontal: 10, paddingVertical: 5,
  },
  tagText: { fontFamily: CAIRO.semiBold, fontSize: 12, color: COLORS.secondary },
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
