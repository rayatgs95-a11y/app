import React, { useRef, useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, SafeAreaView, ScrollView, Dimensions, ActivityIndicator } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Video, ResizeMode, Audio } from 'expo-av';
import { useAppStore } from '@/store/useAppStore';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

export default function VideoPlayerScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const skills = useAppStore((state) => state.skills);
  const skill = skills.find((s) => s.id === id);
  
  const videoRef = useRef<Video>(null);
  const [status, setStatus] = useState<any>({});
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  if (!skill) {
    return (
      <View style={styles.centered}>
        <Text>Video not found</Text>
      </View>
    );
  }

  // Mock video URL
  const videoUrl = 'https://d23dyxeqlo5psv.cloudfront.net/big_buck_bunny.mp4';

  const handleTogglePlay = () => {
    if (status.isPlaying) {
      videoRef.current?.pauseAsync();
    } else {
      videoRef.current?.playAsync();
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.videoContainer}>
        <Video
          ref={videoRef}
          style={styles.video}
          source={{ uri: videoUrl }}
          useNativeControls
          resizeMode={ResizeMode.CONTAIN}
          isLooping
          onPlaybackStatusUpdate={(status) => setStatus(() => status)}
        />
        {!status.isLoaded && (
          <View style={styles.loader}>
            <ActivityIndicator size="large" color={colors.tint} />
          </View>
        )}
      </SafeAreaView>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={[styles.title, { color: colors.text }]}>{skill.name}</Text>
          <View style={styles.metaRow}>
            <View style={[styles.badge, { backgroundColor: colors.tint + '20' }]}>
              <Text style={[styles.badgeText, { color: colors.tint }]}>{skill.category.toUpperCase()}</Text>
            </View>
            <Text style={[styles.duration, { color: colors.tabIconDefault }]}>4:32 · Moderate</Text>
          </View>
        </View>

        <Text style={[styles.description, { color: colors.text }]}>
          {skill.description || 'Step-by-step guide to mastering this skill. Includes reference points and common mistakes to avoid.'}
        </Text>

        <TouchableOpacity style={[styles.actionRow, { backgroundColor: '#fff', borderColor: '#eee' }]}>
          <Ionicons name="flag-outline" size={20} color={colors.tint} />
          <Text style={[styles.actionText, { color: colors.text }]}>Add to Revision</Text>
          <Ionicons name="add-circle" size={24} color={colors.tint} style={{ marginLeft: 'auto' }} />
        </TouchableOpacity>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Related Videos</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.relatedScroll}>
            {skills.filter(s => s.id !== id).slice(0, 5).map((s) => (
              <TouchableOpacity 
                key={s.id} 
                style={styles.relatedCard}
                onPress={() => router.push(`/video/${s.id}`)}
              >
                <View style={[styles.relatedThumb, { backgroundColor: colors.tint + '10' }]}>
                  <Ionicons name="play" size={24} color={colors.tint} />
                </View>
                <Text style={[styles.relatedTitle, { color: colors.text }]} numberOfLines={1}>{s.name}</Text>
                <Text style={styles.relatedMeta}>3:15</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  videoContainer: {
    width: '100%',
    height: 220,
    backgroundColor: '#000',
  },
  video: {
    flex: 1,
  },
  loader: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  content: {
    padding: 24,
  },
  header: {
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    marginRight: 12,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  duration: {
    fontSize: 14,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 24,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 32,
  },
  actionText: {
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 12,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  relatedScroll: {
    marginHorizontal: -24,
    paddingHorizontal: 24,
  },
  relatedCard: {
    width: 140,
    marginRight: 16,
  },
  relatedThumb: {
    width: 140,
    height: 80,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  relatedTitle: {
    fontSize: 14,
    fontWeight: 'semibold',
  },
  relatedMeta: {
    fontSize: 12,
    color: '#999',
    marginTop: 2,
  },
});
