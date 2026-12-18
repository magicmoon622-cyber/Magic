export type Language = 'en' | 'bn';

export type AppScreen =
  | 'splash'
  | 'onboarding'
  | 'auth-choice'
  | 'register'
  | 'login'
  | 'verify-otp'
  | 'set-address'
  | 'home'
  | 'search'
  | 'categories'
  | 'deals'
  | 'buy-again'
  | 'listing'
  | 'product-details'
  | 'cart'
  | 'confirm-address'
  | 'payment'
  | 'retry-payment'
  | 'order-confirmed'
  | 'track-order'
  | 'rate-review'
  | 'account'
  | 'edit-profile'
  | 'saved-addresses'
  | 'payment-methods'
  | 'order-history'
  | 'wishlist'
  | 'help-support'
  | 'settings';

export type CategoryId =
  | 'all'
  | 'audio'
  | 'watches'
  | 'footwear'
  | 'skincare'
  | 'home'
  | 'apparel';

export type SortOption =
  | 'featured'
  | 'price-asc'
  | 'price-desc'
  | 'rating'
  | 'discount';

export type OrderStatus =
  | 'placed'
  | 'packed'
  | 'transit'
  | 'out_for_delivery'
  | 'delivered'
  | 'cancelled';

export interface Product {
  id: string;
  title: string;
  titleBn: string;
  brand: string;
  category: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  categoryLabelBn: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  image?: string;
  svgVariant?: 'lamp' | 'overshirt' | 'tote' | 'tumbler' | 'hoodie' | 'pourover';
  variants: string[];
  description: string;
  descriptionBn: string;
  specs: { label: string; value: string }[];
  inStock: boolean;
  isDeal?: boolean;
  tag?: string;
}

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  phone: string;
  phoneVerified: boolean;
  language: Language;
  defaultAddressId?: string;
  defaultPaymentId?: string;
}

export interface SavedAddress {
  id: string;
  ownerId: string;
  label: 'Home' | 'Work' | 'Other';
  recipientName: string;
  phone: string;
  street: string;
  apartment?: string;
  city: string;
  postalCode?: string;
  isDefault: boolean;
}

export interface PaymentMethodItem {
  id: string;
  ownerId: string;
  type: 'card' | 'wallet' | 'cod';
  label: string;
  last4?: string;
  brand?: string;
  expiry?: string;
  isDefault: boolean;
}

export interface CartItem {
  id: string;
  productId: string;
  title: string;
  price: number;
  variant: string;
  quantity: number;
}

export interface OrderItemSnapshot {
  productId: string;
  title: string;
  price: number;
  variant: string;
  quantity: number;
}

export interface OrderRecord {
  id: string;
  userId: string;
  orderNumber: string;
  items: OrderItemSnapshot[];
  subtotal: number;
  discount: number;
  deliveryFee: number;
  total: number;
  couponCode?: string;
  addressSummary: string;
  paymentLabel: string;
  status: OrderStatus;
  rated: boolean;
  createdAtIso: string;
}

export interface ProductReview {
  id: string;
  userId: string;
  orderId: string;
  productId: string;
  authorName: string;
  rating: number;
  headline?: string;
  comment: string;
  createdAtIso: string;
}

export interface Coupon {
  code: string;
  label: string;
  labelBn: string;
  type: 'percent' | 'fixed' | 'shipping';
  value: number;
  minSubtotal: number;
}
