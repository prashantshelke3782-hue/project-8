import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { MoreVertical, TrendingUp, Calendar } from 'lucide-react-native';
import { Header } from '../ui/Header';
import { Card } from '../ui/Card';
import { NavigationProps } from '../../types';
import { mockVendors } from '../../data/mockData';

interface VendorMasterScreenProps extends NavigationProps {}

export const VendorMasterScreen: React.FC<VendorMasterScreenProps> = ({ 
  onNavigate, 
  onGoBack 
}) => {
  const handleVendorPress = (vendor: any) => {
    onNavigate('vendor-profile', { vendor });
  };

  const handleMorePress = (vendorId: string) => {
    Alert.alert(
      'Vendor Actions',
      'Choose an action',
      [
        { text: 'Raise Issue', onPress: () => onNavigate('dispute', { vendorId }) },
        { text: 'Remove Vendor', style: 'destructive', onPress: () => {} },
        { text: 'Cancel', style: 'cancel' }
      ]
    );
  };

  return (
    <View style={styles.container}>
      <Header title="My Vendors" showBack onBack={onGoBack} />

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <Text style={styles.subtitle}>
            {mockVendors.length} vendor{mockVendors.length !== 1 ? 's' : ''} connected
          </Text>

          {mockVendors.map((vendor) => (
            <Card
              key={vendor.id}
              style={styles.vendorCard}
              onPress={() => handleVendorPress(vendor)}
            >
              <View style={styles.vendorHeader}>
                <View style={styles.vendorInfo}>
                  <View style={styles.vendorLogo}>
                    <Text style={styles.vendorEmoji}>{vendor.logo}</Text>
                  </View>
                  
                  <View style={styles.vendorDetails}>
                    <Text style={styles.vendorName}>{vendor.name}</Text>
                    <Text style={styles.vendorType}>{vendor.type}</Text>
                  </View>
                </View>
                
                <TouchableOpacity 
                  onPress={() => handleMorePress(vendor.id)}
                  style={styles.moreButton}
                >
                  <MoreVertical size={20} color="#6b7280" />
                </TouchableOpacity>
              </View>

              <View style={styles.vendorStats}>
                <View style={styles.statItem}>
                  <View style={styles.statIcon}>
                    <TrendingUp size={16} color="#2563eb" />
                  </View>
                  <View style={styles.statInfo}>
                    <Text style={styles.statValue}>{vendor.totalOrders || 0}</Text>
                    <Text style={styles.statLabel}>Orders</Text>
                  </View>
                </View>

                <View style={styles.statItem}>
                  <View style={styles.statIcon}>
                    <Text style={styles.rupeeIcon}>₹</Text>
                  </View>
                  <View style={styles.statInfo}>
                    <Text style={styles.statValue}>{vendor.totalSpent || 0}</Text>
                    <Text style={styles.statLabel}>Total Spent</Text>
                  </View>
                </View>

                <View style={styles.statItem}>
                  <View style={styles.statIcon}>
                    <Calendar size={16} color="#2563eb" />
                  </View>
                  <View style={styles.statInfo}>
                    <Text style={styles.statValue}>
                      {vendor.lastOrderDate ? 
                        new Date(vendor.lastOrderDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) 
                        : 'N/A'
                      }
                    </Text>
                    <Text style={styles.statLabel}>Last Order</Text>
                  </View>
                </View>
              </View>
            </Card>
          ))}

          {mockVendors.length === 0 && (
            <View style={styles.emptyState}>
              <Text style={styles.emptyTitle}>No vendors connected</Text>
              <Text style={styles.emptyText}>
                Start by searching for vendors and placing your first order.
              </Text>
              <TouchableOpacity 
                style={styles.searchButton}
                onPress={() => onNavigate('search')}
              >
                <Text style={styles.searchButtonText}>Find Vendors</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  subtitle: {
    fontSize: 16,
    color: '#6b7280',
    marginBottom: 20,
  },
  vendorCard: {
    marginBottom: 16,
    padding: 16,
  },
  vendorHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  vendorInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  vendorLogo: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#f3f4f6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  vendorEmoji: {
    fontSize: 24,
  },
  vendorDetails: {
    flex: 1,
  },
  vendorName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 2,
  },
  vendorType: {
    fontSize: 14,
    color: '#6b7280',
  },
  moreButton: {
    padding: 8,
  },
  vendorStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  statIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#f0f9ff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  rupeeIcon: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2563eb',
  },
  statInfo: {
    flex: 1,
  },
  statValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
  },
  statLabel: {
    fontSize: 12,
    color: '#6b7280',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 48,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 24,
  },
  searchButton: {
    backgroundColor: '#2563eb',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  searchButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});