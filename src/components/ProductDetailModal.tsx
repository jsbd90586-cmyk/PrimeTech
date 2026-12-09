import React, { useState } from 'react';
import { X, ShieldCheck, Check, ShoppingBag, GitCompareArrows, Plus, Minus } from 'lucide-react';
import { Product } from '../types/store';
import { ProductArtwork } from './ProductArtwork';
import { formatTaka } from '../data/products';

interface ProductDetailModalProps {
  product: Product | null;
  isCompared: boolean;
  onClose: () => void;
  onAddToCart: (p: Product, qty: number) => void;
  onBuyNow: (p: Product, qty: number) => void;
  onToggleCompare: (p: Product) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  isCompared,
  onClose,
  onAddToCart,
  onBuyNow,
  onToggleCompare,
}) => {
  const [qty, setQty] = useState(1);

  if (!product) return null;

  const savings = Math.max(0, product.regularPrice - product.price);
  const monthlyEmi = Math.round(product.price / 12);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200">
        {/* Header Bar */}
        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-sm border-b border-slate-200 px-5 py-3.5 flex items-center justify-between gap-4">
          <div className="text-xs font-semibold text-slate-500 truncate">
            Home / {product.categoryLabel} / <span className="text-slate-900">{product.brand}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product view"
            className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-7 grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Left Gallery */}
          <div className="md:col-span-5 bg-white rounded-xl border border-slate-200/80 p-6 flex flex-col items-center justify-center min-h-[260px]">
            <ProductArtwork
              variant={product.artwork}
              brand={product.brand}
              name={product.name}
              imageUrl={product.imageUrl}
              specs={product.specs}
              className="w-full max-w-[260px] h-48 sm:h-56"
            />
            <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-lg">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>{product.officialWarranty}</span>
            </div>
          </div>

          {/* Right Purchase Module */}
          <div className="md:col-span-7 flex flex-col justify-between space-y-5">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
                {product.name}
              </h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                {product.shortDesc}
              </p>

              {/* Price Row */}
              <div className="mt-4 p-4 rounded-xl bg-slate-50 border border-slate-200/80 grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div>
                  <span className="block text-[11px] font-semibold text-slate-500">Cash Discount Price</span>
                  <span className="text-xl font-extrabold text-[#ef4a23] tabular-nums">
                    {formatTaka(product.price)}
                  </span>
                </div>
                <div>
                  <span className="block text-[11px] font-semibold text-slate-500">Regular Price</span>
                  <span className="text-sm font-semibold text-slate-500 line-through tabular-nums">
                    {formatTaka(product.regularPrice)}
                  </span>
                  {savings > 0 && (
                    <span className="block text-[11px] font-bold text-[#6e2594] tabular-nums">
                      Save {formatTaka(savings)}
                    </span>
                  )}
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <span className="block text-[11px] font-semibold text-slate-500">0% EMI (12 Months)</span>
                  <span className="text-sm font-bold text-slate-900 tabular-nums">
                    {formatTaka(monthlyEmi)} / mo
                  </span>
                </div>
              </div>

              {/* Availability */}
              <div className="mt-3 flex items-center gap-4 text-xs font-semibold">
                <span className="flex items-center gap-1 text-emerald-700">
                  <Check className="w-4 h-4" /> In Stock (Dhaka &amp; Nationwide)
                </span>
                <span className="text-slate-400">·</span>
                <span className="text-slate-600">Rating: {product.rating}/5 ({product.reviewsCount} reviews)</span>
              </div>
            </div>

            {/* Qty + CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <div className="flex items-center border border-slate-300 rounded-lg overflow-hidden h-10">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="px-3 h-full hover:bg-slate-100 text-slate-700"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="px-4 text-sm font-bold tabular-nums">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  className="px-3 h-full hover:bg-slate-100 text-slate-700"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  onBuyNow(product, qty);
                  onClose();
                }}
                className="flex-1 min-w-[140px] h-10 px-5 rounded-lg bg-[#ef4a23] hover:bg-[#d93d18] text-white text-sm font-bold transition-colors whitespace-nowrap"
              >
                Buy Now
              </button>

              <button
                type="button"
                onClick={() => {
                  onAddToCart(product, qty);
                  onClose();
                }}
                className="h-10 px-4 rounded-lg bg-[#3749bb] hover:bg-[#2c3a99] text-white text-sm font-bold flex items-center gap-1.5 transition-colors whitespace-nowrap"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Cart</span>
              </button>

              <button
                type="button"
                onClick={() => onToggleCompare(product)}
                className={`h-10 px-3 rounded-lg border text-xs font-bold flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                  isCompared
                    ? 'bg-slate-900 border-slate-900 text-white'
                    : 'border-slate-300 text-slate-700 hover:border-slate-900'
                }`}
              >
                <GitCompareArrows className="w-4 h-4" />
                <span>{isCompared ? 'Compared' : 'Compare'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Key Specifications Table */}
        <div className="px-5 sm:px-7 pb-6">
          <h3 className="text-sm font-bold text-slate-900 mb-3">Key Specifications</h3>
          <div className="border border-slate-200 rounded-xl overflow-hidden divide-y divide-slate-200">
            {Object.entries(product.specs).map(([k, v]) => (
              <div key={k} className="grid grid-cols-12 text-xs sm:text-sm">
                <div className="col-span-5 sm:col-span-4 bg-slate-50 px-4 py-2.5 font-semibold text-slate-600">
                  {k}
                </div>
                <div className="col-span-7 sm:col-span-8 bg-white px-4 py-2.5 font-medium text-slate-900">
                  {v}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
