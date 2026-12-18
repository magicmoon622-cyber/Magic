import React from 'react';
import { Heart, Plus, Star } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Product } from '../types';
import { ProductVisual } from './ProductVisual';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { openProduct, addToCart, toggleWishlist, wishlist, language } = useStore();
  const isSaved = wishlist.includes(product.id);
  const title = language === 'bn' ? product.titleBn : product.title;
  const category = language === 'bn' ? product.categoryLabelBn : product.categoryLabel;

  return (
    <article className="group bg-white dark:bg-[#1B1A18] rounded-2xl border border-[#E6E0D6] dark:border-[#2E2C28] overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5">
      <div className="relative aspect-[4/3] bg-[#EFECE6] dark:bg-[#22201D] overflow-hidden">
        <button
          onClick={() => openProduct(product.id)}
          className="w-full h-full block text-left cursor-pointer"
          aria-label={title}
        >
          <ProductVisual product={product} className="group-hover:scale-[1.02] transition-transform duration-300" />
        </button>

        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          aria-label={isSaved ? 'Remove from wishlist' : 'Save to wishlist'}
          className="absolute top-2.5 right-2.5 min-w-[40px] min-h-[40px] rounded-full bg-white/90 dark:bg-[#171614]/85 backdrop-blur-sm flex items-center justify-center text-[#171614] dark:text-white cursor-pointer"
        >
          <Heart className={`w-4 h-4 ${isSaved ? 'fill-[#DC2626] text-[#DC2626]' : ''}`} />
        </button>
      </div>

      <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#6A655D] dark:text-[#A39E93] truncate">
            <span>{category}</span>
            <span aria-hidden="true">·</span>
            <span>{product.brand}</span>
            {product.tag && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-[#1D4ED8] dark:text-[#60A5FA]">{product.tag}</span>
              </>
            )}
          </div>

          <button
            onClick={() => openProduct(product.id)}
            className="text-left block w-full cursor-pointer"
          >
            <h3 className="text-sm sm:text-base font-semibold leading-snug line-clamp-2 group-hover:text-[#1D4ED8] dark:group-hover:text-[#60A5FA] transition-colors">
              {title}
            </h3>
          </button>

          <div className="flex items-center gap-1.5 text-xs text-[#6A655D] dark:text-[#A39E93]">
            <Star className="w-3.5 h-3.5 fill-[#D97706] text-[#D97706]" />
            <span className="font-mono tabular-nums font-medium text-[#171614] dark:text-[#F5F2EC]">
              {product.rating.toFixed(1)}
            </span>
            <span>({product.reviewCount})</span>
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 pt-1 border-t border-[#F0ECE4] dark:border-[#2A2824]">
          <div className="flex items-baseline gap-1.5 font-mono tabular-nums">
            <span className="text-[15px] font-semibold">${product.price}</span>
            {product.originalPrice && (
              <span className="text-xs text-[#8C867C] line-through">${product.originalPrice}</span>
            )}
          </div>

          <button
            onClick={() => product.inStock && addToCart(product, product.variants[0], 1)}
            disabled={!product.inStock}
            aria-label={`Add ${title} to cart`}
            className="min-h-[38px] px-3 rounded-xl bg-[#171614] dark:bg-[#F5F2EC] text-white dark:text-[#171614] text-xs font-semibold flex items-center gap-1 disabled:opacity-40 active:scale-[0.97] transition-transform cursor-pointer whitespace-nowrap shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{product.inStock ? 'Add' : 'Sold Out'}</span>
          </button>
        </div>
      </div>
    </article>
  );
};
