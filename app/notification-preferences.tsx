import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Switch, ScrollView } from 'react-native';
import { ArrowLeft, Bell, MessageSquare, Mail, Phone } from 'lucide-react-native';
import { useRouter } from 'expo-router';

export default function NotificationPreferencesScreen() {
  const router = useRouter();
  const [notifications, setNotifications] = useState({
    push: true,
    email: true,
    sms: false,
    orderUpdates: true,
    promotions: false,
    deliveryAlerts: true,
    paymentReminders: true,
  });

  const toggleNotification = (key: keyof typeof notifications) => {
    setNotifications(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const notificationOptions = [
    {
      key: 'push' as keyof typeof notifications,
      title: 'Push Notifications',
      description: 'Receive notifications on your device',
      icon: Bell,
    },
    {
      key: 'email' as keyof typeof notifications,
      title: 'Email Notifications',
      description: 'Get updates via email',
      icon: Mail,
    },
    {
      key: 'sms' as keyof typeof notifications,
      title: 'SMS Notifications',
      description: 'Receive text message alerts',
      icon: Phone,
    },
    {
      key: 'orderUpdates' as keyof typeof notifications,
      title: 'Order Updates',
      description: 'Updates about your orders and deliveries',
      icon: MessageSquare,
    },
    {
      key: 'promotions' as keyof typeof notifications,
      title: 'Promotions & Offers',
      description: 'Special deals and promotional content',
      icon: Bell,
    },
    {
      key: 'deliveryAlerts' as keyof typeof notifications,
      title: 'Delivery Alerts',
      description: 'Real-time delivery status updates',
      icon: Bell,
    },
    {
      key: 'paymentReminders' as keyof typeof notifications,
      title: 'Payment Reminders',
      description: 'Reminders for pending payments',
      icon: Bell,
    },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <ArrowLeft size={24} color="#374151" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Notification Preferences</Text>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <Text style={styles.sectionTitle}>Notification Types</Text>
          
          <View style={styles.optionsSection}>
            {notificationOptions.map((option, index) => {
              const IconComponent = option.icon;
              return (
                <View
                  key={option.key}
                  style={[
                    styles.optionItem,
                    index === notificationOptions.length - 1 && styles.lastOptionItem
                  ]}
                >
                  <View style={styles.optionLeft}>
                    <View style={styles.optionIcon}>
                      <IconComponent size={20} color="#6b7280" />
                    </View>
                    <View style={styles.optionContent}>
                      <Text style={styles.optionTitle}>{option.title}</Text>
                      <Text style={styles.optionDescription}>{option.description}</Text>
                    </View>
                  </View>
                  <Switch
                    value={notifications[option.key]}
                    onValueChange={() => toggleNotification(option.key)}
                    trackColor={{ false: '#e5e7eb', true: '#3b82f6' }}
                    thumbColor={notifications[option.key] ? 'white' : '#f3f4f6'}
                  />
                </View>
              );
            })}
          </View>

          <View style={styles.infoSection}>
            <Text style={styles.infoText}>
              You can change these settings at any time. Some notifications may be required for essential app functionality.
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9fafb' },
  header: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: 'white',
    paddingTop: 60, paddingHorizontal: 20, paddingBottom: 20,
    borderBottomWidth: 1, borderBottomColor: '#e5e7eb',
  },
  backButton: { marginRight: 16 },
  headerTitle: { fontSize: 18, fontFamily: 'Roboto-Medium', color: '#111827' },
  scrollView: { flex: 1 },
  content: { padding: 20 },
  sectionTitle: { fontSize: 18, fontFamily: 'Roboto-Medium', color: '#111827', marginBottom: 16 },
  optionsSection: { backgroundColor: 'white', borderRadius: 12, marginBottom: 20, overflow: 'hidden' },
  optionItem: { 
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 20, paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: '#f3f4f6'
  },
  lastOptionItem: { borderBottomWidth: 0 },
  optionLeft: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  optionIcon: { 
    width: 40, height: 40, borderRadius: 20, backgroundColor: '#f3f4f6',
    justifyContent: 'center', alignItems: 'center', marginRight: 12
  },
  optionContent: { flex: 1 },
  optionTitle: { fontSize: 16, fontFamily: 'Roboto-Medium', color: '#111827', marginBottom: 2 },
  optionDescription: { fontSize: 14, fontFamily: 'Roboto-Regular', color: '#6b7280' },
  infoSection: { backgroundColor: '#f0f9ff', padding: 16, borderRadius: 12, borderWidth: 1, borderColor: '#bae6fd' },
  infoText: { fontSize: 14, fontFamily: 'Roboto-Regular', color: '#0369a1', lineHeight: 20 },
});
