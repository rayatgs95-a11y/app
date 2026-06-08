import React from 'react';
import { StyleSheet, ScrollView } from 'react-native';
import { View, Text } from '@/components/Themed';
import { useAppStore } from '@/store/useAppStore';

export default function RevisionScreen() {
  const { userFlags, userProgress } = useAppStore();

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Revision Hub</Text>
      </View>
      
      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{userProgress.filter(p => p.status === 'completed').length}</Text>
          <Text style={styles.statLabel}>Routes Done</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{userFlags.length}</Text>
          <Text style={styles.statLabel}>Active Flags</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Recent Flags</Text>
        {userFlags.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>No flagged spots yet. Explore routes to start flagging tricky areas!</Text>
          </View>
        ) : (
          userFlags.map(flag => (
            <View key={flag.id} style={styles.flagCard}>
              <Text style={styles.flagType}>{flag.flag_type.replace('_', ' ')}</Text>
              <Text style={styles.flagNote}>{flag.note}</Text>
              <Text style={styles.flagDate}>{new Date(flag.created_at).toLocaleDateString()}</Text>
            </View>
          ))
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    padding: 24,
    backgroundColor: '#1A3A5C',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
  },
  statsRow: {
    flexDirection: 'row',
    padding: 16,
    justifyContent: 'space-between',
  },
  statCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    width: '48%',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1A3A5C',
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  section: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#333',
  },
  emptyState: {
    padding: 40,
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
  },
  emptyText: {
    textAlign: 'center',
    color: '#888',
    lineHeight: 20,
  },
  flagCard: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#FFC107',
  },
  flagType: {
    fontSize: 14,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    color: '#1A3A5C',
    marginBottom: 4,
  },
  flagNote: {
    fontSize: 16,
    color: '#444',
    marginBottom: 8,
  },
  flagDate: {
    fontSize: 12,
    color: '#999',
  },
});
