import React from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import { Package, MapPin, CreditCard, Clock } from 'lucide-react-native';
import { Header } from '../ui/Header';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { NavigationProps } from '../../types';
import { mockOrders } from '../../data/mockData';

interface OrderDetailsScreenProps extends NavigationProps {
  orderId?: string;
}

export const OrderDetailsScreen: React.FC<OrderDetailsScreenProps> = ({ 
  onNavigate, 
  onGoBack,
  orderId = 'ORD001'
}) => {
  const order = mockOrders.find(o => o.id === orderId);

  if (!order) {
    return (
      <View style={styles.container}>
        <Header title="Order Details" showBack onBack={onGoBack} />
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Order not found</Text>
        </View>
      </View>
    );
  }

  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'delivered': return 'success';
      case 'pending': return 'warning';
      case 'confirmed': return 'info';
      case 'cancelled': return 'danger';
      default: return 'default';
    }
  };

  const handleReorder = () => {
    onNavigate('new-order', { reorderItems: order.items });
  };

  const handleRaiseIssue = () => {
    onNavigate('dispute', { orderId: order.id });
  };

  return (
    <View style={styles.container}>
      <Header title={`Order #${order.id}`} showBack onBack={onGoBack} />

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          {/* Status Banner */}
          <Card style={styles.statusCard}>
            <View style={styles.statusHeader}>
              <View style={styles.statusIcon}>
                <Package size={24} color="#2563eb" />
              </View>
              <View style={styles.statusInfo}>
                <Text style={styles.statusTitle}>Order Status</Text>
                <Badge variant={getStatusVariant(order.status)}>
                  {order.status}
                </Badge>
              </View>
            </View>
          </Card>

          {/* Order Summary */}
          <Card style={styles.summaryCard}>
            <Text style={styles.cardTitle}>Order Summary</Text>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Date:</Text>
              <Text style={styles.summaryValue}>
                {new Date(order.date).toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Vendor:</Text>
              <Text style={styles.summaryValue}>{order.vendorName}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Total Amount:</Text>
              <Text style={[styles.summaryValue, styles.amountText]}>₹{order.amount}</Text>
            </View>
          </Card>

          {/* Items List */}
          <Card style={styles.itemsCard}>
            <Text style={styles.cardTitle}>Order Items</Text>
            {order.items.map((item, index) => (
              <View key={index} style={styles.itemRow}>
                <View style={styles.itemInfo}>
                  <Text style={styles.itemName}>{item.name}</Text>
                  <Text style={styles.itemQuantity}>Qty: {item.quantity}</Text>
                </View>
                <Text style={styles.itemPrice}>₹{item.price * item.quantity}</Text>
              </View>
            ))}
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalAmount}>₹{order.amount}</Text>
            </View>
          </Card>

          {/* Delivery Details */}
          <Card style={styles.deliveryCard}>
            <Text style={styles.cardTitle}>Delivery Details</Text>
            
            <View style={styles.detailRow}>
              <MapPin size={20} color="#6b7280" />
              <View style={styles.detailInfo}>
                <Text style={styles.detailLabel}>Delivery Address</Text>
                <Text style={styles.detailValue}>
                  {order.deliveryAddress || 'Not specified'}
                </Text>
              </View>
            </View>

            <View style={styles.detailRow}>
              <CreditCard size={20} color="#6b7280" />
              <View style={styles.detailInfo}>
                <Text style={styles.detailLabel}>Payment Method</Text>
                <Text style={styles.detailValue}>
                  {order.paymentMethod || 'Not specified'}
                </Text>
              </View>
            </View>

            <View style={styles.detailRow}>
              <Clock size={20} color="#6b7280" />
              <View style={styles.detailInfo}>
                <Text style={styles.detailLabel}>Expected Delivery</Text>
                <Text style={styles.detailValue}>
                  {new Date(order.date).toLocaleDateString()} - Within 2 hours
                </Text>
              </View>
            </View>
          </Card>

          {/* Action Buttons */}
          <View style={styles.actionButtons}>
            <Button
              variant="primary"
              size="large"
              onPress={handleReorder}
              style={styles.actionButton}
            >
              Reorder
            </Button>
            
            <Button
              variant="outline"
              size="large"
              onPress={handleRaiseIssue}
              style={styles.actionButton}
            >
              Raise an Issue
            </Button>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    fontSize: 16,
    color: '#6b7280',
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  statusCard: {
    marginBottom: 16,
    padding: 16,
  },
  statusHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#f0f9ff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  statusInfo: {
    flex: 1,
  },
  statusTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 8,
  },
  summaryCard: {
    marginBottom: 16,
    padding: 16,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 16,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  summaryLabel: {
    fontSize: 14,
    color: '#6b7280',
  },
  summaryValue: {
    fontSize: 14,
    fontWeight: '500',
    color: '#111827',
    flex: 1,
    textAlign: 'right',
  },
  amountText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2563eb',
  },
  itemsCard: {
    marginBottom: 16,
    padding: 16,
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    fontSize: 14,
    fontWeight: '500',
    color: '#111827',
    marginBottom: 2,
  },
  itemQuantity: {
    fontSize: 12,
    color: '#6b7280',
  },
  itemPrice: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 12,
    marginTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  totalAmount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2563eb',
  },
  deliveryCard: {
    marginBottom: 24,
    padding: 16,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 12,
  },
  detailInfo: {
    flex: 1,
    marginLeft: 12,
  },
  detailLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#111827',
    marginBottom: 2,
  },
  detailValue: {
    fontSize: 14,
    color: '#6b7280',
  },
  actionButtons: {
    gap: 12,
  },
  actionButton: {
    width: '100%',
  },
});