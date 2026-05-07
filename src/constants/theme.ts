export const COLORS = {
  primary: '#1B4F8A',
  primaryDark: '#0D2E5A',
  primaryLight: '#2E6DB4',
  secondary: '#10B981',
  secondaryLight: '#D1FAE5',
  secondaryDark: '#059669',
  background: '#F5F7FA',
  white: '#FFFFFF',
  textDark: '#1A1A2E',
  textMedium: '#374151',
  textLight: '#6B7280',
  border: '#E5E7EB',
  borderLight: '#F3F4F6',
  error: '#EF4444',
  errorLight: '#FEE2E2',
  warning: '#F59E0B',
  warningLight: '#FEF3C7',
  success: '#10B981',
  successLight: '#D1FAE5',
  card: '#FFFFFF',
  disabled: '#9CA3AF',
  inputBg: '#F9FAFB',
  shadow: '#000000',
  overlay: 'rgba(0,0,0,0.5)',
  gold: '#F59E0B',
};

// ── Cairo font family names ─────────────────────────────────────────────────
export const CAIRO = {
  extraLight: 'Cairo-ExtraLight',
  light: 'Cairo-Light',
  regular: 'Cairo-Regular',
  medium: 'Cairo-Medium',
  semiBold: 'Cairo-SemiBold',
  bold: 'Cairo-Bold',
  extraBold: 'Cairo-ExtraBold',
  black: 'Cairo-Black',
} as const;

// ── Convenience style objects ───────────────────────────────────────────────
export const FONTS = {
  regular: { fontFamily: CAIRO.regular },
  medium: { fontFamily: CAIRO.medium },
  semiBold: { fontFamily: CAIRO.semiBold },
  bold: { fontFamily: CAIRO.bold },
  extraBold: { fontFamily: CAIRO.extraBold },
  black: { fontFamily: CAIRO.black },
} as const;

// ── Global text style (apply to every StyleSheet text rule) ─────────────────
export const RTL_TEXT = {
  textAlign: 'right' as const,
  writingDirection: 'rtl' as const,
  fontFamily: CAIRO.regular,
};

export const SIZES = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  borderRadius: 12,
  borderRadiusLg: 20,
  borderRadiusSm: 8,
  borderRadiusXl: 28,
};

export const SHADOWS = {
  small: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 4,
  },
  large: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.16,
    shadowRadius: 16,
    elevation: 8,
  },
};
