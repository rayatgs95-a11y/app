import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { View, Text } from '@/components/Themed';
import { useAppStore } from '@/store/useAppStore';

export default function RouteDetailScreen() {
  const { id } = useLocalSearchParams();
  const { testCentres } = useAppStore();
  const router = useRouter();

  const centre = testCentres.find(c => c.id === id);

  if (!centre) {
    return (
      <View style={styles.container}>
        <Text>Test centre not found</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{centre.name}</Text>
        <Text style={styles.address}>{centre.address}</Text>
      </View>
      
      <Text style={styles.sectionTitle}>Available Routes</Text>
      
      <FlatList
        data={centre.routes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.routeCard}>
            <View style={styles.routeHeader}>
              <Text style={styles.routeName}>{item.variant}</Text>
              {item.difficulty_level && (
                <View style={[styles.badge, styles[item.difficulty_level]]}>
                  <Text style={styles.badgeText}>{item.difficulty_level}</Text>
                </View>
              )}
            </View>
            <Text style={styles.description}>{item.description}</Text>
            <Text style={styles.stats}>{item.duration_mins} mins • {item.waypoints?.length || 0} stops</Text>
          </TouchableOpacity>
        )}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    padding: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1A3A5C',
  },
  address: {
    fontSize: 16,
    color: '#666',
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    padding: 16,
    color: '#333',
  },
  list: {
    padding: 16,
  },
  routeCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderBottomColor: '#eee',
  },
  routeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  routeName: {
    fontSize: 18,
    fontWeight: '600',
  },
  description: {
    fontSize: 14,
    color: '#666',
    marginBottom: 12,
  },
  stats: {
    fontSize: 12,
    color: '#888',
    fontWeight: '500',
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#fff',
    textTransform: 'capitalize',
  },
  easy: { backgroundColor: '#28A745' },
  moderate: { backgroundColor: '#FFC107' },
  hard: { backgroundColor: '#DC3545' },
});
