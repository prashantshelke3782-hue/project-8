import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert, TouchableOpacity } from 'react-native';
import { Phone } from 'lucide-react-native';
import { Header } from '../ui/Header';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { NavigationProps } from '../../types';

interface LoginScreenProps extends NavigationProps {}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onNavigate, onGoBack }) => {
  const [phone, setPhone] = useState('');

  const handleSendOTP = () => {
    if (phone.length < 10) {
      Alert.alert('Error', 'Please enter a valid mobile number');
      return;
    }
    onNavigate('otp');
  };

  return (
    <View style={styles.container}>
      <Header title="" showBack onBack={onGoBack} />
      
      <View style={styles.content}>
        <Text style={styles.logo}>🚚</Text>
        <Text style={styles.title}>Log In to Your Account</Text>
        <Text style={styles.subtitle}>Enter your mobile number to continue</Text>

        <Input
          placeholder="Mobile number"
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
          maxLength={10}
          leftIcon={<Phone size={20} color="#6b7280" />}
        />

        <Button
          variant={phone.length >= 10 ? 'primary' : 'secondary'}
          size="large"
          onPress={handleSendOTP}
          disabled={phone.length < 10}
          style={styles.sendButton}
        >
          Send OTP
        </Button>

        <TouchableOpacity onPress={() => onNavigate('signup')}>
          <Text style={styles.linkText}>
            Don't have an account? <Text style={styles.linkTextBold}>Sign Up</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    fontSize: 60,
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#6b7280',
    marginBottom: 48,
    textAlign: 'center',
  },
  sendButton: {
    width: '100%',
    marginBottom: 24,
  },
  linkText: {
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center',
  },
  linkTextBold: {
    color: '#2563eb',
    fontWeight: '600',
  },
});