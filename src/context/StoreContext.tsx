import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { COUPONS, INITIAL_REVIEWS, PRODUCTS } from '../data/catalog';
import { auth, db, googleProvider, handleFirestoreError, OperationType } from '../lib/firebase';
import {
  AppScreen,
  CartItem,
  CategoryId,
  Language,
  OrderRecord,
  OrderStatus,
  PaymentMethodItem,
  Product,
  ProductReview,
  SavedAddress,
  SortOption,
  UserProfile,
} from '../types';

interface GuestStorageState {
  profile: UserProfile | null;
  addresses: SavedAddress[];
  paymentMethods: PaymentMethodItem[];
  cart: CartItem[];
  wishlist: string[];
  orders: OrderRecord[];
  reviews: ProductReview[];
}

const GUEST_STORAGE_KEY = 'soraia_guest_state_v1';
const THEME_STORAGE_KEY = 'soraia_theme_v1';
const LANG_STORAGE_KEY = 'soraia_lang_v1';

const DEFAULT_GUEST_ORDERS: OrderRecord[] = [
  {
    id: 'ord-demo-1042',
    userId: 'guest',
    orderNumber: 'ORD-1042',
    items: [
      {
        productId: 'prod-serum-04',
        title: 'Amber Botanical Rescue Serum',
        price: 58,
        variant: '30 ml Bottle',
        quantity: 1,
      },
      {
        productId: 'prod-tumbler-09',
        title: 'Ceramic-Lined Travel Tumbler',
        price: 38,
        variant: 'Stone Gray 12oz',
        quantity: 1,
      },
    ],
    subtotal: 96,
    discount: 0,
    deliveryFee: 0,
    total: 96,
    addressSummary: 'Road 11, House 24, Banani, Dhaka 1213',
    paymentLabel: 'Visa ending 4242',
    status: 'delivered',
    rated: false,
    createdAtIso: '2026-12-12T09:30:00Z',
  },
];

function readGuestState(): GuestStorageState {
  try {
    const raw = localStorage.getItem(GUEST_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as GuestStorageState;
      return {
        profile: parsed.profile ?? null,
        addresses: parsed.addresses ?? [],
        paymentMethods: parsed.paymentMethods ?? [
          {
            id: 'pm-cod-default',
            ownerId: 'guest',
            type: 'cod',
            label: 'Cash on Delivery',
            isDefault: true,
          },
        ],
        cart: parsed.cart ?? [],
        wishlist: parsed.wishlist ?? [],
        orders: parsed.orders?.length ? parsed.orders : DEFAULT_GUEST_ORDERS,
        reviews: parsed.reviews?.length ? parsed.reviews : INITIAL_REVIEWS,
      };
    }
  } catch {
    // Ignore storage read issues
  }
  return {
    profile: null,
    addresses: [],
    paymentMethods: [
      {
        id: 'pm-cod-default',
        ownerId: 'guest',
        type: 'cod',
        label: 'Cash on Delivery',
        isDefault: true,
      },
    ],
    cart: [],
    wishlist: [],
    orders: DEFAULT_GUEST_ORDERS,
    reviews: INITIAL_REVIEWS,
  };
}

interface StoreContextValue {
  screen: AppScreen;
  navigate: (next: AppScreen) => void;
  goBack: () => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  darkMode: boolean;
  toggleDarkMode: () => void;
  authReady: boolean;
  firebaseUser: User | null;
  isGuest: boolean;
  profile: UserProfile | null;
  addresses: SavedAddress[];
  paymentMethods: PaymentMethodItem[];
  cart: CartItem[];
  wishlist: string[];
  orders: OrderRecord[];
  reviews: ProductReview[];
  activeProductId: string;
  openProduct: (productId: string) => void;
  activeCategory: CategoryId;
  setActiveCategory: (category: CategoryId) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  dealsOnly: boolean;
  setDealsOnly: (v: boolean) => void;
  sortBy: SortOption;
  setSortBy: (s: SortOption) => void;
  priceMax: number;
  setPriceMax: (v: number) => void;
  minRating: number;
  setMinRating: (v: number) => void;
  inStockOnly: boolean;
  setInStockOnly: (v: boolean) => void;
  recentSearches: string[];
  addRecentSearch: (q: string) => void;
  appliedCouponCode: string;
  applyCoupon: (code: string) => { ok: boolean; message: string };
  removeCoupon: () => void;
  selectedAddressId: string;
  setSelectedAddressId: (id: string) => void;
  selectedPaymentId: string;
  setSelectedPaymentId: (id: string) => void;
  activeOrderId: string;
  setActiveOrderId: (id: string) => void;
  reviewTargetOrderId: string;
  setReviewTargetOrderId: (id: string) => void;
  pendingPhone: string;
  setPendingPhone: (phone: string) => void;
  pendingName: string;
  setPendingName: (name: string) => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
  signInWithGoogleFlow: (mode: 'login' | 'register', name?: string, phone?: string) => Promise<void>;
  enterGuestMode: (name?: string, phone?: string, skipOnboarding?: boolean) => void;
  completePhoneVerification: (phone: string) => Promise<void>;
  saveAddress: (input: Omit<SavedAddress, 'id' | 'ownerId'> & { id?: string }) => Promise<SavedAddress>;
  deleteAddress: (id: string) => Promise<void>;
  savePaymentMethod: (input: Omit<PaymentMethodItem, 'id' | 'ownerId'>) => Promise<PaymentMethodItem>;
  deletePaymentMethod: (id: string) => Promise<void>;
  updateProfileData: (data: { displayName: string; phone: string }) => Promise<void>;
  addToCart: (product: Product, variant: string, qty?: number) => Promise<void>;
  updateCartQty: (itemId: string, delta: number) => Promise<void>;
  removeCartItem: (itemId: string) => Promise<void>;
  clearCart: () => Promise<void>;
  toggleWishlist: (productId: string) => Promise<void>;
  placeOrder: (simulateFailure: boolean, paymentLabelOverride?: string) => Promise<{ success: boolean; order?: OrderRecord }>;
  advanceOrderStatus: (orderId: string) => Promise<void>;
  submitReview: (orderId: string, productId: string, rating: number, headline: string, comment: string) => Promise<void>;
  submitSupportTicket: (subject: string, message: string) => Promise<void>;
  logoutUser: () => Promise<void>;
  cartSubtotal: number;
  cartDiscount: number;
  cartDeliveryFee: number;
  cartTotal: number;
  cartCount: number;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [screen, setScreen] = useState<AppScreen>('splash');
  const [history, setHistory] = useState<AppScreen[]>([]);

  const [language, setLanguageState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      return saved === 'bn' ? 'bn' : 'en';
    } catch {
      return 'en';
    }
  });

  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem(THEME_STORAGE_KEY) === 'dark';
    } catch {
      return false;
    }
  });

  const [authReady, setAuthReady] = useState(false);
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [isGuest, setIsGuest] = useState(false);

  const [guestState, setGuestState] = useState<GuestStorageState>(() => readGuestState());

  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [addresses, setAddresses] = useState<SavedAddress[]>([]);
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethodItem[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [reviews, setReviews] = useState<ProductReview[]>(INITIAL_REVIEWS);

  // Storefront browsing & checkout states
  const [activeProductId, setActiveProductId] = useState<string>(PRODUCTS[0].id);
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [dealsOnly, setDealsOnly] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [priceMax, setPriceMax] = useState<number>(400);
  const [minRating, setMinRating] = useState<number>(0);
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [recentSearches, setRecentSearches] = useState<string[]>(['Headphones', 'Chrono Watch', 'Serum']);

  const [appliedCouponCode, setAppliedCouponCode] = useState('');
  const [selectedAddressId, setSelectedAddressId] = useState('');
  const [selectedPaymentId, setSelectedPaymentId] = useState('');
  const [activeOrderId, setActiveOrderId] = useState('');
  const [reviewTargetOrderId, setReviewTargetOrderId] = useState('');

  const [pendingPhone, setPendingPhone] = useState('');
  const [pendingName, setPendingName] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem(THEME_STORAGE_KEY, 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem(THEME_STORAGE_KEY, 'light');
    }
  }, [darkMode]);

  const toggleDarkMode = useCallback(() => {
    setDarkMode((prev) => !prev);
  }, []);

  const setLanguage = useCallback(
    async (lang: Language) => {
      setLanguageState(lang);
      try {
        localStorage.setItem(LANG_STORAGE_KEY, lang);
      } catch {
        // ignore
      }
      if (firebaseUser) {
        const path = `users/${firebaseUser.uid}`;
        try {
          await updateDoc(doc(db, 'users', firebaseUser.uid), {
            language: lang,
            updatedAt: serverTimestamp(),
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.UPDATE, path);
        }
      }
    },
    [firebaseUser]
  );

  // Sync guest state to localStorage when in guest mode
  useEffect(() => {
    if (!isGuest) return;
    try {
      localStorage.setItem(GUEST_STORAGE_KEY, JSON.stringify(guestState));
    } catch {
      // ignore
    }
    setProfile(guestState.profile);
    setAddresses(guestState.addresses);
    setPaymentMethods(guestState.paymentMethods);
    setCart(guestState.cart);
    setWishlist(guestState.wishlist);
    setOrders(guestState.orders);
    setReviews(guestState.reviews);
  }, [isGuest, guestState]);

  const navigate = useCallback(
    (next: AppScreen) => {
      setHistory((prev) => (prev[prev.length - 1] === screen ? prev : [...prev.slice(-12), screen]));
      setScreen(next);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    },
    [screen]
  );

  const goBack = useCallback(() => {
    setHistory((prev) => {
      if (prev.length === 0) {
        setScreen('home');
        return [];
      }
      const copy = [...prev];
      const last = copy.pop()!;
      setScreen(last);
      return copy;
    });
  }, []);

  const openProduct = useCallback(
    (productId: string) => {
      setActiveProductId(productId);
      navigate('product-details');
    },
    [navigate]
  );

  const addRecentSearch = useCallback((q: string) => {
    const clean = q.trim();
    if (!clean) return;
    setRecentSearches((prev) => [clean, ...prev.filter((item) => item.toLowerCase() !== clean.toLowerCase())].slice(0, 6));
  }, []);

  const loadPublicReviews = useCallback(async () => {
    const path = 'reviews';
    try {
      const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(40));
      const snap = await getDocs(q);
      const remoteReviews: ProductReview[] = snap.docs.map((d) => {
        const data = d.data();
        return {
          id: d.id,
          userId: data.userId,
          orderId: data.orderId,
          productId: data.productId,
          authorName: data.authorName,
          rating: data.rating,
          headline: data.headline,
          comment: data.comment,
          createdAtIso: data.createdAt?.toDate ? data.createdAt.toDate().toISOString() : new Date().toISOString(),
        };
      });
      setReviews([...remoteReviews, ...INITIAL_REVIEWS]);
    } catch {
      setReviews(INITIAL_REVIEWS);
    }
  }, []);

  const hydrateFirebaseUserData = useCallback(
    async (user: User) => {
      const uid = user.uid;
      const userPath = `users/${uid}`;
      let loadedProfile: UserProfile | null = null;

      try {
        const snap = await getDoc(doc(db, 'users', uid));
        if (snap.exists()) {
          const d = snap.data();
          loadedProfile = {
            uid: d.uid,
            displayName: d.displayName,
            email: d.email || user.email || '',
            phone: d.phone || '',
            phoneVerified: Boolean(d.phoneVerified),
            language: d.language === 'bn' ? 'bn' : 'en',
            defaultAddressId: d.defaultAddressId,
            defaultPaymentId: d.defaultPaymentId,
          };
        } else {
          const newName = pendingName.trim() || user.displayName || 'Shopper';
          const newPhone = pendingPhone.trim() || '';
          await setDoc(doc(db, 'users', uid), {
            uid,
            displayName: newName,
            email: user.email || '',
            phone: newPhone,
            phoneVerified: false,
            language,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
          loadedProfile = {
            uid,
            displayName: newName,
            email: user.email || '',
            phone: newPhone,
            phoneVerified: false,
            language,
          };
        }
      } catch (err) {
        handleFirestoreError(err, OperationType.GET, userPath);
      }

      setProfile(loadedProfile);

      // Load subcollections & orders
      const addrPath = `users/${uid}/addresses`;
      const pmPath = `users/${uid}/paymentMethods`;
      const cartPath = `users/${uid}/cart`;
      const wishPath = `users/${uid}/wishlist`;
      const ordersPath = 'orders';

      try {
        const [addrSnap, pmSnap, cartSnap, wishSnap, ordersSnap] = await Promise.all([
          getDocs(query(collection(db, addrPath), limit(20))),
          getDocs(query(collection(db, pmPath), limit(20))),
          getDocs(query(collection(db, cartPath), limit(40))),
          getDocs(query(collection(db, wishPath), limit(50))),
          getDocs(query(collection(db, ordersPath), where('userId', '==', uid), limit(30))),
        ]);

        const loadedAddrs: SavedAddress[] = addrSnap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            ownerId: data.ownerId,
            label: data.label,
            recipientName: data.recipientName,
            phone: data.phone,
            street: data.street,
            apartment: data.apartment,
            city: data.city,
            postalCode: data.postalCode,
            isDefault: Boolean(data.isDefault),
          };
        });

        let loadedPms: PaymentMethodItem[] = pmSnap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            ownerId: data.ownerId,
            type: data.type,
            label: data.label,
            last4: data.last4,
            brand: data.brand,
            expiry: data.expiry,
            isDefault: Boolean(data.isDefault),
          };
        });

        if (loadedPms.length === 0) {
          const codRef = doc(db, pmPath, 'pm-cod-default');
          await setDoc(codRef, {
            ownerId: uid,
            type: 'cod',
            label: 'Cash on Delivery',
            isDefault: true,
            createdAt: serverTimestamp(),
          });
          loadedPms = [
            {
              id: 'pm-cod-default',
              ownerId: uid,
              type: 'cod',
              label: 'Cash on Delivery',
              isDefault: true,
            },
          ];
        }

        const loadedCart: CartItem[] = cartSnap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            productId: data.productId,
            title: data.title,
            price: data.price,
            variant: data.variant,
            quantity: data.quantity,
          };
        });

        const loadedWish = wishSnap.docs.map((d) => d.data().productId as string);

        const loadedOrders: OrderRecord[] = ordersSnap.docs
          .map((d) => {
            const data = d.data();
            return {
              id: d.id,
              userId: data.userId,
              orderNumber: data.orderNumber,
              items: data.items || [],
              subtotal: data.subtotal,
              discount: data.discount,
              deliveryFee: data.deliveryFee,
              total: data.total,
              couponCode: data.couponCode,
              addressSummary: data.addressSummary,
              paymentLabel: data.paymentLabel,
              status: data.status as OrderStatus,
              rated: Boolean(data.rated),
              createdAtIso: data.createdAt?.toDate ? data.createdAt.toDate().toISOString() : new Date().toISOString(),
            };
          })
          .sort((a, b) => b.createdAtIso.localeCompare(a.createdAtIso));

        setAddresses(loadedAddrs);
        setPaymentMethods(loadedPms);
        setCart(loadedCart);
        setWishlist(loadedWish);
        setOrders(loadedOrders);

        const defAddr = loadedAddrs.find((a) => a.isDefault) || loadedAddrs[0];
        if (defAddr) setSelectedAddressId(defAddr.id);
        const defPm = loadedPms.find((p) => p.isDefault) || loadedPms[0];
        if (defPm) setSelectedPaymentId(defPm.id);
      } catch (err) {
        handleFirestoreError(err, OperationType.LIST, addrPath);
      }

      await loadPublicReviews();
    },
    [language, loadPublicReviews, pendingName, pendingPhone]
  );

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      setFirebaseUser(user);
      if (user) {
        setIsGuest(false);
        await hydrateFirebaseUserData(user);
      }
      setAuthReady(true);
    });
    return unsub;
  }, [hydrateFirebaseUserData]);

  // Select default address/payment in guest mode
  useEffect(() => {
    if (!selectedAddressId && addresses.length > 0) {
      const def = addresses.find((a) => a.isDefault) || addresses[0];
      setSelectedAddressId(def.id);
    }
  }, [addresses, selectedAddressId]);

  useEffect(() => {
    if (!selectedPaymentId && paymentMethods.length > 0) {
      const def = paymentMethods.find((p) => p.isDefault) || paymentMethods[0];
      setSelectedPaymentId(def.id);
    }
  }, [paymentMethods, selectedPaymentId]);

  const signInWithGoogleFlow = useCallback(
    async (mode: 'login' | 'register', name?: string, phone?: string) => {
      if (name) setPendingName(name);
      if (phone) setPendingPhone(phone);

      const cred = await signInWithPopup(auth, googleProvider);
      const user = cred.user;
      setIsGuest(false);

      const userRef = doc(db, 'users', user.uid);
      const existingSnap = await getDoc(userRef);

      if (!existingSnap.exists()) {
        await setDoc(userRef, {
          uid: user.uid,
          displayName: name?.trim() || user.displayName || 'Shopper',
          email: user.email || '',
          phone: phone?.trim() || '',
          phoneVerified: false,
          language,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } else if (mode === 'register' && (name || phone)) {
        await updateDoc(userRef, {
          displayName: name?.trim() || existingSnap.data().displayName,
          phone: phone?.trim() || existingSnap.data().phone || '',
          updatedAt: serverTimestamp(),
        });
      }

      await hydrateFirebaseUserData(user);

      const updatedSnap = await getDoc(userRef);
      const userData = updatedSnap.data();
      const addrCheck = await getDocs(query(collection(db, `users/${user.uid}/addresses`), limit(1)));

      if (!userData?.phoneVerified || mode === 'register') {
        if (phone) setPendingPhone(phone);
        else if (userData?.phone) setPendingPhone(userData.phone);
        navigate('verify-otp');
      } else if (addrCheck.empty) {
        navigate('set-address');
      } else {
        navigate('home');
      }
    },
    [hydrateFirebaseUserData, language, navigate]
  );

  const enterGuestMode = useCallback(
    (name?: string, phone?: string, skipOnboarding?: boolean) => {
      setIsGuest(true);
      const current = readGuestState();
      const guestProfile: UserProfile = current.profile ?? {
        uid: 'guest',
        displayName: name?.trim() || 'Guest Shopper',
        email: 'guest@soraia.shop',
        phone: phone?.trim() || '+880 1711-000000',
        phoneVerified: Boolean(skipOnboarding),
        language,
      };
      if (name?.trim()) guestProfile.displayName = name.trim();
      if (phone?.trim()) guestProfile.phone = phone.trim();

      const updated: GuestStorageState = { ...current, profile: guestProfile };
      setGuestState(updated);
      setProfile(guestProfile);
      setAddresses(updated.addresses);
      setPaymentMethods(updated.paymentMethods);
      setCart(updated.cart);
      setWishlist(updated.wishlist);
      setOrders(updated.orders);
      setReviews(updated.reviews);

      if (skipOnboarding) {
        navigate('home');
      } else {
        setPendingPhone(guestProfile.phone);
        navigate('verify-otp');
      }
    },
    [language, navigate]
  );

  const completePhoneVerification = useCallback(
    async (phone: string) => {
      const cleanPhone = phone.trim() || '+880 1711-000000';
      if (firebaseUser) {
        const path = `users/${firebaseUser.uid}`;
        try {
          await updateDoc(doc(db, 'users', firebaseUser.uid), {
            phone: cleanPhone,
            phoneVerified: true,
            updatedAt: serverTimestamp(),
          });
          setProfile((prev) => (prev ? { ...prev, phone: cleanPhone, phoneVerified: true } : prev));
        } catch (err) {
          handleFirestoreError(err, OperationType.UPDATE, path);
        }
      } else {
        setGuestState((prev) => ({
          ...prev,
          profile: prev.profile
            ? { ...prev.profile, phone: cleanPhone, phoneVerified: true }
            : {
                uid: 'guest',
                displayName: pendingName || 'Guest Shopper',
                email: 'guest@soraia.shop',
                phone: cleanPhone,
                phoneVerified: true,
                language,
              },
        }));
      }

      if (addresses.length === 0) {
        navigate('set-address');
      } else {
        navigate('home');
      }
    },
    [addresses.length, firebaseUser, language, navigate, pendingName]
  );

  const saveAddress = useCallback(
    async (input: Omit<SavedAddress, 'id' | 'ownerId'> & { id?: string }): Promise<SavedAddress> => {
      const id = input.id || `addr_${Date.now()}`;
      if (firebaseUser) {
        const uid = firebaseUser.uid;
        const addrCol = `users/${uid}/addresses`;
        try {
          if (input.isDefault) {
            const batch = writeBatch(db);
            addresses.forEach((a) => {
              if (a.id !== id && a.isDefault) {
                batch.update(doc(db, addrCol, a.id), { isDefault: false, updatedAt: serverTimestamp() });
              }
            });
            await batch.commit();
          }
          const ref = doc(db, addrCol, id);
          const payload = {
            ownerId: uid,
            label: input.label,
            recipientName: input.recipientName,
            phone: input.phone,
            street: input.street,
            apartment: input.apartment || '',
            city: input.city,
            postalCode: input.postalCode || '',
            isDefault: input.isDefault,
            updatedAt: serverTimestamp(),
          };
          if (input.id) {
            await updateDoc(ref, payload);
          } else {
            await setDoc(ref, { ...payload, createdAt: serverTimestamp() });
          }

          const saved: SavedAddress = { ...input, id, ownerId: uid };
          setAddresses((prev) => {
            const normalized = input.isDefault ? prev.map((a) => ({ ...a, isDefault: false })) : prev;
            const existsIdx = normalized.findIndex((a) => a.id === id);
            if (existsIdx >= 0) {
              const next = [...normalized];
              next[existsIdx] = saved;
              return next;
            }
            return [saved, ...normalized];
          });
          setSelectedAddressId(id);
          return saved;
        } catch (err) {
          handleFirestoreError(err, OperationType.WRITE, addrCol);
        }
      } else {
        const saved: SavedAddress = { ...input, id, ownerId: 'guest' };
        setGuestState((prev) => {
          const normalized = input.isDefault
            ? prev.addresses.map((a) => ({ ...a, isDefault: false }))
            : prev.addresses;
          const existsIdx = normalized.findIndex((a) => a.id === id);
          const nextAddrs =
            existsIdx >= 0
              ? normalized.map((a) => (a.id === id ? saved : a))
              : [saved, ...normalized];
          return { ...prev, addresses: nextAddrs };
        });
        setSelectedAddressId(id);
        return saved;
      }
    },
    [addresses, firebaseUser]
  );

  const deleteAddress = useCallback(
    async (id: string) => {
      if (firebaseUser) {
        const path = `users/${firebaseUser.uid}/addresses/${id}`;
        try {
          await deleteDoc(doc(db, `users/${firebaseUser.uid}/addresses`, id));
          setAddresses((prev) => prev.filter((a) => a.id !== id));
        } catch (err) {
          handleFirestoreError(err, OperationType.DELETE, path);
        }
      } else {
        setGuestState((prev) => ({
          ...prev,
          addresses: prev.addresses.filter((a) => a.id !== id),
        }));
      }
    },
    [firebaseUser]
  );

  const savePaymentMethod = useCallback(
    async (input: Omit<PaymentMethodItem, 'id' | 'ownerId'>): Promise<PaymentMethodItem> => {
      const id = `pm_${Date.now()}`;
      if (firebaseUser) {
        const uid = firebaseUser.uid;
        const pmCol = `users/${uid}/paymentMethods`;
        try {
          if (input.isDefault) {
            const batch = writeBatch(db);
            paymentMethods.forEach((p) => {
              if (p.isDefault) {
                batch.update(doc(db, pmCol, p.id), { isDefault: false });
              }
            });
            await batch.commit();
          }
          await setDoc(doc(db, pmCol, id), {
            ownerId: uid,
            type: input.type,
            label: input.label,
            last4: input.last4 || '',
            brand: input.brand || '',
            expiry: input.expiry || '',
            isDefault: input.isDefault,
            createdAt: serverTimestamp(),
          });
          const saved: PaymentMethodItem = { ...input, id, ownerId: uid };
          setPaymentMethods((prev) => [saved, ...(input.isDefault ? prev.map((p) => ({ ...p, isDefault: false })) : prev)]);
          setSelectedPaymentId(id);
          return saved;
        } catch (err) {
          handleFirestoreError(err, OperationType.CREATE, pmCol);
        }
      } else {
        const saved: PaymentMethodItem = { ...input, id, ownerId: 'guest' };
        setGuestState((prev) => ({
          ...prev,
          paymentMethods: [
            saved,
            ...(input.isDefault ? prev.paymentMethods.map((p) => ({ ...p, isDefault: false })) : prev.paymentMethods),
          ],
        }));
        setSelectedPaymentId(id);
        return saved;
      }
    },
    [firebaseUser, paymentMethods]
  );

  const deletePaymentMethod = useCallback(
    async (id: string) => {
      if (firebaseUser) {
        const path = `users/${firebaseUser.uid}/paymentMethods/${id}`;
        try {
          await deleteDoc(doc(db, `users/${firebaseUser.uid}/paymentMethods`, id));
          setPaymentMethods((prev) => prev.filter((p) => p.id !== id));
        } catch (err) {
          handleFirestoreError(err, OperationType.DELETE, path);
        }
      } else {
        setGuestState((prev) => ({
          ...prev,
          paymentMethods: prev.paymentMethods.filter((p) => p.id !== id),
        }));
      }
    },
    [firebaseUser]
  );

  const updateProfileData = useCallback(
    async (data: { displayName: string; phone: string }) => {
      if (firebaseUser) {
        const path = `users/${firebaseUser.uid}`;
        try {
          await updateDoc(doc(db, 'users', firebaseUser.uid), {
            displayName: data.displayName.trim(),
            phone: data.phone.trim(),
            updatedAt: serverTimestamp(),
          });
          setProfile((prev) => (prev ? { ...prev, displayName: data.displayName.trim(), phone: data.phone.trim() } : prev));
        } catch (err) {
          handleFirestoreError(err, OperationType.UPDATE, path);
        }
      } else {
        setGuestState((prev) => ({
          ...prev,
          profile: prev.profile
            ? { ...prev.profile, displayName: data.displayName.trim(), phone: data.phone.trim() }
            : prev.profile,
        }));
      }
      showToast('Profile updated');
    },
    [firebaseUser, showToast]
  );

  const addToCart = useCallback(
    async (product: Product, variant: string, qty = 1) => {
      const safeId = `${product.id}_${variant.replace(/[^a-zA-Z0-9_-]/g, '_')}`.slice(0, 64);
      const existing = cart.find((c) => c.id === safeId);
      const nextQty = Math.min(99, (existing?.quantity || 0) + qty);

      if (firebaseUser) {
        const uid = firebaseUser.uid;
        const cartCol = `users/${uid}/cart`;
        try {
          if (existing) {
            await updateDoc(doc(db, cartCol, safeId), {
              quantity: nextQty,
              variant,
              updatedAt: serverTimestamp(),
            });
          } else {
            await setDoc(doc(db, cartCol, safeId), {
              ownerId: uid,
              productId: product.id,
              title: product.title,
              price: product.price,
              variant,
              quantity: nextQty,
              updatedAt: serverTimestamp(),
            });
          }
          setCart((prev) => {
            if (existing) {
              return prev.map((c) => (c.id === safeId ? { ...c, quantity: nextQty } : c));
            }
            return [
              ...prev,
              { id: safeId, productId: product.id, title: product.title, price: product.price, variant, quantity: nextQty },
            ];
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.WRITE, cartCol);
        }
      } else {
        setGuestState((prev) => {
          const found = prev.cart.find((c) => c.id === safeId);
          const nextCart = found
            ? prev.cart.map((c) => (c.id === safeId ? { ...c, quantity: Math.min(99, c.quantity + qty) } : c))
            : [
                ...prev.cart,
                { id: safeId, productId: product.id, title: product.title, price: product.price, variant, quantity: qty },
              ];
          return { ...prev, cart: nextCart };
        });
      }
      showToast(`Added ${product.title} to cart`);
    },
    [cart, firebaseUser, showToast]
  );

  const updateCartQty = useCallback(
    async (itemId: string, delta: number) => {
      const target = cart.find((c) => c.id === itemId);
      if (!target) return;
      const nextQty = target.quantity + delta;

      if (nextQty <= 0) {
        if (firebaseUser) {
          const path = `users/${firebaseUser.uid}/cart/${itemId}`;
          try {
            await deleteDoc(doc(db, `users/${firebaseUser.uid}/cart`, itemId));
            setCart((prev) => prev.filter((c) => c.id !== itemId));
          } catch (err) {
            handleFirestoreError(err, OperationType.DELETE, path);
          }
        } else {
          setGuestState((prev) => ({ ...prev, cart: prev.cart.filter((c) => c.id !== itemId) }));
        }
        return;
      }

      const clamped = Math.min(99, nextQty);
      if (firebaseUser) {
        const path = `users/${firebaseUser.uid}/cart/${itemId}`;
        try {
          await updateDoc(doc(db, `users/${firebaseUser.uid}/cart`, itemId), {
            quantity: clamped,
            updatedAt: serverTimestamp(),
          });
          setCart((prev) => prev.map((c) => (c.id === itemId ? { ...c, quantity: clamped } : c)));
        } catch (err) {
          handleFirestoreError(err, OperationType.UPDATE, path);
        }
      } else {
        setGuestState((prev) => ({
          ...prev,
          cart: prev.cart.map((c) => (c.id === itemId ? { ...c, quantity: clamped } : c)),
        }));
      }
    },
    [cart, firebaseUser]
  );

  const removeCartItem = useCallback(
    async (itemId: string) => {
      if (firebaseUser) {
        const path = `users/${firebaseUser.uid}/cart/${itemId}`;
        try {
          await deleteDoc(doc(db, `users/${firebaseUser.uid}/cart`, itemId));
          setCart((prev) => prev.filter((c) => c.id !== itemId));
        } catch (err) {
          handleFirestoreError(err, OperationType.DELETE, path);
        }
      } else {
        setGuestState((prev) => ({ ...prev, cart: prev.cart.filter((c) => c.id !== itemId) }));
      }
    },
    [firebaseUser]
  );

  const clearCart = useCallback(async () => {
    if (firebaseUser) {
      const cartCol = `users/${firebaseUser.uid}/cart`;
      try {
        const batch = writeBatch(db);
        cart.forEach((item) => batch.delete(doc(db, cartCol, item.id)));
        await batch.commit();
        setCart([]);
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, cartCol);
      }
    } else {
      setGuestState((prev) => ({ ...prev, cart: [] }));
    }
  }, [cart, firebaseUser]);

  const toggleWishlist = useCallback(
    async (productId: string) => {
      const exists = wishlist.includes(productId);
      if (firebaseUser) {
        const uid = firebaseUser.uid;
        const path = `users/${uid}/wishlist/${productId}`;
        try {
          if (exists) {
            await deleteDoc(doc(db, `users/${uid}/wishlist`, productId));
            setWishlist((prev) => prev.filter((id) => id !== productId));
            showToast('Removed from Wishlist');
          } else {
            await setDoc(doc(db, `users/${uid}/wishlist`, productId), {
              ownerId: uid,
              productId,
              createdAt: serverTimestamp(),
            });
            setWishlist((prev) => [...prev, productId]);
            showToast('Saved to Wishlist');
          }
        } catch (err) {
          handleFirestoreError(err, OperationType.WRITE, path);
        }
      } else {
        setGuestState((prev) => ({
          ...prev,
          wishlist: exists ? prev.wishlist.filter((id) => id !== productId) : [...prev.wishlist, productId],
        }));
        showToast(exists ? 'Removed from Wishlist' : 'Saved to Wishlist');
      }
    },
    [firebaseUser, showToast, wishlist]
  );

  // Cart totals & coupon calculation
  const cartSubtotal = useMemo(() => cart.reduce((sum, item) => sum + item.price * item.quantity, 0), [cart]);

  const activeCoupon = useMemo(
    () => COUPONS.find((c) => c.code === appliedCouponCode.toUpperCase()) || null,
    [appliedCouponCode]
  );

  const cartDiscount = useMemo(() => {
    if (!activeCoupon || cartSubtotal < activeCoupon.minSubtotal) return 0;
    if (activeCoupon.type === 'percent') return Math.round((cartSubtotal * activeCoupon.value) / 100);
    if (activeCoupon.type === 'fixed') return Math.min(cartSubtotal, activeCoupon.value);
    return 0;
  }, [activeCoupon, cartSubtotal]);

  const cartDeliveryFee = useMemo(() => {
    if (cartSubtotal === 0) return 0;
    if (activeCoupon?.type === 'shipping') return 0;
    return cartSubtotal >= 120 ? 0 : 8;
  }, [activeCoupon, cartSubtotal]);

  const cartTotal = useMemo(
    () => Math.max(0, cartSubtotal - cartDiscount + cartDeliveryFee),
    [cartSubtotal, cartDiscount, cartDeliveryFee]
  );

  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);

  const applyCoupon = useCallback(
    (code: string) => {
      const clean = code.trim().toUpperCase();
      const found = COUPONS.find((c) => c.code === clean);
      if (!found) {
        return { ok: false, message: 'Invalid coupon code. Try WELCOME15, SAVE20, or FREESHIP.' };
      }
      if (cartSubtotal < found.minSubtotal) {
        return { ok: false, message: `Minimum subtotal of $${found.minSubtotal} required for ${found.code}.` };
      }
      setAppliedCouponCode(found.code);
      return { ok: true, message: `Coupon ${found.code} applied!` };
    },
    [cartSubtotal]
  );

  const removeCoupon = useCallback(() => {
    setAppliedCouponCode('');
  }, []);

  const placeOrder = useCallback(
    async (simulateFailure: boolean, paymentLabelOverride?: string) => {
      if (simulateFailure) {
        return { success: false };
      }

      const addr = addresses.find((a) => a.id === selectedAddressId) || addresses[0];
      const addrText = addr
        ? `${addr.street}${addr.apartment ? `, ${addr.apartment}` : ''}, ${addr.city} ${addr.postalCode || ''}`.trim()
        : 'Road 11, Banani, Dhaka 1213';
      const pm = paymentMethods.find((p) => p.id === selectedPaymentId) || paymentMethods[0];
      const payLabel = paymentLabelOverride || pm?.label || 'Cash on Delivery';

      const orderId = `ord_${Date.now()}`;
      const orderNumber = `ORD-${String(Math.floor(10000 + Math.random() * 89999))}`;
      const itemsSnapshot = cart.map((c) => ({
        productId: c.productId,
        title: c.title,
        price: c.price,
        variant: c.variant,
        quantity: c.quantity,
      }));

      const newOrder: OrderRecord = {
        id: orderId,
        userId: firebaseUser?.uid || 'guest',
        orderNumber,
        items: itemsSnapshot,
        subtotal: cartSubtotal,
        discount: cartDiscount,
        deliveryFee: cartDeliveryFee,
        total: cartTotal,
        couponCode: appliedCouponCode || undefined,
        addressSummary: addrText,
        paymentLabel: payLabel,
        status: 'placed',
        rated: false,
        createdAtIso: new Date().toISOString(),
      };

      if (firebaseUser) {
        const path = `orders/${orderId}`;
        try {
          await setDoc(doc(db, 'orders', orderId), {
            userId: firebaseUser.uid,
            orderNumber,
            items: itemsSnapshot,
            subtotal: cartSubtotal,
            discount: cartDiscount,
            deliveryFee: cartDeliveryFee,
            total: cartTotal,
            ...(appliedCouponCode ? { couponCode: appliedCouponCode } : {}),
            addressSummary: addrText,
            paymentLabel: payLabel,
            status: 'placed',
            rated: false,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
          setOrders((prev) => [newOrder, ...prev]);
        } catch (err) {
          handleFirestoreError(err, OperationType.CREATE, path);
        }
      } else {
        setGuestState((prev) => ({
          ...prev,
          orders: [newOrder, ...prev.orders],
        }));
      }

      await clearCart();
      setAppliedCouponCode('');
      setActiveOrderId(orderId);
      return { success: true, order: newOrder };
    },
    [
      addresses,
      appliedCouponCode,
      cart,
      cartDeliveryFee,
      cartDiscount,
      cartSubtotal,
      cartTotal,
      clearCart,
      firebaseUser,
      paymentMethods,
      selectedAddressId,
      selectedPaymentId,
    ]
  );

  const advanceOrderStatus = useCallback(
    async (orderId: string) => {
      const target = orders.find((o) => o.id === orderId);
      if (!target) return;
      const sequence: OrderStatus[] = ['placed', 'packed', 'transit', 'out_for_delivery', 'delivered'];
      const idx = sequence.indexOf(target.status);
      if (idx < 0 || idx >= sequence.length - 1) return;
      const nextStatus = sequence[idx + 1];

      if (firebaseUser) {
        const path = `orders/${orderId}`;
        try {
          await updateDoc(doc(db, 'orders', orderId), {
            status: nextStatus,
            updatedAt: serverTimestamp(),
          });
          setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status: nextStatus } : o)));
        } catch (err) {
          handleFirestoreError(err, OperationType.UPDATE, path);
        }
      } else {
        setGuestState((prev) => ({
          ...prev,
          orders: prev.orders.map((o) => (o.id === orderId ? { ...o, status: nextStatus } : o)),
        }));
      }
    },
    [firebaseUser, orders]
  );

  const submitReview = useCallback(
    async (orderId: string, productId: string, rating: number, headline: string, comment: string) => {
      const reviewId = `rev_${Date.now()}`;
      const authorName = profile?.displayName || 'Verified Buyer';
      const newReview: ProductReview = {
        id: reviewId,
        userId: firebaseUser?.uid || 'guest',
        orderId,
        productId,
        authorName,
        rating,
        headline: headline.trim() || undefined,
        comment: comment.trim(),
        createdAtIso: new Date().toISOString(),
      };

      if (firebaseUser) {
        const revPath = `reviews/${reviewId}`;
        try {
          await setDoc(doc(db, 'reviews', reviewId), {
            userId: firebaseUser.uid,
            orderId,
            productId,
            authorName,
            rating,
            ...(headline.trim() ? { headline: headline.trim() } : {}),
            comment: comment.trim(),
            createdAt: serverTimestamp(),
          });
          const targetOrder = orders.find((o) => o.id === orderId);
          if (targetOrder && targetOrder.status === 'delivered' && !targetOrder.rated) {
            await updateDoc(doc(db, 'orders', orderId), {
              rated: true,
              updatedAt: serverTimestamp(),
            });
          }
          setReviews((prev) => [newReview, ...prev]);
          setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, rated: true } : o)));
        } catch (err) {
          handleFirestoreError(err, OperationType.CREATE, revPath);
        }
      } else {
        setGuestState((prev) => ({
          ...prev,
          reviews: [newReview, ...prev.reviews],
          orders: prev.orders.map((o) => (o.id === orderId ? { ...o, rated: true } : o)),
        }));
      }
      showToast('Thank you for your review!');
    },
    [firebaseUser, orders, profile?.displayName, showToast]
  );

  const submitSupportTicket = useCallback(
    async (subject: string, message: string) => {
      if (firebaseUser) {
        const ticketId = `tkt_${Date.now()}`;
        const path = `supportTickets/${ticketId}`;
        try {
          await setDoc(doc(db, 'supportTickets', ticketId), {
            userId: firebaseUser.uid,
            subject: subject.trim(),
            message: message.trim(),
            status: 'open',
            createdAt: serverTimestamp(),
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.CREATE, path);
        }
      }
      showToast('Support ticket submitted. Our team will reply shortly.');
    },
    [firebaseUser, showToast]
  );

  const logoutUser = useCallback(async () => {
    if (firebaseUser) {
      await signOut(auth);
    }
    setIsGuest(false);
    setProfile(null);
    setAddresses([]);
    setPaymentMethods([]);
    setCart([]);
    setWishlist([]);
    setOrders([]);
    setHistory([]);
    setScreen('auth-choice');
  }, [firebaseUser]);

  const value: StoreContextValue = {
    screen,
    navigate,
    goBack,
    language,
    setLanguage,
    darkMode,
    toggleDarkMode,
    authReady,
    firebaseUser,
    isGuest,
    profile,
    addresses,
    paymentMethods,
    cart,
    wishlist,
    orders,
    reviews,
    activeProductId,
    openProduct,
    activeCategory,
    setActiveCategory,
    searchQuery,
    setSearchQuery,
    dealsOnly,
    setDealsOnly,
    sortBy,
    setSortBy,
    priceMax,
    setPriceMax,
    minRating,
    setMinRating,
    inStockOnly,
    setInStockOnly,
    recentSearches,
    addRecentSearch,
    appliedCouponCode,
    applyCoupon,
    removeCoupon,
    selectedAddressId,
    setSelectedAddressId,
    selectedPaymentId,
    setSelectedPaymentId,
    activeOrderId,
    setActiveOrderId,
    reviewTargetOrderId,
    setReviewTargetOrderId,
    pendingPhone,
    setPendingPhone,
    pendingName,
    setPendingName,
    toastMessage,
    showToast,
    signInWithGoogleFlow,
    enterGuestMode,
    completePhoneVerification,
    saveAddress,
    deleteAddress,
    savePaymentMethod,
    deletePaymentMethod,
    updateProfileData,
    addToCart,
    updateCartQty,
    removeCartItem,
    clearCart,
    toggleWishlist,
    placeOrder,
    advanceOrderStatus,
    submitReview,
    submitSupportTicket,
    logoutUser,
    cartSubtotal,
    cartDiscount,
    cartDeliveryFee,
    cartTotal,
    cartCount,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
};

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
