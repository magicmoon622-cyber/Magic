/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { StoreProvider, useStore } from './context/StoreContext';
import {
  AccountScreen,
  EditProfileScreen,
  HelpSupportScreen,
  OrderHistoryScreen,
  PaymentMethodsScreen,
  SavedAddressesScreen,
  SettingsScreen,
  WishlistScreen,
} from './screens/AccountScreens';
import {
  CartScreen,
  ConfirmAddressScreen,
  OrderConfirmedScreen,
  PaymentScreen,
  RateReviewScreen,
  RetryPaymentScreen,
  TrackOrderScreen,
} from './screens/CheckoutScreens';
import {
  AuthChoiceScreen,
  LoginScreen,
  OnboardingScreen,
  RegisterScreen,
  SetAddressScreen,
  SplashScreen,
  VerifyOtpScreen,
} from './screens/OnboardingFlow';
import {
  BuyAgainScreen,
  CategoriesScreen,
  DealsScreen,
  HomeScreen,
  ProductDetailsScreen,
  ProductListingScreen,
  SearchScreen,
} from './screens/StorefrontScreens';

const ScreenRouter: React.FC = () => {
  const { screen } = useStore();

  switch (screen) {
    case 'splash':
      return <SplashScreen />;
    case 'onboarding':
      return <OnboardingScreen />;
    case 'auth-choice':
      return <AuthChoiceScreen />;
    case 'register':
      return <RegisterScreen />;
    case 'login':
      return <LoginScreen />;
    case 'verify-otp':
      return <VerifyOtpScreen />;
    case 'set-address':
      return <SetAddressScreen />;
    case 'home':
      return <HomeScreen />;
    case 'search':
      return <SearchScreen />;
    case 'categories':
      return <CategoriesScreen />;
    case 'deals':
      return <DealsScreen />;
    case 'buy-again':
      return <BuyAgainScreen />;
    case 'listing':
      return <ProductListingScreen />;
    case 'product-details':
      return <ProductDetailsScreen />;
    case 'cart':
      return <CartScreen />;
    case 'confirm-address':
      return <ConfirmAddressScreen />;
    case 'payment':
      return <PaymentScreen />;
    case 'retry-payment':
      return <RetryPaymentScreen />;
    case 'order-confirmed':
      return <OrderConfirmedScreen />;
    case 'track-order':
      return <TrackOrderScreen />;
    case 'rate-review':
      return <RateReviewScreen />;
    case 'account':
      return <AccountScreen />;
    case 'edit-profile':
      return <EditProfileScreen />;
    case 'saved-addresses':
      return <SavedAddressesScreen />;
    case 'payment-methods':
      return <PaymentMethodsScreen />;
    case 'order-history':
      return <OrderHistoryScreen />;
    case 'wishlist':
      return <WishlistScreen />;
    case 'help-support':
      return <HelpSupportScreen />;
    case 'settings':
      return <SettingsScreen />;
    default:
      return <HomeScreen />;
  }
};

export default function App() {
  return (
    <ErrorBoundary>
      <StoreProvider>
        <ScreenRouter />
      </StoreProvider>
    </ErrorBoundary>
  );
}
