import React, { useState } from 'react';
import { StyleSheet, View, Text, TextInput, TouchableOpacity, SafeAreaView, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useAppStore } from '@/store/useAppStore';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';
import { Ionicons } from '@expo/vector-icons';
import * as Crypto from 'expo-crypto';
import { saveUserFlag } from '@/services/db';

const FLAG_TYPES = [
  { id: 'tricky_spot', label: 'Tricky Spot', icon: 'warning', color: '#FFC107' },
  { id: 'revision_needed', label: 'Revision Needed', icon: 'alert-circle', color: '#DC3545' },
  { id: 'good_to_go', label: 'Good to Go', icon: 'checkmark-circle', color: '#28A745' },
] as const;

export default function FlagSpotScreen() {
  const { routeId, stepIndex, lat, lng } = useLocalSearchParams<{ 
    routeId: string; 
    stepIndex: string; 
    lat: string; 
    lng: string; 
  }>();
  
  const router = useRouter();
  const { user, addOrUpdateUserFlag } = useAppStore();
  const [selectedType, setSelectedType] = useState<typeof FLAG_TYPES[number]['id']>('tricky_spot');
  const [note, setNote] = useState('');
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  const handleSave = async () => {
    if (!user) return;

    const newFlag = {
      id: Crypto.randomUUID(),
      user_id: user.id,
      route_id: routeId,
      latitude: parseFloat(lat),
      longitude: parseFloat(lng),
      flag_type: selectedType,
      note,
      created_at: new Date().toISOString(),
    };

    try {
      await saveUserFlag(newFlag);
      addOrUpdateUserFlag(newFlag);
      router.back();
    } catch (e) {
      console.error('Failed to save flag', e);
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.content}>
          <View style={styles.header}>
            <Text style={[styles.title, { color: colors.text }]}>Flag this Spot</Text>
            <Text style={[styles.subtitle, { color: colors.tabIconDefault }]}>
              Add a note to help you remember this location.
            </Text>
          </View>

          <View style={styles.section}>
            <Text style={[styles.label, { color: colors.text }]}>Flag Type</Text>
            <View style={styles.typeGrid}>
              {FLAG_TYPES.map((type) => (
                <TouchableOpacity
                  key={type.id}
                  style={[
                    styles.typeButton,
                    { 
                      borderColor: selectedType === type.id ? type.color : '#eee',
                      backgroundColor: selectedType === type.id ? type.color + '10' : '#fff'
                    }
                  ]}
                  onPress={() => setSelectedType(type.id)}
                >
                  <Ionicons 
                    name={type.icon as any} 
                    size={24} 
                    color={selectedType === type.id ? type.color : '#ccc'} 
                  />
                  <Text style={[
                    styles.typeLabel, 
                    { color: selectedType === type.id ? type.color : '#666' }
                  ]}>
                    {type.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.section}>
            <Text style={[styles.label, { color: colors.text }]}>Note (Optional)</Text>
            <TextInput
              style={[styles.input, { borderColor: colors.tabIconDefault, color: colors.text }]}
              placeholder="e.g. Sharp left turn, watch out for cyclists..."
              placeholderTextColor={colors.tabIconDefault}
              value={note}
              onChangeText={setNote}
              multiline
              numberOfLines={4}
            />
          </View>

          <View style={styles.footer}>
            <TouchableOpacity 
              style={[styles.button, { backgroundColor: colors.tint }]}
              onPress={handleSave}
            >
              <Text style={styles.buttonText}>Save Flag</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.cancelButton}
              onPress={() => router.back()}
            >
              <Text style={[styles.cancelButtonText, { color: colors.tabIconDefault }]}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 24,
  },
  header: {
    marginBottom: 32,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
  },
  section: {
    marginBottom: 32,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 16,
  },
  typeGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  typeButton: {
    flex: 1,
    padding: 16,
    borderWidth: 2,
    borderRadius: 12,
    alignItems: 'center',
    marginHorizontal: 4,
  },
  typeLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    marginTop: 8,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    height: 120,
    textAlignVertical: 'top',
  },
  footer: {
    marginTop: 20,
  },
  button: {
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  buttonText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  cancelButton: {
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
});
