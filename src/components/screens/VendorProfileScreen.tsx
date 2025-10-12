import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { Star, Phone, MessageCircle, Plus, ShoppingCart } from 'lucide-react-native';
import { Header } from '../ui/Header';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { NavigationProps, Vendor } from '../../types';

interface VendorProfileScreenProps extends NavigationProps {
  vendor?: Vendor;
}

export const VendorProfileScreen: React.FC<VendorProfileScreenProps> = ({ 
  onNavigate, 
  onGoBack, 
  vendor 
}) => {
  const [cart, setCart] = useState<Array<{id: string, quantity: number}>>([]);

  if (!vendor) {
    return (
      <View style={styles.container}>
        <Header title="Vendor Profile" showBack onBack={onGoBack} />
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Vendor not found</Text>
        </View>
      </View>
    );
  }

  const handleAddToCart = (productId: string) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === productId);
      if (existing) {
        return prev.map(item => 
          item.id === productId 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { id: productId, quantity: 1 }];
    });
  };

  const handleOrderNow = (product: any) => {
    handleAddToCart(product.id);
    onNavigate('new-order', { vendor, product });
  };

  const handleSubscribe = (product: any) => {
    onNavigate('new-subscription', { vendor, product });
  };

  const handleCall = () => {
    Alert.alert('Call Vendor', `Calling ${vendor.name}...`);
  };

  const handleMessage = () => {
    Alert.alert('Message Vendor', `Opening chat with ${vendor.name}...`);
  };

  return (
    <View style={styles.container}>
      <Header title={vendor.name} showBack onBack={onGoBack} />

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Vendor Info */}
        <Card style={styles.vendorCard}>
          <View style={styles.vendorHeader}>
            <View style={styles.vendorLogo}>
              <Text style={styles.vendorEmoji}>{vendor.logo}</Text>
            </View>
            
            <View style={styles.vendorDetails}>
              <Text style={styles.vendorName}>{vendor.name}</Text>
              <Text style={styles.vendorType}>{vendor.type}</Text>
              
              <View style={styles.ratingContainer}>
                <Star size={16} color="#fbbf24" fill="#fbbf24" />
                <Text style={styles.rating}>{vendor.rating}</Text>
                <Text style={styles.reviewCount}>
                  ({Math.floor(Math.random() * 100 + 50)} reviews)
                </Text>
              </View>
            </View>
          </View>
          
          <View style={styles.contactButtons}>
            <Button
              variant="outline"
              size="small"
              onPress={handleCall}
              style={styles.contactButton}
            >
              <Phone size={16} color="#2563eb" /> Call
            </Button>
            
            <Button
              variant="outline"
              size="small"
              onPress={handleMessage}
              style={styles.contactButton}
            >
              <MessageCircle size={16} color="#2563eb" /> Message
            </Button>
          </View>
        </Card>

        {/* Products Section */}
        <View style={styles.productsSection}>
          <Text style={styles.sectionTitle}>Products & Services</Text>
          
          <View style={styles.productsGrid}>
            {vendor.products.map((product) => (
              <Card key={product.id} style={styles.productCard}>
                <View style={styles.productImage}>
                  <Text style={styles.productEmoji}>{product.image}</Text>
                </View>
                
                <Text style={styles.productName}>{product.name}</Text>
                <Text style={styles.productPrice}>₹{product.price}</Text>
                
                <View style={styles.productActions}>
                  <Button
                    variant="primary"
                    size="small"
                    onPress={() => handleOrderNow(product)}
                    style={styles.primaryAction}
                  >
                    <ShoppingCart size={16} color="white" /> Order Now
                  </Button>
                  
                  <Button
                    variant="outline"
                    size="small"
                    onPress={() => handleSubscribe(product)}
                    style={styles.secondaryAction}
                  >
                    <Plus size={16} color="#2563eb" /> Subscribe
                  </Button>
                </View>
              </Card>
            ))}
          </View>
        </View>

        {/* Vendor Stats */}
        <View style={styles.statsSection}>
          <Text style={styles.sectionTitle}>Service Stats</Text>
          
          <Card style={styles.statsGrid}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>500+</Text>
              <Text style={styles.statLabel}>Orders Delivered</Text>
            </View>
            
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>98%</Text>
              <Text style={styles.statLabel}>On-Time Delivery</Text>
            </View>
            
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{vendor.rating}</Text>
              <Text style={styles.statLabel}>Average Rating</Text>
            </View>
          </Card>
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
  vendorCard: {
    margin: 20,
    padding: 20,
  },
  vendorHeader: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  vendorLogo: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#f3f4f6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  vendorEmoji: {
    fontSize: 36,
  },
  vendorDetails: {
    flex: 1,
    justifyContent: 'center',
  },
  vendorName: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  vendorType: {
    fontSize: 16,
    color: '#6b7280',
    marginBottom: 8,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rating: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginLeft: 4,
    marginRight: 8,
  },
  reviewCount: {
    fontSize: 14,
    color: '#6b7280',
  },
  contactButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  contactButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  productsSection: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 16,
  },
  productsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  productCard: {
    width: '48%',
    alignItems: 'center',
  },
  productImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#f3f4f6',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  productEmoji: {
    fontSize: 28,
  },
  productName: {
    fontSize: 14,
    fontWeight: '500',
    color: '#111827',
    textAlign: 'center',
    marginBottom: 4,
  },
  productPrice: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2563eb',
    textAlign: 'center',
    marginBottom: 12,
  },
  productActions: {
    width: '100%',
    gap: 8,
  },
  primaryAction: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  secondaryAction: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statsSection: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 20,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2563eb',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#6b7280',
    textAlign: 'center',
  },
});