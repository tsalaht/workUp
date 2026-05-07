import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, TextInputProps } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, CAIRO } from '../constants/theme';

interface Props extends TextInputProps {
  label: string;
  error?: string;
  icon?: keyof typeof Ionicons.glyphMap;
  isPassword?: boolean;
  wrapperStyle?: object;
}

const InputField: React.FC<Props> = ({ label, error, icon, isPassword, style, wrapperStyle, ...rest }) => {
  const [showPwd, setShowPwd] = useState(false);
  return (
    <View style={[styles.wrapper, wrapperStyle]}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <View style={[styles.inputWrap, error ? styles.errorBorder : styles.normalBorder]}>
        {/* Left side: password toggle or generic icon */}
        {isPassword ? (
          <TouchableOpacity onPress={() => setShowPwd(!showPwd)} style={styles.iconBtn}>
            <Ionicons name={showPwd ? 'eye-off-outline' : 'eye-outline'} size={18} color={COLORS.textLight} />
          </TouchableOpacity>
        ) : icon ? (
          <View style={styles.iconBtn}>
            <Ionicons name={icon} size={18} color={COLORS.textLight} />
          </View>
        ) : null}

        <TextInput
          style={[styles.input, style as any]}
          placeholderTextColor={COLORS.disabled}
          secureTextEntry={isPassword && !showPwd}
          textAlignVertical="top"
          {...rest}
        />
      </View>
      {error ? (
        <View style={styles.errorRow}>
          <Ionicons name="alert-circle-outline" size={13} color={COLORS.error} />
          <Text style={styles.errorText}>{error}</Text>
        </View>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: { marginBottom: SIZES.md },
  label: {
    fontFamily: CAIRO.semiBold,
    fontSize: 13,
    color: COLORS.textMedium,
    marginBottom: 6,
  },
  inputWrap: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    backgroundColor: COLORS.inputBg,
    borderRadius: SIZES.borderRadiusSm,
    borderWidth: 1.5,
    paddingHorizontal: SIZES.sm + 4,
    minHeight: 50,
  },
  normalBorder: { borderColor: COLORS.border },
  errorBorder: { borderColor: COLORS.error },
  iconBtn: { marginLeft: 6 },
  input: {
    flex: 1,
    fontFamily: CAIRO.regular,
    fontSize: 14,
    color: COLORS.textDark,
    paddingVertical: 10,
  },
  errorRow: { flexDirection: 'row-reverse', alignItems: 'center', gap: 4, marginTop: 4 },
  errorText: { fontFamily: CAIRO.regular, fontSize: 12, color: COLORS.error },
});

export default InputField;
