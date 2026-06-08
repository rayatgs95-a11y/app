import React, { useEffect } from 'react';
import { StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { View, Text } from '@/components/Themed';
import { useAppStore } from '@/store/useAppStore';
import { api } from '@/services/api';
import { useRouter } from 'expo-router';

export default function RoutesScreen() {
  const { testCentres, setTestCentres, isLoading, setLoading } = useAppStore();
  const router = useRouter();

  useEffect(() => {
    async function loadData() {
      if (testCentres.length === 0) {
        setLoading(true);
        try {
          const data = await api.fetchAppData();
          setTestCentres(data.testCentres);
        } catch (error) {
          console.error('Failed to load app data:', error);
        } finally {
          setLoading(false);
        }
      }
    }
    loadData();
  }, []);

  if (isLoading) {
    return (
      <View style={styles.container}>
        <Text>Loading test centres...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={testCentres}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={styles.card}
            onPress={() => router.push(`/route/${item.id}`)}
          >
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.address}>{item.address}</Text>
            <Text style={styles.region}>{item.region}</Text>
            <Text style={styles.routesCount}>
              {item.routes?.length || 0} Routes available
            </Text>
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
  },
  list: {
    padding: 16,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
    color: '#000',
  },
  address: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  region: {
    fontSize: 12,
    color: '#888',
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  routesCount: {
    fontSize: 14,
    color: '#1A3A5C',
    fontWeight: '600',
  },
});
