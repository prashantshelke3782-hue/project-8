import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Alert, ScrollView } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { ChevronLeft, Wallet, CreditCard, Banknote } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function AddFundsScreen() {
  const router = useRouter();
  const [amount, setAmount] = useState<string>('');
  const [selectedMethod, setSelectedMethod] = useState<string | null>(null);

  const handleAddFunds = () => {
    const numAmount = parseFloat(amount);
    if (isNaN(numAmount) || numAmount <= 0) {
      Alert.alert('Invalid Amount', 'Please enter a valid amount to add.');
      return;
    }
    if (!selectedMethod) {
      Alert.alert('Payment Method Required', 'Please select a payment method.');
      return;
    }

    Alert.alert(
      'Confirm Add Funds',
      `You are about to add ₹${numAmount.toFixed(2)} using ${selectedMethod}. Proceed?`,
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Add Funds',
          onPress: () => {
            // In a real app, integrate with payment gateway (e.g., UPI, Wallet)
            Alert.alert('Success', `₹${numAmount.toFixed(2)} added successfully via ${selectedMethod}!`);
            router.back();
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <Stack.Screen
        options={{
          headerShown: true,
          title: 'Add Funds',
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
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.balanceCardContainer}>
          <LinearGradient
            colors={['#2563eb', '#1d4ed8', '#1e40af']}
            style={styles.balanceCard}
          >
            <Text style={styles.balanceLabel}>Current Balance</Text>
            <Text style={styles.balanceAmount}>₹1,234.56</Text> {/* Replace with actual user balance */}
          </LinearGradient>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Enter Amount</Text>
          <TextInput
            style={styles.amountInput}
            keyboardType="numeric"
            placeholder="Enter amount to add"
            placeholderTextColor="#9ca3af"
            value={amount}
            onChangeText={setAmount}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Select Payment Method</Text>
          <View style={styles.paymentMethodsContainer}>
            <TouchableOpacity
              style={[
                styles.paymentMethodCard,
                selectedMethod === 'UPI' && styles.selectedMethod,
              ]}
              onPress={() => setSelectedMethod('UPI')}
            >
              <Banknote size={24} color={selectedMethod === 'UPI' ? '#2563eb' : '#374151'} />
              <Text style={[
                styles.paymentMethodText,
                selectedMethod === 'UPI' && styles.selectedMethodText,
              ]}>
                UPI
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.paymentMethodCard,
                selectedMethod === 'Wallet' && styles.selectedMethod,
              ]}
              onPress={() => setSelectedMethod('Wallet')}
            >
              <Wallet size={24} color={selectedMethod === 'Wallet' ? '#2563eb' : '#374151'} />
              <Text style={[
                styles.paymentMethodText,
                selectedMethod === 'Wallet' && styles.selectedMethodText,
              ]}>
                Wallet
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.paymentMethodCard,
                selectedMethod === 'Credit Card' && styles.selectedMethod,
              ]}
              onPress={() => setSelectedMethod('Credit Card')}
            >
              <CreditCard size={24} color={selectedMethod === 'Credit Card' ? '#2563eb' : '#374151'} />
              <Text style={[
                styles.paymentMethodText,
                selectedMethod === 'Credit Card' && styles.selectedMethodText,
              ]}>
                Credit Card
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <TouchableOpacity style={styles.addButton} onPress={handleAddFunds}>
          <Text style={styles.addButtonText}>Add Funds</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  balanceCardContainer: {
    marginBottom: 30,
    alignItems: 'center',
  },
  balanceCard: {
    width: '100%',
    padding: 25,
    borderRadius: 15,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    alignItems: 'center',
  },
  balanceLabel: {
    fontSize: 16,
    color: '#e0e7ff',
    marginBottom: 8,
    fontFamily: 'Roboto-Regular',
  },
  balanceAmount: {
    fontSize: 34,
    color: '#fff',
    fontFamily: 'Roboto-Bold',
  },
  section: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: 'Roboto-Medium',
    color: '#333',
    marginBottom: 15,
  },
  amountInput: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 15,
    fontSize: 16,
    color: '#333',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    fontFamily: 'Roboto-Regular',
  },
  paymentMethodsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 15,
    justifyContent: 'center',
  },
  paymentMethodCard: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 18,
    alignItems: 'center',
    width: '47%',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
  },
  selectedMethod: {
    borderColor: '#2563eb',
    backgroundColor: '#e0e7ff',
  },
  paymentMethodText: {
    fontSize: 15,
    fontFamily: 'Roboto-Medium',
    color: '#374151',
    marginTop: 8,
  },
  selectedMethodText: {
    color: '#2563eb',
  },
  addButton: {
    backgroundColor: '#2563eb',
    borderRadius: 10,
    padding: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 18,
    fontFamily: 'Roboto-Bold',
  },
});
