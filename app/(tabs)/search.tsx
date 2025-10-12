import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { useRouter } from 'expo-router';
import { Search, Star, ArrowLeft } from 'lucide-react-native';
import { useAppContext } from '@/context/AppContext';

const filterCategories = ['All', 'Dairy', 'Car Service', 'Vegetables', 'Snacks'];

export default function SearchScreen() {
  const router = useRouter();
  const { vendors, searchQuery, setSearchQuery, selectedFilter, setSelectedFilter, setSelectedVendor } = useAppContext();
  const [localSearchQuery, setLocalSearchQuery] = useState(searchQuery);

  const filteredVendors = useMemo(() => {
    let filtered = vendors;

    if (selectedFilter && selectedFilter !== 'All') {
      filtered = filtered.filter(vendor => 
        vendor.type.toLowerCase().includes(selectedFilter.toLowerCase())
      );
    }

    if (localSearchQuery) {
      filtered = filtered.filter(vendor =>
        vendor.name.toLowerCase().includes(localSearchQuery.toLowerCase()) ||
        vendor.type.toLowerCase().includes(localSearchQuery.toLowerCase())
      );
    }

    return filtered;
  }, [vendors, selectedFilter, localSearchQuery]);

  const handleVendorPress = (vendor: any) => {
    setSelectedVendor(vendor);
    router.push('/vendor-profile');
  };

  const handleSearch = (text: string) => {
    setLocalSearchQuery(text);
    setSearchQuery(text);
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <Text style={styles.title}>Find Vendors</Text>
        </View>
        
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Search size={20} color="#6b7280" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search vendors..."
            value={localSearchQuery}
            onChangeText={handleSearch}
          />
        </View>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Filter Chips */}
        <View style={styles.filterSection}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.filterChips}>
              {filterCategories.map((category) => (
                <TouchableOpacity
                  key={category}
                  style={[
                    styles.filterChip,
                    selectedFilter === category && styles.filterChipActive
                  ]}
                  onPress={() => setSelectedFilter(category === 'All' ? '' : category)}
                >
                  <Text style={[
                    styles.filterChipText,
                    selectedFilter === category && styles.filterChipTextActive
                  ]}>
                    {category}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        </View>

        {/* Vendor Results */}
        <View style={styles.resultsSection}>
          <Text style={styles.resultsTitle}>
            {filteredVendors.length} vendor{filteredVendors.length !== 1 ? 's' : ''} found
          </Text>
          
          {filteredVendors.map((vendor) => (
            <TouchableOpacity
              key={vendor.id}
              style={styles.vendorCard}
              onPress={() => handleVendorPress(vendor)}
            >
              <View style={styles.vendorInfo}>
                <View style={styles.vendorLogo}>
                  <Text style={styles.vendorEmoji}>{vendor.logo}</Text>
                </View>
                
                <View style={styles.vendorDetails}>
                  <Text style={styles.vendorName}>{vendor.name}</Text>
                  <Text style={styles.vendorType}>{vendor.type}</Text>
                  
                  <View style={styles.ratingContainer}>
                    <Star size={16} color="#fbbf24" fill="#fbbf24" />
                    <Text style={styles.rating}>{vendor.rating}</Text>
                    <Text style={styles.reviewCount}>({Math.floor(Math.random() * 100 + 50)} reviews)</Text>
                  </View>
                </View>
              </View>
              
              <TouchableOpacity
                style={styles.viewButton}
                onPress={() => handleVendorPress(vendor)}
              >
                <Text style={styles.viewButtonText}>View Profile</Text>
              </TouchableOpacity>
            </TouchableOpacity>
          ))}
          
          {filteredVendors.length === 0 && (
            <View style={styles.emptyState}>
              <Text style={styles.emptyStateTitle}>No vendors found</Text>
              <Text style={styles.emptyStateText}>
                Try adjusting your search or filters to find what you're looking for.
              </Text>
            </View>
          )}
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
  headerContent: {
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontFamily: 'Roboto-Bold',
    color: '#111827',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f3f4f6',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#111827',
    fontFamily: 'Roboto-Regular',
  },
  scrollView: {
    flex: 1,
  },
  filterSection: {
    paddingVertical: 16,
  },
  filterChips: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 12,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  filterChipActive: {
    backgroundColor: '#2563eb',
    borderColor: '#2563eb',
  },
  filterChipText: {
    fontSize: 14,
    color: '#6b7280',
    fontFamily: 'Roboto-Medium',
  },
  filterChipTextActive: {
    color: 'white',
  },
  resultsSection: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  resultsTitle: {
    fontSize: 16,
    color: '#6b7280',
    fontFamily: 'Roboto-Regular',
    marginBottom: 16,
  },
  vendorCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  vendorInfo: {
    flexDirection: 'row',
    flex: 1,
  },
  vendorLogo: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#f3f4f6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  vendorEmoji: {
    fontSize: 28,
  },
  vendorDetails: {
    flex: 1,
  },
  vendorName: {
    fontSize: 16,
    fontFamily: 'Roboto-Medium',
    color: '#111827',
    marginBottom: 4,
  },
  vendorType: {
    fontSize: 14,
    color: '#6b7280',
    fontFamily: 'Roboto-Regular',
    marginBottom: 8,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rating: {
    fontSize: 14,
    fontFamily: 'Roboto-Medium',
    color: '#111827',
    marginLeft: 4,
    marginRight: 8,
  },
  reviewCount: {
    fontSize: 12,
    color: '#6b7280',
    fontFamily: 'Roboto-Regular',
  },
  viewButton: {
    backgroundColor: '#f0f9ff',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#2563eb',
  },
  viewButtonText: {
    color: '#2563eb',
    fontSize: 14,
    fontFamily: 'Roboto-Medium',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 48,
  },
  emptyStateTitle: {
    fontSize: 18,
    fontFamily: 'Roboto-Medium',
    color: '#111827',
    marginBottom: 8,
  },
  emptyStateText: {
    fontSize: 16,
    color: '#6b7280',
    fontFamily: 'Roboto-Regular',
    textAlign: 'center',
    lineHeight: 24,
  },
});