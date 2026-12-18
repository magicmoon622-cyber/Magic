import React, { useState } from 'react';
import {
  ChevronRight,
  CreditCard,
  Heart,
  HelpCircle,
  LogOut,
  MapPin,
  Moon,
  Package,
  Settings,
  ShieldCheck,
  Star,
  Sun,
  Trash2,
  UserPen,
} from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { ProductCard } from '../components/ProductCard';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/catalog';
import { t } from '../data/translations';

export const AccountScreen: React.FC = () => {
  const {
    profile,
    firebaseUser,
    orders,
    wishlist,
    addresses,
    navigate,
    logoutUser,
    signInWithGoogleFlow,
    language,
  } = useStore();

  const menuItems = [
    { id: 'edit-profile', label: t(language, 'editProfile'), icon: UserPen, sub: profile?.displayName || 'Manage profile' },
    { id: 'saved-addresses', label: t(language, 'savedAddresses'), icon: MapPin, sub: `${addresses.length} saved` },
    { id: 'payment-methods', label: t(language, 'paymentMethods'), icon: CreditCard, sub: 'Cards, wallets & COD' },
    { id: 'order-history', label: t(language, 'orderHistory'), icon: Package, sub: `${orders.length} orders` },
    { id: 'wishlist', label: t(language, 'wishlist'), icon: Heart, sub: `${wishlist.length} saved` },
    { id: 'help-support', label: t(language, 'helpSupport'), icon: HelpCircle, sub: 'FAQs & support tickets' },
    { id: 'settings', label: t(language, 'settings'), icon: Settings, sub: language === 'bn' ? 'বাংলা · থিম' : 'Language & Theme' },
  ] as const;

  return (
    <AppShell title={t(language, 'account')}>
      <div className="max-w-2xl mx-auto space-y-6">
        {/* User Identity Summary */}
        <div className="p-5 rounded-2xl bg-white dark:bg-[#1B1A18] border border-[#E6E0D6] dark:border-[#2E2C28] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-[#171614] dark:bg-[#F5F2EC] text-white dark:text-[#171614] flex items-center justify-center font-display text-xl font-semibold shrink-0">
              {(profile?.displayName || 'S').charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-semibold truncate">{profile?.displayName || 'Guest Shopper'}</h1>
                {profile?.phoneVerified && <ShieldCheck className="w-4 h-4 text-[#1D4ED8]" />}
              </div>
              <p className="text-xs text-[#6A655D] dark:text-[#A39E93] truncate">
                {firebaseUser?.email || profile?.email || 'Local Preview Account'}
              </p>
              {profile?.phone && <p className="text-xs font-mono text-[#6A655D] dark:text-[#A39E93] mt-0.5">{profile.phone}</p>}
            </div>
          </div>

          {!firebaseUser && (
            <button
              onClick={() => signInWithGoogleFlow('login')}
              className="h-10 px-4 rounded-xl bg-[#1D4ED8] text-white text-xs font-semibold cursor-pointer shrink-0"
            >
              Sync with Google
            </button>
          )}
        </div>

        {/* Account Rows */}
        <div className="rounded-2xl bg-white dark:bg-[#1B1A18] border border-[#E6E0D6] dark:border-[#2E2C28] divide-y divide-[#F0ECE4] dark:divide-[#2A2824] overflow-hidden">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => navigate(item.id)}
                className="w-full min-h-[62px] px-4 py-3 flex items-center gap-3.5 text-left hover:bg-[#FBF9F6] dark:hover:bg-[#22201D] transition-colors cursor-pointer"
              >
                <div className="w-9 h-9 rounded-xl bg-[#EFECE6] dark:bg-[#262420] flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold">{item.label}</div>
                  <div className="text-xs text-[#6A655D] dark:text-[#A39E93] truncate">{item.sub}</div>
                </div>
                <ChevronRight className="w-4 h-4 text-[#8C867C] shrink-0" />
              </button>
            );
          })}
        </div>

        {/* Log Out */}
        <button
          onClick={logoutUser}
          className="w-full h-12 rounded-2xl border border-red-200 dark:border-red-900/60 bg-white dark:bg-[#1B1A18] text-red-600 dark:text-red-400 text-sm font-semibold flex items-center justify-center gap-2 hover:bg-red-50 dark:hover:bg-red-950/20 transition-colors cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          <span>{t(language, 'logOut')}</span>
        </button>
      </div>
    </AppShell>
  );
};

export const EditProfileScreen: React.FC = () => {
  const { profile, updateProfileData, navigate, language } = useStore();
  const [name, setName] = useState(profile?.displayName || '');
  const [phone, setPhone] = useState(profile?.phone || '');
  const [saving, setSaving] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setSaving(true);
    try {
      await updateProfileData({ displayName: name, phone });
      navigate('account');
    } finally {
      setSaving(false);
    }
  };

  return (
    <AppShell title={t(language, 'editProfile')} showBack hideBottomBar>
      <form onSubmit={handleSave} className="max-w-lg mx-auto space-y-5">
        <h1 className="font-display text-2xl font-semibold">{t(language, 'editProfile')}</h1>
        <div>
          <label className="block text-xs font-medium text-[#5E5951] dark:text-[#A39E93] mb-1.5">
            {t(language, 'fullName')}
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full h-12 px-4 rounded-xl bg-white dark:bg-[#1B1A18] border border-[#E6E0D6] dark:border-[#2E2C28] text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-[#5E5951] dark:text-[#A39E93] mb-1.5">
            {t(language, 'phoneNumber')}
          </label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full h-12 px-4 rounded-xl bg-white dark:bg-[#1B1A18] border border-[#E6E0D6] dark:border-[#2E2C28] text-sm font-mono"
          />
        </div>
        <button
          type="submit"
          disabled={saving}
          className="w-full h-12 rounded-xl bg-[#171614] dark:bg-[#F5F2EC] text-white dark:text-[#171614] text-sm font-semibold cursor-pointer"
        >
          {saving ? 'Saving...' : 'Save Changes'}
        </button>
      </form>
    </AppShell>
  );
};

export const SavedAddressesScreen: React.FC = () => {
  const { addresses, saveAddress, deleteAddress, profile, language } = useStore();
  const [showForm, setShowForm] = useState(addresses.length === 0);
  const [label, setLabel] = useState<'Home' | 'Work' | 'Other'>('Home');
  const [recipientName, setRecipientName] = useState(profile?.displayName || '');
  const [phone, setPhone] = useState(profile?.phone || '+880 1711 234567');
  const [street, setStreet] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!street.trim() || !city.trim()) return;
    await saveAddress({
      label,
      recipientName: recipientName.trim() || 'Recipient',
      phone: phone.trim() || '+880 1700000000',
      street: street.trim(),
      city: city.trim(),
      postalCode: postalCode.trim(),
      isDefault: true,
    });
    setStreet('');
    setCity('');
    setShowForm(false);
  };

  return (
    <AppShell title={t(language, 'savedAddresses')} showBack>
      <div className="max-w-2xl mx-auto space-y-5">
        <div className="flex items-center justify-between">
          <h1 className="font-display text-2xl font-semibold">{t(language, 'savedAddresses')}</h1>
          <button
            onClick={() => setShowForm(!showForm)}
            className="h-10 px-4 rounded-xl bg-[#171614] dark:bg-[#F5F2EC] text-white dark:text-[#171614] text-xs font-semibold cursor-pointer"
          >
            {showForm ? 'Close' : '+ Add Address'}
          </button>
        </div>

        {showForm && (
          <form onSubmit={handleSave} className="p-4 rounded-2xl bg-white dark:bg-[#1B1A18] border border-[#E6E0D6] dark:border-[#2E2C28] space-y-3">
            <div className="flex gap-2">
              {(['Home', 'Work', 'Other'] as const).map((lbl) => (
                <button
                  key={lbl}
                  type="button"
                  onClick={() => setLabel(lbl)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer ${
                    label === lbl ? 'bg-[#171614] text-white dark:bg-[#F5F2EC] dark:text-[#171614]' : 'bg-[#EFECE6] dark:bg-[#262420]'
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              <input
                type="text"
                value={recipientName}
                onChange={(e) => setRecipientName(e.target.value)}
                placeholder="Recipient Name"
                className="h-11 px-3 rounded-xl bg-[#FBF9F6] dark:bg-[#111110] border border-[#E6E0D6] dark:border-[#2E2C28] text-sm"
              />
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Phone"
                className="h-11 px-3 rounded-xl bg-[#FBF9F6] dark:bg-[#111110] border border-[#E6E0D6] dark:border-[#2E2C28] text-sm font-mono"
              />
            </div>
            <input
              type="text"
              value={street}
              onChange={(e) => setStreet(e.target.value)}
              placeholder="Street & House"
              className="w-full h-11 px-3 rounded-xl bg-[#FBF9F6] dark:bg-[#111110] border border-[#E6E0D6] dark:border-[#2E2C28] text-sm"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="City"
                className="h-11 px-3 rounded-xl bg-[#FBF9F6] dark:bg-[#111110] border border-[#E6E0D6] dark:border-[#2E2C28] text-sm"
              />
              <input
                type="text"
                value={postalCode}
                onChange={(e) => setPostalCode(e.target.value)}
                placeholder="Postal Code"
                className="h-11 px-3 rounded-xl bg-[#FBF9F6] dark:bg-[#111110] border border-[#E6E0D6] dark:border-[#2E2C28] text-sm font-mono"
              />
            </div>
            <button
              type="submit"
              className="w-full h-11 rounded-xl bg-[#171614] dark:bg-[#F5F2EC] text-white dark:text-[#171614] text-sm font-semibold cursor-pointer"
            >
              Save Address
            </button>
          </form>
        )}

        <div className="space-y-3">
          {addresses.map((addr) => (
            <div
              key={addr.id}
              className="p-4 rounded-2xl bg-white dark:bg-[#1B1A18] border border-[#E6E0D6] dark:border-[#2E2C28] flex items-start justify-between gap-3"
            >
              <div>
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <span>{addr.label}</span>
                  {addr.isDefault && <span className="text-xs text-[#1D4ED8] dark:text-[#60A5FA]">· Default</span>}
                </div>
                <p className="text-xs text-[#5E5951] dark:text-[#A39E93] mt-1">
                  {addr.recipientName} · {addr.street}, {addr.city} {addr.postalCode}
                </p>
                <p className="text-xs font-mono text-[#6A655D] mt-0.5">{addr.phone}</p>
              </div>
              <button
                onClick={() => deleteAddress(addr.id)}
                className="p-2 text-[#8C867C] hover:text-red-600 cursor-pointer"
                aria-label="Delete address"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
};

export const PaymentMethodsScreen: React.FC = () => {
  const { paymentMethods, savePaymentMethod, deletePaymentMethod, language } = useStore();
  const [label, setLabel] = useState('');
  const [last4, setLast4] = useState('');

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!label.trim()) return;
    await savePaymentMethod({
      type: 'card',
      label: `${label.trim()} ending ${last4.slice(-4) || '1234'}`,
      last4: last4.slice(-4) || '1234',
      brand: 'Card',
      expiry: '11/28',
      isDefault: false,
    });
    setLabel('');
    setLast4('');
  };

  return (
    <AppShell title={t(language, 'paymentMethods')} showBack>
      <div className="max-w-2xl mx-auto space-y-5">
        <h1 className="font-display text-2xl font-semibold">{t(language, 'paymentMethods')}</h1>

        <form onSubmit={handleAdd} className="p-4 rounded-2xl bg-white dark:bg-[#1B1A18] border border-[#E6E0D6] dark:border-[#2E2C28] flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            placeholder="Card or Wallet (e.g. Mastercard, bKash)"
            className="flex-1 h-11 px-3 rounded-xl bg-[#FBF9F6] dark:bg-[#111110] border border-[#E6E0D6] dark:border-[#2E2C28] text-sm"
          />
          <input
            type="text"
            maxLength={4}
            value={last4}
            onChange={(e) => setLast4(e.target.value)}
            placeholder="Last 4"
            className="w-full sm:w-28 h-11 px-3 rounded-xl bg-[#FBF9F6] dark:bg-[#111110] border border-[#E6E0D6] dark:border-[#2E2C28] text-sm font-mono"
          />
          <button
            type="submit"
            className="h-11 px-5 rounded-xl bg-[#171614] dark:bg-[#F5F2EC] text-white dark:text-[#171614] text-xs font-semibold cursor-pointer shrink-0"
          >
            Add
          </button>
        </form>

        <div className="space-y-3">
          {paymentMethods.map((pm) => (
            <div
              key={pm.id}
              className="p-4 rounded-2xl bg-white dark:bg-[#1B1A18] border border-[#E6E0D6] dark:border-[#2E2C28] flex items-center justify-between"
            >
              <div>
                <div className="text-sm font-semibold">{pm.label}</div>
                <div className="text-xs text-[#6A655D] capitalize">{pm.type}</div>
              </div>
              {pm.type !== 'cod' && (
                <button
                  onClick={() => deletePaymentMethod(pm.id)}
                  className="p-2 text-[#8C867C] hover:text-red-600 cursor-pointer"
                  aria-label="Delete payment method"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
};

export const OrderHistoryScreen: React.FC = () => {
  const { orders, setActiveOrderId, setReviewTargetOrderId, addToCart, navigate, language } = useStore();

  return (
    <AppShell title={t(language, 'orderHistory')} showBack>
      <div className="max-w-2xl mx-auto space-y-5">
        <h1 className="font-display text-2xl font-semibold">{t(language, 'orderHistory')}</h1>

        {orders.length === 0 ? (
          <div className="p-8 rounded-2xl bg-white dark:bg-[#1B1A18] border border-[#E6E0D6] dark:border-[#2E2C28] text-center text-sm text-[#6A655D]">
            No orders placed yet.
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((ord) => (
              <div
                key={ord.id}
                className="p-4 rounded-2xl bg-white dark:bg-[#1B1A18] border border-[#E6E0D6] dark:border-[#2E2C28] space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-mono text-sm font-semibold">{ord.orderNumber}</span>
                    <span className="text-xs text-[#6A655D] dark:text-[#A39E93] ml-2 capitalize">
                      · {ord.status.replace(/_/g, ' ')}
                    </span>
                  </div>
                  <span className="font-mono text-sm font-semibold tabular-nums">${ord.total}</span>
                </div>

                <div className="text-xs text-[#5E5951] dark:text-[#A39E93]">
                  {ord.items.map((i) => `${i.quantity}× ${i.title}`).join(', ')}
                </div>

                <div className="flex flex-wrap gap-2 pt-1">
                  <button
                    onClick={() => {
                      setActiveOrderId(ord.id);
                      navigate('track-order');
                    }}
                    className="h-9 px-3.5 rounded-xl bg-[#EFECE6] dark:bg-[#262420] text-xs font-semibold cursor-pointer"
                  >
                    {t(language, 'trackOrder')}
                  </button>

                  <button
                    onClick={async () => {
                      for (const item of ord.items) {
                        const p = PRODUCTS.find((prod) => prod.id === item.productId);
                        if (p) await addToCart(p, item.variant, 1);
                      }
                      navigate('cart');
                    }}
                    className="h-9 px-3.5 rounded-xl border border-[#E6E0D6] dark:border-[#2E2C28] text-xs font-semibold cursor-pointer"
                  >
                    {t(language, 'buyAgain')}
                  </button>

                  {ord.status === 'delivered' && !ord.rated && (
                    <button
                      onClick={() => {
                        setReviewTargetOrderId(ord.id);
                        navigate('rate-review');
                      }}
                      className="h-9 px-3.5 rounded-xl bg-[#171614] dark:bg-[#F5F2EC] text-white dark:text-[#171614] text-xs font-semibold flex items-center gap-1 cursor-pointer"
                    >
                      <Star className="w-3.5 h-3.5" />
                      <span>{t(language, 'rateReview')}</span>
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AppShell>
  );
};

export const WishlistScreen: React.FC = () => {
  const { wishlist, navigate, language } = useStore();
  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <AppShell title={t(language, 'wishlist')} showBack>
      <div className="space-y-6">
        <h1 className="font-display text-2xl font-semibold">{t(language, 'wishlist')}</h1>

        {savedProducts.length === 0 ? (
          <div className="p-10 rounded-2xl bg-white dark:bg-[#1B1A18] border border-[#E6E0D6] dark:border-[#2E2C28] text-center space-y-3">
            <p className="text-sm text-[#6A655D] dark:text-[#A39E93]">No saved items yet.</p>
            <button
              onClick={() => navigate('listing')}
              className="h-10 px-4 rounded-xl bg-[#171614] dark:bg-[#F5F2EC] text-white dark:text-[#171614] text-xs font-semibold cursor-pointer"
            >
              Explore Products
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {savedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </AppShell>
  );
};

export const HelpSupportScreen: React.FC = () => {
  const { submitSupportTicket, language } = useStore();
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const faqs = [
    { q: 'How long does express delivery take?', a: 'Orders within Dhaka arrive in 24 hours; nationwide orders arrive in 2–3 business days.' },
    { q: 'Can I return an opened item?', a: 'Yes, unused items in original packaging are eligible for a 14-day hassle-free pickup return.' },
    { q: 'Which coupon codes are active?', a: 'Try WELCOME15 (15% off $50+), SAVE20 ($20 off $140+), or FREESHIP for free shipping.' },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (subject.trim().length < 3 || message.trim().length < 5) return;
    setSubmitting(true);
    try {
      await submitSupportTicket(subject, message);
      setSubject('');
      setMessage('');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AppShell title={t(language, 'helpSupport')} showBack>
      <div className="max-w-2xl mx-auto space-y-6">
        <h1 className="font-display text-2xl font-semibold">{t(language, 'helpSupport')}</h1>

        <div className="space-y-3">
          {faqs.map((item) => (
            <div
              key={item.q}
              className="p-4 rounded-2xl bg-white dark:bg-[#1B1A18] border border-[#E6E0D6] dark:border-[#2E2C28] space-y-1.5"
            >
              <div className="text-sm font-semibold">{item.q}</div>
              <p className="text-xs text-[#5E5951] dark:text-[#A39E93] leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="p-5 rounded-2xl bg-white dark:bg-[#1B1A18] border border-[#E6E0D6] dark:border-[#2E2C28] space-y-3">
          <h2 className="text-base font-semibold">Send a Support Message</h2>
          <input
            type="text"
            required
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Subject (e.g. Delivery reschedule)"
            className="w-full h-11 px-3.5 rounded-xl bg-[#FBF9F6] dark:bg-[#111110] border border-[#E6E0D6] dark:border-[#2E2C28] text-sm"
          />
          <textarea
            rows={3}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Describe how we can help..."
            className="w-full p-3.5 rounded-xl bg-[#FBF9F6] dark:bg-[#111110] border border-[#E6E0D6] dark:border-[#2E2C28] text-sm"
          />
          <button
            type="submit"
            disabled={submitting}
            className="h-11 px-5 rounded-xl bg-[#171614] dark:bg-[#F5F2EC] text-white dark:text-[#171614] text-sm font-semibold cursor-pointer"
          >
            {submitting ? 'Sending...' : 'Submit Ticket'}
          </button>
        </form>
      </div>
    </AppShell>
  );
};

export const SettingsScreen: React.FC = () => {
  const { language, setLanguage, darkMode, toggleDarkMode, showToast } = useStore();
  const [pushOrders, setPushOrders] = useState(true);

  return (
    <AppShell title={t(language, 'settings')} showBack>
      <div className="max-w-lg mx-auto space-y-5">
        <h1 className="font-display text-2xl font-semibold">{t(language, 'settings')}</h1>

        <div className="rounded-2xl bg-white dark:bg-[#1B1A18] border border-[#E6E0D6] dark:border-[#2E2C28] divide-y divide-[#F0ECE4] dark:divide-[#2A2824]">
          <div className="p-4 flex items-center justify-between gap-4">
            <div>
              <div className="text-sm font-semibold">Language / ভাষা</div>
              <div className="text-xs text-[#6A655D] dark:text-[#A39E93]">Switch interface language</div>
            </div>
            <div className="flex items-center bg-[#EFECE6] dark:bg-[#262420] rounded-lg p-1">
              <button
                onClick={() => setLanguage('en')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md cursor-pointer ${
                  language === 'en' ? 'bg-white dark:bg-[#171614] shadow-xs' : 'text-[#6A655D]'
                }`}
              >
                English
              </button>
              <button
                onClick={() => setLanguage('bn')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md cursor-pointer ${
                  language === 'bn' ? 'bg-white dark:bg-[#171614] shadow-xs' : 'text-[#6A655D]'
                }`}
              >
                বাংলা
              </button>
            </div>
          </div>

          <div className="p-4 flex items-center justify-between gap-4">
            <div>
              <div className="text-sm font-semibold">Appearance</div>
              <div className="text-xs text-[#6A655D] dark:text-[#A39E93]">{darkMode ? 'Dark mode' : 'Light mode'}</div>
            </div>
            <button
              onClick={toggleDarkMode}
              className="h-10 px-3.5 rounded-xl bg-[#EFECE6] dark:bg-[#262420] text-xs font-semibold flex items-center gap-2 cursor-pointer"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              <span>{darkMode ? 'Light' : 'Dark'}</span>
            </button>
          </div>

          <div className="p-4 flex items-center justify-between gap-4">
            <div>
              <div className="text-sm font-semibold">Order Delivery Alerts</div>
              <div className="text-xs text-[#6A655D] dark:text-[#A39E93]">Live dispatch & courier updates</div>
            </div>
            <button
              onClick={() => {
                setPushOrders(!pushOrders);
                showToast(!pushOrders ? 'Delivery alerts enabled' : 'Delivery alerts paused');
              }}
              className={`w-12 h-7 rounded-full p-1 transition-colors cursor-pointer ${
                pushOrders ? 'bg-[#1D4ED8]' : 'bg-[#D8D2C8] dark:bg-[#3A3732]'
              }`}
              aria-label="Toggle order delivery alerts"
            >
              <div className={`w-5 h-5 rounded-full bg-white transition-transform ${pushOrders ? 'translate-x-5' : 'translate-x-0'}`} />
            </button>
          </div>
        </div>
      </div>
    </AppShell>
  );
};
