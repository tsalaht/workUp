import React, { useRef, useState, useCallback } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity,
  Dimensions, Animated, StatusBar, Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOWS, CAIRO } from '../constants/theme';

const { width, height } = Dimensions.get('window');
const LOGO = require('../../assets/logo.png');

const SLIDES = [
  {
    id: '1',
    icon: 'rocket-outline' as const,
    color: COLORS.primary,
    title: 'مرحباً بك في AM Work',
    subtitle: 'المنصة الجزائرية الأولى للعمل الحر وتوظيف المستقلين المحترفين',
    bg: COLORS.white,
    accent: '#EFF6FF',
  },
  {
    id: '2',
    icon: 'layers-outline' as const,
    color: COLORS.secondary,
    title: 'آلاف الخدمات في مكان واحد',
    subtitle: 'اطلب خدمات احترافية في التصميم، البرمجة، التسويق وأكثر بأسعار تناسب ميزانيتك',
    bg: COLORS.white,
    accent: '#F0FDF4',
  },
  {
    id: '3',
    icon: 'briefcase-outline' as const,
    color: '#8B5CF6',
    title: 'انشر مشروعك واختر أفضل عرض',
    subtitle: 'انشر مشروعك مجاناً وانتظر عروض المستقلين المحترفين، ثم اختر من يناسبك',
    bg: COLORS.white,
    accent: '#F5F3FF',
  },
  {
    id: '4',
    icon: 'shield-checkmark-outline' as const,
    color: COLORS.gold,
    title: 'آمن وموثوق بالكامل',
    subtitle: 'نظام دفع آمن ومضمون. احصل على عملك أو استرجع أموالك مع ضمان رضا العميل',
    bg: COLORS.white,
    accent: '#FFFBEB',
  },
];

export default function OnboardingScreen({ navigation }: any) {
  const [current, setCurrent] = useState(0);
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const slide = SLIDES[current];

  const animateTransition = useCallback((nextIndex: number) => {
    // Fade out + scale down
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 0, duration: 180, useNativeDriver: true }),
      Animated.timing(scaleAnim, { toValue: 0.92, duration: 180, useNativeDriver: true }),
    ]).start(() => {
      setCurrent(nextIndex);
      // Fade in + scale up
      Animated.parallel([
        Animated.timing(fadeAnim, { toValue: 1, duration: 220, useNativeDriver: true }),
        Animated.timing(scaleAnim, { toValue: 1, duration: 220, useNativeDriver: true }),
      ]).start();
    });
  }, [fadeAnim, scaleAnim]);

  const goNext = () => {
    if (current < SLIDES.length - 1) {
      animateTransition(current + 1);
    } else {
      navigation.replace('Login');
    }
  };

  const goTo = (index: number) => {
    if (index !== current) animateTransition(index);
  };

  const isLast = current === SLIDES.length - 1;

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      {/* Top bar */}
      <View style={styles.topBar}>
        <TouchableOpacity
          onPress={() => navigation.replace('Login')}
          style={styles.skipBtn}
        >
          <Text style={styles.skipText}>تخطي</Text>
        </TouchableOpacity>
        {/* Logo */}
        <Image source={LOGO} style={styles.logoSmall} resizeMode="contain" />
      </View>

      {/* Slide content */}
      <Animated.View
        style={[styles.slideWrap, { opacity: fadeAnim, transform: [{ scale: scaleAnim }] }]}
      >
        {/* Illustration circle */}
        <View style={[styles.illustrationOuter, { backgroundColor: slide.accent }]}>
          <View style={[styles.illustrationInner, { backgroundColor: slide.color }]}>
            <Ionicons name={slide.icon} size={56} color={COLORS.white} />
          </View>
        </View>

        {/* Text */}
        <Text style={styles.slideTitle}>{slide.title}</Text>
        <Text style={styles.slideSubtitle}>{slide.subtitle}</Text>
      </Animated.View>

      {/* Dot indicators */}
      <View style={styles.dotsRow}>
        {SLIDES.map((_, i) => (
          <TouchableOpacity key={i} onPress={() => goTo(i)}>
            <View
              style={[
                styles.dot,
                {
                  width: i === current ? 28 : 8,
                  backgroundColor: i === current ? slide.color : COLORS.border,
                },
              ]}
            />
          </TouchableOpacity>
        ))}
      </View>

      {/* Buttons */}
      <View style={styles.bottomSection}>
        <TouchableOpacity
          style={[styles.nextBtn, { backgroundColor: slide.color }]}
          onPress={goNext}
          activeOpacity={0.85}
        >
          <Ionicons name="arrow-back" size={20} color={COLORS.white} />
          <Text style={styles.nextText}>{isLast ? 'ابدأ الآن' : 'التالي'}</Text>
        </TouchableOpacity>

        {isLast && (
          <TouchableOpacity
            style={styles.signupBtn}
            onPress={() => navigation.replace('Signup')}
            activeOpacity={0.85}
          >
            <Text style={styles.signupText}>إنشاء حساب جديد</Text>
          </TouchableOpacity>
        )}

        {!isLast && (
          <TouchableOpacity onPress={() => navigation.replace('Signup')}>
            <Text style={styles.createAccountText}>إنشاء حساب جديد</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: COLORS.white,
    paddingTop: 50,
  },

  /* ── Top bar ── */
  topBar: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SIZES.md,
    marginBottom: SIZES.sm,
  },
  logoSmall: {
    width: 110,
    height: 40,
  },
  skipBtn: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    backgroundColor: COLORS.background,
  },
  skipText: {
    fontFamily: CAIRO.semiBold,
    fontSize: 13,
    color: COLORS.textLight,
  },

  /* ── Slide ── */
  slideWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SIZES.xl,
  },
  illustrationOuter: {
    width: 200,
    height: 200,
    borderRadius: 100,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SIZES.xl,
  },
  illustrationInner: {
    width: 130,
    height: 130,
    borderRadius: 65,
    alignItems: 'center',
    justifyContent: 'center',
  },
  slideTitle: {
    fontFamily: CAIRO.extraBold,
    fontSize: 24,
    color: COLORS.textDark,
    textAlign: 'center',
    marginBottom: SIZES.md,
    lineHeight: 36,
  },
  slideSubtitle: {
    fontFamily: CAIRO.regular,
    fontSize: 15,
    color: COLORS.textMedium,
    textAlign: 'center',
    lineHeight: 26,
    maxWidth: 320,
  },

  /* ── Dots ── */
  dotsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    paddingVertical: SIZES.md,
  },
  dot: {
    height: 8,
    borderRadius: 4,
  },

  /* ── Bottom ── */
  bottomSection: {
    paddingHorizontal: SIZES.md,
    paddingBottom: 40,
    gap: SIZES.sm,
  },
  nextBtn: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    paddingVertical: 16,
    borderRadius: SIZES.borderRadiusXl,
    ...SHADOWS.medium,
  },
  nextText: {
    fontFamily: CAIRO.bold,
    color: COLORS.white,
    fontSize: 16,
  },
  signupBtn: {
    backgroundColor: COLORS.white,
    paddingVertical: 14,
    borderRadius: SIZES.borderRadiusXl,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: COLORS.primary,
  },
  signupText: {
    fontFamily: CAIRO.bold,
    color: COLORS.primary,
    fontSize: 15,
  },
  createAccountText: {
    fontFamily: CAIRO.semiBold,
    color: COLORS.textLight,
    fontSize: 14,
    textAlign: 'center',
    paddingVertical: 8,
  },
});
