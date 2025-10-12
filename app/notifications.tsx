import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { ChevronLeft } from 'lucide-react-native';

interface Notification {
  id: string;
  message: string;
  createdAt: string;
  read: boolean;
}

const mockNotifications: Notification[] = [
  {
    id: '1',
    message: 'Your order #1234 has been delivered successfully.',
    createdAt: '2025-09-27T10:00:00Z',
    read: false,
  },
  {
    id: '2',
    message: 'New payment received for invoice #5678.',
    createdAt: '2025-09-26T15:30:00Z',
    read: false,
  },
  {
    id: '3',
    message: 'Reminder: Your subscription is due for renewal tomorrow.',
    createdAt: '2025-09-25T08:00:00Z',
    read: true,
  },
  {
    id: '4',
    message: 'Your dispute for order #9101 has been resolved.',
    createdAt: '2025-09-24T12:45:00Z',
    read: true,
  },
  {
    id: '5',
    message: 'Welcome to Bolt! Get started by placing your first order.',
    createdAt: '2025-09-23T09:00:00Z',
    read: false,
  },
];

export default function NotificationsScreen() {
  const router = useRouter();
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);

  const markAsRead = (id: string) => {
    setNotifications(prevNotifications =>
      prevNotifications.map(notif =>
        notif.id === id ? { ...notif, read: true } : notif
      )
    );
  };

  return (
    <View style={styles.container}>
      <Stack.Screen
        options={{
          headerShown: true,
          title: 'Notifications',
          headerTitleStyle: {
            fontFamily: 'Roboto-Bold',
            fontSize: 20,
            color: '#000',
          },
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()} style={{ marginLeft: 10 }}>
              <ChevronLeft size={24} color="#000" />
            </TouchableOpacity>
          ),
        }}
      />
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {notifications.length === 0 ? (
          <Text style={styles.noNotificationsText}>No new notifications.</Text>
        ) : (
          notifications.map((notification) => (
            <TouchableOpacity 
              key={notification.id} 
              style={styles.notificationCard}
              onPress={() => markAsRead(notification.id)}
            >
              <View style={styles.notificationContent}>
                <Text style={styles.notificationMessage}>{notification.message}</Text>
                <Text style={styles.notificationTimestamp}>
                  {new Date(notification.createdAt).toLocaleString()}
                </Text>
              </View>
              {!notification.read && <View style={styles.unreadIndicator} />}
            </TouchableOpacity>
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  scrollView: {
    flex: 1,
    padding: 15,
  },
  noNotificationsText: {
    textAlign: 'center',
    marginTop: 50,
    fontSize: 16,
    color: '#6b7280',
    fontFamily: 'Roboto-Regular',
  },
  notificationCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  notificationContent: {
    flex: 1,
    marginRight: 10,
  },
  notificationMessage: {
    fontSize: 15,
    fontFamily: 'Roboto-Regular',
    color: '#333',
    marginBottom: 5,
  },
  notificationTimestamp: {
    fontSize: 12,
    fontFamily: 'Roboto-Light',
    color: '#6b7280',
  },
  unreadIndicator: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#2563eb',
  },
});
