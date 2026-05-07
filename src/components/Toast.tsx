import React, { useEffect, useRef } from 'react';
import { Animated, Text, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOWS, CAIRO } from '../constants/theme';

export type ToastType = 'success' | 'error' | 'info' | 'warning';

interface Props {
  visible: boolean;
  message: string;
  type?: ToastType;
  onHide: () => void;
  duration?: number;
}

const ICONS: Record<ToastType, keyof typeof Ionicons.glyphMap> = {
  success: 'checkmark-circle',
  error: 'close-circle',
  info: 'information-circle',
  warning: 'warning',
};

const BG: Record<ToastType, string> = {
  success: COLORS.secondary,
  error: COLORS.error,
  info: COLORS.primary,
  warning: COLORS.warning,
};

const Toast: React.FC<Props> = ({ visible, message, type = 'success', onHide, duration = 3000 }) => {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(-20)).current;

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.timing(opacity, { toValue: 1, duration: 300, useNativeDriver: true }),
        Animated.timing(translateY, { toValue: 0, duration: 300, useNativeDriver: true }),
      ]).start();
      const timer = setTimeout(() => {
        Animated.parallel([
          Animated.timing(opacity, { toValue: 0, duration: 300, useNativeDriver: true }),
          Animated.timing(translateY, { toValue: -20, duration: 300, useNativeDriver: true }),
        ]).start(() => onHide());
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [visible]);

  if (!visible) return null;

  return (
    <Animated.View style={[styles.container, { backgroundColor: BG[type], opacity, transform: [{ translateY }] }]}>
      <Ionicons name={ICONS[type]} size={22} color={COLORS.white} />
      <Text style={styles.text}>{message}</Text>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 60,
    left: SIZES.md,
    right: SIZES.md,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: SIZES.md,
    borderRadius: SIZES.borderRadius,
    gap: 10,
    zIndex: 9999,
    ...SHADOWS.large,
  },
  text: {
    fontFamily: CAIRO.semiBold,
    color: COLORS.white,
    fontSize: 14,
    flex: 1,
    textAlign: 'auto' as any,
  },
});

export default Toast;
