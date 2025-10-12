import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { CreditCard, Package, Bell } from 'lucide-react-native';
import { useAppContext } from '@/context/AppContext';

export default function DashboardScreen() {
  const router = useRouter();
  const { user, subscriptions, orders, notificationCount } = useAppContext();

  const todaysDeliveries = orders.filter(order => 
    new Date(order.date).toDateString() === new Date().toDateString()
  );

  const upcomingDeliveries = orders.filter(order => 
    new Date(order.date) > new Date() && 
    order.status !== 'cancelled'
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}> 
        <View style={styles.headerContent}>
          <View style={styles.welcomeSection}>
            <View style={styles.profilePic}>
              <Text style={styles.profileInitial}>{user?.name?.charAt(0) || 'U'}</Text>
            </View>
            <View>
              <Text style={styles.welcomeText}>Welcome back,</Text>
              <Text style={styles.userName}>{user?.name || 'User'}</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.notificationButton} onPress={() => router.push('/notifications')}>
            <Bell size={22} color="#111827" />
            {notificationCount > 0 && (
              <View style={styles.notificationBadge}>
                <Text style={styles.notificationCount}>{notificationCount}</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>
      </View>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Balance Card */}
        <LinearGradient
          colors={["#93c5fd", "#dbeafe"]}
          style={styles.balanceCard}
        >
          <View style={styles.balanceHeaderRow}>
            <Text style={styles.balanceLabel}>Your Balance</Text>
            <View style={styles.balanceIconBox}>
              <CreditCard size={18} color="#2563eb" />
            </View>
          </View>
          <Text style={styles.balanceAmount}>₹{Number(user?.balance ?? 0).toFixed(2)}</Text>
          <TouchableOpacity style={styles.addFundsBar} onPress={() => router.push('/payments')}>
            <Text style={styles.addFundsTextCentered}>Add Funds</Text>
          </TouchableOpacity>
        </LinearGradient>

        {/* Subscribed Items */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Your Subscriptions</Text>
            <TouchableOpacity onPress={() => router.push('/new-subscription')}>
              <Text style={styles.viewAllText}>View All</Text>
            </TouchableOpacity>
          </View>
          
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.horizontalList}>
              {subscriptions.length > 0 ? (
                subscriptions.map((sub) => (
                  <View key={sub.id} style={styles.subscriptionCard}>
                    <Package size={22} color="#a855f7" />
                    <Text style={styles.subscriptionName}>{sub.productName}</Text>
                    <Text style={styles.subscriptionFrequency}>{`${sub.frequency} delivery`}</Text>
                    <Text style={styles.subscriptionNext}>Next: {new Date(sub.nextDelivery).toISOString().slice(0,10)}</Text>
                  </View>
                ))
              ) : (
                <View style={styles.emptyCard}>
                  <Text style={styles.emptyText}>No active subscriptions</Text>
                </View>
              )}
            </View>
          </ScrollView>
        </View>

        {/* Today's Deliveries */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Today's Deliveries</Text>
          {todaysDeliveries.length > 0 ? (
            todaysDeliveries.map((delivery) => (
              <View key={delivery.id} style={styles.deliveryRow}>
                <View style={styles.rowLeft}>
                  <Text style={styles.deliveryVendor}>
                    {delivery.items?.[0]?.name} x
                    {Math.max(1, delivery.items?.reduce((q, it) => q + (it.quantity || 0), 0))}
                  </Text>
                  <Text style={styles.deliveryProduct}>{delivery.vendorName}</Text>
                </View>
                <Text style={styles.rowPrice}>₹{delivery.amount}</Text>
                <View style={styles.rowActions}>
                  <TouchableOpacity style={styles.rowModifyButton} onPress={() => router.push(`/modify-order?id=${delivery.id}`)}>
                    <Text style={styles.rowModifyButtonText}>Modify</Text>
                  </TouchableOpacity>
                  <View style={styles.statusPillLight}>
                    <Text style={styles.statusTextDark}>{delivery.status[0].toUpperCase() + delivery.status.slice(1)}</Text>
                  </View>
                  <TouchableOpacity style={styles.rowCallButton} onPress={() => {
                    // In a real app, this would open phone dialer
                    alert(`Calling ${delivery.vendorName}...`);
                  }}>
                    <Text style={styles.rowCallButtonText}>Call Vendor</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))
          ) : (
            <View style={styles.emptyStateCard}>
              <Text style={styles.emptyStateText}>No deliveries scheduled for today</Text>
            </View>
          )}
        </View>

        {/* Upcoming Deliveries */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Upcoming Orders</Text>
            <TouchableOpacity onPress={() => router.push('/delivery-history')}>
              <Text style={styles.viewAllText}>View All</Text>
            </TouchableOpacity>
          </View>
          
          {upcomingDeliveries.length > 0 ? (
            upcomingDeliveries.slice(0, 3).map((order) => (
              <View key={order.id} style={styles.orderCard}>
                <View style={styles.orderHeader}>
                  <View>
                    <Text style={styles.orderVendor}>{order.vendorName}</Text>
                    <Text style={styles.orderProduct}>{order.items?.[0]?.name}</Text>
                  </View>
                  <View style={styles.orderRight}>
                    <Text style={styles.orderAmount}>₹{order.amount}</Text>
                    <Text style={styles.orderDate}>{new Date(order.date).toLocaleDateString()}</Text>
                  </View>
                </View>
                <View style={styles.orderActions}>
                  <TouchableOpacity style={styles.rowModifyButton} onPress={() => router.push(`/modify-order?id=${order.id}`)}>
                    <Text style={styles.rowModifyButtonText}>Modify</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.rowCallButton} onPress={() => router.push(`/order-details?id=${order.id}`)}>
                    <Text style={styles.rowCallButtonText}>Details</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))
          ) : (
            <View style={styles.emptyStateCard}>
              <Text style={styles.emptyStateText}>No upcoming orders</Text>
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const getStatusColor = (status: string) => {
  switch (status) {
    case 'delivered': return '#16a34a';
    case 'pending': return '#ea580c';
    case 'confirmed': return '#2563eb';
    case 'cancelled': return '#dc2626';
    default: return '#6b7280';
  }
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  header: {
    backgroundColor: 'white',
    paddingTop: 24,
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
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#e5e7eb',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  profileInitial: {
    color: '#111827',
    fontSize: 16,
    fontFamily: 'Roboto-Medium',
  },
  welcomeText: {
    fontSize: 14,
    color: '#6b7280',
    fontFamily: 'Roboto-Regular',
  },
  userName: {
    fontSize: 18,
    fontFamily: 'Roboto-Bold',
    color: '#111827',
  },
  notificationButton: {
    position: 'relative',
  },
  notificationBadge: {
    position: 'absolute',
    top: -6,
    right: -6,
    backgroundColor: '#ef4444',
    borderRadius: 10,
    width: 18,
    height: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notificationCount: {
    color: 'white',
    fontSize: 10,
    fontWeight: '700',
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
  balanceHeaderRow: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  balanceLabel: {
    color: 'rgba(255, 255, 255, 0.9)',
    fontSize: 16,
    marginBottom: 8,
    fontFamily: 'Roboto-Regular',
  },
  balanceAmount: {
    color: 'white',
    fontSize: 32,
    fontFamily: 'Roboto-Bold',
    marginBottom: 16,
  },
  balanceIconBox: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 6,
  },
  addFundsBar: {
    width: '100%',
    backgroundColor: 'rgba(255,255,255,0.85)',
    borderRadius: 12,
    padding: 10,
    alignItems: 'center',
  },
  addFundsText: {
    color: '#2563eb',
    fontSize: 14,
    fontFamily: 'Roboto-Medium',
  },
  addFundsTextCentered: {
    color: '#111827',
    fontSize: 14,
    fontFamily: 'Roboto-Medium',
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
    fontFamily: 'Roboto-Bold',
    color: '#111827',
  },
  viewAllText: {
    color: '#2563eb',
    fontSize: 14,
    fontFamily: 'Roboto-Medium',
  },
  horizontalList: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 12,
  },
  subscriptionCard: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    width: 140,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  subscriptionName: {
    fontSize: 14,
    fontFamily: 'Roboto-Medium',
    color: '#111827',
    textAlign: 'center',
    marginBottom: 4,
  },
  subscriptionFrequency: {
    fontSize: 12,
    color: '#6b7280',
    fontFamily: 'Roboto-Regular',
    marginBottom: 4,
  },
  subscriptionNext: {
    fontSize: 10,
    color: '#2563eb',
    fontFamily: 'Roboto-Medium',
  },
  emptyCard: {
    backgroundColor: '#f3f4f6',
    padding: 16,
    borderRadius: 12,
    width: 140,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    fontSize: 12,
    color: '#6b7280',
    fontFamily: 'Roboto-Regular',
    textAlign: 'center',
  },
  deliveryVendor: {
    fontSize: 14,
    fontFamily: 'Roboto-Medium',
    color: '#111827',
  },
  deliveryProduct: {
    fontSize: 12,
    color: '#6b7280',
    fontFamily: 'Roboto-Regular',
    marginTop: 2,
  },
  deliveryRow: {
    backgroundColor: 'white',
    marginHorizontal: 20,
    marginBottom: 12,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  rowLeft: {
    flex: 1,
  },
  rowPrice: {
    fontSize: 14,
    fontFamily: 'Roboto-Medium',
    color: '#111827',
  },
  rowActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  rowModifyButton: {
    borderWidth: 1,
    borderColor: '#9ca3af',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: 'white',
  },
  rowModifyButtonText: {
    color: '#111827',
    fontSize: 12,
    fontFamily: 'Roboto-Medium',
  },
  statusPillLight: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: '#f3f4f6',
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  statusTextDark: {
    color: '#111827',
    fontSize: 10,
    fontFamily: 'Roboto-Medium',
    textTransform: 'capitalize',
  },
  rowCallButton: {
    borderWidth: 1,
    borderColor: '#2563eb',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  rowCallButtonText: {
    color: '#2563eb',
    fontSize: 12,
    fontFamily: 'Roboto-Medium',
  },
  emptyStateCard: {
    backgroundColor: 'white',
    margin: 20,
    padding: 32,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  emptyStateText: {
    fontSize: 16,
    color: '#6b7280',
    fontFamily: 'Roboto-Regular',
    textAlign: 'center',
  },
  orderCard: {
    backgroundColor: 'white',
    marginHorizontal: 20,
    marginBottom: 12,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  orderVendor: {
    fontSize: 16,
    fontFamily: 'Roboto-Medium',
    color: '#111827',
  },
  orderProduct: {
    fontSize: 14,
    color: '#6b7280',
    fontFamily: 'Roboto-Regular',
    marginTop: 2,
  },
  orderRight: {
    alignItems: 'flex-end',
  },
  orderAmount: {
    fontSize: 16,
    fontFamily: 'Roboto-Medium',
    color: '#111827',
  },
  orderDate: {
    fontSize: 12,
    color: '#6b7280',
    fontFamily: 'Roboto-Regular',
    marginTop: 2,
  },
  orderActions: {
    marginTop: 12,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 8,
  },
});