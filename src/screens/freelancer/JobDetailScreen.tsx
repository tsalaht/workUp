import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOWS, CAIRO } from '../../constants/theme';
import { useApp } from '../../context/AppContext';
import Avatar from '../../components/Avatar';

const LEVEL_MAP: Record<string, string> = { beginner: 'مبتدئ', intermediate: 'متوسط', expert: 'خبير' };
const LEVEL_COLORS: Record<string, string> = {
  beginner: COLORS.secondary,
  intermediate: COLORS.warning,
  expert: COLORS.error,
};

export default function JobDetailScreen({ navigation, route }: any) {
  const { job } = route.params;
  const { currentUser, getBidsForFreelancer } = useApp();
  const myBids = currentUser ? getBidsForFreelancer(currentUser.id) : [];
  const alreadyBid = myBids.some((b) => b.jobId === job.id);

  const daysLeft = Math.ceil(
    (new Date(job.deadline).getTime() - Date.now()) / (1000 * 60 * 60 * 24)
  );

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color={COLORS.primary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>تفاصيل المشروع</Text>
        <View style={{ width: 34 }} />
      </View>

      <ScrollView style={styles.body} showsVerticalScrollIndicator={false}>
        <View style={styles.titleCard}>
          <View style={[styles.levelBadge, { backgroundColor: LEVEL_COLORS[job.level] + '20' }]}>
            <Text style={[styles.levelText, { color: LEVEL_COLORS[job.level] }]}>{LEVEL_MAP[job.level]}</Text>
          </View>
          <Text style={styles.title}>{job.title}</Text>
          <View style={styles.catRow}>
            <Text style={styles.catText}>{job.category}</Text>
            <Ionicons name="folder-outline" size={14} color={COLORS.textLight} />
          </View>
        </View>

        <View style={styles.metricsGrid}>
          <View style={styles.metricBox}>
            <Ionicons name="cash-outline" size={22} color={COLORS.secondary} />
            <Text style={styles.metricVal}>{job.budget.toLocaleString()}</Text>
            <Text style={styles.metricLbl}>الميزانية (دج)</Text>
          </View>
          <View style={styles.metricBox}>
            <Ionicons name="time-outline" size={22} color={COLORS.warning} />
            <Text style={styles.metricVal}>{daysLeft > 0 ? daysLeft : 0}</Text>
            <Text style={styles.metricLbl}>يوم متبقٍ</Text>
          </View>
          <View style={styles.metricBox}>
            <Ionicons name="people-outline" size={22} color={COLORS.primary} />
            <Text style={styles.metricVal}>{job.bidsCount}</Text>
            <Text style={styles.metricLbl}>عرض مقدَّم</Text>
          </View>
          <View style={styles.metricBox}>
            <Ionicons name="calendar-outline" size={22} color={COLORS.error} />
            <Text style={styles.metricVal}>{job.deadline}</Text>
            <Text style={styles.metricLbl}>الموعد النهائي</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>وصف المشروع</Text>
          <Text style={styles.description}>{job.description}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>المهارات المطلوبة</Text>
          <View style={styles.tagsWrap}>
            {job.skills.map((skill: string) => (
              <View key={skill} style={styles.skillTag}>
                <Text style={styles.skillText}>{skill}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={[styles.section, styles.employerSection]}>
          <Text style={styles.sectionTitle}>صاحب المشروع</Text>
          <View style={styles.employerRow}>
            <View style={styles.employerInfo}>
              <Text style={styles.employerName}>{job.employerName}</Text>
              <Text style={styles.employerMeta}>{job.createdAt}</Text>
            </View>
            <Avatar text={job.employerAvatar} size={48} fontSize={18} />
          </View>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      <View style={styles.footer}>
        {alreadyBid ? (
          <View style={styles.alreadyBid}>
            <Ionicons name="checkmark-circle" size={20} color={COLORS.secondary} />
            <Text style={styles.alreadyBidText}>لقد قدمت عرضاً على هذا المشروع</Text>
          </View>
        ) : job.status !== 'open' ? (
          <View style={styles.alreadyBid}>
            <Ionicons name="lock-closed" size={20} color={COLORS.textLight} />
            <Text style={styles.alreadyBidText}>المشروع مغلق للعروض</Text>
          </View>
        ) : (
          <TouchableOpacity
            style={styles.bidBtn}
            onPress={() => navigation.navigate('SubmitProposal', { job })}
            activeOpacity={0.85}
          >
            <Text style={styles.bidBtnText}>تقديم عرض سعر</Text>
            <Ionicons name="send-outline" size={18} color={COLORS.white} />
          </TouchableOpacity>
        )}
      </View>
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
    paddingBottom: 12,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  backBtn: { padding: 6 },
  headerTitle: { fontFamily: CAIRO.bold, fontSize: 17, color: COLORS.textDark },
  body: { flex: 1 },
  titleCard: {
    backgroundColor: COLORS.white,
    margin: SIZES.md,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.md,
    ...SHADOWS.medium,
  },
  levelBadge: { alignSelf: 'flex-end', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20, marginBottom: 8 },
  levelText: { fontFamily: CAIRO.bold, fontSize: 12 },
  title: {
    fontFamily: CAIRO.extraBold,
    fontSize: 19,
    color: COLORS.textDark,
    textAlign: 'auto' as any,
    lineHeight: 28,
    marginBottom: 8,
  },
  catRow: { flexDirection: 'row-reverse', alignItems: 'center', gap: 6 },
  catText: { fontFamily: CAIRO.regular, fontSize: 13, color: COLORS.textLight },
  metricsGrid: {
    flexDirection: 'row-reverse',
    flexWrap: 'wrap',
    gap: SIZES.sm,
    paddingHorizontal: SIZES.md,
    marginBottom: SIZES.sm,
  },
  metricBox: {
    width: '47%',
    backgroundColor: COLORS.white,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.md,
    alignItems: 'center',
    gap: 6,
    ...SHADOWS.small,
  },
  metricVal: { fontFamily: CAIRO.extraBold, fontSize: 16, color: COLORS.textDark, textAlign: 'center' },
  metricLbl: { fontFamily: CAIRO.regular, fontSize: 11, color: COLORS.textLight },
  section: {
    backgroundColor: COLORS.white,
    marginHorizontal: SIZES.md,
    marginBottom: SIZES.sm,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.md,
    ...SHADOWS.small,
  },
  sectionTitle: {
    fontFamily: CAIRO.bold,
    fontSize: 15,
    color: COLORS.textDark,
    textAlign: 'auto' as any,
    marginBottom: 10,
  },
  description: { fontFamily: CAIRO.regular, fontSize: 14, color: COLORS.textMedium, textAlign: 'auto' as any, lineHeight: 24 },
  tagsWrap: { flexDirection: 'row-reverse', flexWrap: 'wrap', gap: 8 },
  skillTag: { backgroundColor: '#EFF6FF', borderRadius: 20, paddingHorizontal: 12, paddingVertical: 5 },
  skillText: { fontFamily: CAIRO.semiBold, fontSize: 12, color: COLORS.primary },
  employerSection: { marginBottom: 0 },
  employerRow: { flexDirection: 'row-reverse', alignItems: 'center', gap: 12 },
  employerInfo: { flex: 1, alignItems: 'flex-end' },
  employerName: { fontFamily: CAIRO.bold, fontSize: 15, color: COLORS.textDark },
  employerMeta: { fontFamily: CAIRO.regular, fontSize: 12, color: COLORS.textLight, marginTop: 3 },
  footer: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    padding: SIZES.md,
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    ...SHADOWS.large,
  },
  bidBtn: {
    backgroundColor: COLORS.secondary,
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    paddingVertical: 15,
    borderRadius: SIZES.borderRadiusXl,
    ...SHADOWS.medium,
  },
  bidBtnText: { fontFamily: CAIRO.bold, color: COLORS.white, fontSize: 16 },
  alreadyBid: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
  },
  alreadyBidText: { fontFamily: CAIRO.semiBold, fontSize: 14, color: COLORS.textMedium },
});
