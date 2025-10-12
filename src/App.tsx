import React, { useState } from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';

// Import screens
import { WelcomeScreen } from './components/screens/WelcomeScreen';
import { LoginScreen } from './components/screens/LoginScreen';
import { SignUpScreen } from './components/screens/SignUpScreen';
import { OTPScreen } from './components/screens/OTPScreen';
import { DashboardScreen } from './components/screens/DashboardScreen';
import { SearchScreen } from './components/screens/SearchScreen';
import { VendorProfileScreen } from './components/screens/VendorProfileScreen';
import { VendorMasterScreen } from './components/screens/VendorMasterScreen';
import { OrderDetailsScreen } from './components/screens/OrderDetailsScreen';

// Import UI components
import { BottomNavigation } from './components/ui/BottomNavigation';

// Import types
import { Screen, AppState } from './types';
import { mockUser } from './data/mockData';

export default function App() {
  const [appState, setAppState] = useState<AppState>({
    currentScreen: 'welcome',
    user: null,
    cart: [],
    selectedVendor: null,
    searchQuery: '',
    selectedFilter: '',
    otp: ['', '', '', '', '', ''],
    otpTimer: 59,
    vendors: [],
    orders: [],
    subscriptions: [],
    transactions: [],
    notifications: [],
    notificationCount: 0,
    selectedOrder: null,
    selectedSubscription: null,
  });

  const [navigationStack, setNavigationStack] = useState<Array<{ screen: Screen; data?: any }>>([
    { screen: 'welcome' }
  ]);

  const navigate = (screen: Screen, data?: any) => {
    setNavigationStack(prev => [...prev, { screen, data }]);
    setAppState(prev => ({ ...prev, currentScreen: screen }));
  };

  const goBack = () => {
    if (navigationStack.length > 1) {
      const newStack = navigationStack.slice(0, -1);
      setNavigationStack(newStack);
      setAppState(prev => ({ 
        ...prev, 
        currentScreen: newStack[newStack.length - 1].screen 
      }));
    }
  };

  const navigationProps = { onNavigate: navigate, onGoBack: goBack };

  const renderScreen = () => {
    const currentData = navigationStack[navigationStack.length - 1]?.data;

    switch (appState.currentScreen) {
      case 'welcome':
        return <WelcomeScreen {...navigationProps} />;
      case 'login':
        return <LoginScreen {...navigationProps} />;
      case 'signup':
        return <SignUpScreen {...navigationProps} />;
      case 'otp':
        return <OTPScreen {...navigationProps} />;
      case 'dashboard':
        return <DashboardScreen {...navigationProps} />;
      case 'search':
        return <SearchScreen {...navigationProps} />;
      case 'vendor-profile':
        return <VendorProfileScreen {...navigationProps} vendor={currentData?.vendor} />;
      case 'vendor-master':
        return <VendorMasterScreen {...navigationProps} />;
      case 'order-details':
        return <OrderDetailsScreen {...navigationProps} orderId={currentData?.orderId} />;
      default:
        return <WelcomeScreen {...navigationProps} />;
    }
  };

  const showBottomNavigation = [
    'dashboard',
    'search',
    'payments',
    'profile'
  ].includes(appState.currentScreen);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      {renderScreen()}
      {showBottomNavigation && (
        <BottomNavigation 
          activeScreen={appState.currentScreen} 
          onNavigate={navigate} 
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
});