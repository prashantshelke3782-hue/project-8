import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { ArrowLeft, Bell, Lock, FileText, LogOut, ChevronRight, User, Shield, HelpCircle, CreditCard } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { useAppContext } from '@/context/AppContext';

export default function SettingsScreen() {
  const router = useRouter();
  const { setUser } = useAppContext();

  const settingsOptions = [
    {
      id: 'notifications',
      title: 'Notification Preferences',
      description: 'Manage your notification settings',
      icon: Bell,
      onPress: () => router.push('/notification-preferences'),
    },
    {
      id: 'password',
      title: 'Change Password',
      description: 'Update your account password',
      icon: Lock,
      onPress: () => router.push('/change-password'),
    },
    {
      id: 'profile',
      title: 'Edit Profile',
      description: 'Update your personal information',
      icon: User,
      onPress: () => Alert.alert('Coming Soon', 'Edit Profile feature will be available soon'),
    },
    {
      id: 'payment',
      title: 'Payment Methods',
      description: 'Manage your payment options',
      icon: CreditCard,
      onPress: () => router.push('/(tabs)/payments'),
    },
    {
      id: 'privacy',
      title: 'Privacy & Security',
      description: 'Control your privacy settings',
      icon: Shield,
      onPress: () => Alert.alert('Coming Soon', 'Privacy & Security settings will be available soon'),
    },
    {
      id: 'terms',
      title: 'Terms & Privacy',
      description: 'View terms of service and privacy policy',
      icon: FileText,
      onPress: () => router.push('/terms'),
    },
    {
      id: 'help',
      title: 'Help & Support',
      description: 'Get help and contact support',
      icon: HelpCircle,
      onPress: () => Alert.alert('Help & Support', 'For support, please contact us at support@example.com'),
    },
  ];

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: () => {
            setUser(null);
            router.replace('/login');
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <ArrowLeft size={24} color="#374151" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Settings</Text>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          {/* Settings Options */}
          <View style={styles.optionsSection}>
            {settingsOptions.map((option, index) => {
              const IconComponent = option.icon;
              return (
                <TouchableOpacity
                  key={option.id}
                  style={[
                    styles.optionItem,
                    index === settingsOptions.length - 1 && styles.lastOptionItem
                  ]}
                  onPress={option.onPress}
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
                  <ChevronRight size={20} color="#d1d5db" />
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Logout Button */}
          <View style={styles.logoutSection}>
            <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
              <LogOut size={20} color="white" />
              <Text style={styles.logoutButtonText}>Logout</Text>
            </TouchableOpacity>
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
  logoutSection: { paddingTop: 20 },
  logoutButton: { 
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    backgroundColor: '#dc2626', paddingVertical: 16, borderRadius: 12, gap: 8
  },
  logoutButtonText: { color: 'white', fontSize: 16, fontFamily: 'Roboto-Medium' },
});