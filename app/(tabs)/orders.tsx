import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { useAppContext } from '@/context/AppContext';

export default function OrdersScreen() {
  const router = useRouter();
  const { orders } = useAppContext();

  return (
    <View style={styles.container}>
      <View style={styles.header}><Text style={styles.title}>Orders</Text></View>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {orders.map(order => (
          <View key={order.id} style={styles.card}>
            <View style={styles.row}>
              <View style={{ flex: 1 }}>
                <Text style={styles.vendor}>{order.vendorName}</Text>
                <Text style={styles.product}>{order.items?.[0]?.name}</Text>
                <Text style={styles.date}>{new Date(order.date).toLocaleDateString()}</Text>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <Text style={styles.amount}>₹{order.amount}</Text>
                <View style={styles.statusPill}><Text style={styles.statusText}>{order.status[0].toUpperCase()+order.status.slice(1)}</Text></View>
              </View>
            </View>
            <View style={styles.actions}>
              <TouchableOpacity style={styles.modifyBtn} onPress={() => router.push(`/modify-order?id=${order.id}`)}>
                <Text style={styles.modifyText}>Modify</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.detailsBtn} onPress={() => router.push(`/order-details?id=${order.id}`)}>
                <Text style={styles.detailsText}>Details</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9fafb' },
  header: { backgroundColor: 'white', paddingTop: 24, paddingHorizontal: 20, paddingBottom: 16, borderBottomWidth: 1, borderBottomColor: '#e5e7eb' },
  title: { fontSize: 18, fontFamily: 'Roboto-Bold', color: '#111827' },
  scrollView: { flex: 1 },
  card: { backgroundColor: 'white', margin: 20, marginBottom: 12, borderRadius: 12, borderWidth: 1, borderColor: '#e5e7eb', padding: 16 },
  row: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  vendor: { fontSize: 16, fontFamily: 'Roboto-Medium', color: '#111827' },
  product: { fontSize: 14, fontFamily: 'Roboto-Regular', color: '#6b7280', marginTop: 2 },
  date: { fontSize: 12, fontFamily: 'Roboto-Light', color: '#9ca3af', marginTop: 4 },
  amount: { fontSize: 16, fontFamily: 'Roboto-Bold', color: '#111827' },
  statusPill: { marginTop: 6, borderWidth: 1, borderColor: '#e5e7eb', backgroundColor: '#f3f4f6', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999 },
  statusText: { fontSize: 11, fontFamily: 'Roboto-Bold', color: '#111827' },
  actions: { flexDirection: 'row', justifyContent: 'flex-end', gap: 8 },
  modifyBtn: { borderWidth: 1, borderColor: '#9ca3af', borderRadius: 8, paddingVertical: 8, paddingHorizontal: 14, backgroundColor: 'white' },
  modifyText: { color: '#111827', fontSize: 12, fontFamily: 'Roboto-Bold',},
  detailsBtn: { borderWidth: 1, borderColor: '#2563eb', borderRadius: 8, paddingVertical: 8, paddingHorizontal: 14 },
  detailsText: { color: '#2563eb', fontSize: 12, fontFamily: 'Roboto-Bold' },
});


