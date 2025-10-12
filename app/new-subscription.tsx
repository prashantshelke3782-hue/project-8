import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { ArrowLeft, Plus, Minus, Calendar } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { useAppContext } from '@/context/AppContext';
import CalendarModal from './components/CalendarModal';

export default function NewSubscriptionScreen() {
  const router = useRouter();
  const { selectedVendor, cart, updateCartQuantity } = useAppContext();
  const [frequency, setFrequency] = useState<'daily' | 'weekly' | 'monthly'>('daily');
  const [frequencyCondition, setFrequencyCondition] = useState<'all' | 'weekdays' | 'weekends'>('all');
  const [startDate, setStartDate] = useState('2024-01-18');
  const [endDate, setEndDate] = useState('2024-12-31');
  const [showCalendar, setShowCalendar] = useState<{ field: 'start' | 'end' | null }>({ field: null });

  if (!selectedVendor) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <ArrowLeft size={24} color="#374151" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>New Subscription</Text>
        </View>
        <View style={{ padding: 20 }}>
          <Text>Please select a vendor first.</Text>
        </View>
      </View>
    );
  }

  const handleQuantityChange = (productId: string, currentQuantity: number, increment: boolean) => {
    const newQuantity = increment ? currentQuantity + 1 : Math.max(0, currentQuantity - 1);
    updateCartQuantity(productId, newQuantity);
  };

  const handleCreate = () => {
    const hasQty = cart.some(i => i.quantity > 0);
    if (!hasQty) {
      Alert.alert('Add Item', 'Please increase quantity for at least one product.');
      return;
    }
    Alert.alert(
      'Subscription Created',
      `Frequency: ${frequency} (${frequencyCondition})\nFrom ${startDate} to ${endDate}`,
      [{ text: 'OK', onPress: () => router.back() }]
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <ArrowLeft size={24} color="#374151" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>New Subscription</Text>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Select Products</Text>
          {selectedVendor.products.map((product) => {
            const existing = cart.find(c => c.productId === product.id);
            const quantity = existing ? existing.quantity : 0;
            return (
              <View key={product.id} style={styles.productCard}>
                <View style={styles.productInfo}>
                  <View style={styles.productImage}><Text style={styles.productEmoji}>{product.image}</Text></View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.productName}>{product.name}</Text>
                    <Text style={styles.productPrice}>₹{product.price}</Text>
                  </View>
                </View>
                <View style={styles.quantityControl}>
                  <TouchableOpacity style={styles.quantityButton} onPress={() => handleQuantityChange(product.id, quantity, false)}>
                    <Minus size={16} color="#6b7280" />
                  </TouchableOpacity>
                  <Text style={styles.quantityText}>{quantity}</Text>
                  <TouchableOpacity style={styles.quantityButton} onPress={() => handleQuantityChange(product.id, quantity, true)}>
                    <Plus size={16} color="#6b7280" />
                  </TouchableOpacity>
                </View>
              </View>
            );
          })}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Frequency</Text>
          <View style={styles.segmentRow}>
            {(['daily','weekly','monthly'] as const).map(opt => (
              <TouchableOpacity key={opt} style={[styles.segment, frequency === opt && styles.segmentActive]} onPress={() => setFrequency(opt)}>
                <Text style={[styles.segmentText, frequency === opt && styles.segmentTextActive]}>{opt.charAt(0).toUpperCase()+opt.slice(1)}</Text>
              </TouchableOpacity>
            ))}
          </View>
          <View style={[styles.segmentRow, { marginTop: 12 }]}>
            {([
              { key: 'all', label: 'All days' },
              { key: 'weekdays', label: 'Weekdays' },
              { key: 'weekends', label: 'Weekends' }
            ] as const).map(opt => (
              <TouchableOpacity key={opt.key} style={[styles.segment, frequencyCondition === opt.key && styles.segmentActive]} onPress={() => setFrequencyCondition(opt.key)}>
                <Text style={[styles.segmentText, frequencyCondition === opt.key && styles.segmentTextActive]}>{opt.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Start Date</Text>
          <TouchableOpacity style={styles.dateSelector} onPress={() => setShowCalendar({ field: 'start' })}>
            <Calendar size={20} color="#6b7280" />
            <Text style={styles.dateText}>{startDate}</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>End Date</Text>
          <TouchableOpacity style={styles.dateSelector} onPress={() => setShowCalendar({ field: 'end' })}>
            <Calendar size={20} color="#6b7280" />
            <Text style={styles.dateText}>{endDate}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.primaryButton} onPress={handleCreate}>
          <Text style={styles.primaryButtonText}>Create Subscription</Text>
        </TouchableOpacity>
        <CalendarModal
          visible={!!showCalendar.field}
          initialDate={showCalendar.field === 'start' ? startDate : endDate}
          onClose={() => setShowCalendar({ field: null })}
          onSelect={(date) => {
            if (showCalendar.field === 'start') setStartDate(date); else if (showCalendar.field === 'end') setEndDate(date);
            setShowCalendar({ field: null });
          }}
        />
      </View>
    </View>
  );
}

/* Old modal position removed */
/*
    <CalendarModal
      visible={!!showCalendar.field}
      initialDate={showCalendar.field === 'start' ? startDate : endDate}
      onClose={() => setShowCalendar({ field: null })}
      onSelect={(date) => {
        if (showCalendar.field === 'start') setStartDate(date); else if (showCalendar.field === 'end') setEndDate(date);
        setShowCalendar({ field: null });
      }}
    />
*/

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9fafb' },
  header: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: 'white',
    paddingTop: 60, paddingHorizontal: 20, paddingBottom: 20,
    borderBottomWidth: 1, borderBottomColor: '#e5e7eb',
  },
  backButton: { marginRight: 16 },
  headerTitle: { fontSize: 18, fontFamily: 'Roboto-Medium', color: '#111827' },
  scrollView: { flex: 1, marginBottom: 100 },
  section: { paddingHorizontal: 20, marginBottom: 24 },
  sectionTitle: { fontSize: 16, fontFamily: 'Roboto-Medium', color: '#111827', marginBottom: 12 },
  productCard: {
    backgroundColor: 'white', padding: 16, borderRadius: 12, marginBottom: 12,
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    borderWidth: 1, borderColor: '#e5e7eb'
  },
  productInfo: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  productImage: { width: 50, height: 50, borderRadius: 25, backgroundColor: '#f3f4f6', justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  productEmoji: { fontSize: 24 },
  productName: { fontSize: 16, fontFamily: 'Roboto-Medium', color: '#111827' },
  productPrice: { fontSize: 14, color: '#2563eb', fontFamily: 'Roboto-Medium' },
  quantityControl: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#f3f4f6', borderRadius: 8, padding: 4 },
  quantityButton: { width: 32, height: 32, justifyContent: 'center', alignItems: 'center', backgroundColor: 'white', borderRadius: 6 },
  quantityText: { fontSize: 16, fontFamily: 'Roboto-Medium', color: '#111827', paddingHorizontal: 16 },
  segmentRow: { flexDirection: 'row', gap: 8 },
  segment: { flex: 1, backgroundColor: 'white', borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 10, paddingVertical: 10, alignItems: 'center' },
  segmentActive: { backgroundColor: '#e0ecff', borderColor: '#93c5fd' },
  segmentText: { color: '#111827', fontSize: 13, fontFamily: 'Roboto-Medium' },
  segmentTextActive: { color: '#1d4ed8', fontFamily: 'Roboto-Bold' },
  dateSelector: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'white', padding: 16, borderRadius: 12, borderWidth: 1, borderColor: '#e5e7eb', gap: 12 },
  dateText: { fontSize: 16, color: '#111827', flex: 1, fontFamily: 'Roboto-Regular' },
  footer: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: 'white', paddingHorizontal: 20, paddingVertical: 16, borderTopWidth: 1, borderTopColor: '#e5e7eb' },
  primaryButton: { backgroundColor: '#2563eb', paddingVertical: 14, borderRadius: 12, alignItems: 'center' },
  primaryButtonText: { color: 'white', fontSize: 16, fontFamily: 'Roboto-Bold' },
});
