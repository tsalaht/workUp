import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Job } from '../types';
import { COLORS, SIZES, SHADOWS, CAIRO } from '../constants/theme';
import Avatar from './Avatar';

const LEVEL_LABELS: Record<string, string> = {
  beginner: 'مبتدئ',
  intermediate: 'متوسط',
  expert: 'خبير',
};
const LEVEL_COLORS: Record<string, string> = {
  beginner: COLORS.secondary,
  intermediate: COLORS.warning,
  expert: COLORS.error,
};
const STATUS_LABELS: Record<string, string> = {
  open: 'مفتوح',
  in_progress: 'قيد التنفيذ',
  closed: 'مغلق',
};

interface Props {
  job: Job;
  onPress: () => void;
}

const JobCard: React.FC<Props> = ({ job, onPress }) => {
  const daysLeft = Math.ceil(
    (new Date(job.deadline).getTime() - Date.now()) / (1000 * 60 * 60 * 24)
  );

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.85}>
      {/* Status + employer row */}
      <View style={styles.header}>
        <View
          style={[
            styles.statusBadge,
            { backgroundColor: job.status === 'open' ? COLORS.secondaryLight : COLORS.borderLight },
          ]}
        >
          <Text
            style={[
              styles.statusText,
              { color: job.status === 'open' ? COLORS.secondary : COLORS.textLight },
            ]}
          >
            {STATUS_LABELS[job.status]}
          </Text>
        </View>

        <View style={styles.titleRow}>
          <Avatar text={job.employerAvatar} size={36} fontSize={14} />
          <View style={styles.titleBlock}>
            <Text style={styles.title} numberOfLines={2}>{job.title}</Text>
            <Text style={styles.employer}>{job.employerName}</Text>
          </View>
        </View>
      </View>

      <Text style={styles.description} numberOfLines={2}>{job.description}</Text>

      {/* Skills */}
      <View style={styles.tagsRow}>
        {job.skills.slice(0, 3).map((skill) => (
          <View key={skill} style={styles.tag}>
            <Text style={styles.tagText}>{skill}</Text>
          </View>
        ))}
        {job.skills.length > 3 && (
          <Text style={styles.moreTag}>+{job.skills.length - 3}</Text>
        )}
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <View style={styles.infoChip}>
          <Ionicons name="time-outline" size={13} color={COLORS.textLight} />
          <Text style={styles.infoText}>{daysLeft > 0 ? `${daysLeft} يوم` : 'انتهى'}</Text>
        </View>
        <View style={styles.infoChip}>
          <Ionicons name="people-outline" size={13} color={COLORS.textLight} />
          <Text style={styles.infoText}>{job.bidsCount} عرض</Text>
        </View>
        <View style={[styles.levelBadge, { backgroundColor: LEVEL_COLORS[job.level] + '20' }]}>
          <Text style={[styles.levelText, { color: LEVEL_COLORS[job.level] }]}>
            {LEVEL_LABELS[job.level]}
          </Text>
        </View>
        <Text style={styles.budget}>{job.budget.toLocaleString()} دج</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.md,
    marginBottom: SIZES.sm + 4,
    ...SHADOWS.medium,
  },
  header: { marginBottom: 10 },
  statusBadge: {
    alignSelf: 'flex-end',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 20,
    marginBottom: 8,
  },
  statusText: { fontFamily: CAIRO.bold, fontSize: 11 },
  titleRow: { flexDirection: 'row-reverse', gap: 10, alignItems: 'flex-start' },
  titleBlock: { flex: 1, alignItems: 'flex-end' },
  title: {
    fontFamily: CAIRO.bold,
    fontSize: 15,
    color: COLORS.textDark,
    textAlign: 'auto' as any,
    lineHeight: 24,
  },
  employer: { fontFamily: CAIRO.regular, fontSize: 12, color: COLORS.textLight, marginTop: 2 },
  description: {
    fontFamily: CAIRO.regular,
    fontSize: 13,
    color: COLORS.textMedium,
    textAlign: 'auto' as any,
    lineHeight: 22,
    marginBottom: 10,
  },
  tagsRow: { flexDirection: 'row-reverse', flexWrap: 'wrap', gap: 6, marginBottom: 12 },
  tag: {
    backgroundColor: '#EFF6FF',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  tagText: { fontFamily: CAIRO.semiBold, fontSize: 11, color: COLORS.primary },
  moreTag: { fontFamily: CAIRO.regular, fontSize: 11, color: COLORS.textLight, alignSelf: 'center' },
  footer: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 8,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderLight,
    paddingTop: 10,
  },
  infoChip: { flexDirection: 'row-reverse', alignItems: 'center', gap: 3 },
  infoText: { fontFamily: CAIRO.regular, fontSize: 12, color: COLORS.textLight },
  levelBadge: { borderRadius: 20, paddingHorizontal: 8, paddingVertical: 3 },
  levelText: { fontFamily: CAIRO.bold, fontSize: 11 },
  budget: { marginLeft: 'auto' as any, fontFamily: CAIRO.extraBold, fontSize: 16, color: COLORS.secondary },
});

export default JobCard;
