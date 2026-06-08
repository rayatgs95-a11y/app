import React, { useState } from 'react';
import { StyleSheet, FlatList, TouchableOpacity, TextInput, ScrollView } from 'react-native';
import { View, Text } from '@/components/Themed';
import { useAppStore } from '@/store/useAppStore';
import { useRouter } from 'expo-router';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';
import { Ionicons } from '@expo/vector-icons';

const FILTERS = ['All', 'Near Me', 'Popular', 'New'];

export default function RoutesScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const testCentres = useAppStore((state) => state.testCentres);
  const router = useRouter();
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  const filteredCentres = testCentres.filter(centre => 
    centre.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    centre.region.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderCentre = ({ item }: { item: typeof testCentres[0] }) => (
    <TouchableOpacity 
      style={[styles.card, { backgroundColor: colors.background }]}
      onPress={() => router.push(`/route/${item.id}`)}
    >
      <View style={styles.cardContent}>
        <View style={[styles.mapThumb, { backgroundColor: colors.tint + '10' }]}>
          <Ionicons name="map-outline" size={32} color={colors.tint} />
        </View>
        <View style={styles.centreInfo}>
          <Text style={[styles.centreName, { color: colors.text }]}>{item.name}</Text>
          <Text style={[styles.centreLocation, { color: colors.tabIconDefault }]}>
            📍 {item.region}
          </Text>
          <View style={styles.statsRow}>
            <Text style={[styles.statText, { color: colors.tint }]}>
              ⭐ 4.3 · {item.routes?.length || 0} routes
            </Text>
          </View>
        </View>
        <Ionicons name="chevron-forward" size={20} color="#ccc" />
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, { backgroundColor: colorScheme === 'dark' ? '#000' : '#F5F5F7' }]}>
      <View style={[styles.header, { backgroundColor: colors.background }]}>
        <View style={[styles.searchBar, { borderColor: '#eee' }]}>
          <Ionicons name="search" size={18} color={colors.tabIconDefault} style={styles.searchIcon} />
          <TextInput
            style={[styles.searchInput, { color: colors.text }]}
            placeholder="Search routes or centres..."
            placeholderTextColor={colors.tabIconDefault}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
        
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false} 
          style={styles.filtersContainer}
          contentContainerStyle={styles.filtersContent}
        >
          {FILTERS.map((filter) => (
            <TouchableOpacity
              key={filter}
              style={[
                styles.filterChip,
                activeFilter === filter && { backgroundColor: colors.tint }
              ]}
              onPress={() => setActiveFilter(filter)}
            >
              <Text style={[
                styles.filterText,
                { color: activeFilter === filter ? '#fff' : colors.tabIconDefault }
              ]}>
                {filter}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <FlatList
        data={filteredCentres}
        renderItem={renderCentre}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: 12,
    paddingHorizontal: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 44,
    backgroundColor: '#fff',
    borderWidth: 1.5,
    borderRadius: 10,
    paddingHorizontal: 12,
    marginBottom: 16,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
  },
  filtersContainer: {
    flexGrow: 0,
  },
  filtersContent: {
    paddingRight: 16,
  },
  filterChip: {
    paddingHorizontal: 16,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  filterText: {
    fontSize: 14,
    fontWeight: '600',
  },
  listContent: {
    padding: 16,
  },
  card: {
    height: 112,
    borderRadius: 12,
    padding: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    backgroundColor: 'transparent',
  },
  mapThumb: {
    width: 88,
    height: 88,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  centreInfo: {
    flex: 1,
    marginLeft: 12,
    backgroundColor: 'transparent',
  },
  centreName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  centreLocation: {
    fontSize: 12,
    marginBottom: 8,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  statText: {
    fontSize: 12,
    fontWeight: '500',
  },
  separator: {
    height: 12,
    backgroundColor: 'transparent',
  },
});
