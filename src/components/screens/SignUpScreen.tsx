import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert, TouchableOpacity } from 'react-native';
import { User, Mail, Phone, MapPin, Camera } from 'lucide-react-native';
import { Header } from '../ui/Header';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { NavigationProps } from '../../types';

interface SignUpScreenProps extends NavigationProps {}

interface FormData {
  fullName: string;
  email: string;
  mobile: string;
  address1: string;
  address2: string;
  city: string;
  state: string;
  country: string;
  postalCode: string;
}

export const SignUpScreen: React.FC<SignUpScreenProps> = ({ onNavigate, onGoBack }) => {
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    email: '',
    mobile: '',
    address1: '',
    address2: '',
    city: '',
    state: '',
    country: '',
    postalCode: '',
  });

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSignup = () => {
    if (!formData.fullName || !formData.email || !formData.mobile) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }
    onNavigate('otp');
  };

  const isFormValid = formData.fullName && formData.email && formData.mobile;

  return (
    <View style={styles.container}>
      <Header title="Create Account" showBack onBack={onGoBack} />
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <TouchableOpacity style={styles.profilePicContainer}>
            <View style={styles.profilePic}>
              <Camera size={32} color="#9ca3af" />
            </View>
            <Text style={styles.profilePicText}>Add Profile Picture</Text>
          </TouchableOpacity>

          <Text style={styles.sectionTitle}>Personal Information</Text>
          
          <Input
            label="Full Name *"
            placeholder="Enter your full name"
            value={formData.fullName}
            onChangeText={(value) => handleInputChange('fullName', value)}
            leftIcon={<User size={20} color="#6b7280" />}
          />

          <Input
            label="Email Address *"
            placeholder="Enter your email"
            value={formData.email}
            onChangeText={(value) => handleInputChange('email', value)}
            keyboardType="email-address"
            leftIcon={<Mail size={20} color="#6b7280" />}
          />

          <Input
            label="Mobile Number *"
            placeholder="Enter your mobile number"
            value={formData.mobile}
            onChangeText={(value) => handleInputChange('mobile', value)}
            keyboardType="phone-pad"
            leftIcon={<Phone size={20} color="#6b7280" />}
          />

          <Text style={styles.sectionTitle}>Address Information</Text>

          <Input
            label="Address Line 1"
            placeholder="Enter address line 1"
            value={formData.address1}
            onChangeText={(value) => handleInputChange('address1', value)}
            leftIcon={<MapPin size={20} color="#6b7280" />}
          />

          <Input
            label="Address Line 2"
            placeholder="Enter address line 2"
            value={formData.address2}
            onChangeText={(value) => handleInputChange('address2', value)}
            leftIcon={<MapPin size={20} color="#6b7280" />}
          />

          <View style={styles.row}>
            <Input
              label="City"
              placeholder="City"
              value={formData.city}
              onChangeText={(value) => handleInputChange('city', value)}
              containerStyle={styles.halfWidth}
            />
            <Input
              label="State"
              placeholder="State"
              value={formData.state}
              onChangeText={(value) => handleInputChange('state', value)}
              containerStyle={styles.halfWidth}
            />
          </View>

          <View style={styles.row}>
            <Input
              label="Country"
              placeholder="Country"
              value={formData.country}
              onChangeText={(value) => handleInputChange('country', value)}
              containerStyle={styles.halfWidth}
            />
            <Input
              label="Postal Code"
              placeholder="Postal Code"
              value={formData.postalCode}
              onChangeText={(value) => handleInputChange('postalCode', value)}
              containerStyle={styles.halfWidth}
            />
          </View>

          <Button
            variant={isFormValid ? 'primary' : 'secondary'}
            size="large"
            onPress={handleSignup}
            disabled={!isFormValid}
            style={styles.signupButton}
          >
            Sign Up
          </Button>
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
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 24,
  },
  profilePicContainer: {
    alignItems: 'center',
    marginBottom: 32,
  },
  profilePic: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#f3f4f6',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  profilePicText: {
    fontSize: 14,
    color: '#6b7280',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 16,
    marginTop: 8,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  halfWidth: {
    flex: 1,
  },
  signupButton: {
    width: '100%',
    marginTop: 24,
  },
});