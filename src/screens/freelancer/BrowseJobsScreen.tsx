import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, FlatList, TextInput, TouchableOpacity, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, CAIRO } from '../../constants/theme';
import { useApp } from '../../context/AppContext';
import { CATEGORIES } from '../../data/mockData';
import JobCard from '../../components/JobCard';
import EmptyState from '../../components/EmptyState';
import ScreenHeader from '../../components/ScreenHeader';

const SORT_OPTIONS = [
  { label: 'الأحدث', value: 'newest' },
  { label: 'الميزانية ↑', value: 'budget_asc' },
  { label: 'الميزانية ↓', value: 'budget_desc' },
  { label: 'أقل عروض', value: 'least_bids' },
];

export default function BrowseJobsScreen({ navigation }: any) {
  const { jobs } = useApp();
  const [search, setSearch] = useState('');
  const [selectedCat, setSelectedCat] = useState('الكل');
  const [sortBy, setSortBy] = useState('newest');
  const allCats = ['الكل', ...CATEGORIES];

  const filtered = useMemo(() => {
    let result = jobs.filter((j) => {
      const matchSearch = !search || j.title.includes(search) || j.description.includes(search);
      const matchCat = selectedCat === 'الكل' || j.category === selectedCat;
      return matchSearch && matchCat && j.status === 'open';
    });
    switch (sortBy) {
      case 'budget_asc': return [...result].sort((a, b) => a.budget - b.budget);
      case 'budget_desc': return [...result].sort((a, b) => b.budget - a.budget);
      case 'least_bids': return [...result].sort((a, b) => a.bidsCount - b.bidsCount);
      default: return [...result].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }
  }, [jobs, search, selectedCat, sortBy]);

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />
      <ScreenHeader
        title="تصفح المشاريع"
        onBack={() => navigation.canGoBack() ? navigation.goBack() : null}
      />

      <View style={styles.searchWrap}>
        <View style={styles.searchBox}>
          <Ionicons name="search-outline" size={18} color={COLORS.textLight} />
          <TextInput
            style={styles.searchInput}
            placeholder="ابحث عن مشروع..."
            placeholderTextColor={COLORS.disabled}
            value={search}
            onChangeText={setSearch}
            textAlign="left"
          />
          {search.length > 0 && (
            <TouchableOpacity onPress={() => setSearch('')}>
              <Ionicons name="close-circle" size={18} color={COLORS.textLight} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      <FlatList
        horizontal
        data={allCats}
        keyExtractor={(item) => item}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.catList}
        style={styles.catBar}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.catChip, selectedCat === item && styles.catChipActive]}
            onPress={() => setSelectedCat(item)}
          >
            <Text style={[styles.catText, selectedCat === item && styles.catTextActive]}>{item}</Text>
          </TouchableOpacity>
        )}
      />

      <FlatList
        horizontal
        data={SORT_OPTIONS}
        keyExtractor={(item) => item.value}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.sortList}
        style={styles.sortBar}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.sortChip, sortBy === item.value && styles.sortChipActive]}
            onPress={() => setSortBy(item.value)}
          >
            <Text style={[styles.sortText, sortBy === item.value && styles.sortTextActive]}>{item.label}</Text>
          </TouchableOpacity>
        )}
      />

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        style={{ flex: 1 }}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <Text style={styles.resultsCount}>{filtered.length} مشروع متاح</Text>
        }
        ListEmptyComponent={
          <EmptyState
            icon="briefcase-outline"
            title="لا توجد مشاريع"
            subtitle="جرّب البحث بكلمات مختلفة أو غيّر الفئة"
          />
        }
        renderItem={({ item }) => (
          <JobCard
            job={item}
            onPress={() => navigation.navigate('JobDetail', { job: item })}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.background },
  searchWrap: { padding: SIZES.md, paddingBottom: SIZES.sm, backgroundColor: COLORS.white },
  searchBox: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    backgroundColor: COLORS.inputBg,
    borderRadius: SIZES.borderRadiusSm,
    paddingHorizontal: SIZES.sm + 4,
    gap: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
    height: 46,
  },
  searchInput: {
    flex: 1,
    fontFamily: CAIRO.regular,
    fontSize: 14,
    color: COLORS.textDark,
  },
  catBar: { maxHeight: 52, backgroundColor: COLORS.white, },
  catList: { paddingHorizontal: SIZES.md, gap: SIZES.sm, paddingBottom: 10 },
  catChip: {
    paddingHorizontal: SIZES.md, paddingVertical: 7, borderRadius: 20,
    backgroundColor: COLORS.background, borderWidth: 1, borderColor: COLORS.border,
  },
  catChipActive: { backgroundColor: COLORS.secondary, borderColor: COLORS.secondary },
  catText: { fontFamily: CAIRO.semiBold, fontSize: 13, color: COLORS.textMedium },
  catTextActive: { color: COLORS.white },
  sortBar: {
    maxHeight: 46, backgroundColor: COLORS.white,
    borderBottomWidth: 1, borderBottomColor: COLORS.border,
  },
  sortList: { paddingHorizontal: SIZES.md, gap: 8, paddingBottom: 8 },
  sortChip: { paddingHorizontal: 12, paddingVertical: 5, borderRadius: 20, backgroundColor: COLORS.background },
  sortChipActive: { backgroundColor: COLORS.primary + '15' },
  sortText: { fontFamily: CAIRO.semiBold, fontSize: 12, color: COLORS.textMedium },
  sortTextActive: { color: COLORS.primary },
  list: { padding: SIZES.md },
  resultsCount: {
    fontFamily: CAIRO.regular,
    fontSize: 13,
    color: COLORS.textLight,
    textAlign: 'auto' as any,
    marginBottom: SIZES.sm,
  },
});
