import React, { useState, useMemo } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, SafeAreaView, Dimensions } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import MapView, { Polyline, Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import { useAppStore } from '@/store/useAppStore';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';
import { Ionicons } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');

export default function RouteWalkthroughScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const routes = useAppStore((state) => state.routes);
  const route = useMemo(() => routes.find((r) => r.id === id), [routes, id]);
  
  const [currentStep, setCurrentStep] = useState(0);
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  if (!route) {
    return (
      <View style={styles.centered}>
        <Text>Route not found</Text>
      </View>
    );
  }

  const waypoints = route.waypoints.map((w) => ({
    latitude: w.lat,
    longitude: w.lng,
  }));

  const initialRegion = {
    latitude: route.waypoints[0].lat,
    longitude: route.waypoints[0].lng,
    latitudeDelta: 0.01,
    longitudeDelta: 0.01,
  };

  const handleNext = () => {
    if (currentStep < route.waypoints.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleFlag = () => {
    // Navigate to flag spot flow
    router.push({
      pathname: '/flag-spot',
      params: { 
        routeId: route.id, 
        stepIndex: currentStep,
        lat: route.waypoints[currentStep].lat,
        lng: route.waypoints[currentStep].lng
      }
    });
  };

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={initialRegion}
        region={{
          latitude: route.waypoints[currentStep].lat,
          longitude: route.waypoints[currentStep].lng,
          latitudeDelta: 0.005,
          longitudeDelta: 0.005,
        }}
      >
        <Polyline
          coordinates={waypoints}
          strokeColor={colors.tint}
          strokeWidth={4}
        />
        {route.waypoints.map((wp, index) => (
          <Marker
            key={index}
            coordinate={{ latitude: wp.lat, longitude: wp.lng }}
            pinColor={index === currentStep ? Colors.warning : colors.tint}
          />
        ))}
      </MapView>

      <SafeAreaView style={styles.overlay}>
        <View style={styles.topBar}>
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color="#000" />
          </TouchableOpacity>
          <View style={styles.titleContainer}>
            <Text style={styles.routeTitle}>{route.name}</Text>
          </View>
        </View>

        <View style={styles.bottomSheet}>
          <View style={styles.stepIndicator}>
            <Text style={styles.stepText}>Step {currentStep + 1} of {route.waypoints.length}</Text>
          </View>
          
          <Text style={styles.instructionText}>
            {route.waypoints[currentStep].instruction}
          </Text>

          <View style={styles.controls}>
            <TouchableOpacity 
              style={[styles.navButton, currentStep === 0 && styles.disabledButton]} 
              onPress={handlePrev}
              disabled={currentStep === 0}
            >
              <Ionicons name="chevron-back" size={24} color="#fff" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.flagButton} onPress={handleFlag}>
              <Ionicons name="flag" size={24} color="#fff" />
              <Text style={styles.flagButtonText}>Flag Spot</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.navButton, currentStep === route.waypoints.length - 1 && styles.disabledButton]} 
              onPress={handleNext}
              disabled={currentStep === route.waypoints.length - 1}
            >
              <Ionicons name="chevron-forward" size={24} color="#fff" />
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  overlay: {
    flex: 1,
    justifyContent: 'space-between',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: 'rgba(255,255,255,0.9)',
    margin: 16,
    borderRadius: 12,
  },
  backButton: {
    padding: 8,
  },
  titleContainer: {
    flex: 1,
    marginLeft: 8,
  },
  routeTitle: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  bottomSheet: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  stepIndicator: {
    marginBottom: 8,
  },
  stepText: {
    fontSize: 12,
    color: '#666',
    fontWeight: '600',
  },
  instructionText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 24,
    minHeight: 60,
  },
  controls: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  navButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#1A3A5C',
    justifyContent: 'center',
    alignItems: 'center',
  },
  disabledButton: {
    opacity: 0.3,
  },
  flagButton: {
    flex: 1,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#DC3545',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 16,
  },
  flagButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
});
