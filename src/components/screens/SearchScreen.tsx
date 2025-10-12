import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Search, Star } from 'lucide-react-native';
import { Header } from '../ui/Header';
import { Input } from '../ui/Input';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { NavigationProps } from '../../types';
import { mockVendors } from '../../data/mockData';

interface SearchScreenProps extends NavigationProps {}

const filterCategories = ['All', 'Dairy', 'Car Service', 'Vegetables', 'Snacks'];

export const SearchScreen: React.FC<SearchScreenProps> = ({ onNavigate }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('');

  const filteredVendors = useMemo(() => {
    let filtered = mockVendors;

    if (selectedFilter && selectedFilter !== 'All') {
      filtered = filtered.filter(vendor => 
        vendor.type.toLowerCase().includes(selectedFilter.toLowerCase())
      );
    }

    if (searchQuery) {
      filtered = filtered.filter(vendor =>
        vendor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        vendor.type.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return filtered;
  }, [mockVendors, selectedFilter, searchQuery]);

  const handleVendorPress = (vendor: any) => {
    onNavigate('vendor-profile', { vendor });
  };

  return (
    <View style={styles.container}>
      <Header title="Find Vendors" />
      
      {/* Search Bar */}
      <View style={styles.searchSection}>
        <Input
          placeholder="Search vendors..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          leftIcon={<Search size={20} color="#6b7280" />}
          containerStyle={styles.searchContainer}
        />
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
            <Card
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
                    <Text style={styles.reviewCount}>
                      ({Math.floor(Math.random() * 100 + 50)} reviews)
                    </Text>
                  </View>
                </View>
              </View>
              
              <Button
                variant="outline"
                size="small"
                onPress={() => handleVendorPress(vendor)}
              >
                View Profile
              </Button>
            </Card>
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
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  searchSection: {
    backgroundColor: 'white',
    paddingHorizontal: 20,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  searchContainer: {
    marginBottom: 0,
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
    fontWeight: '500',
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
    marginBottom: 16,
  },
  vendorCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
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
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  vendorType: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 8,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rating: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
    marginLeft: 4,
    marginRight: 8,
  },
  reviewCount: {
    fontSize: 12,
    color: '#6b7280',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 48,
  },
  emptyStateTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 8,
  },
  emptyStateText: {
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center',
    lineHeight: 24,
  },
});