import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { 
  User, 
  Edit3, 
  ShoppingBag, 
  Truck, 
  Bell, 
  Settings, 
  FileText, 
  HelpCircle,
  LogOut 
} from 'lucide-react-native';
import { useAppContext } from '@/context/AppContext';

export default function ProfileScreen() {
  const router = useRouter();
  const { user, orders, setUser } = useAppContext();

  const handleLogout = () => {
    setUser(null);
    router.replace('/welcome');
  };

  const profileOptions = [
    { 
      id: 'profile',
      title: 'Edit Profile',
      description: 'Update your personal information',
      icon: User,
      onPress: () => router.push('/profile-edit'),
    },
    { 
      id: '1', 
      title: 'My Vendors', 
      subtitle: 'Manage your vendor relationships', 
      icon: ShoppingBag, 
      route: '/search' 
    },
    { 
      id: '2', 
      title: 'Delivery History', 
      subtitle: 'View past orders and deliveries', 
      icon: Truck, 
      route: '/delivery-history' 
    },
    { 
      id: '3', 
      title: 'Notifications', 
      subtitle: 'Manage notification preferences', 
      icon: Bell, 
      route: '/notifications' 
    },
    { 
      id: '4', 
      title: 'Settings', 
      subtitle: 'App settings and preferences', 
      icon: Settings, 
      route: '/settings' 
    },
    { 
      id: '5', 
      title: 'Reports', 
      subtitle: 'View spending analytics', 
      icon: FileText, 
      route: '/reports' 
    },
    { 
      id: '6', 
      title: 'Help & Support', 
      subtitle: 'Get help and raise issues', 
      icon: HelpCircle, 
      route: '/dispute' 
    },
  ];

  const stats = {
    totalOrders: orders.length,
    totalSpent: orders.reduce((sum, order) => sum + order.amount, 0),
    activeVendors: 3,
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Profile</Text>
        <TouchableOpacity onPress={() => router.push('/profile-edit')}>
          <Edit3 size={20} color="#2563eb" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Profile Card */}
        <View style={styles.profileCard}>
          <View style={styles.profilePic}>
            <Text style={styles.profileInitial}>
              {user?.name?.charAt(0) || 'U'}
            </Text>
          </View>
          
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>{user?.name || 'User Name'}</Text>
            <Text style={styles.profileEmail}>{user?.email || 'user@example.com'}</Text>
            <Text style={styles.profilePhone}>{user?.phone || '+1234567890'}</Text>
          </View>
        </View>

        {/* Stats Cards */}
        <View style={styles.statsSection}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{stats.totalOrders}</Text>
            <Text style={styles.statLabel}>Total Orders</Text>
          </View>
          
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>₹{stats.totalSpent}</Text>
            <Text style={styles.statLabel}>Total Spent</Text>
          </View>
          
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{stats.activeVendors}</Text>
            <Text style={styles.statLabel}>Active Vendors</Text>
          </View>
        </View>

        {/* Profile Options */}
        <View style={styles.optionsSection}>
          {profileOptions.map((option) => (
            <TouchableOpacity
              key={option.id}
              style={styles.optionCard}
              onPress={() => router.push(option.route as any)}
            >
              <View style={styles.optionLeft}>
                <View style={styles.optionIcon}>
                  <option.icon size={20} color="#2563eb" />
                </View>
                
                <View style={styles.optionInfo}>
                  <Text style={styles.optionTitle}>{option.title}</Text>
                  <Text style={styles.optionSubtitle}>{option.subtitle}</Text>
                </View>
              </View>
              
              <Text style={styles.chevron}>›</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Logout Button */}
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <LogOut size={20} color="#dc2626" />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>

        {/* Version Info */}
        <View style={styles.versionInfo}>
          <Text style={styles.versionText}>Rozzo Customer App v1.0.0</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'white',
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  title: {
    fontSize: 24,
    fontFamily: 'Roboto-Bold',
    color: '#111827',
  },
  scrollView: {
    flex: 1,
  },
  profileCard: {
    backgroundColor: 'white',
    margin: 20,
    padding: 24,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  profilePic: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#2563eb',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  profileInitial: {
    color: 'white',
    fontSize: 32,
    fontFamily: 'Roboto-Bold',
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 20,
    fontFamily: 'Roboto-Medium',
    color: '#111827',
    marginBottom: 4,
  },
  profileEmail: {
    fontSize: 14,
    color: '#6b7280',
    fontFamily: 'Roboto-Regular',
    marginBottom: 2,
  },
  profilePhone: {
    fontSize: 14,
    color: '#6b7280',
    fontFamily: 'Roboto-Regular',
  },
  statsSection: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 12,
    marginBottom: 20,
  },
  statCard: {
    flex: 1,
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  statNumber: {
    fontSize: 20,
    fontFamily: 'Roboto-Bold',
    color: '#2563eb',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#6b7280',
    fontFamily: 'Roboto-Regular',
    textAlign: 'center',
  },
  optionsSection: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  optionCard: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  optionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  optionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f0f9ff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  optionInfo: {
    flex: 1,
  },
  optionTitle: {
    fontSize: 16,
    fontFamily: 'Roboto-Medium',
    color: '#111827',
    marginBottom: 2,
  },
  optionSubtitle: {
    fontSize: 13,
    color: '#6b7280',
    fontFamily: 'Roboto-Regular',
  },
  chevron: {
    fontSize: 20,
    color: '#9ca3af',
    fontFamily: 'Roboto-Light',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fef2f2',
    marginHorizontal: 20,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#fecaca',
    gap: 8,
  },
  logoutText: {
    fontSize: 16,
    fontFamily: 'Roboto-Medium',
    color: '#dc2626',
  },
  versionInfo: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  versionText: {
    fontSize: 12,
    color: '#9ca3af',
    fontFamily: 'Roboto-Regular',
  },
});