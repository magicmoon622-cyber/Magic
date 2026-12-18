import React, { useState } from 'react';
import {
  AlertCircle,
  Banknote,
  Check,
  CheckCircle2,
  CreditCard,
  LocateFixed,
  MapPin,
  Minus,
  PackageCheck,
  Plus,
  RefreshCw,
  ShoppingBag,
  Smartphone,
  Star,
  Tag,
  Trash2,
  Truck,
} from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { ProductVisual } from '../components/ProductVisual';
import { useStore } from '../context/StoreContext';
import { COUPONS, PRODUCTS } from '../data/catalog';
import { t } from '../data/translations';
import { OrderStatus } from '../types';

export const CartScreen: React.FC = () => {
  const {
    cart,
    updateCartQty,
    removeCartItem,
    appliedCouponCode,
    applyCoupon,
    removeCoupon,
    cartSubtotal,
    cartDiscount,
    cartDeliveryFee,
    cartTotal,
    navigate,
    language,
  } = useStore();

  const [couponInput, setCouponInput] = useState('');
  const [couponFeedback, setCouponFeedback] = useState<{ ok: boolean; message: string } | null>(null);

  const handleApplyCoupon = (codeToApply: string) => {
    const res = applyCoupon(codeToApply);
    setCouponFeedback(res);
    if (res.ok) setCouponInput('');
  };

  return (
    <AppShell title={t(language, 'cart')} showBack>
      {cart.length === 0 ? (
        <div className="max-w-md mx-auto py-16 text-center space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-[#EFECE6] dark:bg-[#1F1E1B] mx-auto flex items-center justify-center text-[#6A655D]">
            <ShoppingBag className="w-6 h-6" />
          </div>
          <h1 className="font-display text-2xl font-semibold">Your cart is empty</h1>
          <p className="text-sm text-[#5E5951] dark:text-[#A39E93]">
            Add curated essentials from the catalog or reorder past favorites.
          </p>
          <div className="flex justify-center gap-3 pt-2">
            <button
              onClick={() => navigate('listing')}
              className="h-11 px-5 rounded-xl bg-[#171614] dark:bg-[#F5F2EC] text-white dark:text-[#171614] text-sm font-semibold cursor-pointer"
            >
              Browse Products
            </button>
            <button
              onClick={() => navigate('buy-again')}
              className="h-11 px-4 rounded-xl border border-[#E6E0D6] dark:border-[#2E2C28] text-sm font-medium cursor-pointer"
            >
              {t(language, 'buyAgain')}
            </button>
          </div>
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-6 lg:gap-8 items-start">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-3">
            <h1 className="font-display text-2xl font-semibold mb-4">
              {t(language, 'cart')} ({cart.reduce((s, i) => s + i.quantity, 0)})
            </h1>
            {cart.map((item) => {
              const prod = PRODUCTS.find((p) => p.id === item.productId) || PRODUCTS[0];
              return (
                <div
                  key={item.id}
                  className="p-4 rounded-2xl bg-white dark:bg-[#1B1A18] border border-[#E6E0D6] dark:border-[#2E2C28] flex items-center gap-4"
                >
                  <div className="w-20 h-16 rounded-xl overflow-hidden shrink-0">
                    <ProductVisual product={prod} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h2 className="text-sm font-semibold truncate">{item.title}</h2>
                    <div className="text-xs text-[#6A655D] dark:text-[#A39E93] mt-0.5">{item.variant}</div>
                    <div className="font-mono text-sm font-semibold mt-1 tabular-nums">
                      ${item.price * item.quantity}
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <button
                      onClick={() => removeCartItem(item.id)}
                      className="text-[#8C867C] hover:text-red-600 p-1 cursor-pointer"
                      aria-label={`Remove ${item.title}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                    <div className="flex items-center gap-1.5 rounded-xl border border-[#E6E0D6] dark:border-[#2E2C28] px-1.5 h-9">
                      <button
                        onClick={() => updateCartQty(item.id, -1)}
                        className="w-7 h-7 flex items-center justify-center cursor-pointer"
                        aria-label="Decrease"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-5 text-center text-xs font-mono font-semibold tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateCartQty(item.id, 1)}
                        className="w-7 h-7 flex items-center justify-center cursor-pointer"
                        aria-label="Increase"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Apply Coupon + Summary */}
          <div className="space-y-4">
            <div className="p-5 rounded-2xl bg-white dark:bg-[#1B1A18] border border-[#E6E0D6] dark:border-[#2E2C28] space-y-4">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <Tag className="w-4 h-4 text-[#1D4ED8] dark:text-[#60A5FA]" />
                <span>{t(language, 'applyCoupon')}</span>
              </div>

              {appliedCouponCode ? (
                <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 flex items-center justify-between">
                  <div>
                    <div className="font-mono text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                      {appliedCouponCode} applied
                    </div>
                    <div className="text-[11px] text-emerald-700 dark:text-emerald-400">Discount active</div>
                  </div>
                  <button
                    onClick={() => {
                      removeCoupon();
                      setCouponFeedback(null);
                    }}
                    className="text-xs font-semibold text-emerald-800 dark:text-emerald-300 underline cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <div className="space-y-2.5">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      placeholder="Enter code (e.g. WELCOME15)"
                      className="flex-1 h-10 px-3 rounded-xl bg-[#FBF9F6] dark:bg-[#111110] border border-[#E6E0D6] dark:border-[#2E2C28] text-xs font-mono uppercase focus:outline-none focus:border-[#1D4ED8]"
                    />
                    <button
                      onClick={() => handleApplyCoupon(couponInput)}
                      className="h-10 px-4 rounded-xl bg-[#171614] dark:bg-[#F5F2EC] text-white dark:text-[#171614] text-xs font-semibold cursor-pointer"
                    >
                      Apply
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {COUPONS.map((c) => (
                      <button
                        key={c.code}
                        onClick={() => handleApplyCoupon(c.code)}
                        className="px-2.5 py-1 rounded-lg bg-[#EFECE6] dark:bg-[#262420] text-[11px] font-mono font-medium hover:text-[#1D4ED8] cursor-pointer"
                      >
                        {c.code}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {couponFeedback && !appliedCouponCode && (
                <p className={`text-xs ${couponFeedback.ok ? 'text-emerald-600' : 'text-red-600 dark:text-red-400'}`}>
                  {couponFeedback.message}
                </p>
              )}

              <div className="border-t border-[#E6E0D6] dark:border-[#2E2C28] pt-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#5E5951] dark:text-[#A39E93]">{t(language, 'subtotal')}</span>
                  <span className="font-mono tabular-nums">${cartSubtotal}</span>
                </div>
                {cartDiscount > 0 && (
                  <div className="flex justify-between text-emerald-700 dark:text-emerald-400">
                    <span>{t(language, 'discount')}</span>
                    <span className="font-mono tabular-nums">-${cartDiscount}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-[#5E5951] dark:text-[#A39E93]">{t(language, 'deliveryFee')}</span>
                  <span className="font-mono tabular-nums">
                    {cartDeliveryFee === 0 ? t(language, 'free') : `$${cartDeliveryFee}`}
                  </span>
                </div>
                <div className="flex justify-between pt-2 border-t border-[#E6E0D6] dark:border-[#2E2C28] text-base font-semibold">
                  <span>{t(language, 'total')}</span>
                  <span className="font-mono tabular-nums">${cartTotal}</span>
                </div>
              </div>

              <button
                onClick={() => navigate('confirm-address')}
                className="w-full h-12 rounded-xl bg-[#171614] dark:bg-[#F5F2EC] text-white dark:text-[#171614] text-sm font-semibold cursor-pointer"
              >
                {t(language, 'confirmAddress')}
              </button>
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
};

export const ConfirmAddressScreen: React.FC = () => {
  const {
    addresses,
    selectedAddressId,
    setSelectedAddressId,
    saveAddress,
    profile,
    navigate,
    cartTotal,
    language,
  } = useStore();

  const [addingNew, setAddingNew] = useState(addresses.length === 0);
  const [label, setLabel] = useState<'Home' | 'Work' | 'Other'>('Home');
  const [recipientName, setRecipientName] = useState(profile?.displayName || '');
  const [phone, setPhone] = useState(profile?.phone || '+880 1711 234567');
  const [street, setStreet] = useState('');
  const [apartment, setApartment] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleUseGPS = () => {
    const apply = (lat?: number, lng?: number) => {
      setStreet(lat ? `House 14, Road 9 (${lat.toFixed(3)}, ${lng?.toFixed(3)})` : 'House 14, Road 9, Gulshan 1');
      setCity('Dhaka');
      setPostalCode('1212');
    };
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (p) => apply(p.coords.latitude, p.coords.longitude),
        () => apply(),
        { timeout: 3000 }
      );
    } else {
      apply();
    }
  };

  const handleCreateAddress = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!recipientName.trim() || !street.trim() || !city.trim() || !phone.trim()) {
      setErrorMsg('Please fill out recipient name, phone, street, and city.');
      return;
    }
    await saveAddress({
      label,
      recipientName: recipientName.trim(),
      phone: phone.trim(),
      street: street.trim(),
      apartment: apartment.trim(),
      city: city.trim(),
      postalCode: postalCode.trim(),
      isDefault: true,
    });
    setAddingNew(false);
    setErrorMsg('');
  };

  return (
    <AppShell title={t(language, 'confirmAddress')} showBack hideBottomBar>
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display text-2xl font-semibold">{t(language, 'confirmAddress')}</h1>
            <p className="text-xs text-[#6A655D] dark:text-[#A39E93]">Step 1 of 2 · Order Total ${cartTotal}</p>
          </div>
          <button
            onClick={() => setAddingNew(!addingNew)}
            className="min-h-[40px] px-3.5 rounded-xl border border-[#E6E0D6] dark:border-[#2E2C28] text-xs font-semibold cursor-pointer"
          >
            {addingNew ? 'Select Saved' : '+ Add New'}
          </button>
        </div>

        {!addingNew && addresses.length > 0 ? (
          <div className="space-y-3">
            {addresses.map((addr) => {
              const selected = (selectedAddressId || addresses[0]?.id) === addr.id;
              return (
                <button
                  key={addr.id}
                  onClick={() => setSelectedAddressId(addr.id)}
                  className={`w-full p-4 rounded-2xl border text-left flex items-start gap-3 transition-colors cursor-pointer ${
                    selected
                      ? 'border-[#1D4ED8] bg-[#1D4ED8]/5'
                      : 'border-[#E6E0D6] dark:border-[#2E2C28] bg-white dark:bg-[#1B1A18]'
                  }`}
                >
                  <MapPin className={`w-5 h-5 mt-0.5 shrink-0 ${selected ? 'text-[#1D4ED8]' : 'text-[#6A655D]'}`} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 text-sm font-semibold">
                      <span>{addr.label}</span>
                      <span className="text-[#8C867C]">·</span>
                      <span>{addr.recipientName}</span>
                    </div>
                    <p className="text-xs text-[#5E5951] dark:text-[#A39E93] mt-1">
                      {addr.street}
                      {addr.apartment ? `, ${addr.apartment}` : ''}, {addr.city} {addr.postalCode}
                    </p>
                    <p className="text-xs font-mono text-[#6A655D] dark:text-[#A39E93] mt-1">{addr.phone}</p>
                  </div>
                  {selected && <CheckCircle2 className="w-5 h-5 text-[#1D4ED8] shrink-0" />}
                </button>
              );
            })}

            <button
              onClick={() => navigate('payment')}
              className="w-full h-12 mt-4 rounded-xl bg-[#171614] dark:bg-[#F5F2EC] text-white dark:text-[#171614] text-sm font-semibold cursor-pointer"
            >
              {t(language, 'proceedPayment')}
            </button>
          </div>
        ) : (
          <form onSubmit={handleCreateAddress} className="p-5 rounded-2xl bg-white dark:bg-[#1B1A18] border border-[#E6E0D6] dark:border-[#2E2C28] space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex gap-2">
                {(['Home', 'Work', 'Other'] as const).map((lbl) => (
                  <button
                    key={lbl}
                    type="button"
                    onClick={() => setLabel(lbl)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer ${
                      label === lbl
                        ? 'bg-[#171614] dark:bg-[#F5F2EC] text-white dark:text-[#171614]'
                        : 'bg-[#EFECE6] dark:bg-[#262420]'
                    }`}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={handleUseGPS}
                className="text-xs font-semibold text-[#1D4ED8] dark:text-[#60A5FA] flex items-center gap-1 cursor-pointer"
              >
                <LocateFixed className="w-3.5 h-3.5" />
                <span>Use GPS</span>
              </button>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              <input
                type="text"
                value={recipientName}
                onChange={(e) => setRecipientName(e.target.value)}
                placeholder="Recipient Name"
                className="h-11 px-3.5 rounded-xl bg-[#FBF9F6] dark:bg-[#111110] border border-[#E6E0D6] dark:border-[#2E2C28] text-sm"
              />
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Phone"
                className="h-11 px-3.5 rounded-xl bg-[#FBF9F6] dark:bg-[#111110] border border-[#E6E0D6] dark:border-[#2E2C28] text-sm font-mono"
              />
            </div>
            <input
              type="text"
              value={street}
              onChange={(e) => setStreet(e.target.value)}
              placeholder="Street Address"
              className="w-full h-11 px-3.5 rounded-xl bg-[#FBF9F6] dark:bg-[#111110] border border-[#E6E0D6] dark:border-[#2E2C28] text-sm"
            />
            <div className="grid grid-cols-3 gap-3">
              <input
                type="text"
                value={apartment}
                onChange={(e) => setApartment(e.target.value)}
                placeholder="Apt / Floor"
                className="h-11 px-3.5 rounded-xl bg-[#FBF9F6] dark:bg-[#111110] border border-[#E6E0D6] dark:border-[#2E2C28] text-sm"
              />
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="City"
                className="h-11 px-3.5 rounded-xl bg-[#FBF9F6] dark:bg-[#111110] border border-[#E6E0D6] dark:border-[#2E2C28] text-sm"
              />
              <input
                type="text"
                value={postalCode}
                onChange={(e) => setPostalCode(e.target.value)}
                placeholder="Postal"
                className="h-11 px-3.5 rounded-xl bg-[#FBF9F6] dark:bg-[#111110] border border-[#E6E0D6] dark:border-[#2E2C28] text-sm font-mono"
              />
            </div>
            {errorMsg && <p className="text-xs text-red-600">{errorMsg}</p>}
            <button
              type="submit"
              className="w-full h-12 rounded-xl bg-[#171614] dark:bg-[#F5F2EC] text-white dark:text-[#171614] text-sm font-semibold cursor-pointer"
            >
              Save Address & Continue
            </button>
          </form>
        )}
      </div>
    </AppShell>
  );
};

export const PaymentScreen: React.FC = () => {
  const {
    paymentMethods,
    selectedPaymentId,
    setSelectedPaymentId,
    savePaymentMethod,
    placeOrder,
    cartTotal,
    navigate,
    language,
  } = useStore();

  const [addingMethod, setAddingMethod] = useState(false);
  const [newType, setNewType] = useState<'card' | 'wallet'>('card');
  const [cardLabel, setCardLabel] = useState('');
  const [cardLast4, setCardLast4] = useState('');
  const [cardExpiry, setCardExpiry] = useState('09/28');
  const [simulateFailure, setSimulateFailure] = useState(false);
  const [processing, setProcessing] = useState(false);

  const handleAddMethod = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanLast4 = cardLast4.replace(/\D/g, '').slice(-4) || '4242';
    const label =
      newType === 'card'
        ? `${cardLabel.trim() || 'Visa'} ending ${cleanLast4}`
        : cardLabel.trim() || 'Mobile Wallet (bKash)';
    await savePaymentMethod({
      type: newType,
      label,
      last4: cleanLast4,
      brand: newType === 'card' ? 'Card' : 'Wallet',
      expiry: newType === 'card' ? cardExpiry : '',
      isDefault: true,
    });
    setAddingMethod(false);
    setCardLabel('');
    setCardLast4('');
  };

  const handlePay = async () => {
    setProcessing(true);
    try {
      const result = await placeOrder(simulateFailure);
      if (result.success) {
        navigate('order-confirmed');
      } else {
        navigate('retry-payment');
      }
    } finally {
      setProcessing(false);
    }
  };

  return (
    <AppShell title={t(language, 'paymentTitle')} showBack hideBottomBar>
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display text-2xl font-semibold">{t(language, 'paymentTitle')}</h1>
            <p className="text-xs text-[#6A655D] dark:text-[#A39E93] font-mono tabular-nums">
              Total Payable: ${cartTotal}
            </p>
          </div>
          <button
            onClick={() => setAddingMethod(!addingMethod)}
            className="min-h-[40px] px-3.5 rounded-xl border border-[#E6E0D6] dark:border-[#2E2C28] text-xs font-semibold cursor-pointer"
          >
            {addingMethod ? 'Cancel' : '+ Add Method'}
          </button>
        </div>

        {addingMethod && (
          <form onSubmit={handleAddMethod} className="p-4 rounded-2xl bg-white dark:bg-[#1B1A18] border border-[#E6E0D6] dark:border-[#2E2C28] space-y-3">
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setNewType('card')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer ${
                  newType === 'card' ? 'bg-[#171614] text-white dark:bg-[#F5F2EC] dark:text-[#171614]' : 'bg-[#EFECE6] dark:bg-[#262420]'
                }`}
              >
                Credit / Debit Card
              </button>
              <button
                type="button"
                onClick={() => setNewType('wallet')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer ${
                  newType === 'wallet' ? 'bg-[#171614] text-white dark:bg-[#F5F2EC] dark:text-[#171614]' : 'bg-[#EFECE6] dark:bg-[#262420]'
                }`}
              >
                Mobile Wallet
              </button>
            </div>
            <div className="grid sm:grid-cols-3 gap-3">
              <input
                type="text"
                value={cardLabel}
                onChange={(e) => setCardLabel(e.target.value)}
                placeholder={newType === 'card' ? 'Visa / Mastercard' : 'bKash / Nagad'}
                className="h-11 px-3 rounded-xl bg-[#FBF9F6] dark:bg-[#111110] border border-[#E6E0D6] dark:border-[#2E2C28] text-sm"
              />
              <input
                type="text"
                maxLength={4}
                value={cardLast4}
                onChange={(e) => setCardLast4(e.target.value)}
                placeholder="Last 4 digits"
                className="h-11 px-3 rounded-xl bg-[#FBF9F6] dark:bg-[#111110] border border-[#E6E0D6] dark:border-[#2E2C28] text-sm font-mono"
              />
              {newType === 'card' && (
                <input
                  type="text"
                  value={cardExpiry}
                  onChange={(e) => setCardExpiry(e.target.value)}
                  placeholder="MM/YY"
                  className="h-11 px-3 rounded-xl bg-[#FBF9F6] dark:bg-[#111110] border border-[#E6E0D6] dark:border-[#2E2C28] text-sm font-mono"
                />
              )}
            </div>
            <button
              type="submit"
              className="h-10 px-4 rounded-xl bg-[#171614] dark:bg-[#F5F2EC] text-white dark:text-[#171614] text-xs font-semibold cursor-pointer"
            >
              Save Payment Method
            </button>
          </form>
        )}

        <div className="space-y-3">
          {paymentMethods.map((pm) => {
            const selected = (selectedPaymentId || paymentMethods[0]?.id) === pm.id;
            return (
              <button
                key={pm.id}
                onClick={() => setSelectedPaymentId(pm.id)}
                className={`w-full p-4 rounded-2xl border flex items-center gap-3 text-left cursor-pointer ${
                  selected
                    ? 'border-[#1D4ED8] bg-[#1D4ED8]/5'
                    : 'border-[#E6E0D6] dark:border-[#2E2C28] bg-white dark:bg-[#1B1A18]'
                }`}
              >
                <div className="w-10 h-10 rounded-xl bg-[#EFECE6] dark:bg-[#262420] flex items-center justify-center shrink-0">
                  {pm.type === 'card' && <CreditCard className="w-5 h-5" />}
                  {pm.type === 'wallet' && <Smartphone className="w-5 h-5" />}
                  {pm.type === 'cod' && <Banknote className="w-5 h-5" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold">{pm.label}</div>
                  {pm.expiry && <div className="text-xs text-[#6A655D] font-mono">Exp {pm.expiry}</div>}
                </div>
                {selected && <CheckCircle2 className="w-5 h-5 text-[#1D4ED8]" />}
              </button>
            );
          })}
        </div>

        {/* Flowchart Decision Branch Tester (Payment Successful? Yes / No) */}
        <div className="p-4 rounded-2xl bg-[#EFECE6] dark:bg-[#1F1E1B] border border-[#E6E0D6] dark:border-[#2E2C28] flex items-center justify-between gap-4">
          <div>
            <div className="text-xs font-semibold">Test Payment Gateway Decline</div>
            <div className="text-[11px] text-[#5E5951] dark:text-[#A39E93]">
              Toggle on to test the Retry Payment branch from the user flow
            </div>
          </div>
          <button
            type="button"
            onClick={() => setSimulateFailure(!simulateFailure)}
            className={`w-12 h-7 rounded-full p-1 transition-colors cursor-pointer shrink-0 ${
              simulateFailure ? 'bg-red-600' : 'bg-[#D8D2C8] dark:bg-[#3A3732]'
            }`}
            aria-label="Toggle simulate payment failure"
          >
            <div
              className={`w-5 h-5 rounded-full bg-white transition-transform ${
                simulateFailure ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        <button
          onClick={handlePay}
          disabled={processing}
          className="w-full h-12 rounded-xl bg-[#171614] dark:bg-[#F5F2EC] text-white dark:text-[#171614] text-sm font-semibold cursor-pointer disabled:opacity-60"
        >
          {processing ? 'Authorizing...' : `${t(language, 'payNow')} · $${cartTotal}`}
        </button>
      </div>
    </AppShell>
  );
};

export const RetryPaymentScreen: React.FC = () => {
  const { navigate, cartTotal, language } = useStore();

  return (
    <AppShell title={t(language, 'paymentFailedTitle')} showBack hideBottomBar>
      <div className="max-w-md mx-auto py-12 text-center space-y-6">
        <div className="w-16 h-16 rounded-2xl bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400 mx-auto flex items-center justify-center">
          <AlertCircle className="w-8 h-8" />
        </div>
        <div className="space-y-2">
          <h1 className="font-display text-2xl font-semibold">{t(language, 'paymentFailedTitle')}</h1>
          <p className="text-sm text-[#5E5951] dark:text-[#A39E93]">
            Payment authorization of <span className="font-mono font-semibold">${cartTotal}</span> was declined. No amount was charged.
          </p>
        </div>
        <div className="space-y-3">
          <button
            onClick={() => navigate('payment')}
            className="w-full h-12 rounded-xl bg-[#171614] dark:bg-[#F5F2EC] text-white dark:text-[#171614] text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
            <span>{t(language, 'retryPayment')}</span>
          </button>
          <button
            onClick={() => navigate('cart')}
            className="w-full h-11 rounded-xl border border-[#E6E0D6] dark:border-[#2E2C28] text-sm font-medium cursor-pointer"
          >
            Return to Cart
          </button>
        </div>
      </div>
    </AppShell>
  );
};

export const OrderConfirmedScreen: React.FC = () => {
  const { orders, activeOrderId, navigate, language } = useStore();
  const order = orders.find((o) => o.id === activeOrderId) || orders[0];

  if (!order) {
    return (
      <AppShell title={t(language, 'orderConfirmedTitle')}>
        <div className="text-center py-16">
          <button onClick={() => navigate('home')} className="underline">
            Return Home
          </button>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell title={t(language, 'orderConfirmedTitle')} hideBottomBar>
      <div className="max-w-lg mx-auto py-8 space-y-6">
        <div className="text-center space-y-3">
          <div className="w-16 h-16 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 mx-auto flex items-center justify-center">
            <PackageCheck className="w-8 h-8" />
          </div>
          <h1 className="font-display text-3xl font-semibold tracking-tight">{t(language, 'orderConfirmedTitle')}</h1>
          <p className="text-sm text-[#5E5951] dark:text-[#A39E93]">
            Order <span className="font-mono font-semibold text-[#171614] dark:text-white">{order.orderNumber}</span> is confirmed and preparing for dispatch.
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-[#1B1A18] border border-[#E6E0D6] dark:border-[#2E2C28] space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-[#6A655D] dark:text-[#A39E93]">Deliver To</span>
            <span className="font-medium text-right max-w-[240px]">{order.addressSummary}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#6A655D] dark:text-[#A39E93]">Payment</span>
            <span className="font-medium">{order.paymentLabel}</span>
          </div>
          <div className="flex justify-between pt-2 border-t border-[#E6E0D6] dark:border-[#2E2C28] font-semibold">
            <span>Total Paid</span>
            <span className="font-mono tabular-nums">${order.total}</span>
          </div>
        </div>

        <div className="space-y-3">
          <button
            onClick={() => navigate('track-order')}
            className="w-full h-12 rounded-xl bg-[#171614] dark:bg-[#F5F2EC] text-white dark:text-[#171614] text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer"
          >
            <Truck className="w-4 h-4" />
            <span>{t(language, 'trackOrder')}</span>
          </button>
          <button
            onClick={() => navigate('home')}
            className="w-full h-11 rounded-xl border border-[#E6E0D6] dark:border-[#2E2C28] text-sm font-medium cursor-pointer"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </AppShell>
  );
};

const TRACKING_STEPS: { status: OrderStatus; title: string; subtitle: string }[] = [
  { status: 'placed', title: 'Order Placed', subtitle: 'Payment verified & order received' },
  { status: 'packed', title: 'Packed & Quality Checked', subtitle: 'Sealed at Soraia fulfillment hub' },
  { status: 'transit', title: 'In Transit', subtitle: 'Dispatched via express courier' },
  { status: 'out_for_delivery', title: 'Out for Delivery', subtitle: 'Rider is approaching your address' },
  { status: 'delivered', title: 'Delivered', subtitle: 'Handed over at doorstep' },
];

export const TrackOrderScreen: React.FC = () => {
  const { orders, activeOrderId, advanceOrderStatus, setReviewTargetOrderId, navigate, language } = useStore();
  const order = orders.find((o) => o.id === activeOrderId) || orders[0];

  if (!order) {
    return (
      <AppShell title={t(language, 'trackOrder')} showBack>
        <div className="text-center py-16 text-sm text-[#6A655D]">No active order selected.</div>
      </AppShell>
    );
  }

  const currentIdx = Math.max(
    0,
    TRACKING_STEPS.findIndex((s) => s.status === order.status)
  );
  const isDelivered = order.status === 'delivered';

  return (
    <AppShell title={t(language, 'trackOrder')} showBack>
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="p-5 rounded-2xl bg-white dark:bg-[#1B1A18] border border-[#E6E0D6] dark:border-[#2E2C28] flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="font-mono text-sm font-semibold">{order.orderNumber}</div>
            <div className="text-xs text-[#6A655D] dark:text-[#A39E93] mt-0.5">{order.addressSummary}</div>
          </div>
          {!isDelivered && (
            <button
              onClick={() => advanceOrderStatus(order.id)}
              className="h-10 px-4 rounded-xl bg-[#1D4ED8] text-white text-xs font-semibold cursor-pointer"
            >
              Simulate Next Stage
            </button>
          )}
        </div>

        {/* Vertical Timeline */}
        <div className="p-5 rounded-2xl bg-white dark:bg-[#1B1A18] border border-[#E6E0D6] dark:border-[#2E2C28] space-y-6">
          {TRACKING_STEPS.map((step, idx) => {
            const done = idx <= currentIdx;
            const active = idx === currentIdx;
            return (
              <div key={step.status} className="flex items-start gap-4">
                <div className="flex flex-col items-center">
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold ${
                      done
                        ? 'bg-[#1D4ED8] text-white'
                        : 'bg-[#EFECE6] dark:bg-[#262420] text-[#8C867C]'
                    }`}
                  >
                    {done ? <Check className="w-4 h-4" /> : idx + 1}
                  </div>
                  {idx < TRACKING_STEPS.length - 1 && (
                    <div
                      className={`w-0.5 h-8 mt-1 ${
                        idx < currentIdx ? 'bg-[#1D4ED8]' : 'bg-[#E6E0D6] dark:bg-[#2E2C28]'
                      }`}
                    />
                  )}
                </div>
                <div className="pt-0.5">
                  <div className={`text-sm font-semibold ${active ? 'text-[#1D4ED8] dark:text-[#60A5FA]' : ''}`}>
                    {step.title}
                  </div>
                  <div className="text-xs text-[#6A655D] dark:text-[#A39E93]">{step.subtitle}</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Rate & Review CTA */}
        <div className="flex flex-col sm:flex-row gap-3">
          {isDelivered && !order.rated && (
            <button
              onClick={() => {
                setReviewTargetOrderId(order.id);
                navigate('rate-review');
              }}
              className="flex-1 h-12 rounded-xl bg-[#171614] dark:bg-[#F5F2EC] text-white dark:text-[#171614] text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer"
            >
              <Star className="w-4 h-4" />
              <span>{t(language, 'rateReview')}</span>
            </button>
          )}
          <button
            onClick={() => navigate('order-history')}
            className="flex-1 h-12 rounded-xl border border-[#E6E0D6] dark:border-[#2E2C28] text-sm font-semibold cursor-pointer"
          >
            {t(language, 'orderHistory')}
          </button>
        </div>
      </div>
    </AppShell>
  );
};

export const RateReviewScreen: React.FC = () => {
  const { orders, reviewTargetOrderId, activeOrderId, submitReview, navigate, language } = useStore();
  const order = orders.find((o) => o.id === (reviewTargetOrderId || activeOrderId)) || orders[0];
  const [selectedProductId, setSelectedProductId] = useState(order?.items[0]?.productId || PRODUCTS[0].id);
  const [rating, setRating] = useState(5);
  const [headline, setHeadline] = useState('');
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!order || comment.trim().length < 2) return;
    setSubmitting(true);
    try {
      await submitReview(order.id, selectedProductId, rating, headline, comment);
      navigate('order-history');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AppShell title={t(language, 'rateReview')} showBack hideBottomBar>
      <form onSubmit={handleSubmit} className="max-w-lg mx-auto space-y-6">
        <div className="space-y-1">
          <h1 className="font-display text-2xl font-semibold">{t(language, 'rateReview')}</h1>
          <p className="text-xs text-[#6A655D] dark:text-[#A39E93]">
            Order {order?.orderNumber || ''} · Share your experience with verified shoppers.
          </p>
        </div>

        {order && order.items.length > 1 && (
          <div className="space-y-2">
            <label className="text-xs font-semibold text-[#5E5951] dark:text-[#A39E93]">Select Item</label>
            <div className="flex flex-wrap gap-2">
              {order.items.map((it) => (
                <button
                  key={it.productId}
                  type="button"
                  onClick={() => setSelectedProductId(it.productId)}
                  className={`px-3 py-2 rounded-xl text-xs font-medium border cursor-pointer ${
                    selectedProductId === it.productId
                      ? 'border-[#1D4ED8] bg-[#1D4ED8]/10 text-[#1D4ED8]'
                      : 'border-[#E6E0D6] dark:border-[#2E2C28]'
                  }`}
                >
                  {it.title}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="space-y-2">
          <label className="text-xs font-semibold text-[#5E5951] dark:text-[#A39E93]">Your Rating</label>
          <div className="flex items-center gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                className="min-w-[44px] min-h-[44px] rounded-xl border border-[#E6E0D6] dark:border-[#2E2C28] flex items-center justify-center cursor-pointer"
                aria-label={`${star} stars`}
              >
                <Star className={`w-5 h-5 ${star <= rating ? 'fill-[#D97706] text-[#D97706]' : 'text-[#A39E93]'}`} />
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <input
            type="text"
            value={headline}
            onChange={(e) => setHeadline(e.target.value)}
            placeholder="Review headline (optional)"
            className="w-full h-11 px-3.5 rounded-xl bg-white dark:bg-[#1B1A18] border border-[#E6E0D6] dark:border-[#2E2C28] text-sm"
          />
          <textarea
            rows={4}
            required
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="How did the build quality, sizing, or delivery feel?"
            className="w-full p-3.5 rounded-xl bg-white dark:bg-[#1B1A18] border border-[#E6E0D6] dark:border-[#2E2C28] text-sm"
          />
        </div>

        <button
          type="submit"
          disabled={submitting || comment.trim().length < 2}
          className="w-full h-12 rounded-xl bg-[#171614] dark:bg-[#F5F2EC] text-white dark:text-[#171614] text-sm font-semibold disabled:opacity-50 cursor-pointer"
        >
          {submitting ? 'Publishing...' : 'Submit Review'}
        </button>
      </form>
    </AppShell>
  );
};
