import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput, Alert } from 'react-native';
import { ArrowLeft, ChevronDown, Camera, Upload } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { useAppContext } from '@/context/AppContext';

export default function DisputeScreen() {
  const router = useRouter();
  const { orders, vendors } = useAppContext();
  const [selectedOrder, setSelectedOrder] = useState<string>('');
  const [selectedReason, setSelectedReason] = useState<string>('');
  const [description, setDescription] = useState('');
  const [showOrderDropdown, setShowOrderDropdown] = useState(false);

  const disputeReasons = [
    'Late Delivery',
    'Wrong Item',
    'Damaged Product',
    'Missing Items',
    'Poor Quality',
    'Billing Issue',
    'Vendor Service',
    'Other'
  ];

  const handleSubmit = () => {
    if (!selectedOrder || !selectedReason || !description.trim()) {
      Alert.alert('Missing Information', 'Please fill in all required fields.');
      return;
    }
    
    Alert.alert(
      'Issue Submitted',
      'Your dispute has been submitted successfully. We will review it within 24 hours.',
      [{ text: 'OK', onPress: () => router.back() }]
    );
  };

  const selectedOrderData = orders.find(order => order.id === selectedOrder);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <ArrowLeft size={24} color="#374151" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Raise an Issue</Text>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Order/Vendor Selector */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Select Order/Vendor</Text>
          <TouchableOpacity 
            style={styles.dropdown} 
            onPress={() => setShowOrderDropdown(!showOrderDropdown)}
          >
            <Text style={[styles.dropdownText, !selectedOrder && styles.placeholder]}>
              {selectedOrderData ? `${selectedOrderData.vendorName} - ${selectedOrderData.items?.[0]?.name}` : 'Select an order...'}
            </Text>
            <ChevronDown size={20} color="#6b7280" />
          </TouchableOpacity>
          
          {showOrderDropdown && (
            <View style={styles.dropdownList}>
              {orders.map((order) => (
                <TouchableOpacity
                  key={order.id}
                  style={styles.dropdownItem}
                  onPress={() => {
                    setSelectedOrder(order.id);
                    setShowOrderDropdown(false);
                  }}
                >
                  <Text style={styles.dropdownItemText}>
                    {order.vendorName} - {order.items?.[0]?.name}
                  </Text>
                  <Text style={styles.dropdownItemDate}>
                    {new Date(order.date).toLocaleDateString()}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        {/* Reason Selection */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Reason for Issue</Text>
          <View style={styles.chipsContainer}>
            {disputeReasons.map((reason) => (
              <TouchableOpacity
                key={reason}
                style={[
                  styles.chip,
                  selectedReason === reason && styles.chipSelected
                ]}
                onPress={() => setSelectedReason(reason)}
              >
                <Text style={[
                  styles.chipText,
                  selectedReason === reason && styles.chipTextSelected
                ]}>
                  {reason}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Description */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Description</Text>
          <TextInput
            style={styles.textInput}
            placeholder="Please provide detailed information about the issue..."
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={6}
            textAlignVertical="top"
          />
        </View>

        {/* Image Upload */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Add Evidence (Optional)</Text>
          <TouchableOpacity style={styles.imageUploadButton} onPress={() => {
            alert('Add Image: This would open camera/gallery in a real app');
          }}>
            <Camera size={24} color="#6b7280" />
            <Text style={styles.imageUploadText}>Add Image</Text>
            <Upload size={16} color="#6b7280" />
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Submit Button */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <Text style={styles.submitButtonText}>Submit Issue</Text>
        </TouchableOpacity>
      </View>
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
  scrollView: { flex: 1, marginBottom: 100 },
  section: { paddingHorizontal: 20, marginBottom: 24 },
  sectionTitle: { fontSize: 16, fontFamily: 'Roboto-Medium', color: '#111827', marginBottom: 12 },
  dropdown: { 
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    backgroundColor: 'white', padding: 16, borderRadius: 12, borderWidth: 1, borderColor: '#e5e7eb'
  },
  dropdownText: { fontSize: 16, fontFamily: 'Roboto-Regular', color: '#111827', flex: 1 },
  placeholder: { color: '#9ca3af', fontFamily: 'Roboto-Regular' },
  dropdownList: { 
    backgroundColor: 'white', marginTop: 4, borderRadius: 12, borderWidth: 1, borderColor: '#e5e7eb',
    maxHeight: 200, overflow: 'hidden'
  },
  dropdownItem: { padding: 16, borderBottomWidth: 1, borderBottomColor: '#f3f4f6' },
  dropdownItemText: { fontSize: 16, fontFamily: 'Roboto-Medium', color: '#111827' },
  dropdownItemDate: { fontSize: 14, fontFamily: 'Roboto-Regular', color: '#6b7280', marginTop: 2 },
  chipsContainer: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { 
    backgroundColor: 'white', borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 20,
    paddingHorizontal: 16, paddingVertical: 8
  },
  chipSelected: { backgroundColor: '#e0ecff', borderColor: '#93c5fd' },
  chipText: { fontSize: 14, fontFamily: 'Roboto-Medium', color: '#111827' },
  chipTextSelected: { color: '#1d4ed8', fontFamily: 'Roboto-Bold' },
  textInput: { 
    backgroundColor: 'white', padding: 16, borderRadius: 12, borderWidth: 1, borderColor: '#e5e7eb',
    fontSize: 16, color: '#111827', minHeight: 120, fontFamily: 'Roboto-Regular'
  },
  imageUploadButton: { 
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    backgroundColor: 'white', padding: 20, borderRadius: 12, borderWidth: 2, borderColor: '#e5e7eb',
    borderStyle: 'dashed', gap: 8
  },
  imageUploadText: { fontSize: 16, color: '#6b7280', fontFamily: 'Roboto-Medium' },
  footer: { 
    position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: 'white',
    paddingHorizontal: 20, paddingVertical: 16, borderTopWidth: 1, borderTopColor: '#e5e7eb'
  },
  submitButton: { backgroundColor: '#2563eb', paddingVertical: 16, borderRadius: 12, alignItems: 'center' },
  submitButtonText: { color: 'white', fontSize: 16, fontFamily: 'Roboto-Bold' },
});
