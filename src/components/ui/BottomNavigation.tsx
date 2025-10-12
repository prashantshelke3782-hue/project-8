import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { Home, Search, CreditCard, User } from 'lucide-react-native';
import { Screen } from '../../types';

interface BottomNavigationProps {
  activeScreen: Screen;
  onNavigate: (screen: Screen) => void;
}

const navItems: Array<{ key: Screen; label: string; icon: any }> = [
  { key: 'dashboard', label: 'Home', icon: Home },
  { key: 'search', label: 'Search', icon: Search },
  { key: 'payments', label: 'Payments', icon: CreditCard },
  { key: 'profile', label: 'Profile', icon: User },
];

export const BottomNavigation: React.FC<BottomNavigationProps> = ({
  activeScreen,
  onNavigate,
}) => {
  return (
    <View style={styles.container}>
      {navItems.map((item) => {
        const isActive = activeScreen === item.key;
        const IconComponent = item.icon;
        
        return (
          <TouchableOpacity
            key={item.key}
            style={styles.item}
            onPress={() => onNavigate(item.key)}
            activeOpacity={0.7}
          >
            <IconComponent 
              size={24} 
              color={isActive ? '#2563eb' : '#9ca3af'} 
            />
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: 'white',
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
    paddingTop: 8,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  item: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
  },
});