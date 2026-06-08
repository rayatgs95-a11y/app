import React, { useEffect } from 'react';
import { StyleSheet, FlatList, TouchableOpacity, Image } from 'react-native';
import { View, Text } from '@/components/Themed';
import { useAppStore } from '@/store/useAppStore';
import { api } from '@/services/api';

export default function VideosScreen() {
  const { skills, setSkills, isLoading, setLoading } = useAppStore();

  useEffect(() => {
    async function loadData() {
      if (skills.length === 0) {
        setLoading(true);
        try {
          const data = await api.fetchAppData();
          setSkills(data.skills);
        } catch (error) {
          console.error('Failed to load skills:', error);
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
        <Text>Loading skills library...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={skills}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card}>
            <View style={styles.info}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.category}>{item.category.replace('_', ' ')}</Text>
              <Text style={styles.description} numberOfLines={2}>
                {item.description}
              </Text>
            </View>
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
    flexDirection: 'row',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
    color: '#000',
  },
  category: {
    fontSize: 12,
    color: '#1A3A5C',
    fontWeight: '600',
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: '#666',
  },
});
