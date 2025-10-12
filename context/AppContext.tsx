import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Order, User, Product, Vendor, Subscription, CartItem, Notification } from '../src/types';

interface AppContextType {
  // User state
  user: User | null;
  setUser: (user: User | null) => void;
  
  // Navigation state
  currentScreen: string;
  setCurrentScreen: (screen: string) => void;
  
  // Cart state
  cart: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  cartTotal: number;
  
  // Vendor state
  selectedVendor: Vendor | null;
  setSelectedVendor: (vendor: Vendor | null) => void;
  vendors: Vendor[];
  
  // Search state
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedFilter: string;
  setSelectedFilter: (filter: string) => void;
  
  // OTP state
  otp: string[];
  setOtp: (otp: string[]) => void;
  otpTimer: number;
  setOtpTimer: (timer: number) => void;
  
  // Orders state
  orders: Order[];
  subscriptions: Subscription[];
  
  // Notification state
  notificationCount: number;
  setNotificationCount: (count: number) => void;
}

const mockVendors: Vendor[] = [
  {
    id: '1',
    name: 'Fresh Dairy Co.',
    type: 'Dairy',
    logo: '🥛',
    rating: 4.5,
    products: [
      { id: '1', name: 'Organic Milk', price: 45, image: '🥛', vendorId: '1', category: 'Dairy' },
      { id: '2', name: 'Greek Yogurt', price: 80, image: '🥛', vendorId: '1', category: 'Dairy' },
    ]
  },
  {
    id: '2',
    name: 'Green Vegetables',
    type: 'Vegetables',
    logo: '🥬',
    rating: 4.3,
    products: [
      { id: '3', name: 'Fresh Spinach', price: 25, image: '🥬', vendorId: '2', category: 'Vegetables' },
      { id: '4', name: 'Organic Tomatoes', price: 40, image: '🍅', vendorId: '2', category: 'Vegetables' },
    ]
  },
  {
    id: '3',
    name: 'AutoCare Services',
    type: 'Car Service',
    logo: '🚗',
    rating: 4.8,
    products: [
      { id: '5', name: 'Car Wash', price: 300, image: '🚗', vendorId: '3', category: 'Car Service' },
      { id: '6', name: 'Oil Change', price: 800, image: '🛢️', vendorId: '3', category: 'Car Service' },
    ]
  },
];

const todayIso = new Date().toISOString().slice(0, 10);
const mockOrders: Order[] = [
  // Today's deliveries
  {
    id: 'ORD001',
    vendorName: 'Fresh Dairy Co.',
    vendorId: '1',
    status: 'delivered',
    date: todayIso,
    amount: 7.98,
    items: [{ productId: '1', quantity: 2, name: 'Fresh Milk', price: 3.99 }],
    deliveryStatus: 'delivered',
    deliveryPerson: 'Rajesh Kumar',
  },
  {
    id: 'ORD002',
    vendorName: 'Green Vegetables',
    vendorId: '2',
    status: 'inTransit',
    date: todayIso,
    amount: 2.99,
    items: [{ productId: '4', quantity: 1, name: 'Organic Carrots', price: 2.99 }],
    deliveryStatus: 'out-for-delivery',
    deliveryPerson: 'Priya Sharma',
  },
  // Upcoming orders
  {
    id: 'ORD003',
    vendorName: 'Fresh Dairy Co.',
    vendorId: '1',
    status: 'confirmed',
    date: new Date(Date.now() + 24*60*60*1000).toISOString(),
    amount: 3.99,
    items: [{ productId: '1', quantity: 1, name: 'Organic Milk', price: 3.99 }],
    deliveryStatus: 'pending',
  },
  {
    id: 'ORD004',
    vendorName: 'Green Vegetables',
    vendorId: '2',
    status: 'pending',
    date: new Date(Date.now() + 2*24*60*60*1000).toISOString(),
    amount: 4.5,
    items: [{ productId: '3', quantity: 1, name: 'Fresh Spinach', price: 4.5 }],
    deliveryStatus: 'pending',
  },
];

const mockSubscriptions: Subscription[] = [
  {
    id: 'SUB001',
    productName: 'Fresh Milk',
    productId: '1',
    quantity: 2,
    frequency: 'daily',
    nextDelivery: '2024-01-18',
    startDate: '2024-01-01',
    endDate: '2024-12-31',
    vendorName: 'Fresh Dairy Co.',
    vendorId: '1',
    price: 3.99,
  },
  {
    id: 'SUB002',
    productName: 'Organic Carrots',
    productId: '4',
    quantity: 1,
    frequency: 'weekly',
    nextDelivery: '2024-01-22',
    startDate: '2024-01-01',
    endDate: '2024-12-31',
    vendorName: 'Green Vegetables',
    vendorId: '2',
    price: 2.99,
  },
];

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>({
    id: 'USR001',
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+1 555-123-4567',
    address: '123 Main St',
    city: 'Anytown',
    state: 'Anystate',
    country: 'Anycountry',
    postalCode: '12345',
    balance: 250.5,
    profilePicture: undefined,
  });
  const [currentScreen, setCurrentScreen] = useState('welcome');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedVendor, setSelectedVendor] = useState<Vendor | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('');
  const [otp, setOtp] = useState<string[]>(['', '', '', '', '', '']);
  const [otpTimer, setOtpTimer] = useState(59);
  const [notificationCount, setNotificationCount] = useState(2);
  const [vendors] = useState<Vendor[]>(mockVendors);
  const [orders] = useState<Order[]>(mockOrders);
  const [subscriptions] = useState<Subscription[]>(mockSubscriptions);

  const addToCart = (item: CartItem) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(cartItem => cartItem.productId === item.productId);
      if (existingItem) {
        return prevCart.map(cartItem =>
          cartItem.productId === item.productId
            ? { ...cartItem, quantity: cartItem.quantity + item.quantity }
            : cartItem
        );
      }
      return [...prevCart, item];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prevCart => prevCart.filter(item => item.productId !== productId));
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    setCart(prevCart =>
      prevCart.map(item =>
        item.productId === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);

  const value: AppContextType = {
    user,
    setUser,
    currentScreen,
    setCurrentScreen,
    cart,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    cartTotal,
    selectedVendor,
    setSelectedVendor,
    vendors,
    searchQuery,
    setSearchQuery,
    selectedFilter,
    setSelectedFilter,
    otp,
    setOtp,
    otpTimer,
    setOtpTimer,
    orders,
    subscriptions,
    notificationCount,
    setNotificationCount,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = (): AppContextType => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};