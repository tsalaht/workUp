import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, CAIRO } from '../constants/theme';

interface Props {
  title: string;
  onBack?: () => void;
  rightAction?: { icon: keyof typeof Ionicons.glyphMap; onPress: () => void };
  subtitle?: string;
}

const ScreenHeader: React.FC<Props> = ({ title, onBack, rightAction, subtitle }) => (
  <View style={styles.container}>
    {/* Right side — action or placeholder */}
    {rightAction ? (
      <TouchableOpacity onPress={rightAction.onPress} style={styles.actionBtn}>
        <Ionicons name={rightAction.icon} size={24} color={COLORS.primary} />
      </TouchableOpacity>
    ) : (
      <View style={styles.placeholder} />
    )}

    {/* Center — title */}
    <View style={styles.center}>
      <Text style={styles.title}>{title}</Text>
      {subtitle ? <Text style={styles.subtitle} numberOfLines={1}>{subtitle}</Text> : null}
    </View>

    {/* Left side — back button or placeholder */}
    {onBack ? (
      <TouchableOpacity onPress={onBack} style={styles.actionBtn}>
        {/* arrow-back points → which in RTL means "go back" */}
        <Ionicons name="arrow-back" size={22} color={COLORS.primary} />
      </TouchableOpacity>
    ) : (
      <View style={styles.placeholder} />
    )}
  </View>
);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SIZES.md,
    paddingTop: 50,
    paddingBottom: 12,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  actionBtn: { padding: 6, width: 36 },
  placeholder: { width: 36 },
  center: { flex: 1, alignItems: 'center' },
  title: {
    fontFamily: CAIRO.bold,
    fontSize: 17,
    color: COLORS.textDark,
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: CAIRO.regular,
    fontSize: 11,
    color: COLORS.textLight,
    marginTop: 2,
    textAlign: 'center',
  },
});

export default ScreenHeader;
