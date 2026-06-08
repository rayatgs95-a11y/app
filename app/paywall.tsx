import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity, SafeAreaView, ScrollView, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { useAppStore } from '@/store/useAppStore';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';
import { Ionicons } from '@expo/vector-icons';

const PLANS = [
  {
    id: 'monthly',
    name: 'Monthly',
    price: '£3.99',
    description: 'Perfect for short-term prep',
    label: 'Most Flexible',
  },
  {
    id: 'annual',
    name: 'Annual',
    price: '£24.99',
    description: 'Save 48% over monthly',
    label: 'Best Value',
    isPopular: true,
  },
  {
    id: 'one-off',
    name: 'Single Pack',
    price: '£2.99',
    description: 'One test centre only',
    label: 'Entry Point',
  },
];

const FEATURES = [
  'All 2026 Test Routes',
  'HD Manoeuvre Videos',
  'Unlimited Revision Flags',
  'Offline Map Access',
  'Progress Tracking',
];

export default function PaywallScreen() {
  const router = useRouter();
  const setUser = useAppStore((state) => state.setUser);
  const user = useAppStore((state) => state.user);
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  const handleSubscribe = (planId: string) => {
    if (user) {
      setUser({
        ...user,
        isSubscribed: true,
        subscriptionType: planId as any,
      });
    }
    router.back();
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <TouchableOpacity style={styles.closeButton} onPress={() => router.back()}>
        <Ionicons name="close" size={28} color={colors.text} />
      </TouchableOpacity>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={[styles.title, { color: colors.text }]}>Unlock Full Access</Text>
          <Text style={[styles.subtitle, { color: colors.tabIconDefault }]}>
            Join thousands of learners who passed first time with RouteReady.
          </Text>
        </View>

        <View style={styles.features}>
          {FEATURES.map((feature, index) => (
            <View key={index} style={styles.featureRow}>
              <Ionicons name="checkmark-circle" size={20} color={colors.tint} />
              <Text style={[styles.featureText, { color: colors.text }]}>{feature}</Text>
            </View>
          ))}
        </View>

        <View style={styles.plans}>
          {PLANS.map((plan) => (
            <TouchableOpacity
              key={plan.id}
              style={[
                styles.planCard,
                { borderColor: plan.isPopular ? colors.tint : colors.tabIconDefault },
              ]}
              onPress={() => handleSubscribe(plan.id)}
            >
              {plan.isPopular && (
                <View style={[styles.popularBadge, { backgroundColor: colors.tint }]}>
                  <Text style={styles.popularBadgeText}>POPULAR</Text>
                </View>
              )}
              <View style={styles.planInfo}>
                <Text style={[styles.planName, { color: colors.text }]}>{plan.name}</Text>
                <Text style={[styles.planDescription, { color: colors.tabIconDefault }]}>
                  {plan.description}
                </Text>
              </View>
              <View style={styles.planPriceContainer}>
                <Text style={[styles.planPrice, { color: colors.text }]}>{plan.price}</Text>
                <Text style={[styles.planLabel, { color: colors.tint }]}>{plan.label}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={[styles.footerText, { color: colors.tabIconDefault }]}>
          Payment will be charged to your iTunes account at confirmation of purchase. Subscriptions will automatically renew unless canceled within 24-hours before the end of the current period.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  closeButton: {
    padding: 20,
    alignSelf: 'flex-start',
  },
  content: {
    padding: 24,
  },
  header: {
    marginBottom: 32,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
  },
  features: {
    marginBottom: 32,
    backgroundColor: 'rgba(0,0,0,0.05)',
    padding: 20,
    borderRadius: 16,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  featureText: {
    fontSize: 16,
    marginLeft: 10,
    fontWeight: '500',
  },
  plans: {
    marginBottom: 32,
  },
  planCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderWidth: 2,
    borderRadius: 16,
    marginBottom: 16,
    position: 'relative',
  },
  popularBadge: {
    position: 'absolute',
    top: -12,
    right: 20,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  popularBadgeText: {
    color: '#FFF',
    fontSize: 10,
    fontWeight: 'bold',
  },
  planInfo: {
    flex: 1,
  },
  planName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  planDescription: {
    fontSize: 14,
  },
  planPriceContainer: {
    alignItems: 'flex-end',
  },
  planPrice: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  planLabel: {
    fontSize: 12,
    fontWeight: '600',
  },
  footerText: {
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 18,
    paddingHorizontal: 20,
  },
});
