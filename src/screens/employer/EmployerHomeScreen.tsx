import React from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, FlatList, StatusBar, Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOWS, CAIRO } from '../../constants/theme';
import { useApp } from '../../context/AppContext';
import ServiceCard from '../../components/ServiceCard';
import Avatar from '../../components/Avatar';

const LOGO = require('../../../assets/logo.png');

const QUICK_CATS = [
  { icon: 'code-slash-outline' as const, label: 'برمجة' },
  { icon: 'color-palette-outline' as const, label: 'تصميم' },
  { icon: 'megaphone-outline' as const, label: 'تسويق' },
  { icon: 'document-text-outline' as const, label: 'كتابة' },
  { icon: 'language-outline' as const, label: 'ترجمة' },
  { icon: 'shield-checkmark-outline' as const, label: 'أمن' },
  { icon: 'construct-outline' as const, label: 'بناء' },
  { icon: 'water-outline' as const, label: 'سباكة' },
  { icon: 'flash-outline' as const, label: 'كهرباء' },
  { icon: 'cut-outline' as const, label: 'نجارة' },
  { icon: 'brush-outline' as const, label: 'دهان' },
  { icon: 'thermometer-outline' as const, label: 'تكييف' },
  { icon: 'hammer-outline' as const, label: 'صيانة' },
];

export default function EmployerHomeScreen({ navigation }: any) {
  const { currentUser, services, getJobsForEmployer, getBidsForJob, getUnreadNotifCount } = useApp();
  const myJobs = currentUser ? getJobsForEmployer(currentUser.id) : [];
  const totalBids = myJobs.reduce(
    (sum, j) => sum + getBidsForJob(j.id).filter((b) => b.status === 'pending').length, 0
  );
  const unread = currentUser ? getUnreadNotifCount(currentUser.id) : 0;
  const featuredServices = services.slice(0, 6);

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />

      {/* ── Header ── */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          {/* Notification bell */}
          <TouchableOpacity
            onPress={() => navigation.navigate('InboxTab')}
            style={styles.notifBtn}
          >
            <Ionicons name="notifications-outline" size={24} color={COLORS.white} />
            {unread > 0 && <View style={styles.notifDot} />}
          </TouchableOpacity>

          {/* Logo centre */}
          <Image source={LOGO} style={styles.logo} resizeMode="contain" />

          {/* Avatar right */}
          <Avatar text={currentUser?.avatar || 'م'} size={40} fontSize={16} />
        </View>

        <Text style={styles.greeting}>
          مرحباً، {currentUser?.name?.split(' ')[0]} 👋
        </Text>

        {/* Stats strip */}
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{myJobs.length}</Text>
            <Text style={styles.statLabel}>مشاريعي</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{totalBids}</Text>
            <Text style={styles.statLabel}>عروض جديدة</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{currentUser?.completedProjects || 0}</Text>
            <Text style={styles.statLabel}>مكتملة</Text>
          </View>
        </View>
      </View>

      <ScrollView style={styles.body} showsVerticalScrollIndicator={false}>
        {/* Quick actions */}
        <View style={styles.actionsRow}>
          <TouchableOpacity
            style={[styles.actionCard, { backgroundColor: COLORS.primary }]}
            onPress={() => navigation.navigate('JobsTab')}
            activeOpacity={0.85}
          >
            <Ionicons name="add-circle-outline" size={28} color={COLORS.white} />
            <Text style={styles.actionLabel}>نشر مشروع</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.actionCard, { backgroundColor: COLORS.secondary }]}
            onPress={() => navigation.navigate('ServicesTab')}
            activeOpacity={0.85}
          >
            <Ionicons name="search-outline" size={28} color={COLORS.white} />
            <Text style={styles.actionLabel}>تصفح الخدمات</Text>
          </TouchableOpacity>
        </View>

        {/* Alert banner */}
        {totalBids > 0 && (
          <TouchableOpacity
            style={styles.alertBanner}
            onPress={() => navigation.navigate('JobsTab')}
            activeOpacity={0.85}
          >
            <Ionicons name="arrow-back" size={16} color={COLORS.primary} />
            <Text style={styles.alertText}>
              لديك <Text style={styles.alertBold}>{totalBids}</Text> عرض جديد في انتظار مراجعتك
            </Text>
            <Ionicons name="notifications" size={20} color={COLORS.primary} />
          </TouchableOpacity>
        )}

        {/* Categories */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>تصفح حسب الفئة</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.catScroll}
          >
            {QUICK_CATS.map((c) => (
              <TouchableOpacity
                key={c.label}
                style={styles.catChip}
                onPress={() => navigation.navigate('ServicesTab')}
                activeOpacity={0.8}
              >
                <Ionicons name={c.icon} size={20} color={COLORS.primary} />
                <Text style={styles.catLabel}>{c.label}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Featured services */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <TouchableOpacity onPress={() => navigation.navigate('ServicesTab')}>
              <Text style={styles.seeAll}>عرض الكل</Text>
            </TouchableOpacity>
            <Text style={styles.sectionTitle}>خدمات مميزة</Text>
          </View>
          <FlatList
            data={featuredServices}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{ paddingRight: SIZES.md, paddingLeft: SIZES.sm,paddingVertical:10, }}
            renderItem={({ item }) => (
              <ServiceCard
                service={item}
                compact
                onPress={() => navigation.navigate('ServiceDetail', { service: item })}
              />
            )}
          />
        </View>

        {/* My recent jobs */}
        {myJobs.length > 0 && (
          <View style={[styles.section, { marginBottom: 20 }]}>
            <View style={styles.sectionHeader}>
              <TouchableOpacity onPress={() => navigation.navigate('JobsTab')}>
                <Text style={styles.seeAll}>عرض الكل</Text>
              </TouchableOpacity>
              <Text style={styles.sectionTitle}>مشاريعي الأخيرة</Text>
            </View>
            {myJobs.slice(0, 2).map((job) => (
              <TouchableOpacity
                key={job.id}
                style={styles.jobMiniCard}
                onPress={() => navigation.navigate('ViewBids', { job })}
                activeOpacity={0.85}
              >
                <View style={styles.jobMiniLeft}>
                  <View style={[
                    styles.statusDot,
                    { backgroundColor: job.status === 'open' ? COLORS.secondary : COLORS.textLight },
                  ]} />
                  <Text style={styles.jobMiniTitle} numberOfLines={1}>{job.title}</Text>
                  <Text style={styles.jobMiniMeta}>
                    {job.bidsCount} عرض · {job.budget.toLocaleString()} دج
                  </Text>
                </View>
                <Ionicons name="arrow-back" size={16} color={COLORS.primary} />
              </TouchableOpacity>
            ))}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.background },

  /* ── Header ── */
  header: {
    backgroundColor: COLORS.primary,
    paddingTop: 50,
    paddingHorizontal: SIZES.md,
    paddingBottom: SIZES.md,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  headerTop: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  notifBtn: { position: 'relative', padding: 4 },
  notifDot: {
    position: 'absolute',
    top: 2,
    right: 2,
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: COLORS.error,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
  },
  logo: { width: 120, height: 40 },
  greeting: {
    fontFamily: CAIRO.bold,
    fontSize: 17,
    color: COLORS.white,
    textAlign: 'auto' as any,
    marginBottom: 12,
  },
  statsRow: {
    flexDirection: 'row-reverse',
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: SIZES.borderRadius,
    padding: SIZES.md,
  },
  statCard: { flex: 1, alignItems: 'center' },
  statValue: { fontFamily: CAIRO.extraBold, fontSize: 22, color: COLORS.white },
  statLabel: { fontFamily: CAIRO.regular, fontSize: 11, color: 'rgba(255,255,255,0.8)', marginTop: 2 },
  statDivider: { width: 1, backgroundColor: 'rgba(255,255,255,0.3)' },

  /* ── Body ── */
  body: { flex: 1 },
  actionsRow: {
    flexDirection: 'row-reverse',
    gap: SIZES.sm,
    padding: SIZES.md,
    paddingBottom: 0,
  },
  actionCard: {
    flex: 1,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.md,
    alignItems: 'center',
    gap: 8,
    ...SHADOWS.medium,
  },
  actionLabel: { fontFamily: CAIRO.bold, color: COLORS.white, fontSize: 14 },

  alertBanner: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#EFF6FF',
    margin: SIZES.md,
    marginBottom: 0,
    padding: SIZES.sm + 4,
    borderRadius: SIZES.borderRadiusSm,
    borderLeftWidth: 3,
    borderLeftColor: COLORS.primary,
  },
  alertText: {
    flex: 1,
    fontFamily: CAIRO.regular,
    fontSize: 13,
    color: COLORS.textMedium,
    textAlign: 'auto' as any,
  },
  alertBold: { fontFamily: CAIRO.bold, color: COLORS.primary },

  section: { paddingTop: SIZES.xl,paddingHorizontal: SIZES.md, },
  sectionHeader: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SIZES.md,
    marginBottom: SIZES.sm,
  },
  sectionTitle: { fontFamily: CAIRO.bold, fontSize: 17, color: COLORS.textDark },
  seeAll: { fontFamily: CAIRO.semiBold, fontSize: 13, color: COLORS.primary },

  catScroll: { paddingHorizontal: SIZES.md, gap: SIZES.sm ,    paddingVertical: 10,},
  catChip: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    paddingHorizontal: SIZES.md,
    paddingVertical: 10,
    alignItems: 'center',
    gap: 5,
    ...SHADOWS.small,

  },
  catLabel: { fontFamily: CAIRO.semiBold, fontSize: 12, color: COLORS.primary },

  jobMiniCard: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.white,
    marginHorizontal: SIZES.md,
    marginBottom: SIZES.sm,
    borderRadius: SIZES.borderRadiusSm,
    padding: SIZES.md,
    ...SHADOWS.small,
  },
  jobMiniLeft: { flex: 1, alignItems: 'flex-end' },
  statusDot: { width: 8, height: 8, borderRadius: 4, marginBottom: 4 },
  jobMiniTitle: {
    fontFamily: CAIRO.semiBold,
    fontSize: 14,
    color: COLORS.textDark,
    textAlign: 'auto' as any,
  },
  jobMiniMeta: {
    fontFamily: CAIRO.regular,
    fontSize: 12,
    color: COLORS.textLight,
    textAlign: 'auto' as any,
    marginTop: 3,
  },
});
