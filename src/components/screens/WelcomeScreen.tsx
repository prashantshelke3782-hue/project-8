import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Button } from '../ui/Button';
import { NavigationProps } from '../../types';

interface WelcomeScreenProps extends NavigationProps {}

const { width, height } = Dimensions.get('window');

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onNavigate }) => {
  return (
    <LinearGradient colors={['#2563eb', '#1d4ed8', '#1e40af']} style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.logo}>🚚</Text>
        <Text style={styles.title}>Welcome to Rozzo</Text>
        <Text style={styles.subtitle}>Your trusted delivery & subscription partner</Text>
        
        <View style={styles.buttonContainer}>
          <Button
            variant="primary"
            size="large"
            onPress={() => onNavigate('signup')}
            style={styles.primaryButton}
          >
            Get Started
          </Button>
          
          <Button
            variant="outline"
            size="large"
            onPress={() => onNavigate('login')}
            style={styles.secondaryButton}
            textStyle={styles.secondaryButtonText}
          >
            Login
          </Button>
        </View>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
    paddingHorizontal: 32,
    width: width,
  },
  logo: {
    fontSize: 80,
    marginBottom: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: 48,
    textAlign: 'center',
    lineHeight: 24,
  },
  buttonContainer: {
    width: '100%',
    gap: 16,
  },
  primaryButton: {
    backgroundColor: 'white',
  },
  secondaryButton: {
    borderColor: 'white',
    backgroundColor: 'transparent',
  },
  secondaryButtonText: {
    color: 'white',
  },
});