import React, { useState } from 'react';
import { Package } from 'lucide-react';
import { Product } from '../types';

interface ProductVisualProps {
  product: Product;
  className?: string;
}

export const ProductVisual: React.FC<ProductVisualProps> = ({ product, className = '' }) => {
  const [imgError, setImgError] = useState(false);

  if (product.image && !imgError) {
    return (
      <img
        src={product.image}
        alt={product.title}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className={`w-full h-full object-cover ${className}`}
      />
    );
  }

  return (
    <div
      className={`w-full h-full flex items-center justify-center bg-[#EFECE6] dark:bg-[#1F1E1B] relative overflow-hidden ${className}`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-black/[0.02] to-black/[0.06] dark:to-white/[0.04]" />
      {product.svgVariant === 'lamp' && (
        <svg viewBox="0 0 200 150" className="w-3/4 h-3/4" aria-hidden="true">
          <ellipse cx="100" cy="128" rx="44" ry="8" fill="#D5CEC2" />
          <rect x="64" y="120" width="72" height="8" rx="4" fill="#B89B5E" />
          <path d="M100 120 L100 54 L132 36" stroke="#2D2B27" strokeWidth="6" strokeLinecap="round" fill="none" />
          <path d="M114 28 L152 46 L142 58 L106 40 Z" fill="#C4A462" />
          <ellipse cx="128" cy="54" rx="18" ry="6" fill="#FDE68A" opacity="0.55" />
        </svg>
      )}
      {product.svgVariant === 'overshirt' && (
        <svg viewBox="0 0 200 150" className="w-3/4 h-3/4" aria-hidden="true">
          <path
            d="M66 28 L86 22 Q100 30 114 22 L134 28 L158 58 L142 70 L132 54 L132 126 L68 126 L68 54 L58 70 L42 58 Z"
            fill="#4A5447"
          />
          <line x1="100" y1="30" x2="100" y2="126" stroke="#363E34" strokeWidth="2" />
          <rect x="74" y="54" width="18" height="20" rx="2" fill="#3C4539" />
          <rect x="108" y="54" width="18" height="20" rx="2" fill="#3C4539" />
          <circle cx="100" cy="46" r="2" fill="#D6D3CD" />
          <circle cx="100" cy="68" r="2" fill="#D6D3CD" />
          <circle cx="100" cy="90" r="2" fill="#D6D3CD" />
        </svg>
      )}
      {product.svgVariant === 'tote' && (
        <svg viewBox="0 0 200 150" className="w-3/4 h-3/4" aria-hidden="true">
          <path d="M76 52 C76 26, 124 26, 124 52" stroke="#7A5638" strokeWidth="6" fill="none" strokeLinecap="round" />
          <rect x="58" y="52" width="84" height="74" rx="8" fill="#E6DFD3" stroke="#CFC5B4" strokeWidth="2" />
          <rect x="76" y="72" width="48" height="36" rx="4" fill="#DCD3C4" />
          <circle cx="76" cy="58" r="2.5" fill="#B89B5E" />
          <circle cx="124" cy="58" r="2.5" fill="#B89B5E" />
        </svg>
      )}
      {product.svgVariant === 'tumbler' && (
        <svg viewBox="0 0 200 150" className="w-3/4 h-3/4" aria-hidden="true">
          <rect x="74" y="28" width="52" height="12" rx="4" fill="#2A2926" />
          <path d="M76 40 L124 40 L118 126 Q100 130 82 126 Z" fill="#6F7670" />
          <rect x="75" y="40" width="50" height="6" fill="#B5B9B4" />
          <line x1="88" y1="54" x2="86" y2="114" stroke="#8C938D" strokeWidth="3" strokeLinecap="round" />
        </svg>
      )}
      {product.svgVariant === 'hoodie' && (
        <svg viewBox="0 0 200 150" className="w-3/4 h-3/4" aria-hidden="true">
          <path d="M74 30 Q100 18 126 30 L120 44 L80 44 Z" fill="#52565E" />
          <path
            d="M66 38 L134 38 L156 72 L140 82 L130 64 L130 124 L70 124 L70 64 L60 82 L44 72 Z"
            fill="#666B75"
          />
          <path d="M80 90 L120 90 L124 112 L76 112 Z" fill="#565B64" />
          <line x1="94" y1="42" x2="94" y2="62" stroke="#E5E7EB" strokeWidth="2" />
          <line x1="106" y1="42" x2="106" y2="62" stroke="#E5E7EB" strokeWidth="2" />
        </svg>
      )}
      {!product.svgVariant && (
        <div className="flex flex-col items-center gap-2 text-[#757068] dark:text-[#A39E93] px-4 text-center">
          <Package className="w-8 h-8 stroke-[1.5]" />
          <span className="text-xs font-medium">{product.brand}</span>
        </div>
      )}
    </div>
  );
};
