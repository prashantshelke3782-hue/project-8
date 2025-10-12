import React, { useMemo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { Stack, useRouter, useLocalSearchParams } from 'expo-router';
import { ChevronLeft } from 'lucide-react-native';
import { useAppContext } from '@/context/AppContext';

export default function OrderDetailsScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { orders } = useAppContext();
  const order = useMemo(() => orders.find(o => o.id === id) || orders[0], [id, orders]);

  if (!order) {
    return <View style={styles.container}><Text>Order not found.</Text></View>;
  }

  const totalQty = order.items.reduce((s: number, i: { quantity: number }) => s + i.quantity, 0);
  const totalAmount = order.items.reduce((s: number, i: { price: number; quantity: number }) => s + i.price * i.quantity, 0);

  return (
    <View style={styles.container}>
      <Stack.Screen
        options={{
          headerShown: true,
          title: `Order #${order.id}`,
          headerTitleStyle: {
            fontFamily: 'Roboto-Bold',
            fontSize: 20,
            color: '#000',
          },
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()} style={{ marginLeft: 10 }}>
              <ChevronLeft size={24} color="#000" />
            </TouchableOpacity>
          ),
        }}
      />

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Status Banner */}
        <View style={[styles.statusBanner, {
          backgroundColor: order.status === 'delivered' ? '#d1fae5' : order.status === 'pending' ? '#fef3c7' : '#fee2e2'
        }]}>
          <Text style={[styles.statusBannerText, {
            color: order.status === 'delivered' ? '#065f46' : order.status === 'pending' ? '#b45309' : '#991b1b'
          }]}>
            Order #{order.id} - {order.status[0].toUpperCase() + order.status.slice(1)}
          </Text>
        </View>

        {/* Order Summary */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Order Summary</Text>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Total Price</Text>
            <Text style={styles.summaryValue}>₹{totalAmount.toFixed(2)}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Order Date</Text>
            <Text style={styles.summaryValue}>{new Date(order.date).toLocaleDateString()}</Text>
          </View>
        </View>

        {/* Itemized List */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Items</Text>
          {order.items.map((item: { productId: string; name: string; quantity: number; price: number }) => (
            <View key={item.productId} style={styles.itemRow}>
              <Text style={styles.itemName}>{item.name} x {item.quantity}</Text>
              <Text style={styles.itemPrice}>₹{(item.price * item.quantity).toFixed(2)}</Text>
            </View>
          ))}
          <View style={styles.divider} />
          <View style={styles.itemRow}>
            <Text style={styles.totalLabel}>Grand Total ({totalQty} items)</Text>
            <Text style={styles.totalAmount}>₹{totalAmount.toFixed(2)}</Text>
          </View>
        </View>

        {/* Delivery Details */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Delivery Details</Text>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Delivery Status</Text>
            <Text style={styles.summaryValue}>{order.deliveryStatus[0].toUpperCase() + order.deliveryStatus.slice(1)}</Text>
          </View>
          {order.deliveryPerson && (
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Delivery Person</Text>
              <Text style={styles.summaryValue}>{order.deliveryPerson}</Text>
            </View>
          )}
        </View>

      </ScrollView>

      {/* Action Buttons */}
      <View style={styles.footerActions}>
        <TouchableOpacity style={styles.secondaryButton} onPress={() => router.push(`/modify-order?id=${order.id}`)}>
          <Text style={styles.secondaryText}>Modify Order</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.primaryButton} onPress={() => Alert.alert('Cancel Order', 'Are you sure you want to cancel this order?', [
          { text: 'No', style: 'cancel' },
          { text: 'Yes', onPress: () => alert('Order cancelled!') }
        ])}>
          <Text style={styles.primaryText}>Cancel Order</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  scrollView: {
    flex: 1,
  },
  statusBanner: {
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
  },
  statusBannerText: {
    fontSize: 16,
    fontFamily: 'Roboto-Bold',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginHorizontal: 15,
    marginBottom: 15,
    padding: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 18,
    fontFamily: 'Roboto-Bold',
    color: '#333',
    marginBottom: 10,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 5,
  },
  summaryLabel: {
    fontSize: 15,
    color: '#6b7280',
    fontFamily: 'Roboto-Regular',
  },
  summaryValue: {
    fontSize: 15,
    fontFamily: 'Roboto-Medium',
    color: '#333',
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  itemName: {
    fontSize: 15,
    color: '#374151',
    fontFamily: 'Roboto-Regular',
    flexShrink: 1,
    marginRight: 10,
  },
  itemPrice: {
    fontSize: 15,
    fontFamily: 'Roboto-Medium',
    color: '#333',
  },
  divider: {
    height: 1,
    backgroundColor: '#e5e7eb',
    marginVertical: 10,
  },
  totalLabel: {
    fontSize: 16,
    fontFamily: 'Roboto-Bold',
    color: '#333',
  },
  totalAmount: {
    fontSize: 17,
    fontFamily: 'Roboto-Bold',
    color: '#2563eb',
  },
  footerActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 15,
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
    backgroundColor: '#fff',
  },
  primaryButton: {
    flex: 1,
    backgroundColor: '#dc2626',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginHorizontal: 5,
  },
  primaryText: {
    color: '#fff',
    fontSize: 16,
    fontFamily: 'Roboto-Bold',
  },
  secondaryButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginHorizontal: 5,
    backgroundColor: '#f0f4f8',
  },
  secondaryText: {
    color: '#333',
    fontSize: 16,
    fontFamily: 'Roboto-Bold',
  },
});
