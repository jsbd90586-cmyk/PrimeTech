import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Smartphone, Laptop, Cpu } from 'lucide-react';
import { CategoryId } from '../types/store';

interface HeroSectionProps {
  onSelectCategory: (c: CategoryId) => void;
  onOpenWinterDeals: () => void;
  onOpenComplain: () => void;
  onOpenPCBuilder: () => void;
}

const SLIDES = [
  {
    id: 'flagship-mobile-audio',
    bg: 'bg-gradient-to-br from-[#6f0606] via-[#a30c0c] to-[#3f0303]',
    kicker: 'Flagship Mobile & Audio Fest',
    titleBn: 'সেরা স্মার্টফোন ও ইয়ারবাডস',
    subtitleBn: 'অফিশিয়াল ওয়ারেন্টি ও ০% ইএমআই সুবিধায়',
    priceTag: '২,৫৯০৳ থেকে শুরু',
    ctaLabel: 'Shop Phones & Audio',
    category: 'mobile' as CategoryId,
  },
  {
    id: 'winter-laptops',
    bg: 'bg-gradient-to-br from-[#172554] via-[#1e3a8a] to-[#0f172a]',
    kicker: 'Great Winter Festival',
    titleBn: 'সেরা ল্যাপটপ ও গ্যাজেট ডিল',
    subtitleBn: '৫০,০০০৳ পর্যন্ত ছাড় ও ফ্রি ডেলিভারি',
    priceTag: '০% EMI · ১২ মাস পর্যন্ত',
    ctaLabel: 'Explore Laptops',
    category: 'laptop' as CategoryId,
  },
  {
    id: 'custom-pc',
    bg: 'bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#374151]',
    kicker: 'Custom PC Builder',
    titleBn: 'নিজের পছন্দের পিসি বিল্ড করুন',
    subtitleBn: 'অফিশিয়াল ওয়ারেন্টি ও ফ্রি অ্যাসেম্বলি',
    priceTag: 'Ryzen & Intel 14th Gen',
    ctaLabel: 'Launch PC Builder',
    category: 'all' as CategoryId,
  },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  onSelectCategory,
  onOpenWinterDeals,
  onOpenComplain,
  onOpenPCBuilder,
}) => {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const current = SLIDES[activeSlide];

  return (
    <section className="max-w-[1280px] mx-auto px-4 pt-4">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* Main Carousel (8 cols on desktop, full width on mobile) */}
        <div
          className={`lg:col-span-8 relative rounded-xl overflow-hidden shadow-sm min-h-[220px] sm:min-h-[320px] lg:min-h-[380px] flex flex-col justify-between p-5 sm:p-8 text-white transition-colors duration-300 ${current.bg}`}
        >
          {/* Ambient Spotlight Beams */}
          <div
            className="pointer-events-none absolute inset-0 opacity-30"
            style={{
              background:
                'radial-gradient(circle at 50% 0%, rgba(255,255,255,0.45) 0%, transparent 60%)',
            }}
          />

          {/* Top Bar inside Hero Slide */}
          <div className="relative z-10 flex items-center justify-between">
            <span className="text-xs font-semibold tracking-wide text-white/85">
              {current.kicker}
            </span>
            <span className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
              {activeSlide === 0 && <Smartphone className="w-4 h-4" />}
              {activeSlide === 1 && <Laptop className="w-4 h-4" />}
              {activeSlide === 2 && <Cpu className="w-4 h-4" />}
              <span>PrimeTech Exclusive</span>
            </span>
          </div>

          {/* Center Hero Content + Vector Hardware Pedestal */}
          <div className="relative z-10 grid grid-cols-12 items-center gap-4 my-auto py-3">
            <div className="col-span-7 sm:col-span-7 space-y-2 sm:space-y-3">
              <h1 className="font-bengali text-2xl sm:text-4xl lg:text-[42px] font-bold leading-tight text-white">
                {current.titleBn}
              </h1>
              <p className="font-bengali text-sm sm:text-xl font-semibold text-amber-300">
                {current.subtitleBn}
              </p>
              <div className="pt-1 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    if (current.id === 'custom-pc') {
                      onOpenPCBuilder();
                    } else {
                      onSelectCategory(current.category);
                    }
                  }}
                  className="px-4 py-2 sm:px-5 sm:py-2.5 rounded-lg bg-[#ef4a23] hover:bg-[#d93d18] text-white text-xs sm:text-sm font-bold shadow-md transition-colors whitespace-nowrap"
                >
                  {current.ctaLabel}
                </button>
                <span className="font-bengali text-xs sm:text-sm font-bold text-white bg-white/15 px-3 py-1.5 rounded-lg backdrop-blur-sm">
                  {current.priceTag}
                </span>
              </div>
            </div>

            {/* Real Studio Product Photography Showcase */}
            <div className="col-span-5 flex items-center justify-center">
              <div className="w-full max-w-[230px] aspect-[4/3] rounded-xl bg-white p-2 sm:p-2.5 shadow-2xl overflow-hidden flex items-center justify-center">
                <img
                  src={
                    activeSlide === 0
                      ? '/src/assets/images/real_product_smartphone_1796805507119.jpg'
                      : activeSlide === 1
                      ? '/src/assets/images/real_product_laptop_1796805505450.jpg'
                      : '/src/assets/images/real_product_monitor_1796805506440.jpg'
                  }
                  alt={current.kicker}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
          </div>

          {/* Slide Navigation Arrows & Indicator Bars */}
          <div className="relative z-10 flex items-center justify-between pt-2">
            <div className="flex items-center gap-2 mx-auto">
              {SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  aria-label={`Show slide ${idx + 1}`}
                  onClick={() => setActiveSlide(idx)}
                  className={`h-1.5 rounded-full transition-all ${
                    idx === activeSlide ? 'w-8 bg-[#ef4a23]' : 'w-5 bg-white/40 hover:bg-white/70'
                  }`}
                />
              ))}
            </div>
          </div>

          <button
            type="button"
            aria-label="Previous slide"
            onClick={() => setActiveSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length)}
            className="hidden sm:flex absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/30 hover:bg-black/50 text-white items-center justify-center transition-colors z-10"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            aria-label="Next slide"
            onClick={() => setActiveSlide((prev) => (prev + 1) % SLIDES.length)}
            className="hidden sm:flex absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/30 hover:bg-black/50 text-white items-center justify-center transition-colors z-10"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Right Side: 2 Stacked Promo Cards on Desktop / 2 Columns on Mobile (matches Screenshot 1) */}
        <div className="lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 gap-3 sm:gap-4">
          {/* Card 1: Great Winter Festival Laptop Deal */}
          <button
            type="button"
            onClick={onOpenWinterDeals}
            className="group relative rounded-xl overflow-hidden bg-gradient-to-br from-[#6d0919] via-[#51071e] to-[#2e0319] text-white p-4 sm:p-5 flex flex-col justify-between text-left shadow-sm hover:brightness-110 transition-all min-h-[155px]"
          >
            <div>
              <p className="text-[11px] font-bold tracking-wide text-amber-300">
                Great Winter Festival
              </p>
              <h2 className="font-bengali text-lg sm:text-2xl font-bold text-amber-200 mt-0.5 leading-snug">
                ল্যাপটপ ডিল
              </h2>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-1.5 text-[11px] font-bold">
              <span className="bg-[#d946ef] text-white px-2 py-1 rounded">
                ৫০,০০০৳ ছাড়
              </span>
              <span className="bg-[#0284c7] text-white px-2 py-1 rounded">
                ফ্রি ডেলিভারি
              </span>
            </div>
          </button>

          {/* Card 2: Complaint or Feedback */}
          <button
            type="button"
            onClick={onOpenComplain}
            className="group relative rounded-xl overflow-hidden bg-gradient-to-br from-[#075985] via-[#0369a1] to-[#1d4ed8] text-white p-4 sm:p-5 flex flex-col justify-between text-left shadow-sm hover:brightness-110 transition-all min-h-[155px]"
          >
            <div>
              <p className="font-bengali text-xs sm:text-sm font-medium text-sky-100">
                প্রাইম টেক নিয়ে আপনার
              </p>
              <h2 className="font-bengali text-lg sm:text-2xl font-bold text-white mt-0.5 leading-tight">
                অভিযোগ বা মতামত
              </h2>
            </div>
            <div className="mt-3">
              <span className="inline-block font-bengali bg-[#f59e0b] group-hover:bg-[#fbbf24] text-slate-950 text-xs font-extrabold px-3.5 py-1.5 rounded-full transition-colors">
                জানান এখানে
              </span>
            </div>
          </button>
        </div>
      </div>

      {/* Marquee Notice Bar (matches Screenshot 1 white ticker pill) */}
      <div className="mt-4 bg-white rounded-full border border-slate-200/80 h-10 px-4 flex items-center overflow-hidden shadow-xs">
        <div className="animate-marquee text-xs sm:text-sm text-slate-700 font-medium">
          <span className="mr-12">
            All PrimeTech branches are open and operational. Enjoy 0% EMI up to 12 months &amp; same-day delivery inside Dhaka City.
          </span>
          <span className="mr-12">
            Great Winter Festival: Save up to 50,000৳ on Laptops, Geysers &amp; Washing Machines with Official Brand Warranty.
          </span>
          <span className="mr-12">
            All PrimeTech branches are open and operational. Enjoy 0% EMI up to 12 months &amp; same-day delivery inside Dhaka City.
          </span>
        </div>
      </div>
    </section>
  );
};
