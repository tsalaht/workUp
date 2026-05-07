import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOWS, CAIRO } from '../../constants/theme';
import { useApp } from '../../context/AppContext';
import JobCard from '../../components/JobCard';
import EmptyState from '../../components/EmptyState';
import ScreenHeader from '../../components/ScreenHeader';

const TABS = ['الكل', 'مفتوح', 'قيد التنفيذ', 'مغلق'];

export default function MyJobsScreen({ navigation }: any) {
  const { currentUser, getJobsForEmployer } = useApp();
  const [activeTab, setActiveTab] = useState('الكل');
  const allJobs = currentUser ? getJobsForEmployer(currentUser.id) : [];

  const filtered = allJobs.filter((j) => {
    if (activeTab === 'الكل') return true;
    if (activeTab === 'مفتوح') return j.status === 'open';
    if (activeTab === 'قيد التنفيذ') return j.status === 'in_progress';
    if (activeTab === 'مغلق') return j.status === 'closed';
    return true;
  });

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />
      <ScreenHeader
        title="مشاريعي"
        rightAction={{ icon: 'add-circle-outline', onPress: () => navigation.navigate('PostJob') }}
      />

      <View style={styles.tabsRow}>
        {TABS.map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, activeTab === tab && styles.tabActive]}
            onPress={() => setActiveTab(tab)}
          >
            <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>{tab}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <EmptyState
            icon="briefcase-outline"
            title="لا توجد مشاريع"
            subtitle="انشر مشروعاً جديداً وانتظر عروض المستقلين"
          />
        }
        ListHeaderComponent={
          filtered.length > 0 ? (
            <Text style={styles.count}>{filtered.length} مشروع</Text>
          ) : null
        }
        renderItem={({ item }) => (
          <JobCard
            job={item}
            onPress={() => navigation.navigate('ViewBids', { job: item })}
          />
        )}
      />

      <TouchableOpacity style={styles.fab} onPress={() => navigation.navigate('PostJob')} activeOpacity={0.85}>
        <Ionicons name="add" size={28} color={COLORS.white} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.background },
  tabsRow: {
    flexDirection: 'row-reverse',
    backgroundColor: COLORS.white,
    paddingHorizontal: SIZES.md,
    paddingBottom: 12,
    gap: SIZES.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  paddingVertical: 7,
  },
  tab: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: COLORS.background,
  },
  tabActive: { backgroundColor: COLORS.primary },
  tabText: { fontFamily: CAIRO.semiBold, fontSize: 13, color: COLORS.textMedium },
  tabTextActive: { color: COLORS.white },
  list: { padding: SIZES.md, paddingBottom: 80 },
  count: {
    fontFamily: CAIRO.regular,
    fontSize: 13,
    color: COLORS.textLight,
    textAlign: 'auto' as any,
    marginBottom: SIZES.sm,
  },
  fab: {
    position: 'absolute',
    bottom: 20,
    left: SIZES.md,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.large,
  },
});
