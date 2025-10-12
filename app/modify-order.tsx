import React, { useMemo, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { ArrowLeft, Plus, Minus, Calendar, Save, X } from 'lucide-react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useAppContext } from '@/context/AppContext';
import CalendarModal from './components/CalendarModal';

export default function ModifyOrderScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { selectedVendor, cart, updateCartQuantity, orders } = useAppContext();
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [showCalendar, setShowCalendar] = useState(false);

  const order = useMemo(() => orders.find(o => o.id === id) || orders[0], [id, orders]);

  if (!order) {
    return (
      <View style={styles.container}><Text>Order not found.</Text></View>
    );
  }

  const handleQuantityChange = (productId: string, currentQuantity: number, increment: boolean) => {
    const newQuantity = increment ? currentQuantity + 1 : Math.max(0, currentQuantity - 1);
    updateCartQuantity(productId, newQuantity);
  };

  const handleUpdate = () => {
    Alert.alert('Order Updated', `Order #${order.id} updated successfully.`, [{ text: 'OK', onPress: () => router.back() }]);
  };

  const handleCancel = () => {
    Alert.alert('Cancel Order', 'Are you sure you want to cancel this order?', [
      { text: 'No' },
      { text: 'Yes', style: 'destructive', onPress: () => router.back() }
    ]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <ArrowLeft size={24} color="#374151" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Modify Order #{order.id}</Text>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Delivery Date</Text>
          <TouchableOpacity style={styles.dateSelector} onPress={() => setShowCalendar(true)}>
            <Calendar size={20} color="#6b7280" />
            <Text style={styles.dateText}>{selectedDate}</Text>
          </TouchableOpacity>
        </View>

        {selectedVendor && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Adjust Quantities</Text>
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
        )}
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={[styles.secondaryButton, { backgroundColor: '#fee2e2', borderColor: '#fecaca' }]} onPress={handleCancel}>
          <X size={18} color="#991b1b" />
          <Text style={[styles.buttonText, { color: '#991b1b' }]}>Cancel Order</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.primaryButton} onPress={handleUpdate}>
          <Save size={18} color="white" />
          <Text style={styles.buttonText}>Update Order</Text>
        </TouchableOpacity>
      </View>
      <CalendarModal
        visible={showCalendar}
        initialDate={selectedDate}
        onClose={() => setShowCalendar(false)}
        onSelect={(date) => { setSelectedDate(date); setShowCalendar(false); }}
      />
    </View>
  );
}

/* Old modal position removed */
/*
    <CalendarModal
      visible={showCalendar}
      initialDate={selectedDate}
      onClose={() => setShowCalendar(false)}
      onSelect={(date) => { setSelectedDate(date); setShowCalendar(false); }}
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
  dateSelector: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'white', padding: 16, borderRadius: 12, borderWidth: 1, borderColor: '#e5e7eb', gap: 12 },
  dateText: { fontSize: 16, color: '#111827', flex: 1, fontFamily: 'Roboto-Regular' },
  productCard: { backgroundColor: 'white', padding: 16, borderRadius: 12, marginBottom: 12, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderWidth: 1, borderColor: '#e5e7eb' },
  productInfo: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  productImage: { width: 50, height: 50, borderRadius: 25, backgroundColor: '#f3f4f6', justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  productEmoji: { fontSize: 24 },
  productName: { fontSize: 16, fontFamily: 'Roboto-Medium', color: '#111827' },
  productPrice: { fontSize: 14, color: '#2563eb', fontFamily: 'Roboto-Medium' },
  quantityControl: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#f3f4f6', borderRadius: 8, padding: 4 },
  quantityButton: { width: 32, height: 32, justifyContent: 'center', alignItems: 'center', backgroundColor: 'white', borderRadius: 6 },
  quantityText: { fontSize: 16, fontFamily: 'Roboto-Medium', color: '#111827', paddingHorizontal: 16 },
  footer: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: 'white', paddingHorizontal: 20, paddingVertical: 16, borderTopWidth: 1, borderTopColor: '#e5e7eb', flexDirection: 'row', gap: 12 },
  primaryButton: { flex: 1, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', backgroundColor: '#2563eb', paddingVertical: 14, borderRadius: 12, gap: 8 },
  secondaryButton: { flex: 1, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', backgroundColor: '#f3f4f6', borderWidth: 1, borderColor: '#e5e7eb', paddingVertical: 14, borderRadius: 12, gap: 8 },
  buttonText: { color: 'white', fontSize: 16, fontFamily: 'Roboto-Bold' },
});
