import React, { useState, useRef, useEffect } from 'react';
import {
  View, Text, StyleSheet, FlatList, TextInput, TouchableOpacity,
  KeyboardAvoidingView, Platform, StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOWS, CAIRO } from '../../constants/theme';
import { useApp } from '../../context/AppContext';
import { Message } from '../../types';
import Avatar from '../../components/Avatar';

const formatTime = (iso: string) =>
  new Date(iso).toLocaleTimeString('ar', { hour: '2-digit', minute: '2-digit' });

export default function ChatScreen({ navigation, route }: any) {
  const { chatId, recipientId, recipientName, recipientAvatar } = route.params;
  const { currentUser, chats, sendMessage } = useApp();
  const [text, setText] = useState('');
  const flatListRef = useRef<FlatList>(null);

  const chat = chats.find(
    (c) => c.id === chatId ||
    (c.participants.includes(currentUser?.id || '') && c.participants.includes(recipientId))
  );
  const messages = chat?.messages || [];

  useEffect(() => {
    if (messages.length > 0) {
      setTimeout(() => flatListRef.current?.scrollToEnd({ animated: true }), 100);
    }
  }, [messages.length]);

  const handleSend = async () => {
    if (!text.trim() || !currentUser) return;
    const msgText = text.trim();
    setText('');
    await sendMessage(chat?.id || null, recipientId, msgText);
  };

  const renderMessage = ({ item, index }: { item: Message; index: number }) => {
    const isMe = item.senderId === currentUser?.id;
    const prevMsg = messages[index - 1];
    const showAvatar = !isMe && (!prevMsg || prevMsg.senderId === currentUser?.id);

    return (
      <View style={[styles.msgRow, isMe ? styles.msgRowMe : styles.msgRowOther]}>
        {!isMe && (
          showAvatar
            ? <Avatar text={recipientAvatar} size={30} fontSize={12} />
            : <View style={{ width: 30 }} />
        )}
        <View style={[styles.bubble, isMe ? styles.bubbleMe : styles.bubbleOther]}>
          <Text style={[styles.msgText, isMe ? styles.msgTextMe : styles.msgTextOther]}>
            {item.text}
          </Text>
          <Text style={[styles.timeText, isMe ? styles.timeMe : styles.timeOther]}>
            {formatTime(item.timestamp)}
            {isMe && <Text> {item.read ? '✓✓' : '✓'}</Text>}
          </Text>
        </View>
      </View>
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.root}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={0}
    >
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={22} color={COLORS.primary} />
        </TouchableOpacity>
        <View style={styles.headerInfo}>
          <Text style={styles.headerName}>{recipientName}</Text>
          <Text style={styles.headerStatus}>متصل الآن</Text>
        </View>
        <Avatar text={recipientAvatar} size={40} fontSize={16} />
      </View>

      <FlatList
        ref={flatListRef}
        data={messages}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.msgList}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyChat}>
            <Avatar text={recipientAvatar} size={64} fontSize={24} />
            <Text style={styles.emptyChatName}>{recipientName}</Text>
            <Text style={styles.emptyChatText}>لا توجد رسائل بعد. ابدأ المحادثة!</Text>
          </View>
        }
        renderItem={renderMessage}
      />

      <View style={styles.inputBar}>
        <TouchableOpacity
          style={[styles.sendBtn, !text.trim() && styles.sendBtnDisabled]}
          onPress={handleSend}
          disabled={!text.trim()}
        >
          <Ionicons name="send" size={20} color={COLORS.white} />
        </TouchableOpacity>
        <TextInput
          style={styles.input}
          placeholder="اكتب رسالتك..."
          placeholderTextColor={COLORS.disabled}
          value={text}
          onChangeText={setText}
          multiline
          maxLength={500}
          textAlign="left"
          onSubmitEditing={handleSend}
        />
        <TouchableOpacity style={styles.attachBtn}>
          <Ionicons name="attach-outline" size={22} color={COLORS.textLight} />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#F0F4F8' },
  header: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    paddingHorizontal: SIZES.md,
    paddingTop: 50,
    paddingBottom: 12,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    gap: 12,
  },
  backBtn: { padding: 6 },
  headerInfo: { flex: 1, alignItems: 'flex-end' },
  headerName: { fontFamily: CAIRO.bold, fontSize: 16, color: COLORS.textDark },
  headerStatus: { fontFamily: CAIRO.regular, fontSize: 12, color: COLORS.secondary },
  msgList: { padding: SIZES.md, paddingBottom: SIZES.sm },
  emptyChat: { flex: 1, alignItems: 'center', paddingTop: 60, gap: 12 },
  emptyChatName: { fontFamily: CAIRO.bold, fontSize: 18, color: COLORS.textDark },
  emptyChatText: { fontFamily: CAIRO.regular, fontSize: 14, color: COLORS.textLight },
  msgRow: { flexDirection: 'row', marginBottom: 6, alignItems: 'flex-end', gap: 6 },
  msgRowMe: { justifyContent: 'flex-start' },
  msgRowOther: { justifyContent: 'flex-end' },
  bubble: {
    maxWidth: '72%',
    borderRadius: 18,
    padding: 10,
    paddingHorizontal: 14,
  },
  bubbleMe: {
    backgroundColor: COLORS.primary,
    borderBottomLeftRadius: 4,
  },
  bubbleOther: {
    backgroundColor: COLORS.white,
    borderBottomRightRadius: 4,
    ...SHADOWS.small,
  },
  msgText: { fontFamily: CAIRO.regular, fontSize: 14, lineHeight: 21 },
  msgTextMe: { color: COLORS.white, textAlign: 'left' },
  msgTextOther: { color: COLORS.textDark, textAlign: 'auto' as any },
  timeText: { fontFamily: CAIRO.regular, fontSize: 10, marginTop: 4 },
  timeMe: { color: 'rgba(255,255,255,0.7)', textAlign: 'left' },
  timeOther: { color: COLORS.textLight, textAlign: 'auto' as any },
  inputBar: {
    flexDirection: 'row-reverse',
    alignItems: 'flex-end',
    gap: SIZES.sm,
    paddingHorizontal: SIZES.md,
    paddingVertical: 10,
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  input: {
    flex: 1,
    fontFamily: CAIRO.regular,
    backgroundColor: COLORS.inputBg,
    borderRadius: 24,
    paddingHorizontal: SIZES.md,
    paddingVertical: 10,
    fontSize: 14,
    color: COLORS.textDark,
    maxHeight: 100,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  attachBtn: { padding: 8 },
  sendBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.small,
  },
  sendBtnDisabled: { backgroundColor: COLORS.disabled },
});
