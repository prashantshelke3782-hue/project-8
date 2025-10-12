import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { ArrowLeft, Calendar, Filter } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { useAppContext } from '@/context/AppContext';
import CalendarModal from './components/CalendarModal';

export default function DeliveryHistoryScreen() {
  const router = useRouter();
  const { orders } = useAppContext();
  const [startDate, setStartDate] = useState('2024-01-01');
  const [endDate, setEndDate] = useState(new Date().toISOString().split('T')[0]);
  const [showCalendar, setShowCalendar] = useState<{ field: 'start' | 'end' | null }>({ field: null });

  // Filter orders by date range and only show delivered orders
  const filteredDeliveries = useMemo(() => {
    return orders.filter(order => {
      const orderDate = new Date(order.date);
      const start = new Date(startDate);
      const end = new Date(endDate);
      return orderDate >= start && orderDate <= end && order.status === 'delivered';
    }).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [orders, startDate, endDate]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered': return '#16a34a';
      case 'pending': return '#ea580c';
      case 'confirmed': return '#2563eb';
      case 'cancelled': return '#dc2626';
      default: return '#6b7280';
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <ArrowLeft size={24} color="#374151" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Delivery History</Text>
      </View>

      {/* Filters */}
      <View style={styles.filtersSection}>
        <View style={styles.filterRow}>
          <View style={styles.dateFilter}>
            <Text style={styles.filterLabel}>From</Text>
            <TouchableOpacity style={styles.dateButton} onPress={() => setShowCalendar({ field: 'start' })}>
              <Calendar size={16} color="#6b7280" />
              <Text style={styles.dateText}>{startDate}</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.dateFilter}>
            <Text style={styles.filterLabel}>To</Text>
            <TouchableOpacity style={styles.dateButton} onPress={() => setShowCalendar({ field: 'end' })}>
              <Calendar size={16} color="#6b7280" />
              <Text style={styles.dateText}>{endDate}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Delivery List */}
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {filteredDeliveries.length > 0 ? (
          filteredDeliveries.map((delivery) => (
            <View key={delivery.id} style={styles.deliveryCard}>
              <View style={styles.deliveryHeader}>
                <View style={styles.deliveryInfo}>
                  <Text style={styles.deliveryDate}>
                    {new Date(delivery.date).toLocaleDateString('en-US', {
                      weekday: 'short',
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric'
                    })}
                  </Text>
                  <Text style={styles.deliveryProduct}>{delivery.items?.[0]?.name}</Text>
                  <Text style={styles.deliveryVendor}>{delivery.vendorName}</Text>
                </View>
                <View style={styles.deliveryRight}>
                  <View style={[styles.statusBadge, { backgroundColor: getStatusColor(delivery.status) }]}>
                    <Text style={styles.statusText}>{delivery.status[0].toUpperCase() + delivery.status.slice(1)}</Text>
                  </View>
                  <Text style={styles.deliveryAmount}>₹{delivery.amount}</Text>
                </View>
              </View>
              <View style={styles.deliveryItems}>
                {delivery.items.map((item, index) => (
                  <Text key={index} style={styles.itemText}>
                    {item.name} x{item.quantity}
                  </Text>
                ))}
              </View>
            </View>
          ))
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>No deliveries found for the selected date range</Text>
          </View>
        )}
      </ScrollView>

      <CalendarModal
        visible={!!showCalendar.field}
        initialDate={showCalendar.field === 'start' ? startDate : endDate}
        onClose={() => setShowCalendar({ field: null })}
        onSelect={(date) => {
          if (showCalendar.field === 'start') setStartDate(date);
          else if (showCalendar.field === 'end') setEndDate(date);
          setShowCalendar({ field: null });
        }}
      />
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
  filtersSection: { backgroundColor: 'white', paddingHorizontal: 20, paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: '#e5e7eb' },
  filterRow: { flexDirection: 'row', gap: 12 },
  dateFilter: { flex: 1 },
  filterLabel: { fontSize: 12, fontFamily: 'Roboto-Regular', color: '#6b7280', marginBottom: 4 },
  dateButton: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#f9fafb', padding: 12, borderRadius: 8, borderWidth: 1, borderColor: '#e5e7eb', gap: 8 },
  dateText: { fontSize: 14, fontFamily: 'Roboto-Regular', color: '#111827', flex: 1 },
  scrollView: { flex: 1 },
  deliveryCard: { backgroundColor: 'white', marginHorizontal: 20, marginVertical: 6, borderRadius: 12, borderWidth: 1, borderColor: '#e5e7eb', padding: 16 },
  deliveryHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 },
  deliveryInfo: { flex: 1 },
  deliveryDate: { fontSize: 14, fontFamily: 'Roboto-Medium', color: '#111827', marginBottom: 2 },
  deliveryProduct: { fontSize: 16, fontFamily: 'Roboto-Bold', color: '#111827', marginBottom: 2 },
  deliveryVendor: { fontSize: 14, fontFamily: 'Roboto-Regular', color: '#6b7280' },
  deliveryRight: { alignItems: 'flex-end' },
  statusBadge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12, marginBottom: 4 },
  statusText: { color: 'white', fontSize: 10, fontFamily: 'Roboto-Bold', textTransform: 'uppercase' },
  deliveryAmount: { fontSize: 16, fontFamily: 'Roboto-Bold', color: '#2563eb' },
  deliveryItems: { marginTop: 8, paddingTop: 8, borderTopWidth: 1, borderTopColor: '#f3f4f6' },
  itemText: { fontSize: 12, fontFamily: 'Roboto-Regular', color: '#6b7280', marginBottom: 2 },
  emptyState: { padding: 40, alignItems: 'center' },
  emptyText: { fontSize: 16, fontFamily: 'Roboto-Regular', color: '#6b7280', textAlign: 'center' },
});
