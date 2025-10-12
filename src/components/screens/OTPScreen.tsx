import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { OTPInput } from '../ui/OTPInput';
import { Button } from '../ui/Button';
import { NavigationProps } from '../../types';

interface OTPScreenProps extends NavigationProps {}

export const OTPScreen: React.FC<OTPScreenProps> = ({ onNavigate, onGoBack }) => {
  const [otp, setOtp] = useState<string[]>(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(59);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer(prev => prev > 0 ? prev - 1 : 0);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleVerify = () => {
    const otpString = otp.join('');
    if (otpString.length === 6) {
      onNavigate('dashboard');
    }
  };

  const handleResend = () => {
    setTimer(59);
    setOtp(['', '', '', '', '', '']);
  };

  const isOTPComplete = otp.every(digit => digit !== '');
  const minutes = Math.floor(timer / 60);
  const seconds = timer % 60;

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.logo}>🚚</Text>
        <Text style={styles.title}>Verify Your Number</Text>
        <Text style={styles.subtitle}>
          Enter the 6-digit code sent to your mobile number
        </Text>

        <OTPInput
          length={6}
          value={otp}
          onChange={setOtp}
          onComplete={handleVerify}
        />

        <Text style={styles.timer}>
          Resend code in {minutes}:{seconds.toString().padStart(2, '0')}
        </Text>

        <Button
          variant={isOTPComplete ? 'primary' : 'secondary'}
          size="large"
          onPress={handleVerify}
          disabled={!isOTPComplete}
          style={styles.verifyButton}
        >
          Verify
        </Button>

        <View style={styles.linkContainer}>
          <TouchableOpacity 
            onPress={handleResend}
            disabled={timer > 0}
          >
            <Text style={[styles.linkText, timer === 0 && styles.linkTextActive]}>
              Resend Code
            </Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={onGoBack}>
            <Text style={styles.linkText}>Change Number</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
    justifyContent: 'center',
  },
  content: {
    paddingHorizontal: 24,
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
    lineHeight: 24,
  },
  timer: {
    fontSize: 14,
    color: '#6b7280',
    marginVertical: 32,
  },
  verifyButton: {
    width: '100%',
    marginBottom: 32,
  },
  linkContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: 16,
  },
  linkText: {
    fontSize: 16,
    color: '#9ca3af',
  },
  linkTextActive: {
    color: '#2563eb',
    fontWeight: '600',
  },
});