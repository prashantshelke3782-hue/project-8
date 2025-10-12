import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Bell, Plus, Phone } from 'lucide-react-native';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { NavigationProps } from '../../types';
import { mockUser, mockOrders, mockSubscriptions } from '../../data/mockData';

interface DashboardScreenProps extends NavigationProps {}

export const DashboardScreen: React.FC<DashboardScreenProps> = ({ onNavigate }) => {
  const todaysDeliveries = mockOrders.filter(order => 
    new Date(order.date).toDateString() === new Date().toDateString() && 
    order.status !== 'delivered'
  );

  const upcomingDeliveries = mockOrders.filter(order => 
    new Date(order.date) > new Date() && 
    order.status !== 'cancelled'
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered': return 'success';
      case 'pending': return 'warning';
      case 'confirmed': return 'info';
      case 'cancelled': return 'danger';
      default: return 'default';
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <View style={styles.welcomeSection}>
            <View style={styles.profilePic}>
              <Text style={styles.profileInitial}>
                {mockUser.name.charAt(0)}
              </Text>
            </View>
            <View>
              <Text style={styles.welcomeText}>Welcome back,</Text>
              <Text style={styles.userName}>{mockUser.name}</Text>
            </View>
          </View>
          
          <TouchableOpacity 
            style={styles.notificationButton}
            onPress={() => onNavigate('notifications')}
          >
            <Bell size={24} color="#374151" />
            <View style={styles.notificationBadge}>
              <Text style={styles.notificationCount}>3</Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Balance Card */}
        <LinearGradient colors={['#2563eb', '#1d4ed8']} style={styles.balanceCard}>
          <Text style={styles.balanceLabel}>Current Balance</Text>
          <Text style={styles.balanceAmount}>₹{mockUser.balance}</Text>
          <Button
            variant="secondary"
            size="small"
            onPress={() => onNavigate('payments')}
            style={styles.addFundsButton}
            textStyle={styles.addFundsText}
          >
            <Plus size={16} color="#2563eb" /> Add Funds
          </Button>
        </LinearGradient>

        {/* Subscribed Items */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Active Subscriptions</Text>
            <TouchableOpacity onPress={() => onNavigate('new-subscription')}>
              <Text style={styles.viewAllText}>View All</Text>
            </TouchableOpacity>
          </View>
          
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.horizontalList}>
              {mockSubscriptions.length > 0 ? (
                mockSubscriptions.map((sub) => (
                  <Card key={sub.id} style={styles.subscriptionCard}>
                    <Text style={styles.subscriptionEmoji}>🥛</Text>
                    <Text style={styles.subscriptionName}>{sub.productName}</Text>
                    <Text style={styles.subscriptionFrequency}>{sub.frequency}</Text>
                    <Text style={styles.subscriptionNext}>
                      Next: {new Date(sub.nextDelivery).toLocaleDateString()}
                    </Text>
                  </Card>
                ))
              ) : (
                <Card style={styles.emptyCard}>
                  <Text style={styles.emptyText}>No active subscriptions</Text>
                </Card>
              )}
            </View>
          </ScrollView>
        </View>

        {/* Today's Deliveries */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Today's Deliveries</Text>
          
          {todaysDeliveries.length > 0 ? (
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View style={styles.horizontalList}>
                {todaysDeliveries.map((delivery) => (
                  <Card key={delivery.id} style={styles.deliveryCard}>
                    <View style={styles.deliveryHeader}>
                      <Text style={styles.deliveryVendor}>{delivery.vendorName}</Text>
                      <Badge variant={getStatusColor(delivery.status) as any}>
                        {delivery.status}
                      </Badge>
                    </View>
                    <Text style={styles.deliveryProduct}>{delivery.productName}</Text>
                    <Button variant="outline" size="small" style={styles.callButton}>
                      <Phone size={16} color="#2563eb" /> Call Vendor
                    </Button>
                  </Card>
                ))}
              </View>
            </ScrollView>
          ) : (
            <Card style={styles.emptyStateCard}>
              <Text style={styles.emptyStateText}>No deliveries scheduled for today</Text>
            </Card>
          )}
        </View>

        {/* Upcoming Deliveries */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Upcoming Orders</Text>
            <TouchableOpacity onPress={() => onNavigate('delivery-history')}>
              <Text style={styles.viewAllText}>View All</Text>
            </TouchableOpacity>
          </View>
          
          {upcomingDeliveries.length > 0 ? (
            upcomingDeliveries.slice(0, 3).map((order) => (
              <Card 
                key={order.id} 
                style={styles.orderCard}
                onPress={() => onNavigate('order-details', { orderId: order.id })}
              >
                <View style={styles.orderHeader}>
                  <View>
                    <Text style={styles.orderVendor}>{order.vendorName}</Text>
                    <Text style={styles.orderProduct}>{order.productName}</Text>
                  </View>
                  <View style={styles.orderRight}>
                    <Text style={styles.orderAmount}>₹{order.amount}</Text>
                    <Text style={styles.orderDate}>
                      {new Date(order.date).toLocaleDateString()}
                    </Text>
                  </View>
                </View>
              </Card>
            ))
          ) : (
            <Card style={styles.emptyStateCard}>
              <Text style={styles.emptyStateText}>No upcoming orders</Text>
            </Card>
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
  header: {
    backgroundColor: 'white',
    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  welcomeSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  profilePic: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#2563eb',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  profileInitial: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
  welcomeText: {
    fontSize: 14,
    color: '#6b7280',
  },
  userName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
  },
  notificationButton: {
    position: 'relative',
  },
  notificationBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: '#dc2626',
    borderRadius: 10,
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notificationCount: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  scrollView: {
    flex: 1,
  },
  balanceCard: {
    margin: 20,
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
  },
  balanceLabel: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 16,
    marginBottom: 8,
  },
  balanceAmount: {
    color: 'white',
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  addFundsButton: {
    backgroundColor: 'white',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  addFundsText: {
    color: '#2563eb',
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
  },
  viewAllText: {
    color: '#2563eb',
    fontSize: 14,
    fontWeight: '500',
  },
  horizontalList: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 12,
  },
  subscriptionCard: {
    width: 140,
    alignItems: 'center',
  },
  subscriptionEmoji: {
    fontSize: 32,
    marginBottom: 8,
  },
  subscriptionName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
    textAlign: 'center',
    marginBottom: 4,
  },
  subscriptionFrequency: {
    fontSize: 12,
    color: '#6b7280',
    textTransform: 'capitalize',
    marginBottom: 4,
  },
  subscriptionNext: {
    fontSize: 10,
    color: '#2563eb',
    fontWeight: '500',
  },
  emptyCard: {
    width: 140,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f3f4f6',
  },
  emptyText: {
    fontSize: 12,
    color: '#6b7280',
    textAlign: 'center',
  },
  deliveryCard: {
    width: 180,
  },
  deliveryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  deliveryVendor: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
    flex: 1,
  },
  deliveryProduct: {
    fontSize: 12,
    color: '#6b7280',
    marginBottom: 12,
  },
  callButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  emptyStateCard: {
    margin: 20,
    padding: 32,
    alignItems: 'center',
  },
  emptyStateText: {
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center',
  },
  orderCard: {
    marginHorizontal: 20,
    marginBottom: 12,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  orderVendor: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  orderProduct: {
    fontSize: 14,
    color: '#6b7280',
    marginTop: 2,
  },
  orderRight: {
    alignItems: 'flex-end',
  },
  orderAmount: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  orderDate: {
    fontSize: 12,
    color: '#6b7280',
    marginTop: 2,
  },
});