import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { ArrowLeft, Calendar, Download, TrendingUp, TrendingDown, ChevronDown } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { useAppContext } from '@/context/AppContext';
import CalendarModal from './components/CalendarModal';

export default function InvoiceScreen() {
  const router = useRouter();
  const { orders, user } = useAppContext();
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [showCalendar, setShowCalendar] = useState(false);

  // Get current month/year for display
  const currentDate = new Date(selectedDate);
  const monthYear = currentDate.toLocaleDateString('en-US', { 
    month: 'long', 
    year: 'numeric' 
  });

  // Filter transactions for selected month
  const monthlyTransactions = useMemo(() => {
    const startOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
    const endOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0);
    
    return orders.filter(order => {
      const orderDate = new Date(order.date);
      return orderDate >= startOfMonth && orderDate <= endOfMonth;
    }).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [orders, selectedDate]);

  // Calculate summary
  const summary = useMemo(() => {
    const totalSpent = monthlyTransactions.reduce((sum, order) => sum + order.amount, 0);
    const totalOrders = monthlyTransactions.length;
    const avgOrderValue = totalOrders > 0 ? totalSpent / totalOrders : 0;
    
    return {
      totalSpent,
      totalOrders,
      avgOrderValue
    };
  }, [monthlyTransactions]);

  const handleDownloadPDF = () => {
    Alert.alert(
      'Download PDF',
      `Invoice for ${monthYear} will be downloaded. Total: ₹${summary.totalSpent.toFixed(2)}`,
      [{ text: 'OK' }]
    );
  };

  const handleDateChange = (date: string) => {
    setSelectedDate(date);
    setShowCalendar(false);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <ArrowLeft size={24} color="#374151" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Invoices</Text>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Date Picker */}
        <View style={styles.dateSection}>
          <Text style={styles.sectionTitle}>Select Period</Text>
          <TouchableOpacity style={styles.datePicker} onPress={() => setShowCalendar(true)}>
            <Calendar size={20} color="#6b7280" />
            <Text style={styles.dateText}>{monthYear}</Text>
            <ChevronDown size={20} color="#6b7280" />
          </TouchableOpacity>
        </View>

        {/* Summary Card */}
        <View style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>Summary for {monthYear}</Text>
          <View style={styles.summaryRow}>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryLabel}>Total Spent</Text>
              <Text style={styles.summaryAmount}>₹{summary.totalSpent.toFixed(2)}</Text>
            </View>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryLabel}>Total Orders</Text>
              <Text style={styles.summaryCount}>{summary.totalOrders}</Text>
            </View>
          </View>
          <View style={styles.summaryRow}>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryLabel}>Average Order</Text>
              <Text style={styles.summaryAverage}>₹{summary.avgOrderValue.toFixed(2)}</Text>
            </View>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryLabel}>Status</Text>
              <Text style={styles.summaryStatus}>Paid</Text>
            </View>
          </View>
        </View>

        {/* Transaction List */}
        <View style={styles.transactionsSection}>
          <Text style={styles.sectionTitle}>Transaction Details</Text>
          {monthlyTransactions.length > 0 ? (
            monthlyTransactions.map((transaction, index) => (
              <View key={transaction.id} style={styles.transactionCard}>
                <View style={styles.transactionLeft}>
                  <View style={styles.transactionIcon}>
                    <TrendingDown size={20} color="#dc2626" />
                  </View>
                  <View style={styles.transactionDetails}>
                    <Text style={styles.transactionDescription}>
                      {transaction.vendorName} - {transaction.items?.[0]?.name}
                    </Text>
                    <Text style={styles.transactionDate}>
                      {new Date(transaction.date).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </Text>
                    <Text style={styles.transactionStatus}>
                      Status: {transaction.status.charAt(0).toUpperCase() + transaction.status.slice(1)}
                    </Text>
                  </View>
                </View>
                <View style={styles.transactionRight}>
                  <Text style={styles.transactionAmount}>-₹{transaction.amount.toFixed(2)}</Text>
                  <Text style={styles.transactionId}>#{transaction.id}</Text>
                </View>
              </View>
            ))
          ) : (
            <View style={styles.emptyState}>
              <Text style={styles.emptyText}>No transactions found for {monthYear}</Text>
            </View>
          )}
        </View>

        {/* Download Button */}
        <View style={styles.downloadSection}>
          <TouchableOpacity style={styles.downloadButton} onPress={handleDownloadPDF}>
            <Download size={20} color="white" />
            <Text style={styles.downloadButtonText}>Download PDF</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <CalendarModal
        visible={showCalendar}
        initialDate={selectedDate}
        onClose={() => setShowCalendar(false)}
        onSelect={handleDateChange}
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
  scrollView: { flex: 1 },
  dateSection: { paddingHorizontal: 20, paddingVertical: 16, backgroundColor: 'white', borderBottomWidth: 1, borderBottomColor: '#e5e7eb' },
  sectionTitle: { fontSize: 16, fontFamily: 'Roboto-Medium', color: '#111827', marginBottom: 12 },
  datePicker: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#f9fafb', padding: 16, borderRadius: 12, borderWidth: 1, borderColor: '#e5e7eb', gap: 12 },
  dateText: { fontSize: 16, color: '#111827', flex: 1, fontFamily: 'Roboto-Medium' },
  summaryCard: { backgroundColor: 'white', margin: 20, borderRadius: 16, padding: 20, borderWidth: 1, borderColor: '#e5e7eb' },
  summaryTitle: { fontSize: 18, fontFamily: 'Roboto-Bold', color: '#111827', marginBottom: 16, textAlign: 'center' },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  summaryItem: { flex: 1, alignItems: 'center' },
  summaryLabel: { fontSize: 12, color: '#6b7280', marginBottom: 4, fontFamily: 'Roboto-Regular' },
  summaryAmount: { fontSize: 20, fontFamily: 'Roboto-Bold', color: '#dc2626' },
  summaryCount: { fontSize: 20, fontFamily: 'Roboto-Bold', color: '#2563eb' },
  summaryAverage: { fontSize: 16, fontFamily: 'Roboto-Medium', color: '#16a34a' },
  summaryStatus: { fontSize: 16, fontFamily: 'Roboto-Medium', color: '#16a34a' },
  transactionsSection: { paddingHorizontal: 20, marginBottom: 20 },
  transactionCard: { backgroundColor: 'white', marginBottom: 12, borderRadius: 12, borderWidth: 1, borderColor: '#e5e7eb', padding: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  transactionLeft: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  transactionIcon: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#fef2f2', justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  transactionDetails: { flex: 1 },
  transactionDescription: { fontSize: 16, fontFamily: 'Roboto-Medium', color: '#111827', marginBottom: 2 },
  transactionDate: { fontSize: 14, color: '#6b7280', marginBottom: 2, fontFamily: 'Roboto-Regular' },
  transactionStatus: { fontSize: 12, color: '#9ca3af', fontFamily: 'Roboto-Regular' },
  transactionRight: { alignItems: 'flex-end' },
  transactionAmount: { fontSize: 16, fontFamily: 'Roboto-Bold', color: '#dc2626', marginBottom: 2 },
  transactionId: { fontSize: 12, color: '#9ca3af', fontFamily: 'Roboto-Regular' },
  emptyState: { padding: 40, alignItems: 'center' },
  emptyText: { fontSize: 16, color: '#6b7280', textAlign: 'center', fontFamily: 'Roboto-Regular' },
  downloadSection: { paddingHorizontal: 20, paddingBottom: 20 },
  downloadButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2563eb', paddingVertical: 16, borderRadius: 12, gap: 8 },
  downloadButtonText: { color: 'white', fontSize: 16, fontFamily: 'Roboto-Bold' },
});
