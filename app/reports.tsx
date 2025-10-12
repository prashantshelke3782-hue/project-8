import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Dimensions } from 'react-native';
import { ArrowLeft, Calendar, TrendingUp, ShoppingBag, DollarSign, BarChart3 } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { useAppContext } from '@/context/AppContext';
import CalendarModal from './components/CalendarModal';

const { width } = Dimensions.get('window');

export default function ReportsScreen() {
  const router = useRouter();
  const { orders } = useAppContext();
  const [selectedPeriod, setSelectedPeriod] = useState('30days');
  const [startDate, setStartDate] = useState(new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]);
  const [endDate, setEndDate] = useState(new Date().toISOString().split('T')[0]);
  const [showCalendar, setShowCalendar] = useState<{ field: 'start' | 'end' | null }>({ field: null });

  const timeframes = [
    { id: '7days', label: 'Last 7 days', days: 7 },
    { id: '30days', label: 'Last 30 days', days: 30 },
    { id: '90days', label: 'Last 90 days', days: 90 },
    { id: '1year', label: 'This year', days: 365 },
    { id: 'custom', label: 'Custom', days: 0 }
  ];

  // Filter orders based on selected period
  const filteredOrders = useMemo(() => {
    let start, end;
    
    if (selectedPeriod === 'custom') {
      start = new Date(startDate);
      end = new Date(endDate);
    } else {
      const timeframe = timeframes.find(t => t.id === selectedPeriod);
      const days = timeframe?.days || 30;
      end = new Date();
      start = new Date(Date.now() - days * 24 * 60 * 60 * 1000);
    }
    
    return orders.filter(order => {
      const orderDate = new Date(order.date);
      return orderDate >= start && orderDate <= end;
    });
  }, [orders, selectedPeriod, startDate, endDate]);

  // Calculate metrics
  const metrics = useMemo(() => {
    const totalOrders = filteredOrders.length;
    const totalSpent = filteredOrders.reduce((sum, order) => sum + order.amount, 0);
    const avgOrderValue = totalOrders > 0 ? totalSpent / totalOrders : 0;
    const topVendor = filteredOrders.reduce((acc, order) => {
      acc[order.vendorName] = (acc[order.vendorName] || 0) + order.amount;
      return acc;
    }, {} as Record<string, number>);
    const topVendorName = Object.keys(topVendor).reduce((a, b) => topVendor[a] > topVendor[b] ? a : b, '');
    
    return {
      totalOrders,
      totalSpent,
      avgOrderValue,
      topVendor: topVendorName,
      topVendorSpent: topVendor[topVendorName] || 0
    };
  }, [filteredOrders]);

  // Generate monthly spending data for chart
  const monthlyData = useMemo(() => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const currentYear = new Date().getFullYear();
    
    return months.map((month, index) => {
      const monthOrders = filteredOrders.filter(order => {
        const orderDate = new Date(order.date);
        return orderDate.getMonth() === index && orderDate.getFullYear() === currentYear;
      });
      
      const total = monthOrders.reduce((sum, order) => sum + order.amount, 0);
      return {
        month,
        amount: total,
        orders: monthOrders.length
      };
    });
  }, [filteredOrders]);

  const maxAmount = Math.max(...monthlyData.map(d => d.amount));

  const handleTimeframeChange = (timeframeId: string) => {
    setSelectedPeriod(timeframeId);
    if (timeframeId !== 'custom') {
      const timeframe = timeframes.find(t => t.id === timeframeId);
      if (timeframe) {
        const end = new Date();
        const start = new Date(Date.now() - timeframe.days * 24 * 60 * 60 * 1000);
        setStartDate(start.toISOString().split('T')[0]);
        setEndDate(end.toISOString().split('T')[0]);
      }
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <ArrowLeft size={24} color="#374151" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Reports</Text>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Filters */}
        <View style={styles.filtersSection}>
          <Text style={styles.sectionTitle}>Time Period</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.timeframeChips}>
              {timeframes.map((timeframe) => (
                <TouchableOpacity
                  key={timeframe.id}
                  style={[
                    styles.timeframeChip,
                    selectedPeriod === timeframe.id && styles.timeframeChipActive
                  ]}
                  onPress={() => handleTimeframeChange(timeframe.id)}
                >
                  <Text style={[
                    styles.timeframeChipText,
                    selectedPeriod === timeframe.id && styles.timeframeChipTextActive
                  ]}>
                    {timeframe.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
          
          {selectedPeriod === 'custom' && (
            <View style={styles.customDateRow}>
              <TouchableOpacity style={styles.dateButton} onPress={() => setShowCalendar({ field: 'start' })}>
                <Calendar size={16} color="#6b7280" />
                <Text style={styles.dateButtonText}>{startDate}</Text>
              </TouchableOpacity>
              <Text style={styles.dateSeparator}>to</Text>
              <TouchableOpacity style={styles.dateButton} onPress={() => setShowCalendar({ field: 'end' })}>
                <Calendar size={16} color="#6b7280" />
                <Text style={styles.dateButtonText}>{endDate}</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* Summary Cards */}
        <View style={styles.summarySection}>
          <View style={styles.summaryRow}>
            <View style={styles.summaryCard}>
              <View style={styles.summaryIcon}>
                <ShoppingBag size={24} color="#2563eb" />
              </View>
              <Text style={styles.summaryValue}>₹{metrics.totalOrders}</Text>
              <Text style={styles.summaryLabel}>Total Orders</Text>
            </View>
            
            <View style={styles.summaryCard}>
              <View style={styles.summaryIcon}>
                <DollarSign size={24} color="#16a34a" />
              </View>
              <Text style={styles.summaryValue}>₹{metrics.totalSpent.toFixed(0)}</Text>
              <Text style={styles.summaryLabel}>Total Spent</Text>
            </View>
          </View>
          
          <View style={styles.summaryRow}>
            <View style={styles.summaryCard}>
              <View style={styles.summaryIcon}>
                <TrendingUp size={24} color="#ea580c" />
              </View>
              <Text style={styles.summaryValue}>₹{metrics.avgOrderValue.toFixed(0)}</Text>
              <Text style={styles.summaryLabel}>Avg Order</Text>
            </View>
            
            <View style={styles.summaryCard}>
              <View style={styles.summaryIcon}>
                <BarChart3 size={24} color="#7c3aed" />
              </View>
              <Text style={styles.summaryValue}>{metrics.topVendor}</Text>
              <Text style={styles.summaryLabel}>Top Vendor</Text>
            </View>
          </View>
        </View>

        {/* Monthly Spending Chart */}
        <View style={styles.chartSection}>
          <Text style={styles.sectionTitle}>Monthly Spending</Text>
          <View style={styles.chartContainer}>
            <View style={styles.chart}>
              {monthlyData.map((data, index) => (
                <View key={data.month} style={styles.barContainer}>
                  <View style={styles.barWrapper}>
                    <View 
                      style={[
                        styles.bar,
                        { 
                          height: maxAmount > 0 ? (data.amount / maxAmount) * 120 : 0,
                          backgroundColor: data.amount > 0 ? '#2563eb' : '#e5e7eb'
                        }
                      ]}
                    />
                    <Text style={styles.barValue}>₹{data.amount.toFixed(0)}</Text>
                  </View>
                  <Text style={styles.barLabel}>{data.month}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>

        {/* Vendor Breakdown */}
        <View style={styles.vendorSection}>
          <Text style={styles.sectionTitle}>Top Vendors</Text>
          {Object.entries(
            filteredOrders.reduce((acc, order) => {
              acc[order.vendorName] = (acc[order.vendorName] || 0) + order.amount;
              return acc;
            }, {} as Record<string, number>)
          )
            .sort(([,a], [,b]) => b - a)
            .slice(0, 5)
            .map(([vendor, amount]) => (
              <View key={vendor} style={styles.vendorItem}>
                <Text style={styles.vendorName}>{vendor}</Text>
                <Text style={styles.vendorAmount}>₹{amount.toFixed(2)}</Text>
              </View>
            ))}
        </View>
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
  scrollView: { flex: 1 },
  filtersSection: { backgroundColor: 'white', paddingHorizontal: 20, paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: '#e5e7eb' },
  sectionTitle: { fontSize: 16, fontFamily: 'Roboto-Medium', color: '#111827', marginBottom: 12 },
  timeframeChips: { flexDirection: 'row', gap: 8 },
  timeframeChip: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, backgroundColor: '#f3f4f6', borderWidth: 1, borderColor: '#e5e7eb' },
  timeframeChipActive: { backgroundColor: '#2563eb', borderColor: '#2563eb' },
  timeframeChipText: { fontSize: 14, color: '#6b7280', fontFamily: 'Roboto-Medium' },
  timeframeChipTextActive: { color: 'white', fontFamily: 'Roboto-Medium' },
  customDateRow: { flexDirection: 'row', alignItems: 'center', marginTop: 12, gap: 12 },
  dateButton: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#f9fafb', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8, borderWidth: 1, borderColor: '#e5e7eb', gap: 6 },
  dateButtonText: { fontSize: 14, color: '#111827', fontFamily: 'Roboto-Regular' },
  dateSeparator: { fontSize: 14, color: '#6b7280', fontFamily: 'Roboto-Regular' },
  summarySection: { paddingHorizontal: 20, paddingVertical: 16 },
  summaryRow: { flexDirection: 'row', gap: 12, marginBottom: 12 },
  summaryCard: { flex: 1, backgroundColor: 'white', padding: 16, borderRadius: 12, borderWidth: 1, borderColor: '#e5e7eb', alignItems: 'center' },
  summaryIcon: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#f3f4f6', justifyContent: 'center', alignItems: 'center', marginBottom: 8 },
  summaryValue: { fontSize: 20, fontFamily: 'Roboto-Bold', color: '#111827', marginBottom: 4 },
  summaryLabel: { fontSize: 12, color: '#6b7280', textAlign: 'center', fontFamily: 'Roboto-Regular' },
  chartSection: { backgroundColor: 'white', marginHorizontal: 20, marginBottom: 16, borderRadius: 12, borderWidth: 1, borderColor: '#e5e7eb', padding: 16 },
  chartContainer: { marginTop: 16 },
  chart: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', height: 160 },
  barContainer: { flex: 1, alignItems: 'center' },
  barWrapper: { alignItems: 'center', marginBottom: 8 },
  bar: { width: 20, borderRadius: 10, marginBottom: 4 },
  barValue: { fontSize: 10, color: '#6b7280', textAlign: 'center', fontFamily: 'Roboto-Regular' },
  barLabel: { fontSize: 12, color: '#6b7280', textAlign: 'center', fontFamily: 'Roboto-Regular' },
  vendorSection: { backgroundColor: 'white', marginHorizontal: 20, marginBottom: 20, borderRadius: 12, borderWidth: 1, borderColor: '#e5e7eb', padding: 16 },
  vendorItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#f3f4f6' },
  vendorName: { fontSize: 16, color: '#111827', fontFamily: 'Roboto-Medium' },
  vendorAmount: { fontSize: 16, color: '#16a34a', fontFamily: 'Roboto-Medium' },
});
