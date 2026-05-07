import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, CAIRO } from '../constants/theme';

const AVATAR_COLORS = [
  '#1B4F8A', '#10B981', '#8B5CF6', '#EC4899',
  '#F59E0B', '#EF4444', '#0EA5E9', '#6366F1',
];

interface Props {
  text: string;
  size?: number;
  fontSize?: number;
}

const Avatar: React.FC<Props> = ({ text, size = 44, fontSize = 16 }) => {
  const colorIndex = (text.charCodeAt(0) || 0) % AVATAR_COLORS.length;
  const bg = AVATAR_COLORS[colorIndex];
  return (
    <View style={[styles.circle, { width: size, height: size, borderRadius: size / 2, backgroundColor: bg }]}>
      <Text style={[styles.text, { fontSize, fontFamily: CAIRO.bold }]}>{text.charAt(0)}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  circle: { alignItems: 'center', justifyContent: 'center' },
  text: { color: COLORS.white },
});

export default Avatar;
