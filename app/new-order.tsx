import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { ArrowLeft, Plus, Minus, Calendar, ShoppingCart } from 'lucide-react-native';
import { useAppContext } from '@/context/AppContext';

export default function NewOrderScreen() {
  const router = useRouter();
  const { selectedVendor, cart, updateCartQuantity, cartTotal, clearCart } = useAppContext();
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  if (!selectedVendor) {
    return (
      <View style={styles.container}>
        <Text>Please select a vendor first</Text>
      </View>
    );
  }

  const handleQuantityChange = (productId: string, currentQuantity: number, increment: boolean) => {
    const newQuantity = increment ? currentQuantity + 1 : Math.max(0, currentQuantity - 1);
    updateCartQuantity(productId, newQuantity);
  };

  const handleConfirmOrder = () => {
    if (cart.length === 0) {
      Alert.alert('Error', 'Please add items to your cart');
      return;
    }
    
    Alert.alert(
      'Order Confirmed',
      `Your order for ₹${cartTotal} has been placed successfully!`,
      [
        {
          text: 'OK',
          onPress: () => {
            clearCart();
            router.back();
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <ArrowLeft size={24} color="#374151" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>New Order</Text>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Vendor Info */}
        <View style={styles.vendorCard}>
          <View style={styles.vendorInfo}>
            <View style={styles.vendorLogo}>
              <Text style={styles.vendorEmoji}>{selectedVendor.logo}</Text>
            </View>
            <View>
              <Text style={styles.vendorName}>{selectedVendor.name}</Text>
              <Text style={styles.vendorType}>{selectedVendor.type}</Text>
            </View>
          </View>
        </View>

        {/* Delivery Date */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Delivery Date</Text>
          <TouchableOpacity style={styles.dateSelector}>
            <Calendar size={20} color="#6b7280" />
            <Text style={styles.dateText}>
              {new Date(selectedDate).toLocaleDateString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Product Selection */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Select Products</Text>
          
          {selectedVendor.products.map((product) => {
            const cartItem = cart.find(item => item.productId === product.id);
            const quantity = cartItem ? cartItem.quantity : 0;
            
            return (
              <View key={product.id} style={styles.productCard}>
                <View style={styles.productInfo}>
                  <View style={styles.productImage}>
                    <Text style={styles.productEmoji}>{product.image}</Text>
                  </View>
                  
                  <View style={styles.productDetails}>
                    <Text style={styles.productName}>{product.name}</Text>
                    <Text style={styles.productPrice}>₹{product.price}</Text>
                  </View>
                </View>
                
                <View style={styles.quantityControl}>
                  <TouchableOpacity
                    style={styles.quantityButton}
                    onPress={() => handleQuantityChange(product.id, quantity, false)}
                  >
                    <Minus size={16} color="#6b7280" />
                  </TouchableOpacity>
                  
                  <Text style={styles.quantityText}>{quantity}</Text>
                  
                  <TouchableOpacity
                    style={styles.quantityButton}
                    onPress={() => handleQuantityChange(product.id, quantity, true)}
                  >
                    <Plus size={16} color="#6b7280" />
                  </TouchableOpacity>
                </View>
              </View>
            );
          })}
        </View>

        {/* Order Summary */}
        {cart.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Order Summary</Text>
            
            <View style={styles.summaryCard}>
              {cart.map((item) => (
                <View key={item.productId} style={styles.summaryItem}>
                  <Text style={styles.summaryItemName}>{item.name} x {item.quantity}</Text>
                  <Text style={styles.summaryItemPrice}>₹{item.price * item.quantity}</Text>
                </View>
              ))}
              
              <View style={styles.summaryDivider} />
              
              <View style={styles.summaryTotal}>
                <Text style={styles.summaryTotalText}>Total Amount</Text>
                <Text style={styles.summaryTotalPrice}>₹{cartTotal}</Text>
              </View>
            </View>
          </View>
        )}
      </ScrollView>

      {/* Sticky Footer */}
      <View style={styles.footer}>
        <View style={styles.totalContainer}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalAmount}>₹{cartTotal}</Text>
        </View>
        
        <TouchableOpacity
          style={[styles.confirmButton, cart.length === 0 && styles.confirmButtonDisabled]}
          onPress={handleConfirmOrder}
          disabled={cart.length === 0}
        >
          <ShoppingCart size={20} color="white" />
          <Text style={styles.confirmButtonText}>Confirm Order</Text>
        </TouchableOpacity>
      </View>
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
    alignItems: 'center',
    backgroundColor: 'white',
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  backButton: {
    marginRight: 16,
  },
  headerTitle: {
    fontSize: 18,
    fontFamily: 'Roboto-Medium',
    color: '#111827',
  },
  scrollView: {
    flex: 1,
    marginBottom: 100,
  },
  vendorCard: {
    backgroundColor: 'white',
    margin: 20,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  vendorInfo: {
    flexDirection: 'row',
    alignItems: 'center',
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
  vendorName: {
    fontSize: 16,
    fontFamily: 'Roboto-Medium',
    color: '#111827',
  },
  vendorType: {
    fontSize: 14,
    color: '#6b7280',
    fontFamily: 'Roboto-Regular',
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontFamily: 'Roboto-Medium',
    color: '#111827',
    marginBottom: 12,
  },
  dateSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    gap: 12,
  },
  dateText: {
    fontSize: 16,
    color: '#111827',
    flex: 1,
    fontFamily: 'Roboto-Regular',
  },
  productCard: {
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
  productInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  productImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#f3f4f6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  productEmoji: {
    fontSize: 24,
  },
  productDetails: {
    flex: 1,
  },
  productName: {
    fontSize: 16,
    fontFamily: 'Roboto-Medium',
    color: '#111827',
  },
  productPrice: {
    fontSize: 14,
    color: '#2563eb',
    fontFamily: 'Roboto-Medium',
  },
  quantityControl: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f3f4f6',
    borderRadius: 8,
    padding: 4,
  },
  quantityButton: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 6,
  },
  quantityText: {
    fontSize: 16,
    fontFamily: 'Roboto-Medium',
    color: '#111827',
    paddingHorizontal: 16,
  },
  summaryCard: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  summaryItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  summaryItemName: {
    fontSize: 14,
    color: '#6b7280',
    fontFamily: 'Roboto-Regular',
  },
  summaryItemPrice: {
    fontSize: 14,
    fontFamily: 'Roboto-Medium',
    color: '#111827',
  },
  summaryDivider: {
    height: 1,
    backgroundColor: '#e5e7eb',
    marginVertical: 8,
  },
  summaryTotal: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 8,
  },
  summaryTotalText: {
    fontSize: 16,
    fontFamily: 'Roboto-Medium',
    color: '#111827',
  },
  summaryTotalPrice: {
    fontSize: 18,
    fontFamily: 'Roboto-Bold',
    color: '#2563eb',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'white',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  totalContainer: {
    flex: 1,
  },
  totalLabel: {
    fontSize: 14,
    color: '#6b7280',
    fontFamily: 'Roboto-Regular',
  },
  totalAmount: {
    fontSize: 20,
    fontFamily: 'Roboto-Bold',
    color: '#111827',
  },
  confirmButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2563eb',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 12,
    gap: 8,
  },
  confirmButtonDisabled: {
    backgroundColor: '#9ca3af',
  },
  confirmButtonText: {
    color: 'white',
    fontSize: 16,
    fontFamily: 'Roboto-Medium',
  },
});