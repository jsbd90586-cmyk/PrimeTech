import React from 'react';
import { ShieldCheck, ShoppingBag, GitCompareArrows } from 'lucide-react';
import { Product } from '../types/store';
import { ProductArtwork } from './ProductArtwork';
import { formatTaka } from '../data/products';

interface ProductCardProps {
  product: Product;
  isCompared: boolean;
  onSelect: (p: Product) => void;
  onAddToCart: (p: Product) => void;
  onToggleCompare: (p: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isCompared,
  onSelect,
  onAddToCart,
  onToggleCompare,
}) => {
  const savings = Math.max(0, product.regularPrice - product.price);
  const discountPct =
    product.regularPrice > product.price
      ? Math.round((savings / product.regularPrice) * 100)
      : 0;

  return (
    <article className="group bg-white rounded-xl border border-slate-200/80 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col overflow-hidden">
      {/* Top Save Ribbon + Product Visual Area */}
      <div
        onClick={() => onSelect(product)}
        className="relative cursor-pointer p-3 pt-8 pb-4 bg-white flex flex-col items-center justify-center border-b border-slate-100"
      >
        {savings > 0 && (
          <span className="absolute top-2.5 left-0 bg-[#6e2594] text-white text-[11px] font-bold px-2.5 py-0.5 rounded-r-full tabular-nums">
            Save: {formatTaka(savings)} (-{discountPct}%)
          </span>
        )}

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleCompare(product);
          }}
          title={isCompared ? 'Remove from Compare' : 'Add to Compare'}
          aria-label={isCompared ? 'Remove from Compare' : 'Add to Compare'}
          className={`absolute top-2.5 right-2.5 p-1.5 rounded-lg border text-xs transition-colors ${
            isCompared
              ? 'bg-[#ef4a23] border-[#ef4a23] text-white'
              : 'bg-white border-slate-200 text-slate-500 hover:text-[#ef4a23] hover:border-[#ef4a23]'
          }`}
        >
          <GitCompareArrows className="w-3.5 h-3.5" />
        </button>

        <div className="w-full h-36 sm:h-40 flex items-center justify-center transition-transform duration-200 group-hover:-translate-y-0.5">
          <ProductArtwork
            variant={product.artwork}
            brand={product.brand}
            name={product.name}
            imageUrl={product.imageUrl}
            specs={product.specs}
            className="w-full h-full max-w-[195px]"
          />
        </div>

        {/* Official Warranty Stamp (matches Screenshot 3) */}
        <div className="self-end flex items-center gap-1 mt-1 text-[10px] font-extrabold tracking-tight text-[#0f172a]">
          <ShieldCheck className="w-4 h-4 text-[#f59e0b]" />
          <div className="leading-none text-left">
            <span className="block text-[#081621]">OFFICIAL</span>
            <span className="block text-[8px] font-semibold text-slate-500">WARRANTY</span>
          </div>
        </div>
      </div>

      {/* Product Title, Price & Action */}
      <div className="p-3.5 flex-1 flex flex-col justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">
            {product.brand} · {product.categoryLabel}
          </p>
          <h3
            onClick={() => onSelect(product)}
            className="mt-1 text-xs sm:text-sm font-semibold text-slate-900 hover:text-[#ef4a23] cursor-pointer line-clamp-2 leading-snug"
          >
            {product.name}
          </h3>
        </div>

        <div className="space-y-2.5 pt-1">
          <div className="flex items-baseline gap-2 flex-wrap">
            <span className="text-base sm:text-lg font-extrabold text-[#ef4a23] tabular-nums">
              {formatTaka(product.price)}
            </span>
            {product.regularPrice > product.price && (
              <span className="text-xs text-slate-400 line-through tabular-nums">
                {formatTaka(product.regularPrice)}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => onAddToCart(product)}
            className="w-full py-2 px-3 rounded-lg bg-[#3749bb]/10 hover:bg-[#3749bb] text-[#3749bb] hover:text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Buy Now</span>
          </button>
        </div>
      </div>
    </article>
  );
};
