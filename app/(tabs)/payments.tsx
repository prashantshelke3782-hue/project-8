import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Plus, CreditCard, TrendingUp, TrendingDown } from 'lucide-react-native';
import { useAppContext } from '@/context/AppContext';

const mockTransactions = [
  { id: '1', date: '2024-01-16', amount: 300, type: 'debit', description: 'AutoCare Services - Car Wash' },
  { id: '2', date: '2024-01-15', amount: 45, type: 'debit', description: 'Fresh Dairy Co. - Organic Milk' },
  { id: '3', date: '2024-01-14', amount: 1000, type: 'credit', description: 'Wallet Top-up' },
  { id: '4', date: '2024-01-13', amount: 125, type: 'debit', description: 'Green Vegetables - Mixed Items' },
  { id: '5', date: '2024-01-12', amount: 500, type: 'credit', description: 'Refund - Cancelled Order' },
];

export default function PaymentsScreen() {
  const router = useRouter();
  const { user } = useAppContext();

  const handleAddFunds = () => {
    router.push('/add-funds');
  };

  const handlePayBill = () => {
    router.push('/invoice');
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Payments</Text>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Balance Card */}
        <LinearGradient
          colors={['#2563eb', '#1d4ed8', '#1e40af']}
          style={styles.balanceCard}
        >
          <Text style={styles.balanceLabel}>Available Balance</Text>
          <Text style={styles.balanceAmount}>₹{user?.balance || 0}</Text>
          
          <View style={styles.actionButtons}>
            <TouchableOpacity 
              style={styles.actionButton}
              onPress={handleAddFunds}
            >
              <Plus size={20} color="#2563eb" />
              <Text style={styles.actionButtonText}>Add Funds</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.actionButton}
              onPress={handlePayBill}
            >
              <CreditCard size={20} color="#2563eb" />
              <Text style={styles.actionButtonText}>Pay Bill</Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>

        {/* Payment History */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Payment History</Text>
            <TouchableOpacity onPress={() => router.push('/invoice')}>
              <Text style={styles.viewAllText}>View All</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.transactionList}>
            {mockTransactions.map((transaction) => (
              <View key={transaction.id} style={styles.transactionCard}>
                <View style={styles.transactionLeft}>
                  <View style={[
                    styles.transactionIcon,
                    { backgroundColor: transaction.type === 'credit' ? '#f0fdf4' : '#fef2f2' }
                  ]}>
                    {transaction.type === 'credit' ? (
                      <TrendingUp size={20} color="#16a34a" />
                    ) : (
                      <TrendingDown size={20} color="#dc2626" />
                    )}
                  </View>
                  
                  <View style={styles.transactionDetails}>
                    <Text style={styles.transactionDescription} numberOfLines={1}>
                      {transaction.description}
                    </Text>
                    <Text style={styles.transactionDate}>
                      {new Date(transaction.date).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </Text>
                  </View>
                </View>
                
                <View style={styles.transactionRight}>
                  <Text style={[
                    styles.transactionAmount,
                    { color: transaction.type === 'credit' ? '#16a34a' : '#dc2626' }
                  ]}>
                    {transaction.type === 'credit' ? '+' : '-'}₹{transaction.amount}
                  </Text>
                  <View style={[
                    styles.statusBadge,
                    { backgroundColor: '#f0fdf4' }
                  ]}>
                    <Text style={styles.statusText}>Completed</Text>
                  </View>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          
          <View style={styles.quickActions}>
            <TouchableOpacity 
              style={styles.quickActionCard}
              onPress={() => router.push('/delivery-history')}
            >
              <Text style={styles.quickActionEmoji}>📊</Text>
              <Text style={styles.quickActionTitle}>View Reports</Text>
              <Text style={styles.quickActionSubtitle}>Monthly spending analysis</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.quickActionCard}
              onPress={() => router.push('/dispute')}
            >
              <Text style={styles.quickActionEmoji}>❓</Text>
              <Text style={styles.quickActionTitle}>Raise Issue</Text>
              <Text style={styles.quickActionSubtitle}>Report payment problems</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  header: {
    backgroundColor: 'white',
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  title: {
    fontSize: 24,
    fontFamily: 'Roboto-Bold',
    color: '#111827',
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
    fontFamily: 'Roboto-Regular',
  },
  balanceAmount: {
    color: 'white',
    fontSize: 36,
    fontFamily: 'Roboto-Bold',
    marginBottom: 24,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 12,
    gap: 8,
  },
  actionButtonText: {
    color: '#2563eb',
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
  transactionList: {
    paddingHorizontal: 20,
  },
  transactionCard: {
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
  transactionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  transactionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  transactionDetails: {
    flex: 1,
  },
  transactionDescription: {
    fontSize: 14,
    fontFamily: 'Roboto-Medium',
    color: '#111827',
    marginBottom: 4,
  },
  transactionDate: {
    fontSize: 12,
    color: '#6b7280',
    fontFamily: 'Roboto-Regular',
  },
  transactionRight: {
    alignItems: 'flex-end',
  },
  transactionAmount: {
    fontSize: 16,
    fontFamily: 'Roboto-Medium',
    marginBottom: 4,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  statusText: {
    fontSize: 10,
    fontFamily: 'Roboto-Medium',
    color: '#16a34a',
  },
  quickActions: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 12,
  },
  quickActionCard: {
    flex: 1,
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  quickActionEmoji: {
    fontSize: 32,
    marginBottom: 8,
  },
  quickActionTitle: {
    fontSize: 14,
    fontFamily: 'Roboto-Medium',
    color: '#111827',
    marginBottom: 4,
  },
  quickActionSubtitle: {
    fontSize: 12,
    color: '#6b7280',
    fontFamily: 'Roboto-Regular',
    textAlign: 'center',
  },
});