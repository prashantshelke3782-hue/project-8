import { User, Vendor, Order, Subscription, Transaction, Notification, Product } from '../types';

export const mockUser: User = {
  id: '1',
  name: 'John Doe',
  email: 'john.doe@example.com',
  phone: '+1234567890',
  address: '123 Main Street',
  city: 'New York',
  state: 'NY',
  country: 'USA',
  postalCode: '10001',
  balance: 2500,
  profilePicture: undefined,
};

export const mockProducts: Product[] = [
  { id: '1', name: 'Organic Milk', price: 45, image: '🥛', vendorId: '1', category: 'Dairy' },
  { id: '2', name: 'Greek Yogurt', price: 80, image: '🥛', vendorId: '1', category: 'Dairy' },
  { id: '3', name: 'Fresh Spinach', price: 25, image: '🥬', vendorId: '2', category: 'Vegetables' },
  { id: '4', name: 'Organic Tomatoes', price: 40, image: '🍅', vendorId: '2', category: 'Vegetables' },
  { id: '5', name: 'Car Wash', price: 300, image: '🚗', vendorId: '3', category: 'Car Service' },
  { id: '6', name: 'Oil Change', price: 800, image: '🛢️', vendorId: '3', category: 'Car Service' },
  { id: '7', name: 'Cheese', price: 120, image: '🧀', vendorId: '1', category: 'Dairy' },
  { id: '8', name: 'Fresh Carrots', price: 30, image: '🥕', vendorId: '2', category: 'Vegetables' },
];

export const mockVendors: Vendor[] = [
  {
    id: '1',
    name: 'Fresh Dairy Co.',
    type: 'Dairy',
    logo: '🥛',
    rating: 4.5,
    phone: '+1234567890',
    address: '456 Dairy Lane',
    totalOrders: 25,
    totalSpent: 1250,
    lastOrderDate: '2024-01-15',
    products: mockProducts.filter(p => p.vendorId === '1')
  },
  {
    id: '2',
    name: 'Green Vegetables',
    type: 'Vegetables',
    logo: '🥬',
    rating: 4.3,
    phone: '+1234567891',
    address: '789 Garden Street',
    totalOrders: 18,
    totalSpent: 890,
    lastOrderDate: '2024-01-14',
    products: mockProducts.filter(p => p.vendorId === '2')
  },
  {
    id: '3',
    name: 'AutoCare Services',
    type: 'Car Service',
    logo: '🚗',
    rating: 4.8,
    phone: '+1234567892',
    address: '321 Auto Avenue',
    totalOrders: 8,
    totalSpent: 2400,
    lastOrderDate: '2024-01-13',
    products: mockProducts.filter(p => p.vendorId === '3')
  },
  {
    id: '4',
    name: 'Quick Snacks',
    type: 'Snacks',
    logo: '🍿',
    rating: 4.1,
    phone: '+1234567893',
    address: '654 Snack Street',
    totalOrders: 12,
    totalSpent: 460,
    lastOrderDate: '2024-01-12',
    products: []
  },
];

export const mockOrders: Order[] = [
  {
    id: 'ORD001',
    vendorName: 'Fresh Dairy Co.',
    vendorId: '1',
    productName: 'Organic Milk',
    status: 'delivered',
    date: '2024-01-15',
    amount: 90,
    items: [
      { productId: '1', quantity: 2, name: 'Organic Milk', price: 45 }
    ],
    deliveryAddress: '123 Main Street',
    paymentMethod: 'Wallet'
  },
  {
    id: 'ORD002',
    vendorName: 'Green Vegetables',
    vendorId: '2',
    productName: 'Fresh Spinach',
    status: 'pending',
    date: '2024-01-16',
    amount: 50,
    items: [
      { productId: '3', quantity: 2, name: 'Fresh Spinach', price: 25 }
    ],
    deliveryAddress: '123 Main Street',
    paymentMethod: 'Wallet'
  },
  {
    id: 'ORD003',
    vendorName: 'AutoCare Services',
    vendorId: '3',
    productName: 'Car Wash',
    status: 'confirmed',
    date: '2024-01-17',
    amount: 300,
    items: [
      { productId: '5', quantity: 1, name: 'Car Wash', price: 300 }
    ],
    deliveryAddress: '123 Main Street',
    paymentMethod: 'Wallet'
  },
  {
    id: 'ORD004',
    vendorName: 'Fresh Dairy Co.',
    vendorId: '1',
    productName: 'Greek Yogurt',
    status: 'delivered',
    date: '2024-01-10',
    amount: 160,
    items: [
      { productId: '2', quantity: 2, name: 'Greek Yogurt', price: 80 }
    ],
    deliveryAddress: '123 Main Street',
    paymentMethod: 'Wallet'
  },
];

export const mockSubscriptions: Subscription[] = [
  {
    id: 'SUB001',
    productName: 'Organic Milk',
    productId: '1',
    quantity: 2,
    frequency: 'daily',
    nextDelivery: '2024-01-17',
    startDate: '2024-01-01',
    endDate: '2024-12-31',
    vendorName: 'Fresh Dairy Co.',
    vendorId: '1',
    price: 45
  },
  {
    id: 'SUB002',
    productName: 'Fresh Spinach',
    productId: '3',
    quantity: 1,
    frequency: 'weekly',
    nextDelivery: '2024-01-20',
    startDate: '2024-01-01',
    endDate: '2024-06-30',
    vendorName: 'Green Vegetables',
    vendorId: '2',
    price: 25
  },
];

export const mockTransactions: Transaction[] = [
  {
    id: 'TXN001',
    date: '2024-01-16',
    amount: 300,
    type: 'debit',
    description: 'AutoCare Services - Car Wash',
    status: 'completed'
  },
  {
    id: 'TXN002',
    date: '2024-01-15',
    amount: 90,
    type: 'debit',
    description: 'Fresh Dairy Co. - Organic Milk',
    status: 'completed'
  },
  {
    id: 'TXN003',
    date: '2024-01-14',
    amount: 1000,
    type: 'credit',
    description: 'Wallet Top-up',
    status: 'completed'
  },
  {
    id: 'TXN004',
    date: '2024-01-13',
    amount: 50,
    type: 'debit',
    description: 'Green Vegetables - Fresh Spinach',
    status: 'completed'
  },
  {
    id: 'TXN005',
    date: '2024-01-12',
    amount: 500,
    type: 'credit',
    description: 'Refund - Cancelled Order',
    status: 'completed'
  },
];

export const mockNotifications: Notification[] = [
  {
    id: 'NOT001',
    title: 'Order Delivered',
    message: 'Your order from Fresh Dairy Co. has been delivered successfully.',
    date: '2024-01-16T10:30:00Z',
    read: false,
    type: 'order'
  },
  {
    id: 'NOT002',
    title: 'Payment Successful',
    message: 'Payment of ₹300 for Car Wash has been processed.',
    date: '2024-01-16T09:15:00Z',
    read: false,
    type: 'payment'
  },
  {
    id: 'NOT003',
    title: 'New Vendor Available',
    message: 'Quick Snacks is now available in your area.',
    date: '2024-01-15T14:20:00Z',
    read: true,
    type: 'system'
  },
  {
    id: 'NOT004',
    title: 'Special Offer',
    message: '20% off on all dairy products this weekend!',
    date: '2024-01-15T08:00:00Z',
    read: false,
    type: 'promotion'
  },
];

export const commonIssueReasons = [
  'Late Delivery',
  'Wrong Item Delivered',
  'Damaged Product',
  'Poor Quality',
  'Billing Issue',
  'Vendor Unavailable',
  'App Technical Issue',
  'Other'
];

export const reportFilters = [
  { label: 'Last 7 days', value: '7d' },
  { label: 'Last 30 days', value: '30d' },
  { label: 'Last 3 months', value: '3m' },
  { label: 'This Year', value: '1y' },
];