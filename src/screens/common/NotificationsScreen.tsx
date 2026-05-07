import React, { useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOWS, CAIRO } from '../../constants/theme';
import { useApp } from '../../context/AppContext';
import { Notification } from '../../types';
import EmptyState from '../../components/EmptyState';
import ScreenHeader from '../../components/ScreenHeader';

const NOTIF_ICONS: Record<string, { icon: keyof typeof Ionicons.glyphMap; color: string }> = {
  bid: { icon: 'document-text-outline', color: COLORS.primary },
  message: { icon: 'chatbubble-outline', color: COLORS.secondary },
  accepted: { icon: 'checkmark-circle-outline', color: COLORS.secondary },
  rejected: { icon: 'close-circle-outline', color: COLORS.error },
  payment: { icon: 'cash-outline', color: COLORS.gold },
  review: { icon: 'star-outline', color: COLORS.gold },
};

const timeAgo = (dateStr: string) => {
  const diff = (Date.now() - new Date(dateStr).getTime()) / 1000;
  if (diff < 60) return 'الآن';
  if (diff < 3600) return `منذ ${Math.floor(diff / 60)} دقيقة`;
  if (diff < 86400) return `منذ ${Math.floor(diff / 3600)} ساعة`;
  return `منذ ${Math.floor(diff / 86400)} يوم`;
};

export default function NotificationsScreen({ navigation }: any) {
  const { currentUser, getNotificationsForUser, markNotificationsRead } = useApp();
  const notifs = currentUser ? getNotificationsForUser(currentUser.id) : [];

  useEffect(() => {
    if (currentUser) markNotificationsRead(currentUser.id);
  }, []);

  const renderItem = ({ item }: { item: Notification }) => {
    const iconConfig = NOTIF_ICONS[item.type] || NOTIF_ICONS.bid;
    return (
      <TouchableOpacity style={[styles.notifCard, !item.read && styles.unreadCard]} activeOpacity={0.8}>
        <View style={[styles.iconCircle, { backgroundColor: iconConfig.color + '15' }]}>
          <Ionicons name={iconConfig.icon} size={22} color={iconConfig.color} />
        </View>
        <View style={styles.notifBody}>
          <View style={styles.notifHeader}>
            <Text style={styles.timeText}>{timeAgo(item.createdAt)}</Text>
            <Text style={styles.notifTitle}>{item.title}</Text>
          </View>
          <Text style={styles.notifMessage} numberOfLines={2}>{item.message}</Text>
        </View>
        {!item.read && <View style={styles.unreadDot} />}
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />
      <ScreenHeader title="الإشعارات" onBack={() => navigation.goBack()} />

      <FlatList
        data={notifs.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <EmptyState
            icon="notifications-outline"
            title="لا توجد إشعارات"
            subtitle="ستظهر هنا إشعاراتك عن العروض والرسائل والتحديثات"
          />
        }
        renderItem={renderItem}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.background },
  list: { padding: SIZES.md },
  notifCard: {
    flexDirection: 'row-reverse',
    alignItems: 'flex-start',
    backgroundColor: COLORS.white,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.md,
    marginBottom: SIZES.sm,
    gap: 12,
    ...SHADOWS.small,
  },
  unreadCard: { backgroundColor: '#F0F7FF', borderLeftWidth: 3, borderLeftColor: COLORS.primary },
  iconCircle: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  notifBody: { flex: 1 },
  notifHeader: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  notifTitle: { fontFamily: CAIRO.bold, fontSize: 14, color: COLORS.textDark },
  timeText: { fontFamily: CAIRO.regular, fontSize: 11, color: COLORS.textLight },
  notifMessage: {
    fontFamily: CAIRO.regular,
    fontSize: 13,
    color: COLORS.textMedium,
    textAlign: 'auto' as any,
    lineHeight: 20,
  },
  unreadDot: { width: 9, height: 9, borderRadius: 5, backgroundColor: COLORS.primary, marginTop: 4 },
});
