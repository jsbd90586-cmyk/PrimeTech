import React from 'react';
import {
  Phone,
  MapPin,
  Gift,
  Zap,
  Monitor,
  GitCompareArrows,
  User,
} from 'lucide-react';
import { INFO_TOPICS } from '../data/products';

interface FooterProps {
  compareCount: number;
  onOpenStoreLocator: () => void;
  onOpenInfoTopic: (topic: string) => void;
  onOpenWinterDeals: () => void;
  onOpenOffers: () => void;
  onOpenPCBuilder: () => void;
  onOpenCompare: () => void;
  onOpenAccount: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  compareCount,
  onOpenStoreLocator,
  onOpenInfoTopic,
  onOpenWinterDeals,
  onOpenOffers,
  onOpenPCBuilder,
  onOpenCompare,
  onOpenAccount,
}) => {
  const aboutLinks = Object.keys(INFO_TOPICS);

  return (
    <>
      {/* Editorial Overview Section (matches Screenshot 5) */}
      <section className="max-w-[1280px] mx-auto px-4 mt-10 mb-8">
        <div className="bg-white rounded-xl border border-slate-200/80 p-5 sm:p-8 space-y-5 text-slate-700">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900">
              Leading Computer, Laptop &amp; Gadget Shop in Bangladesh
            </h2>
            <p className="mt-2 text-xs sm:text-sm leading-relaxed">
              PrimeTech Ltd. brings you Flash Sales, Special Offers, Thursday Thunder, Anniversary Offers, and the Great Winter Festival &amp; 12.12 Campaign. We also host gaming events and tournaments for Bangladeshi gamers in partnership with renowned brands like ASUS ROG, Lenovo, and MSI.
            </p>
          </div>

          <div>
            <h3 className="text-base sm:text-lg font-bold text-slate-900">
              Best Price, Product, After-sales Customer Service, &amp; Fastest Delivery
            </h3>
            <p className="mt-2 text-xs sm:text-sm leading-relaxed">
              PrimeTech Ltd. prioritizes every customer inquiry and purchase. We deliver authentic products at competitive prices with official brand warranties and extended after-sales support. Covering all 64 districts of Bangladesh, our distribution hubs operate across Dhaka, Chattogram, Khulna, Rangpur, Gazipur, Rajshahi, and Mymensingh—backed by 15+ dedicated{' '}
              <button
                type="button"
                onClick={onOpenStoreLocator}
                className="text-[#ef4a23] underline underline-offset-2 font-semibold"
              >
                service centers
              </button>{' '}
              and nationwide home computer service.
            </p>
          </div>
        </div>
      </section>

      {/* Dark Navy Footer (matches Screenshot 5) */}
      <footer className="bg-[#081621] text-slate-300 pt-10 pb-24 lg:pb-10">
        <div className="max-w-[1280px] mx-auto px-4 space-y-8">
          {/* Support & Store Locator Pill Cards */}
          <div className="flex flex-col items-center space-y-4">
            <h4 className="text-[11px] font-bold tracking-[0.25em] uppercase text-slate-400">
              Support
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 w-full max-w-xl">
              <a
                href="tel:16793"
                className="rounded-full border border-slate-700/80 bg-[#0c1f2e] hover:border-[#ef4a23] px-6 py-3.5 flex items-center gap-4 transition-colors"
              >
                <span className="pr-4 border-r border-slate-700 text-white">
                  <Phone className="w-5 h-5" />
                </span>
                <div>
                  <span className="block text-[11px] text-slate-400">9 AM - 8 PM</span>
                  <span className="text-lg font-bold text-[#ef4a23] tracking-wide font-mono-num">
                    16793
                  </span>
                </div>
              </a>

              <button
                type="button"
                onClick={onOpenStoreLocator}
                className="rounded-full border border-slate-700/80 bg-[#0c1f2e] hover:border-[#ef4a23] px-6 py-3.5 flex items-center gap-4 text-left transition-colors"
              >
                <span className="pr-4 border-r border-slate-700 text-white">
                  <MapPin className="w-5 h-5" />
                </span>
                <div>
                  <span className="block text-[11px] text-slate-400">Store Locator</span>
                  <span className="text-base font-bold text-[#ef4a23]">
                    Find Our Stores
                  </span>
                </div>
              </button>
            </div>
          </div>

          {/* About Us Links */}
          <div className="text-center space-y-3 pt-2 border-t border-slate-800/80">
            <h4 className="text-[11px] font-bold tracking-[0.25em] uppercase text-slate-400">
              About Us
            </h4>
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-slate-400 max-w-3xl mx-auto">
              {aboutLinks.map((topic, idx) => (
                <React.Fragment key={topic}>
                  <button
                    type="button"
                    onClick={() => onOpenInfoTopic(topic)}
                    className="hover:text-[#ef4a23] transition-colors"
                  >
                    {topic}
                  </button>
                  {idx < aboutLinks.length - 1 && (
                    <span aria-hidden="true" className="text-slate-600">
                      •
                    </span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Copyright */}
          <div className="pt-4 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-slate-500">
            <p>© 2026 PrimeTech Ltd | All rights reserved</p>
            <p>Dhaka · Chattogram · Khulna · Rajshahi · Rangpur · Gazipur · Mymensingh</p>
          </div>
        </div>
      </footer>

      {/* Mobile Bottom Navigation Bar (matches Screenshot 1–5) */}
      <nav
        aria-label="Mobile quick navigation"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#081621] border-t border-slate-800 text-slate-300 h-14 px-2 grid grid-cols-5 items-center"
      >
        <button
          type="button"
          onClick={onOpenOffers}
          className="flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold hover:text-white"
        >
          <Gift className="w-4 h-4" />
          <span>Offers</span>
        </button>
        <button
          type="button"
          onClick={onOpenWinterDeals}
          className="flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold hover:text-white"
        >
          <Zap className="w-4 h-4 text-amber-400" />
          <span>Winter Fest</span>
        </button>
        <button
          type="button"
          onClick={onOpenPCBuilder}
          className="flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold hover:text-white"
        >
          <Monitor className="w-4 h-4 text-sky-400" />
          <span>PC Builder</span>
        </button>
        <button
          type="button"
          onClick={onOpenCompare}
          className="flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold hover:text-white"
        >
          <GitCompareArrows className="w-4 h-4" />
          <span>Compare ({compareCount})</span>
        </button>
        <button
          type="button"
          onClick={onOpenAccount}
          className="flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold hover:text-white"
        >
          <User className="w-4 h-4" />
          <span>Account</span>
        </button>
      </nav>
    </>
  );
};
