import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOWS, CAIRO } from '../../constants/theme';
import { useApp } from '../../context/AppContext';
import { Chat } from '../../types';
import EmptyState from '../../components/EmptyState';
import Avatar from '../../components/Avatar';

const formatTime = (iso: string) => {
  const d = new Date(iso);
  const now = new Date();
  const diff = now.getTime() - d.getTime();
  if (diff < 86400000) return d.toLocaleTimeString('ar', { hour: '2-digit', minute: '2-digit' });
  return d.toLocaleDateString('ar');
};

export default function ChatListScreen({ navigation }: any) {
  const { currentUser, getChatsForUser, getUnreadNotifCount } = useApp();
  const chats = currentUser ? getChatsForUser(currentUser.id) : [];
  const unreadNotifs = currentUser ? getUnreadNotifCount(currentUser.id) : 0;

  const getOtherParticipant = (chat: Chat) => {
    const otherId = chat.participants.find((p) => p !== currentUser?.id) || '';
    return {
      id: otherId,
      name: chat.participantNames[otherId] || 'مستخدم',
      avatar: chat.participantAvatars[otherId] || 'م',
    };
  };

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.notifBtn}
          onPress={() => navigation.navigate('Notifications')}
        >
          <View>
            <Ionicons name="notifications-outline" size={24} color={COLORS.primary} />
            {unreadNotifs > 0 && (
              <View style={styles.notifBadge}>
                <Text style={styles.notifBadgeText}>{unreadNotifs}</Text>
              </View>
            )}
          </View>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>الرسائل والإشعارات</Text>
        <View style={{ width: 34 }} />
      </View>

      <FlatList
        data={chats.sort((a, b) =>
          new Date(b.lastMessageTime).getTime() - new Date(a.lastMessageTime).getTime()
        )}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <EmptyState
            icon="chatbubbles-outline"
            title="لا توجد محادثات"
            subtitle="تواصل مع المستقلين أو أصحاب العمل من خلال تفاصيل الخدمة أو المشروع"
          />
        }
        renderItem={({ item }) => {
          const other = getOtherParticipant(item);
          const hasUnread = item.unreadCount > 0;
          return (
            <TouchableOpacity
              style={[styles.chatCard, hasUnread && styles.unreadCard]}
              onPress={() => navigation.navigate('ChatScreen', {
                chatId: item.id,
                recipientId: other.id,
                recipientName: other.name,
                recipientAvatar: other.avatar,
              })}
              activeOpacity={0.85}
            >
              <View style={styles.avatarWrap}>
                <Avatar text={other.avatar} size={52} fontSize={20} />
                <View style={styles.onlineDot} />
              </View>
              <View style={styles.chatBody}>
                <View style={styles.chatHeader}>
                  <Text style={styles.timeText}>{formatTime(item.lastMessageTime)}</Text>
                  <Text style={styles.chatName}>{other.name}</Text>
                </View>
                <View style={styles.chatFooter}>
                  {hasUnread && (
                    <View style={styles.unreadBadge}>
                      <Text style={styles.unreadBadgeText}>{item.unreadCount}</Text>
                    </View>
                  )}
                  <Text style={[styles.lastMsg, hasUnread && styles.lastMsgBold]} numberOfLines={1}>
                    {item.lastMessage}
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.background },
  header: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SIZES.md,
    paddingTop: 50,
    paddingBottom: 14,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  headerTitle: { fontFamily: CAIRO.extraBold, fontSize: 18, color: COLORS.textDark },
  notifBtn: { padding: 4 },
  notifBadge: {
    position: 'absolute', top: -4, right: -4,
    backgroundColor: COLORS.error, borderRadius: 10,
    minWidth: 18, height: 18, alignItems: 'center', justifyContent: 'center',
    borderWidth: 1.5, borderColor: COLORS.white,
  },
  notifBadgeText: { fontFamily: CAIRO.extraBold, color: COLORS.white, fontSize: 10 },
  list: { padding: SIZES.md },
  chatCard: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.sm + 4,
    marginBottom: SIZES.sm,
    gap: 12,
    ...SHADOWS.small,
  },
  unreadCard: { backgroundColor: '#F0F7FF' },
  avatarWrap: { position: 'relative' },
  onlineDot: {
    position: 'absolute', bottom: 1, left: 1,
    width: 12, height: 12, borderRadius: 6,
    backgroundColor: COLORS.secondary,
    borderWidth: 2, borderColor: COLORS.white,
  },
  chatBody: { flex: 1 },
  chatHeader: { flexDirection: 'row-reverse', justifyContent: 'space-between', marginBottom: 5 },
  chatName: { fontFamily: CAIRO.bold, fontSize: 15, color: COLORS.textDark },
  timeText: { fontFamily: CAIRO.regular, fontSize: 11, color: COLORS.textLight },
  chatFooter: { flexDirection: 'row-reverse', justifyContent: 'space-between', alignItems: 'center' },
  lastMsg: { flex: 1, fontFamily: CAIRO.regular, fontSize: 13, color: COLORS.textLight, textAlign: 'auto' as any },
  lastMsgBold: { fontFamily: CAIRO.semiBold, color: COLORS.textDark },
  unreadBadge: {
    backgroundColor: COLORS.primary, borderRadius: 12,
    minWidth: 22, height: 22, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 4,
  },
  unreadBadgeText: { fontFamily: CAIRO.extraBold, color: COLORS.white, fontSize: 11 },
});
