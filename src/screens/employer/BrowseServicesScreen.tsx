import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, FlatList, TextInput, TouchableOpacity, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, CAIRO } from '../../constants/theme';
import { useApp } from '../../context/AppContext';
import { CATEGORIES } from '../../data/mockData';
import ServiceCard from '../../components/ServiceCard';
import EmptyState from '../../components/EmptyState';
import ScreenHeader from '../../components/ScreenHeader';

export default function BrowseServicesScreen({ navigation }: any) {
  const { services } = useApp();
  const [search, setSearch] = useState('');
  const [selectedCat, setSelectedCat] = useState('الكل');
  const allCats = ['الكل', ...CATEGORIES];

  const filtered = useMemo(() => {
    return services.filter((s) => {
      const matchSearch = !search || s.title.includes(search) || s.description.includes(search) || s.tags.some(t => t.includes(search));
      const matchCat = selectedCat === 'الكل' || s.category === selectedCat;
      return matchSearch && matchCat && s.isActive;
    });
  }, [services, search, selectedCat]);

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />
      <ScreenHeader title="تصفح الخدمات" onBack={() => navigation.goBack()} />

      <View style={styles.searchWrap}>
        <View style={styles.searchBox}>
          <Ionicons name="search-outline" size={18} color={COLORS.textLight} />
          <TextInput
            style={styles.searchInput}
            placeholder="ابحث عن خدمة..."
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
        data={filtered}
        keyExtractor={(item) => item.id}
        style={{ flex: 1 }}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <Text style={styles.resultsCount}>{filtered.length} خدمة</Text>
        }
        ListEmptyComponent={
          <EmptyState
            icon="layers-outline"
            title="لا توجد خدمات"
            subtitle="جرّب البحث بكلمات مختلفة أو غيّر الفئة"
          />
        }
        renderItem={({ item }) => (
          <ServiceCard
            service={item}
            onPress={() => navigation.navigate('ServiceDetail', { service: item })}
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
  catBar: { maxHeight: 60, backgroundColor: COLORS.white },
  catList: { paddingHorizontal: SIZES.md, gap: SIZES.sm, paddingVertical: 10 },
  catChip: {
    paddingHorizontal: SIZES.md,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  catChipActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  catText: { fontFamily: CAIRO.semiBold, fontSize: 13, color: COLORS.textMedium },
  catTextActive: { color: COLORS.white },
  list: { padding: SIZES.md },
  resultsCount: {
    fontFamily: CAIRO.regular,
    fontSize: 13,
    color: COLORS.textLight,
    textAlign: 'auto' as any,
    marginBottom: SIZES.sm,
  },
});
