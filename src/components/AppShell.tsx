import React from 'react';
import { ArrowLeft, Grid2X2, Home, Search, ShoppingBag, User } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { t } from '../data/translations';
import { AppScreen } from '../types';

interface AppShellProps {
  title?: string;
  showBack?: boolean;
  hideBottomBar?: boolean;
  children: React.ReactNode;
}

export const AppShell: React.FC<AppShellProps> = ({
  title,
  showBack = false,
  hideBottomBar = false,
  children,
}) => {
  const { screen, navigate, goBack, cartCount, language, setDealsOnly, setActiveCategory, toastMessage } = useStore();

  const isActiveTab = (targets: AppScreen[]) => targets.includes(screen);

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF9F6] dark:bg-[#111110] text-[#171614] dark:text-[#F5F2EC]">
      {/* Desktop 3-Zone Top Bar */}
      <header className="hidden md:block sticky top-0 z-30 bg-[#FBF9F6]/90 dark:bg-[#111110]/90 backdrop-blur-md border-b border-[#E6E0D6] dark:border-[#2E2C28]">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
          <button
            onClick={() => {
              setDealsOnly(false);
              setActiveCategory('all');
              navigate('home');
            }}
            className="font-display text-xl font-semibold tracking-tight whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t(language, 'brand')}
          </button>

          <nav className="flex items-center gap-6 text-sm font-medium text-[#5E5951] dark:text-[#A39E93]">
            <button
              onClick={() => {
                setDealsOnly(false);
                setActiveCategory('all');
                navigate('home');
              }}
              className={`whitespace-nowrap shrink-0 hover:text-[#171614] dark:hover:text-white transition-colors cursor-pointer ${
                screen === 'home' ? 'text-[#171614] dark:text-white underline underline-offset-8' : ''
              }`}
            >
              {t(language, 'home')}
            </button>
            <button
              onClick={() => navigate('categories')}
              className={`whitespace-nowrap shrink-0 hover:text-[#171614] dark:hover:text-white transition-colors cursor-pointer ${
                screen === 'categories' || screen === 'listing'
                  ? 'text-[#171614] dark:text-white underline underline-offset-8'
                  : ''
              }`}
            >
              {t(language, 'categories')}
            </button>
            <button
              onClick={() => {
                setDealsOnly(true);
                setActiveCategory('all');
                navigate('deals');
              }}
              className={`whitespace-nowrap shrink-0 hover:text-[#171614] dark:hover:text-white transition-colors cursor-pointer ${
                screen === 'deals' ? 'text-[#171614] dark:text-white underline underline-offset-8' : ''
              }`}
            >
              {t(language, 'deals')}
            </button>
            <button
              onClick={() => navigate('buy-again')}
              className={`whitespace-nowrap shrink-0 hover:text-[#171614] dark:hover:text-white transition-colors cursor-pointer ${
                screen === 'buy-again' ? 'text-[#171614] dark:text-white underline underline-offset-8' : ''
              }`}
            >
              {t(language, 'buyAgain')}
            </button>
            <button
              onClick={() => navigate('account')}
              className={`whitespace-nowrap shrink-0 hover:text-[#171614] dark:hover:text-white transition-colors cursor-pointer ${
                screen === 'account' ? 'text-[#171614] dark:text-white underline underline-offset-8' : ''
              }`}
            >
              {t(language, 'account')}
            </button>
          </nav>

          <button
            onClick={() => navigate('cart')}
            className="px-4 py-2 rounded-lg bg-[#171614] dark:bg-[#F5F2EC] text-white dark:text-[#171614] text-xs font-semibold flex items-center gap-2 whitespace-nowrap shrink-0 hover:opacity-90 transition-opacity cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>
              {t(language, 'cart')} ({cartCount})
            </span>
          </button>
        </div>
      </header>

      {/* Mobile Compact Top App Bar (52px) */}
      <header className="md:hidden sticky top-0 z-30 h-[52px] px-3 bg-[#FBF9F6]/90 dark:bg-[#111110]/90 backdrop-blur-md border-b border-[#E6E0D6] dark:border-[#2E2C28] flex items-center justify-between gap-2">
        <div className="min-w-[44px] flex items-center">
          {showBack ? (
            <button
              onClick={goBack}
              className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl cursor-pointer"
              aria-label="Back"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
          ) : (
            <button
              onClick={() => navigate('home')}
              className="font-display text-lg font-semibold tracking-tight px-2 whitespace-nowrap cursor-pointer"
            >
              {t(language, 'brand')}
            </button>
          )}
        </div>

        <div className="flex-1 text-center min-w-0">
          <span className="text-sm font-semibold truncate block">{title || ''}</span>
        </div>

        <div className="min-w-[44px] flex items-center justify-end">
          <button
            onClick={() => navigate('search')}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl cursor-pointer"
            aria-label="Search"
          >
            <Search className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className={`flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 py-5 sm:py-8 ${hideBottomBar ? 'pb-24 md:pb-12' : 'pb-24 md:pb-12'}`}>
        {children}
      </main>

      {/* Toast Feedback */}
      {toastMessage && (
        <div className="fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-xl bg-[#171614] dark:bg-[#F5F2EC] text-white dark:text-[#171614] text-xs font-medium shadow-lg whitespace-nowrap max-w-[90vw] truncate">
          {toastMessage}
        </div>
      )}

      {/* Mobile Fixed Bottom Tab Bar */}
      {!hideBottomBar && (
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#FBF9F6]/92 dark:bg-[#111110]/92 backdrop-blur-md border-t border-[#E6E0D6] dark:border-[#2E2C28] pb-safe"
        >
          <div className="grid grid-cols-4 h-16 items-center">
            <button
              onClick={() => {
                setDealsOnly(false);
                setActiveCategory('all');
                navigate('home');
              }}
              className={`min-h-[44px] flex flex-col items-center justify-center gap-1 cursor-pointer ${
                isActiveTab(['home']) ? 'text-[#1D4ED8] dark:text-[#60A5FA]' : 'text-[#6A655D] dark:text-[#8C867C]'
              }`}
            >
              <Home className="w-5 h-5" />
              <span className="text-[10px] font-medium tracking-tight">{t(language, 'home')}</span>
            </button>

            <button
              onClick={() => navigate('categories')}
              className={`min-h-[44px] flex flex-col items-center justify-center gap-1 cursor-pointer ${
                isActiveTab(['categories', 'listing', 'deals', 'search', 'buy-again'])
                  ? 'text-[#1D4ED8] dark:text-[#60A5FA]'
                  : 'text-[#6A655D] dark:text-[#8C867C]'
              }`}
            >
              <Grid2X2 className="w-5 h-5" />
              <span className="text-[10px] font-medium tracking-tight">{t(language, 'shop')}</span>
            </button>

            <button
              onClick={() => navigate('cart')}
              className={`relative min-h-[44px] flex flex-col items-center justify-center gap-1 cursor-pointer ${
                isActiveTab(['cart', 'confirm-address', 'payment', 'retry-payment'])
                  ? 'text-[#1D4ED8] dark:text-[#60A5FA]'
                  : 'text-[#6A655D] dark:text-[#8C867C]'
              }`}
            >
              <div className="relative">
                <ShoppingBag className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-1.5 -right-2 min-w-[16px] h-4 px-1 rounded-full bg-[#1D4ED8] text-white text-[10px] font-mono font-semibold flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </div>
              <span className="text-[10px] font-medium tracking-tight">{t(language, 'cart')}</span>
            </button>

            <button
              onClick={() => navigate('account')}
              className={`min-h-[44px] flex flex-col items-center justify-center gap-1 cursor-pointer ${
                isActiveTab([
                  'account',
                  'edit-profile',
                  'saved-addresses',
                  'payment-methods',
                  'order-history',
                  'wishlist',
                  'help-support',
                  'settings',
                  'track-order',
                  'rate-review',
                ])
                  ? 'text-[#1D4ED8] dark:text-[#60A5FA]'
                  : 'text-[#6A655D] dark:text-[#8C867C]'
              }`}
            >
              <User className="w-5 h-5" />
              <span className="text-[10px] font-medium tracking-tight">{t(language, 'account')}</span>
            </button>
          </div>
        </nav>
      )}
    </div>
  );
};
