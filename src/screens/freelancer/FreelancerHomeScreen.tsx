import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, StatusBar, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOWS, CAIRO } from '../../constants/theme';
import { useApp } from '../../context/AppContext';
import JobCard from '../../components/JobCard';
import Avatar from '../../components/Avatar';
import StarRating from '../../components/StarRating';

const LOGO = require('../../../assets/logo.png');

export default function FreelancerHomeScreen({ navigation }: any) {
  const { currentUser, jobs, getServicesForFreelancer, getBidsForFreelancer, getUnreadNotifCount } = useApp();
  const myServices = currentUser ? getServicesForFreelancer(currentUser.id) : [];
  const myBids = currentUser ? getBidsForFreelancer(currentUser.id) : [];
  const acceptedBids = myBids.filter((b) => b.status === 'accepted');
  const unread = currentUser ? getUnreadNotifCount(currentUser.id) : 0;
  const recentJobs = jobs.filter((j) => j.status === 'open').slice(0, 5);

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.secondary} />

      <View style={styles.header}>
        <View style={styles.headerTop}>
          {/* Notification bell (left in RTL) */}
          <TouchableOpacity onPress={() => navigation.navigate('InboxTab')} style={styles.notifBtn}>
            <Ionicons name="notifications-outline" size={24} color={COLORS.white} />
            {unread > 0 && <View style={styles.notifDot} />}
          </TouchableOpacity>

          {/* Logo centre */}
          <Image source={LOGO} style={styles.logo} resizeMode="contain" />

          {/* Avatar right */}
          <Avatar text={currentUser?.avatar || 'م'} size={40} fontSize={16} />
        </View>

        <Text style={styles.greeting}>
          أهلاً، {currentUser?.name?.split(' ')[0]} 👋
        </Text>
        <Text style={styles.greetingSub}>استمر في التألق!</Text>

        <View style={styles.profileCard}>
          <View style={styles.profileLeft}>
            <Text style={styles.balanceLabel}>رصيدك</Text>
            <Text style={styles.balanceValue}>{(currentUser?.balance || 0).toLocaleString()} دج</Text>
          </View>
          <View style={styles.profileDivider} />
          <View style={styles.profileRight}>
            <StarRating rating={currentUser?.rating || 0} reviewCount={currentUser?.reviewCount || 0} size={14} />
            <View style={styles.statsRow}>
              <View style={styles.statItem}>
                <Text style={styles.statVal}>{myServices.length}</Text>
                <Text style={styles.statLbl}>خدماتي</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Text style={styles.statVal}>{myBids.length}</Text>
                <Text style={styles.statLbl}>عروضي</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Text style={styles.statVal}>{currentUser?.completedProjects || 0}</Text>
                <Text style={styles.statLbl}>مكتملة</Text>
              </View>
            </View>
          </View>
        </View>
      </View>

      <ScrollView style={styles.body} showsVerticalScrollIndicator={false}>
        <View style={styles.actionsRow}>
          <TouchableOpacity
            style={[styles.actionCard, { backgroundColor: COLORS.secondary }]}
            onPress={() => navigation.navigate('ServicesTab')}
            activeOpacity={0.85}
          >
            <Ionicons name="add-circle-outline" size={26} color={COLORS.white} />
            <Text style={styles.actionLabel}>إضافة خدمة</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.actionCard, { backgroundColor: COLORS.primary }]}
            onPress={() => navigation.navigate('JobsTab')}
            activeOpacity={0.85}
          >
            <Ionicons name="search-outline" size={26} color={COLORS.white} />
            <Text style={styles.actionLabel}>تصفح المشاريع</Text>
          </TouchableOpacity>
        </View>

        {acceptedBids.length > 0 && (
          <View style={styles.alertBanner}>
            <Ionicons name="trophy-outline" size={20} color={COLORS.secondary} />
            <Text style={styles.alertText}>
              مبروك! تم قبول <Text style={styles.alertBold}>{acceptedBids.length}</Text> من عروضك
            </Text>
          </View>
        )}

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <TouchableOpacity onPress={() => navigation.navigate('JobsTab')}>
              <Text style={styles.seeAll}>عرض الكل</Text>
            </TouchableOpacity>
            <Text style={styles.sectionTitle}>أحدث المشاريع</Text>
          </View>
          {recentJobs.map((job) => (
            <JobCard
              key={job.id}
              job={job}
              onPress={() => navigation.navigate('JobDetail', { job })}
            />
          ))}
        </View>

        {myBids.length > 0 && (
          <View style={[styles.section, { marginBottom: 20 }]}>
            <Text style={styles.sectionTitle}>عروضي الأخيرة</Text>
            {myBids.slice(0, 3).map((bid) => {
              const statusColors: Record<string, string> = {
                pending: COLORS.warning,
                accepted: COLORS.secondary,
                rejected: COLORS.error,
              };
              const statusLabels: Record<string, string> = {
                pending: 'قيد الانتظار',
                accepted: 'مقبول',
                rejected: 'مرفوض',
              };
              return (
                <View key={bid.id} style={styles.bidMiniCard}>
                  <View style={[styles.bidStatus, { backgroundColor: statusColors[bid.status] + '20' }]}>
                    <Text style={[styles.bidStatusText, { color: statusColors[bid.status] }]}>
                      {statusLabels[bid.status]}
                    </Text>
                  </View>
                  <View style={styles.bidInfo}>
                    <Text style={styles.bidJobTitle} numberOfLines={1}>{bid.jobTitle}</Text>
                    <Text style={styles.bidAmount}>{bid.amount.toLocaleString()} دج · {bid.deliveryDays} يوم</Text>
                  </View>
                </View>
              );
            })}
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
    backgroundColor: COLORS.secondary,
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
    borderColor: COLORS.secondary,
  },
  logo: { width: 120, height: 40 },
  greeting: {
    fontFamily: CAIRO.bold,
    fontSize: 17,
    color: COLORS.white,
    textAlign: 'auto' as any,
    marginBottom: 2,
  },
  greetingSub: {
    fontFamily: CAIRO.regular,
    fontSize: 13,
    color: 'rgba(255,255,255,0.75)',
    textAlign: 'auto' as any,
    marginBottom: 12,
  },
  profileCard: {
    flexDirection: 'row-reverse',
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: SIZES.borderRadius,
    padding: SIZES.sm + 4,
    gap: SIZES.sm,
    alignItems: 'center',
  },
  profileLeft: { alignItems: 'center', paddingHorizontal: SIZES.sm },
  balanceLabel: { fontFamily: CAIRO.regular, fontSize: 11, color: 'rgba(255,255,255,0.75)' },
  balanceValue: { fontFamily: CAIRO.extraBold, fontSize: 16, color: COLORS.white },
  profileDivider: { width: 1, height: 40, backgroundColor: 'rgba(255,255,255,0.3)' },
  profileRight: { flex: 1, alignItems: 'flex-end', gap: SIZES.sm },
  statsRow: { flexDirection: 'row-reverse', gap: 8, alignItems: 'center' },
  statItem: { alignItems: 'center' },
  statVal: { fontFamily: CAIRO.extraBold, fontSize: 16, color: COLORS.white },
  statLbl: { fontFamily: CAIRO.regular, fontSize: 10, color: 'rgba(255,255,255,0.75)' },
  statDivider: { width: 1, height: 24, backgroundColor: 'rgba(255,255,255,0.3)' },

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
    backgroundColor: COLORS.secondaryLight,
    margin: SIZES.md,
    marginBottom: 0,
    padding: SIZES.sm + 4,
    borderRadius: SIZES.borderRadiusSm,
    borderLeftWidth: 3,
    borderLeftColor: COLORS.secondary,
  },
  alertText: {
    flex: 1,
    fontFamily: CAIRO.regular,
    fontSize: 13,
    color: COLORS.textMedium,
    textAlign: 'auto' as any,
  },
  alertBold: { fontFamily: CAIRO.bold, color: COLORS.secondary },

  section: { padding: SIZES.md, paddingTop: SIZES.md },
  sectionHeader: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SIZES.sm,
  },
  sectionTitle: { fontFamily: CAIRO.bold, fontSize: 17, color: COLORS.textDark },
  seeAll: { fontFamily: CAIRO.semiBold, fontSize: 13, color: COLORS.secondary },

  bidMiniCard: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.white,
    borderRadius: SIZES.borderRadiusSm,
    padding: SIZES.sm + 4,
    marginBottom: SIZES.sm,
    ...SHADOWS.small,
  },
  bidStatus: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 },
  bidStatusText: { fontFamily: CAIRO.bold, fontSize: 11 },
  bidInfo: { flex: 1, alignItems: 'flex-end', paddingRight: SIZES.sm },
  bidJobTitle: {
    fontFamily: CAIRO.semiBold,
    fontSize: 13,
    color: COLORS.textDark,
    textAlign: 'auto' as any,
  },
  bidAmount: {
    fontFamily: CAIRO.regular,
    fontSize: 12,
    color: COLORS.textLight,
    textAlign: 'auto' as any,
    marginTop: 2,
  },
});
