import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { ArrowLeft, Star, Phone, MessageCircle, Plus, ShoppingCart } from 'lucide-react-native';
import { useAppContext } from '@/context/AppContext';

export default function VendorProfileScreen() {
  const router = useRouter();
  const { selectedVendor, addToCart, setSelectedVendor } = useAppContext();

  if (!selectedVendor) {
    return (
      <View style={styles.container}>
        <Text>Vendor not found</Text>
      </View>
    );
  }

  const handleAddToCart = (product: any) => {
    addToCart({
      productId: product.id,
      quantity: 1,
      name: product.name,
      price: product.price,
      vendorId: selectedVendor.id,
    });
  };

  const handleOrderNow = (product: any) => {
    setSelectedVendor(selectedVendor);
    addToCart({
      productId: product.id,
      quantity: 1,
      name: product.name,
      price: product.price,
      vendorId: selectedVendor.id,
    });
    router.push('/new-order');
  };

  const handleSubscribe = (product: any) => {
    setSelectedVendor(selectedVendor);
    router.push('/new-subscription');
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <ArrowLeft size={24} color="#374151" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{selectedVendor.name}</Text>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Vendor Info */}
        <View style={styles.vendorCard}>
          <View style={styles.vendorHeader}>
            <View style={styles.vendorLogo}>
              <Text style={styles.vendorEmoji}>{selectedVendor.logo}</Text>
            </View>
            
            <View style={styles.vendorDetails}>
              <Text style={styles.vendorName}>{selectedVendor.name}</Text>
              <Text style={styles.vendorType}>{selectedVendor.type}</Text>
              
              <View style={styles.ratingContainer}>
                <Star size={16} color="#fbbf24" fill="#fbbf24" />
                <Text style={styles.rating}>{selectedVendor.rating}</Text>
                <Text style={styles.reviewCount}>({Math.floor(Math.random() * 100 + 50)} reviews)</Text>
              </View>
            </View>
          </View>
          
          <View style={styles.contactButtons}>
            <TouchableOpacity style={styles.contactButton} onPress={() => {
              alert(`Calling ${selectedVendor.name}...`);
            }}>
              <Phone size={16} color="#2563eb" />
              <Text style={styles.contactButtonText}>Call</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.contactButton} onPress={() => {
              alert(`Opening chat with ${selectedVendor.name}...`);
            }}>
              <MessageCircle size={16} color="#2563eb" />
              <Text style={styles.contactButtonText}>Message</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Products Section */}
        <View style={styles.productsSection}>
          <Text style={styles.sectionTitle}>Products & Services</Text>
          
          <View style={styles.productsGrid}>
            {selectedVendor.products.map((product) => (
              <View key={product.id} style={styles.productCard}>
                <View style={styles.productImage}>
                  <Text style={styles.productEmoji}>{product.image}</Text>
                </View>
                
                <Text style={styles.productName}>{product.name}</Text>
                <Text style={styles.productPrice}>₹{product.price}</Text>
                
                <View style={styles.productActions}>
                  <TouchableOpacity
                    style={styles.primaryAction}
                    onPress={() => handleOrderNow(product)}
                  >
                    <ShoppingCart size={16} color="white" />
                    <Text style={styles.primaryActionText}>Order Now</Text>
                  </TouchableOpacity>
                  
                  <TouchableOpacity
                    style={styles.secondaryAction}
                    onPress={() => handleSubscribe(product)}
                  >
                    <Plus size={16} color="#2563eb" />
                    <Text style={styles.secondaryActionText}>Subscribe</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Vendor Stats */}
        <View style={styles.statsSection}>
          <Text style={styles.sectionTitle}>Service Stats</Text>
          
          <View style={styles.statsGrid}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>500+</Text>
              <Text style={styles.statLabel}>Orders Delivered</Text>
            </View>
            
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>98%</Text>
              <Text style={styles.statLabel}>On-Time Delivery</Text>
            </View>
            
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>4.5</Text>
              <Text style={styles.statLabel}>Average Rating</Text>
            </View>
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
  },
  vendorCard: {
    backgroundColor: 'white',
    margin: 20,
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#e5e7eb',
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
    fontFamily: 'Roboto-Medium',
    color: '#111827',
    marginBottom: 4,
  },
  vendorType: {
    fontSize: 16,
    color: '#6b7280',
    fontFamily: 'Roboto-Regular',
    marginBottom: 8,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rating: {
    fontSize: 16,
    fontFamily: 'Roboto-Medium',
    color: '#111827',
    marginLeft: 4,
    marginRight: 8,
  },
  reviewCount: {
    fontSize: 14,
    color: '#6b7280',
    fontFamily: 'Roboto-Regular',
  },
  contactButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  contactButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f0f9ff',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#2563eb',
    gap: 6,
  },
  contactButtonText: {
    color: '#2563eb',
    fontSize: 14,
    fontFamily: 'Roboto-Medium',
  },
  productsSection: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: 'Roboto-Medium',
    color: '#111827',
    marginBottom: 16,
  },
  productsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  productCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    width: '48%',
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  productImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#f3f4f6',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginBottom: 12,
  },
  productEmoji: {
    fontSize: 28,
  },
  productName: {
    fontSize: 14,
    fontFamily: 'Roboto-Medium',
    color: '#111827',
    textAlign: 'center',
    marginBottom: 4,
  },
  productPrice: {
    fontSize: 16,
    fontFamily: 'Roboto-Medium',
    color: '#2563eb',
    textAlign: 'center',
    marginBottom: 12,
  },
  productActions: {
    gap: 8,
  },
  primaryAction: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#2563eb',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    gap: 4,
  },
  primaryActionText: {
    color: 'white',
    fontSize: 12,
    fontFamily: 'Roboto-Medium',
  },
  secondaryAction: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f0f9ff',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#2563eb',
    gap: 4,
  },
  secondaryActionText: {
    color: '#2563eb',
    fontSize: 12,
    fontFamily: 'Roboto-Medium',
  },
  statsSection: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontFamily: 'Roboto-Bold',
    color: '#2563eb',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#6b7280',
    fontFamily: 'Roboto-Regular',
    textAlign: 'center',
  },
});