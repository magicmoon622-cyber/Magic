import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronRight,
  Clock,
  Heart,
  MapPin,
  Minus,
  Plus,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Star,
  Tag,
  X,
} from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { ProductCard } from '../components/ProductCard';
import { ProductVisual } from '../components/ProductVisual';
import { useStore } from '../context/StoreContext';
import { CATEGORIES, COUPONS, HERO_IMAGE, PRODUCTS } from '../data/catalog';
import { t } from '../data/translations';
import { CategoryId, SortOption } from '../types';

export const HomeScreen: React.FC = () => {
  const {
    addresses,
    navigate,
    setActiveCategory,
    setDealsOnly,
    language,
    openProduct,
  } = useStore();

  const activeAddress = addresses.find((a) => a.isDefault) || addresses[0];
  const featured = PRODUCTS.slice(0, 6);

  return (
    <AppShell title={t(language, 'brand')}>
      <div className="space-y-8">
        {/* Address + Search Trigger Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <button
            onClick={() => navigate('saved-addresses')}
            className="min-h-[44px] flex items-center gap-2 text-left text-xs sm:text-sm text-[#5E5951] dark:text-[#A39E93] hover:text-[#171614] dark:hover:text-white cursor-pointer"
          >
            <MapPin className="w-4 h-4 text-[#1D4ED8] dark:text-[#60A5FA] shrink-0" />
            <span className="truncate max-w-[280px] sm:max-w-md">
              {t(language, 'deliverTo')}:{' '}
              <strong className="font-semibold text-[#171614] dark:text-[#F5F2EC]">
                {activeAddress ? `${activeAddress.label} · ${activeAddress.street}, ${activeAddress.city}` : 'Set Delivery Address'}
              </strong>
            </span>
            <ChevronRight className="w-4 h-4 shrink-0" />
          </button>

          <button
            onClick={() => navigate('search')}
            className="h-11 sm:w-80 px-4 rounded-xl bg-white dark:bg-[#1B1A18] border border-[#E6E0D6] dark:border-[#2E2C28] flex items-center gap-2.5 text-sm text-[#6A655D] dark:text-[#A39E93] hover:border-[#1D4ED8] transition-colors cursor-pointer"
          >
            <Search className="w-4 h-4 shrink-0" />
            <span className="truncate">{t(language, 'searchPlaceholder')}</span>
          </button>
        </div>

        {/* Section 1: Storefront Hero */}
        <section className="relative rounded-3xl overflow-hidden bg-[#171614] text-white border border-[#E6E0D6] dark:border-[#2E2C28]">
          <div className="grid lg:grid-cols-2 items-stretch">
            <div className="p-6 sm:p-10 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <p className="text-xs font-medium text-[#D6D3CD]">Seasonal Edition · 2026</p>
                <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight leading-[1.15] text-balance">
                  {language === 'bn'
                    ? 'শান্ত ও পরিপাটি জীবনের নির্বাচিত পণ্য'
                    : 'Considered objects for everyday rituals'}
                </h1>
                <p className="text-sm text-[#D6D3CD] max-w-md leading-relaxed">
                  {t(language, 'tagline')}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={() => {
                    setDealsOnly(false);
                    setActiveCategory('all');
                    navigate('listing');
                  }}
                  className="h-11 px-5 rounded-xl bg-[#FBF9F6] text-[#171614] text-sm font-semibold flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Explore Catalog</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => openProduct('prod-headphones-01')}
                  className="h-11 px-4 rounded-xl border border-white/25 text-sm font-medium text-white hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  View Flagship Audio
                </button>
              </div>
            </div>

            <div className="aspect-[16/10] lg:aspect-auto lg:h-full min-h-[220px]">
              <img
                src={HERO_IMAGE}
                alt="Curated everyday essentials collection"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* Section 2: Flowchart Primary Entry Points (Search, Categories, Deals & Offers, Buy Again) */}
        <section className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <button
            onClick={() => navigate('search')}
            className="p-4 rounded-2xl bg-white dark:bg-[#1B1A18] border border-[#E6E0D6] dark:border-[#2E2C28] flex items-center gap-3 text-left hover:border-[#1D4ED8] transition-colors cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-[#EFECE6] dark:bg-[#262420] flex items-center justify-center shrink-0">
              <Search className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="text-sm font-semibold truncate">Search</div>
              <div className="text-xs text-[#6A655D] dark:text-[#A39E93] truncate">Find goods</div>
            </div>
          </button>

          <button
            onClick={() => navigate('categories')}
            className="p-4 rounded-2xl bg-white dark:bg-[#1B1A18] border border-[#E6E0D6] dark:border-[#2E2C28] flex items-center gap-3 text-left hover:border-[#1D4ED8] transition-colors cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-[#EFECE6] dark:bg-[#262420] flex items-center justify-center shrink-0">
              <SlidersHorizontal className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="text-sm font-semibold truncate">{t(language, 'categories')}</div>
              <div className="text-xs text-[#6A655D] dark:text-[#A39E93] truncate">6 departments</div>
            </div>
          </button>

          <button
            onClick={() => {
              setDealsOnly(true);
              setActiveCategory('all');
              navigate('deals');
            }}
            className="p-4 rounded-2xl bg-white dark:bg-[#1B1A18] border border-[#E6E0D6] dark:border-[#2E2C28] flex items-center gap-3 text-left hover:border-[#1D4ED8] transition-colors cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-[#1D4ED8]/10 text-[#1D4ED8] dark:text-[#60A5FA] flex items-center justify-center shrink-0">
              <Tag className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="text-sm font-semibold truncate">{t(language, 'deals')}</div>
              <div className="text-xs text-[#6A655D] dark:text-[#A39E93] truncate">Up to 20% off</div>
            </div>
          </button>

          <button
            onClick={() => navigate('buy-again')}
            className="p-4 rounded-2xl bg-white dark:bg-[#1B1A18] border border-[#E6E0D6] dark:border-[#2E2C28] flex items-center gap-3 text-left hover:border-[#1D4ED8] transition-colors cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-[#EFECE6] dark:bg-[#262420] flex items-center justify-center shrink-0">
              <RotateCcw className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="text-sm font-semibold truncate">{t(language, 'buyAgain')}</div>
              <div className="text-xs text-[#6A655D] dark:text-[#A39E93] truncate">Quick reorder</div>
            </div>
          </button>
        </section>

        {/* Section 3: Featured Collection */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl sm:text-2xl font-semibold tracking-tight">
              {t(language, 'featuredCollection')}
            </h2>
            <button
              onClick={() => {
                setDealsOnly(false);
                setActiveCategory('all');
                navigate('listing');
              }}
              className="min-h-[44px] px-2 text-sm font-semibold text-[#1D4ED8] dark:text-[#60A5FA] flex items-center gap-1 cursor-pointer"
            >
              <span>{t(language, 'viewAll')}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      </div>
    </AppShell>
  );
};

export const SearchScreen: React.FC = () => {
  const { searchQuery, setSearchQuery, recentSearches, addRecentSearch, navigate, openProduct, language } = useStore();
  const [localQuery, setLocalQuery] = useState(searchQuery);

  const matches = useMemo(() => {
    const q = localQuery.trim().toLowerCase();
    if (!q) return [];
    return PRODUCTS.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.titleBn.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q)
    );
  }, [localQuery]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!localQuery.trim()) return;
    addRecentSearch(localQuery);
    setSearchQuery(localQuery);
    navigate('listing');
  };

  return (
    <AppShell title="Search" showBack>
      <div className="max-w-3xl mx-auto space-y-6">
        <form onSubmit={handleSubmit} className="flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6A655D]" />
            <input
              type="search"
              autoFocus
              value={localQuery}
              onChange={(e) => setLocalQuery(e.target.value)}
              placeholder={t(language, 'searchPlaceholder')}
              className="w-full h-12 pl-10 pr-10 rounded-xl bg-white dark:bg-[#1B1A18] border border-[#E6E0D6] dark:border-[#2E2C28] text-sm focus:outline-none focus:border-[#1D4ED8]"
            />
            {localQuery && (
              <button
                type="button"
                onClick={() => setLocalQuery('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 min-w-[36px] min-h-[36px] flex items-center justify-center text-[#6A655D] cursor-pointer"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <button
            type="submit"
            className="h-12 px-5 rounded-xl bg-[#171614] dark:bg-[#F5F2EC] text-white dark:text-[#171614] text-sm font-semibold cursor-pointer shrink-0"
          >
            Search
          </button>
        </form>

        {!localQuery.trim() && (
          <div className="space-y-4">
            <h2 className="text-xs font-semibold text-[#6A655D] dark:text-[#A39E93]">Recent Searches</h2>
            <div className="flex flex-wrap gap-2">
              {recentSearches.map((item) => (
                <button
                  key={item}
                  onClick={() => {
                    setSearchQuery(item);
                    navigate('listing');
                  }}
                  className="min-h-[40px] px-3.5 rounded-xl bg-white dark:bg-[#1B1A18] border border-[#E6E0D6] dark:border-[#2E2C28] text-xs font-medium flex items-center gap-2 hover:border-[#1D4ED8] cursor-pointer"
                >
                  <Clock className="w-3.5 h-3.5 text-[#8C867C]" />
                  <span>{item}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {localQuery.trim() && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs text-[#6A655D] dark:text-[#A39E93]">
                {matches.length} matching products
              </span>
              {matches.length > 0 && (
                <button
                  onClick={() => {
                    addRecentSearch(localQuery);
                    setSearchQuery(localQuery);
                    navigate('listing');
                  }}
                  className="text-xs font-semibold text-[#1D4ED8] dark:text-[#60A5FA] cursor-pointer"
                >
                  Open in Product Listing
                </button>
              )}
            </div>

            {matches.length === 0 ? (
              <div className="p-8 rounded-2xl bg-white dark:bg-[#1B1A18] border border-[#E6E0D6] dark:border-[#2E2C28] text-center space-y-2">
                <p className="text-sm font-medium">No products matched &ldquo;{localQuery}&rdquo;</p>
                <p className="text-xs text-[#6A655D] dark:text-[#A39E93]">Try searching for headphones, watch, sneakers, kettle, or serum.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {matches.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => openProduct(p.id)}
                    className="p-3 rounded-2xl bg-white dark:bg-[#1B1A18] border border-[#E6E0D6] dark:border-[#2E2C28] flex items-center gap-3 text-left hover:border-[#1D4ED8] cursor-pointer"
                  >
                    <div className="w-16 h-14 rounded-xl overflow-hidden shrink-0">
                      <ProductVisual product={p} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs text-[#6A655D] dark:text-[#A39E93]">{p.brand}</div>
                      <div className="text-sm font-semibold truncate">{p.title}</div>
                      <div className="text-xs font-mono font-semibold mt-0.5">${p.price}</div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-[#8C867C]" />
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </AppShell>
  );
};

export const CategoriesScreen: React.FC = () => {
  const { setActiveCategory, setDealsOnly, setSearchQuery, navigate, language } = useStore();

  const categoryCounts = useMemo(() => {
    const map: Record<string, number> = { all: PRODUCTS.length };
    PRODUCTS.forEach((p) => {
      map[p.category] = (map[p.category] || 0) + 1;
    });
    return map;
  }, []);

  return (
    <AppShell title={t(language, 'categories')} showBack>
      <div className="space-y-6">
        <div className="space-y-1">
          <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight">{t(language, 'categories')}</h1>
          <p className="text-sm text-[#5E5951] dark:text-[#A39E93]">Browse by department to filter and sort products.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CATEGORIES.map((cat) => {
            const sample = PRODUCTS.find((p) => cat.id === 'all' || p.category === cat.id) || PRODUCTS[0];
            return (
              <button
                key={cat.id}
                onClick={() => {
                  setDealsOnly(false);
                  setSearchQuery('');
                  setActiveCategory(cat.id as CategoryId);
                  navigate('listing');
                }}
                className="p-4 rounded-2xl bg-white dark:bg-[#1B1A18] border border-[#E6E0D6] dark:border-[#2E2C28] flex items-center gap-4 text-left hover:border-[#1D4ED8] transition-colors cursor-pointer"
              >
                <div className="w-20 h-16 rounded-xl overflow-hidden shrink-0">
                  <ProductVisual product={sample} />
                </div>
                <div className="flex-1 min-w-0">
                  <h2 className="text-base font-semibold truncate">{language === 'bn' ? cat.labelBn : cat.label}</h2>
                  <p className="text-xs text-[#6A655D] dark:text-[#A39E93] font-mono tabular-nums mt-0.5">
                    {categoryCounts[cat.id] || 0} items
                  </p>
                </div>
                <ChevronRight className="w-5 h-5 text-[#8C867C]" />
              </button>
            );
          })}
        </div>
      </div>
    </AppShell>
  );
};

export const DealsScreen: React.FC = () => {
  const { showToast, navigate, setDealsOnly, language } = useStore();
  const dealProducts = PRODUCTS.filter((p) => p.isDeal);

  return (
    <AppShell title={t(language, 'deals')} showBack>
      <div className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight">{t(language, 'deals')}</h1>
            <p className="text-sm text-[#5E5951] dark:text-[#A39E93]">Seasonal markdowns and verified coupon codes.</p>
          </div>
          <button
            onClick={() => {
              setDealsOnly(true);
              navigate('listing');
            }}
            className="h-10 px-4 rounded-xl bg-[#171614] dark:bg-[#F5F2EC] text-white dark:text-[#171614] text-xs font-semibold cursor-pointer self-start sm:self-auto"
          >
            Filter & Sort Deals
          </button>
        </div>

        {/* Coupons strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {COUPONS.map((coupon) => (
            <div
              key={coupon.code}
              className="p-4 rounded-2xl bg-white dark:bg-[#1B1A18] border border-[#E6E0D6] dark:border-[#2E2C28] flex items-center justify-between gap-3"
            >
              <div>
                <div className="font-mono text-sm font-semibold text-[#1D4ED8] dark:text-[#60A5FA]">{coupon.code}</div>
                <div className="text-xs text-[#5E5951] dark:text-[#A39E93] mt-0.5">
                  {language === 'bn' ? coupon.labelBn : coupon.label}
                </div>
              </div>
              <button
                onClick={() => {
                  navigator.clipboard?.writeText(coupon.code);
                  showToast(`Copied ${coupon.code}`);
                }}
                className="min-h-[38px] px-3 rounded-lg bg-[#EFECE6] dark:bg-[#262420] text-xs font-semibold cursor-pointer shrink-0"
              >
                Copy
              </button>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {dealProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </AppShell>
  );
};

export const BuyAgainScreen: React.FC = () => {
  const { orders, addToCart, navigate, openProduct, language } = useStore();

  const previouslyOrderedProducts = useMemo(() => {
    const seen = new Set<string>();
    const list: { product: (typeof PRODUCTS)[0]; variant: string; lastOrdered: string }[] = [];
    orders.forEach((ord) => {
      ord.items.forEach((item) => {
        if (!seen.has(item.productId)) {
          const found = PRODUCTS.find((p) => p.id === item.productId);
          if (found) {
            seen.add(item.productId);
            list.push({ product: found, variant: item.variant, lastOrdered: ord.orderNumber });
          }
        }
      });
    });
    if (list.length === 0) {
      return PRODUCTS.slice(0, 4).map((p) => ({
        product: p,
        variant: p.variants[0],
        lastOrdered: 'Popular Essential',
      }));
    }
    return list;
  }, [orders]);

  return (
    <AppShell title={t(language, 'buyAgain')} showBack>
      <div className="space-y-6">
        <div className="space-y-1">
          <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight">{t(language, 'buyAgain')}</h1>
          <p className="text-sm text-[#5E5951] dark:text-[#A39E93]">
            Quick one-tap reorder from your past purchases straight to Cart.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {previouslyOrderedProducts.map(({ product, variant, lastOrdered }) => (
            <div
              key={product.id}
              className="p-4 rounded-2xl bg-white dark:bg-[#1B1A18] border border-[#E6E0D6] dark:border-[#2E2C28] flex items-center gap-4"
            >
              <button
                onClick={() => openProduct(product.id)}
                className="w-24 h-20 rounded-xl overflow-hidden shrink-0 cursor-pointer"
              >
                <ProductVisual product={product} />
              </button>
              <div className="flex-1 min-w-0 space-y-1">
                <div className="text-[11px] text-[#6A655D] dark:text-[#A39E93]">
                  {lastOrdered} · {variant}
                </div>
                <button onClick={() => openProduct(product.id)} className="text-left block w-full cursor-pointer">
                  <h2 className="text-sm font-semibold truncate">{product.title}</h2>
                </button>
                <div className="font-mono text-sm font-semibold">${product.price}</div>
              </div>
              <button
                onClick={async () => {
                  await addToCart(product, variant, 1);
                  navigate('cart');
                }}
                className="h-10 px-3.5 rounded-xl bg-[#171614] dark:bg-[#F5F2EC] text-white dark:text-[#171614] text-xs font-semibold cursor-pointer shrink-0 whitespace-nowrap"
              >
                Add & Cart
              </button>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
};

export const ProductListingScreen: React.FC = () => {
  const {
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
    language,
  } = useStore();

  const [sheetOpen, setSheetOpen] = useState(false);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      if (activeCategory !== 'all' && p.category !== activeCategory) return false;
      if (dealsOnly && !p.isDeal) return false;
      if (p.price > priceMax) return false;
      if (p.rating < minRating) return false;
      if (inStockOnly && !p.inStock) return false;
      if (q) {
        const hay = `${p.title} ${p.titleBn} ${p.brand} ${p.categoryLabel}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    if (sortBy === 'price-asc') sorted.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') sorted.sort((a, b) => b.price - a.price);
    if (sortBy === 'rating') sorted.sort((a, b) => b.rating - a.rating);
    if (sortBy === 'discount') {
      sorted.sort((a, b) => ((b.originalPrice || b.price) - b.price) - ((a.originalPrice || a.price) - a.price));
    }
    return sorted;
  }, [activeCategory, dealsOnly, inStockOnly, minRating, priceMax, searchQuery, sortBy]);

  return (
    <AppShell title="Product Listing" showBack>
      <div className="space-y-5">
        {/* Controls Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl font-semibold tracking-tight">
              {dealsOnly ? t(language, 'deals') : CATEGORIES.find((c) => c.id === activeCategory)?.label || 'Catalog'}
            </h1>
            <p className="text-xs text-[#6A655D] dark:text-[#A39E93] font-mono tabular-nums mt-0.5">
              {filtered.length} products
              {searchQuery ? ` · "${searchQuery}"` : ''}
            </p>
          </div>

          <div className="flex items-center gap-2">
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="h-10 px-3 rounded-xl border border-[#E6E0D6] dark:border-[#2E2C28] text-xs font-medium flex items-center gap-1 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                <span>Clear search</span>
              </button>
            )}
            <button
              onClick={() => setSheetOpen(true)}
              className="h-10 px-4 rounded-xl bg-white dark:bg-[#1B1A18] border border-[#E6E0D6] dark:border-[#2E2C28] text-xs font-semibold flex items-center gap-2 cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>{t(language, 'filterSort')}</span>
            </button>
          </div>
        </div>

        {/* Interactive Category Segmented Bar */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id as CategoryId)}
              className={`min-h-[38px] px-3.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-[#171614] dark:bg-[#F5F2EC] text-white dark:text-[#171614]'
                  : 'bg-[#EFECE6] dark:bg-[#1F1E1B] text-[#5E5951] dark:text-[#A39E93] hover:text-[#171614]'
              }`}
            >
              {language === 'bn' ? cat.labelBn : cat.label}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="p-10 rounded-2xl bg-white dark:bg-[#1B1A18] border border-[#E6E0D6] dark:border-[#2E2C28] text-center space-y-3">
            <p className="text-sm font-semibold">No products match your active filters.</p>
            <button
              onClick={() => {
                setActiveCategory('all');
                setDealsOnly(false);
                setSearchQuery('');
                setPriceMax(400);
                setMinRating(0);
                setInStockOnly(false);
                setSortBy('featured');
              }}
              className="h-10 px-4 rounded-xl bg-[#171614] dark:bg-[#F5F2EC] text-white dark:text-[#171614] text-xs font-semibold cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>

      {/* Filter & Sort Bottom Sheet / Modal */}
      {sheetOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center">
          <div className="w-full sm:max-w-md bg-[#FBF9F6] dark:bg-[#1B1A18] rounded-t-3xl sm:rounded-3xl p-5 sm:p-6 space-y-5 max-h-[85vh] overflow-y-auto">
            <div className="w-10 h-1.5 bg-[#D8D2C8] dark:bg-[#3A3732] rounded-full mx-auto sm:hidden" />

            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">{t(language, 'filterSort')}</h2>
              <button
                onClick={() => setSheetOpen(false)}
                className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl cursor-pointer"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-[#5E5951] dark:text-[#A39E93]">Sort By</label>
              <div className="grid grid-cols-2 gap-2">
                {(
                  [
                    { id: 'featured', label: 'Featured' },
                    { id: 'price-asc', label: 'Price: Low to High' },
                    { id: 'price-desc', label: 'Price: High to Low' },
                    { id: 'rating', label: 'Top Rated' },
                  ] as { id: SortOption; label: string }[]
                ).map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => setSortBy(opt.id)}
                    className={`h-10 px-3 rounded-xl text-xs font-medium text-left border cursor-pointer ${
                      sortBy === opt.id
                        ? 'border-[#1D4ED8] bg-[#1D4ED8]/10 text-[#1D4ED8] dark:text-[#60A5FA]'
                        : 'border-[#E6E0D6] dark:border-[#2E2C28] bg-white dark:bg-[#141311]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-[#5E5951] dark:text-[#A39E93]">Max Price</span>
                <span className="font-mono tabular-nums">${priceMax}</span>
              </div>
              <input
                type="range"
                min={40}
                max={400}
                step={10}
                value={priceMax}
                onChange={(e) => setPriceMax(Number(e.target.value))}
                className="w-full accent-[#1D4ED8]"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-[#5E5951] dark:text-[#A39E93]">Minimum Rating</label>
              <div className="flex gap-2">
                {[0, 4.5, 4.8].map((r) => (
                  <button
                    key={r}
                    onClick={() => setMinRating(r)}
                    className={`h-10 px-3.5 rounded-xl text-xs font-medium border cursor-pointer ${
                      minRating === r
                        ? 'border-[#1D4ED8] bg-[#1D4ED8]/10 text-[#1D4ED8] dark:text-[#60A5FA]'
                        : 'border-[#E6E0D6] dark:border-[#2E2C28]'
                    }`}
                  >
                    {r === 0 ? 'Any' : `${r}+ ★`}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between py-2">
              <span className="text-sm font-medium">In Stock Only</span>
              <button
                onClick={() => setInStockOnly(!inStockOnly)}
                className={`w-12 h-7 rounded-full transition-colors p-1 cursor-pointer ${
                  inStockOnly ? 'bg-[#1D4ED8]' : 'bg-[#D8D2C8] dark:bg-[#3A3732]'
                }`}
                aria-label="Toggle in stock only"
              >
                <div
                  className={`w-5 h-5 rounded-full bg-white transition-transform ${
                    inStockOnly ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                onClick={() => {
                  setSortBy('featured');
                  setPriceMax(400);
                  setMinRating(0);
                  setInStockOnly(false);
                  setDealsOnly(false);
                }}
                className="flex-1 h-12 rounded-xl border border-[#E6E0D6] dark:border-[#2E2C28] text-sm font-semibold cursor-pointer"
              >
                Reset
              </button>
              <button
                onClick={() => setSheetOpen(false)}
                className="flex-1 h-12 rounded-xl bg-[#171614] dark:bg-[#F5F2EC] text-white dark:text-[#171614] text-sm font-semibold cursor-pointer"
              >
                Apply ({filtered.length})
              </button>
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
};

export const ProductDetailsScreen: React.FC = () => {
  const { activeProductId, addToCart, navigate, wishlist, toggleWishlist, reviews, language } = useStore();
  const product = PRODUCTS.find((p) => p.id === activeProductId) || PRODUCTS[0];
  const [selectedVariant, setSelectedVariant] = useState(product.variants[0]);
  const [qty, setQty] = useState(1);

  const productReviews = reviews.filter((r) => r.productId === product.id);
  const isSaved = wishlist.includes(product.id);
  const title = language === 'bn' ? product.titleBn : product.title;
  const description = language === 'bn' ? product.descriptionBn : product.description;

  return (
    <AppShell title={product.brand} showBack hideBottomBar>
      <div className="space-y-10">
        <div className="grid lg:grid-cols-2 gap-6 lg:gap-10 items-start">
          {/* Gallery */}
          <div className="aspect-[4/3] rounded-3xl overflow-hidden bg-[#EFECE6] dark:bg-[#1F1E1B] border border-[#E6E0D6] dark:border-[#2E2C28]">
            <ProductVisual product={product} />
          </div>

          {/* Contiguous Purchase Module */}
          <div className="space-y-6">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-[#6A655D] dark:text-[#A39E93]">
                  {product.categoryLabel} · {product.brand}
                </span>
                <button
                  onClick={() => toggleWishlist(product.id)}
                  className="min-h-[40px] px-3 rounded-xl border border-[#E6E0D6] dark:border-[#2E2C28] flex items-center gap-1.5 text-xs font-medium cursor-pointer"
                >
                  <Heart className={`w-4 h-4 ${isSaved ? 'fill-[#DC2626] text-[#DC2626]' : ''}`} />
                  <span>{isSaved ? 'Saved' : 'Save'}</span>
                </button>
              </div>

              <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-balance">{title}</h1>

              <div className="flex items-center gap-3 pt-1">
                <div className="flex items-baseline gap-2 font-mono tabular-nums">
                  <span className="text-2xl font-semibold">${product.price}</span>
                  {product.originalPrice && (
                    <span className="text-sm text-[#8C867C] line-through">${product.originalPrice}</span>
                  )}
                </div>
                <span className="text-[#8C867C]">·</span>
                <div className="flex items-center gap-1 text-sm">
                  <Star className="w-4 h-4 fill-[#D97706] text-[#D97706]" />
                  <span className="font-mono font-semibold">{product.rating.toFixed(1)}</span>
                  <span className="text-xs text-[#6A655D] dark:text-[#A39E93]">({product.reviewCount + productReviews.length})</span>
                </div>
              </div>
            </div>

            <p className="text-sm text-[#5E5951] dark:text-[#A39E93] leading-relaxed">{description}</p>

            {/* Variant Selector */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-[#5E5951] dark:text-[#A39E93]">Select Variant</label>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((variant) => (
                  <button
                    key={variant}
                    onClick={() => setSelectedVariant(variant)}
                    className={`min-h-[40px] px-3.5 rounded-xl text-xs font-medium border flex items-center gap-1.5 cursor-pointer ${
                      selectedVariant === variant
                        ? 'border-[#171614] dark:border-[#F5F2EC] bg-[#171614] dark:bg-[#F5F2EC] text-white dark:text-[#171614]'
                        : 'border-[#E6E0D6] dark:border-[#2E2C28] bg-white dark:bg-[#1B1A18]'
                    }`}
                  >
                    {selectedVariant === variant && <Check className="w-3.5 h-3.5" />}
                    <span>{variant}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Specs */}
            <div className="border-t border-b border-[#E6E0D6] dark:border-[#2E2C28] py-4 space-y-2.5">
              {product.specs.map((spec) => (
                <div key={spec.label} className="flex items-center justify-between text-xs sm:text-sm">
                  <span className="text-[#6A655D] dark:text-[#A39E93]">{spec.label}</span>
                  <span className="font-medium font-mono tabular-nums">{spec.value}</span>
                </div>
              ))}
            </div>

            {/* Desktop Add to Cart Row */}
            <div className="hidden md:flex items-center gap-3">
              <div className="h-12 px-2 rounded-xl border border-[#E6E0D6] dark:border-[#2E2C28] bg-white dark:bg-[#1B1A18] flex items-center gap-3">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-[#EFECE6] dark:hover:bg-[#2A2824] cursor-pointer"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-6 text-center font-mono font-semibold text-sm tabular-nums">{qty}</span>
                <button
                  onClick={() => setQty((q) => Math.min(20, q + 1))}
                  className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-[#EFECE6] dark:hover:bg-[#2A2824] cursor-pointer"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                onClick={async () => {
                  await addToCart(product, selectedVariant, qty);
                  navigate('cart');
                }}
                disabled={!product.inStock}
                className="flex-1 h-12 rounded-xl bg-[#171614] dark:bg-[#F5F2EC] text-white dark:text-[#171614] text-sm font-semibold disabled:opacity-40 cursor-pointer"
              >
                {product.inStock ? `${t(language, 'addToCart')} · $${product.price * qty}` : t(language, 'outOfStock')}
              </button>
            </div>
          </div>
        </div>

        {/* Customer Reviews */}
        <section className="space-y-4 pt-4 border-t border-[#E6E0D6] dark:border-[#2E2C28]">
          <h2 className="font-display text-xl font-semibold">Verified Customer Reviews</h2>
          {productReviews.length === 0 ? (
            <p className="text-sm text-[#6A655D] dark:text-[#A39E93]">
              Reviews appear here once customers receive and rate this product.
            </p>
          ) : (
            <div className="grid sm:grid-cols-2 gap-4">
              {productReviews.map((rev) => (
                <div
                  key={rev.id}
                  className="p-4 rounded-2xl bg-white dark:bg-[#1B1A18] border border-[#E6E0D6] dark:border-[#2E2C28] space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold">{rev.authorName}</span>
                    <div className="flex items-center gap-0.5 text-[#D97706]">
                      {Array.from({ length: rev.rating }).map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                  </div>
                  {rev.headline && <div className="text-xs font-semibold">{rev.headline}</div>}
                  <p className="text-xs text-[#5E5951] dark:text-[#A39E93] leading-relaxed">{rev.comment}</p>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Mobile Sticky Bottom Buy Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 p-4 bg-gradient-to-t from-[#FBF9F6] via-[#FBF9F6] to-transparent dark:from-[#111110] dark:via-[#111110]">
        <div className="flex items-center gap-3">
          <div className="h-12 px-2 rounded-xl border border-[#E6E0D6] dark:border-[#2E2C28] bg-white dark:bg-[#1B1A18] flex items-center gap-2">
            <button
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              className="w-9 h-9 flex items-center justify-center cursor-pointer"
              aria-label="Decrease quantity"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="w-5 text-center font-mono font-semibold text-sm tabular-nums">{qty}</span>
            <button
              onClick={() => setQty((q) => Math.min(20, q + 1))}
              className="w-9 h-9 flex items-center justify-center cursor-pointer"
              aria-label="Increase quantity"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
          <button
            onClick={async () => {
              await addToCart(product, selectedVariant, qty);
              navigate('cart');
            }}
            disabled={!product.inStock}
            className="flex-1 h-12 rounded-xl bg-[#171614] dark:bg-[#F5F2EC] text-white dark:text-[#171614] text-sm font-semibold shadow-lg active:scale-[0.98] transition-transform disabled:opacity-40 cursor-pointer"
          >
            {product.inStock ? `${t(language, 'addToCart')} · $${product.price * qty}` : t(language, 'outOfStock')}
          </button>
        </div>
      </div>
    </AppShell>
  );
};
