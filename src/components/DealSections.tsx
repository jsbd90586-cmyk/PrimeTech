import React from 'react';
import { Truck, Wrench } from 'lucide-react';
import { Product } from '../types/store';
import { ProductCard } from './ProductCard';

interface FlashSaleSectionsProps {
  geyserProducts: Product[];
  washerProducts: Product[];
  compareIds: string[];
  onSelectProduct: (p: Product) => void;
  onAddToCart: (p: Product) => void;
  onToggleCompare: (p: Product) => void;
}

export const FlashSaleSections: React.FC<FlashSaleSectionsProps> = ({
  geyserProducts,
  washerProducts,
  compareIds,
  onSelectProduct,
  onAddToCart,
  onToggleCompare,
}) => {
  return (
    <div className="max-w-[1280px] mx-auto px-4 mt-8 space-y-8">
      {/* Section 1: Geyser Flash Sale (matches Screenshot 3 framed blue/indigo gradient border) */}
      <section className="rounded-2xl p-[2px] bg-gradient-to-b from-[#38bdf8] via-[#6366f1] to-[#3b82f6] shadow-sm">
        <div className="bg-[#eef4ff] rounded-[14px] overflow-hidden">
          {/* Top Geyser Banner */}
          <div className="bg-gradient-to-r from-[#082f49] via-[#0c4a6e] to-[#1e3a8a] text-white p-4 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <p className="font-bengali text-xs sm:text-sm font-bold text-sky-300">
                শীতের সেরা গিজার কালেকশন · সর্বোচ্চ ৩২% মূল্যছাড়
              </p>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white">
                Geyser &amp; Water Heater Flash Sale
              </h2>
            </div>
            <div className="flex items-center gap-4 text-xs font-bold font-bengali bg-white/10 px-4 py-2.5 rounded-xl backdrop-blur-xs">
              <span className="flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-sky-300" /> ফ্রি হোম ডেলিভারি
              </span>
              <span className="text-white/30">|</span>
              <span className="flex items-center gap-1.5">
                <Wrench className="w-4 h-4 text-amber-300" /> ফ্রি ইনস্টলেশন
              </span>
            </div>
          </div>

          <div className="p-3 sm:p-5 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
            {geyserProducts.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                isCompared={compareIds.includes(p.id)}
                onSelect={onSelectProduct}
                onAddToCart={onAddToCart}
                onToggleCompare={onToggleCompare}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Washing Machine Flash Sale (matches Screenshot 4) */}
      <section className="rounded-2xl p-[2px] bg-gradient-to-b from-[#f97316] via-[#a855f7] to-[#3b82f6] shadow-sm">
        <div className="bg-[#f3f4ff] rounded-[14px] p-4 sm:p-6 space-y-5">
          <div className="text-center">
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              Washing Machine Flash Sale
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Enjoy Discount on Haier, Singer &amp; Midea Washing Machines!
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
            {/* Bengali Editorial Promo Card (matches Screenshot 4 left/top hero tile) */}
            <div className="lg:col-span-4 rounded-xl overflow-hidden bg-gradient-to-br from-[#0f172a] via-[#1e3a8a] to-[#0c4a6e] text-white p-5 sm:p-6 flex flex-col justify-between min-h-[220px]">
              <div className="space-y-2">
                <p className="font-bengali text-xs sm:text-sm text-sky-300 font-semibold">
                  জনপ্রিয় সব ব্র্যান্ডের সেরা
                </p>
                <h3 className="font-bengali text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                  ওয়াশিং মেশিন কিনুন
                </h3>
                <div className="inline-block mt-2 bg-white/10 border border-white/20 rounded-lg px-3.5 py-2 font-bengali">
                  <span className="text-xl font-extrabold text-amber-300">২৫,০০০৳</span>{' '}
                  <span className="text-xs font-semibold text-white">পর্যন্ত মূল্যছাড়ে!</span>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-white/15 flex flex-wrap gap-4 font-bengali text-xs text-sky-100">
                <span className="flex items-center gap-1.5">
                  <Truck className="w-4 h-4 text-amber-300" /> ফ্রি ডেলিভারি (Dhaka City)
                </span>
                <span className="flex items-center gap-1.5">
                  <Wrench className="w-4 h-4 text-sky-300" /> ফ্রি ইনস্টলেশন
                </span>
              </div>
            </div>

            {/* 4 Washing Machine Cards */}
            <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-3">
              {washerProducts.map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  isCompared={compareIds.includes(p.id)}
                  onSelect={onSelectProduct}
                  onAddToCart={onAddToCart}
                  onToggleCompare={onToggleCompare}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
