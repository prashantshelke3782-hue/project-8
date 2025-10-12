import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useAppContext } from '@/context/AppContext';

export default function OTPScreen() {
  const router = useRouter();
  const { otp, setOtp, otpTimer, setOtpTimer, setUser } = useAppContext();
  const [focusIndex, setFocusIndex] = useState(0);
  const inputRefs = useRef<(TextInput | null)[]>([]);

  useEffect(() => {
    const timer = setInterval(() => {
      setOtpTimer(prev => prev > 0 ? prev - 1 : 0);
    }, 1000);

    return () => clearInterval(timer);
  }, [setOtpTimer]);

  const handleOTPChange = (value: string, index: number) => {
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
      setFocusIndex(index + 1);
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
      setFocusIndex(index - 1);
    }
  };

  const handleVerify = () => {
    const otpString = otp.join('');
    if (otpString.length === 6) {
      // Mock successful verification
      setUser({
        id: '1',
        name: 'John Doe',
        email: 'john@example.com',
        phone: '+1234567890',
        address: '123 Main St, City',
        balance: 2500,
      });
      router.replace('/(tabs)');
    }
  };

  const handleResend = () => {
    setOtpTimer(59);
    setOtp(['', '', '', '', '', '']);
    inputRefs.current[0]?.focus();
    setFocusIndex(0);
  };

  const isOTPComplete = otp.every(digit => digit !== '');
  const minutes = Math.floor(otpTimer / 60);
  const seconds = otpTimer % 60;

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.logo}>🚚</Text>
        <Text style={styles.title}>Verify Your Number</Text>
        <Text style={styles.subtitle}>
          Enter the 6-digit code sent to your mobile number
        </Text>

        <View style={styles.otpContainer}>
          {otp.map((digit, index) => (
            <View key={index} style={styles.otpInputWrapper}>
              <TextInput
                ref={ref => inputRefs.current[index] = ref}
                style={[
                  styles.otpInput,
                  focusIndex === index && styles.otpInputFocused,
                  digit && styles.otpInputFilled
                ]}
                value={digit}
                onChangeText={(value) => handleOTPChange(value, index)}
                onKeyPress={(e) => handleKeyPress(e, index)}
                onFocus={() => setFocusIndex(index)}
                keyboardType="numeric"
                maxLength={1}
                textAlign="center"
                selectTextOnFocus
              />
            </View>
          ))}
        </View>

        <Text style={styles.timer}>
          Resend code in {minutes}:{seconds.toString().padStart(2, '0')}
        </Text>

        <TouchableOpacity
          style={[styles.verifyButton, isOTPComplete && styles.verifyButtonActive]}
          onPress={handleVerify}
          disabled={!isOTPComplete}
        >
          <Text style={[styles.verifyButtonText, isOTPComplete && styles.verifyButtonTextActive]}>
            Verify
          </Text>
        </TouchableOpacity>

        <View style={styles.linkContainer}>
          <TouchableOpacity 
            onPress={handleResend}
            disabled={otpTimer > 0}
          >
            <Text style={[styles.linkText, otpTimer === 0 && styles.linkTextActive]}>
              Resend Code
            </Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => router.back()}>
            <Text style={styles.linkText}>Change Number</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    paddingHorizontal: 24,
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  logo: {
    fontSize: 60,
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontFamily: 'Roboto-Bold',
    color: '#111827',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#6b7280',
    fontFamily: 'Roboto-Regular',
    marginBottom: 48,
    textAlign: 'center',
    lineHeight: 24,
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
    marginBottom: 24,
    width: '100%',
    paddingHorizontal: 20,
  },
  otpInputWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  otpInput: {
    width: 50,
    height: 60,
    borderWidth: 2,
    borderColor: '#e5e7eb',
    borderRadius: 12,
    fontSize: 24,
    fontFamily: 'Roboto-Medium',
    color: '#111827',
    backgroundColor: 'white',
    textAlign: 'center',
    lineHeight: 24,
    paddingVertical: 0,
    paddingHorizontal: 0,
    margin: 0,
  },
  otpInputFocused: {
    borderColor: '#2563eb',
  },
  otpInputFilled: {
    borderColor: '#16a34a',
    backgroundColor: '#f0fdf4',
  },
  timer: {
    fontSize: 14,
    color: '#6b7280',
    fontFamily: 'Roboto-Regular',
    marginBottom: 32,
  },
  verifyButton: {
    width: '100%',
    backgroundColor: '#e5e7eb',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 32,
  },
  verifyButtonActive: {
    backgroundColor: '#2563eb',
  },
  verifyButtonText: {
    fontSize: 16,
    fontFamily: 'Roboto-Medium',
    color: '#9ca3af',
  },
  verifyButtonTextActive: {
    color: 'white',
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
    fontFamily: 'Roboto-Regular',
  },
  linkTextActive: {
    color: '#2563eb',
    fontFamily: 'Roboto-Medium',
  },
});