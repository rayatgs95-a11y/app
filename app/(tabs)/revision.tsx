import React from 'react';
import { StyleSheet, ScrollView, TouchableOpacity, FlatList } from 'react-native';
import { View, Text } from '@/components/Themed';
import { useAppStore } from '@/store/useAppStore';
import { useRouter } from 'expo-router';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';
import { Ionicons } from '@expo/vector-icons';

export default function RevisionScreen() {
  const { userFlags, userProgress, videos } = useAppStore();
  const router = useRouter();
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  const stats = [
    { label: 'Routes Done', value: userProgress.filter(p => p.status === 'completed').length },
    { label: 'Videos Watched', value: 6 }, // Mocked for now
    { label: 'Active Flags', value: userFlags.length },
  ];

  const activeFlags = userFlags.slice(0, 3); // Just show top 3

  return (
    <ScrollView style={[styles.container, { backgroundColor: colorScheme === 'dark' ? '#000' : '#F5F5F7' }]}>
      <View style={styles.statsRow}>
        {stats.map((stat, index) => (
          <View key={index} style={[styles.statCard, { backgroundColor: colors.tint + '10' }]}>
            <Text style={[styles.statValue, { color: colors.tint }]}>{stat.value}</Text>
            <Text style={[styles.statLabel, { color: colors.tabIconDefault }]}>{stat.label}</Text>
          </View>
        ))}
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Active Flagged Spots</Text>
          <TouchableOpacity onPress={() => {}}>
            <Text style={{ color: colors.tint }}>View All</Text>
          </TouchableOpacity>
        </View>

        {activeFlags.length > 0 ? (
          activeFlags.map((flag) => (
            <TouchableOpacity key={flag.id} style={[styles.flagCard, { backgroundColor: colors.background }]}>
              <View style={[styles.statusIndicator, { backgroundColor: Colors.warning }]} />
              <View style={styles.flagInfo}>
                <View style={styles.flagHeader}>
                  <Text style={styles.flagTitle}>{flag.flag_type.replace('_', ' ').toUpperCase()}</Text>
                  <Text style={styles.flagDate}>2 days ago</Text>
                </View>
                <Text style={styles.flagLocation} numberOfLines={1}>
                  📍 {flag.note || 'No notes added'}
                </Text>
                <View style={styles.flagActions}>
                  <TouchableOpacity style={styles.actionButton}>
                    <Text style={[styles.actionText, { color: colors.tint }]}>Resolve</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.actionButton}>
                    <Ionicons name="play-circle" size={16} color={colors.tint} />
                    <Text style={[styles.actionText, { color: colors.tint, marginLeft: 4 }]}>Watch Video</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </TouchableOpacity>
          ))
        ) : (
          <View style={[styles.emptyCard, { backgroundColor: colors.background }]}>
            <Ionicons name="document-text-outline" size={48} color={colors.tabIconDefault} />
            <Text style={[styles.emptyText, { color: colors.tabIconDefault }]}>No flagged spots yet</Text>
          </View>
        )}
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Recent Activity</Text>
        <View style={[styles.activityList, { backgroundColor: colors.background }]}>
          <ActivityItem icon="play" text="Parallel Parking video watched" date="Today" color={colors.tint} />
          <ActivityItem icon="flag" text="Flagged Station Road" date="2 days ago" color={Colors.warning} />
          <ActivityItem icon="checkmark-circle" text="Completed Morden Route 1" date="4 days ago" color={Colors.success} />
        </View>
      </View>

      <TouchableOpacity style={[styles.ctaButton, { backgroundColor: colors.tint }]}>
        <Text style={styles.ctaText}>Start Practice Session →</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

function ActivityItem({ icon, text, date, color }: { icon: string, text: string, date: string, color: string }) {
  return (
    <View style={styles.activityItem}>
      <Ionicons name={icon as any} size={16} color={color} />
      <Text style={styles.activityText}>{text}</Text>
      <Text style={styles.activityDate}>{date}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 16,
    marginTop: 8,
  },
  statCard: {
    flex: 1,
    height: 72,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 4,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  statLabel: {
    fontSize: 10,
    marginTop: 4,
    textAlign: 'center',
  },
  section: {
    padding: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    backgroundColor: 'transparent',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
  },
  flagCard: {
    height: 90,
    borderRadius: 10,
    marginBottom: 12,
    flexDirection: 'row',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  statusIndicator: {
    width: 4,
    height: '100%',
  },
  flagInfo: {
    flex: 1,
    padding: 12,
    backgroundColor: 'transparent',
  },
  flagHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
    backgroundColor: 'transparent',
  },
  flagTitle: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  flagDate: {
    fontSize: 12,
    color: '#999',
  },
  flagLocation: {
    fontSize: 12,
    color: '#666',
    marginBottom: 8,
  },
  flagActions: {
    flexDirection: 'row',
    backgroundColor: 'transparent',
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
  },
  actionText: {
    fontSize: 12,
    fontWeight: '600',
  },
  emptyCard: {
    padding: 40,
    borderRadius: 12,
    alignItems: 'center',
  },
  emptyText: {
    marginTop: 12,
    fontSize: 16,
  },
  activityList: {
    borderRadius: 12,
    padding: 16,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 40,
    backgroundColor: 'transparent',
  },
  activityText: {
    flex: 1,
    marginLeft: 12,
    fontSize: 14,
  },
  activityDate: {
    fontSize: 12,
    color: '#999',
  },
  ctaButton: {
    margin: 16,
    height: 50,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 40,
  },
  ctaText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
