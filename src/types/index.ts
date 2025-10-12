export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  country: string;
  postalCode: string;
  balance: number;
  profilePicture?: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  vendorId: string;
  category: string;
  description?: string;
}

export interface Vendor {
  id: string;
  name: string;
  type: string;
  logo: string;
  rating: number;
  products: Product[];
  phone?: string;
  address?: string;
  totalOrders?: number;
  lastOrderDate?: string;
}

export interface Order {
  id: string;
  vendorName: string;
  vendorId: string;
  status: 'pending' | 'confirmed' | 'delivered' | 'cancelled' | 'inTransit';
  date: string;
  amount: number;
  items: OrderItem[];
  deliveryAddress?: string;
  paymentMethod?: string;
  deliveryStatus: 'pending' | 'out-for-delivery' | 'delivered' | 'failed';
  deliveryPerson?: string;
}

export interface OrderItem {
  productId: string;
  quantity: number;
  name: string;
  price: number;
}

export interface Subscription {
  id: string;
  productName: string;
  productId: string;
  quantity: number;
  frequency: 'daily' | 'weekly' | 'monthly';
  nextDelivery: string;
  startDate: string;
  endDate: string;
  vendorName: string;
  vendorId: string;
  price: number;
}

export interface CartItem {
  productId: string;
  quantity: number;
  name: string;
  price: number;
  vendorId: string;
}

export interface Transaction {
  id: string;
  date: string;
  amount: number;
  type: 'credit' | 'debit';
  description: string;
  status: 'completed' | 'pending' | 'failed';
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  date: string;
  read: boolean;
  type: 'order' | 'payment' | 'system' | 'promotion';
}

export interface Issue {
  id: string;
  orderId?: string;
  vendorId?: string;
  reason: string;
  description: string;
  status: 'open' | 'in_progress' | 'resolved';
  date: string;
  images?: string[];
}

export interface AppState {
  currentScreen: Screen;
  user: User | null;
  cart: CartItem[];
  selectedVendor: Vendor | null;
  searchQuery: string;
  selectedFilter: string;
  otp: string[];
  otpTimer: number;
  vendors: Vendor[];
  orders: Order[];
  subscriptions: Subscription[];
  transactions: Transaction[];
  notifications: Notification[];
  notificationCount: number;
  selectedOrder: Order | null;
  selectedSubscription: Subscription | null;
}

export type Screen = 
  | 'welcome'
  | 'login'
  | 'signup' 
  | 'otp'
  | 'dashboard'
  | 'search'
  | 'payments'
  | 'profile'
  | 'vendor-profile'
  | 'vendor-master'
  | 'order-details'
  | 'new-order'
  | 'new-subscription'
  | 'modify-order'
  | 'delivery-history'
  | 'notifications'
  | 'terms'
  | 'settings'
  | 'dispute'
  | 'invoice'
  | 'reports';

export interface NavigationProps {
  onNavigate: (screen: Screen, data?: any) => void;
  onGoBack: () => void;
}