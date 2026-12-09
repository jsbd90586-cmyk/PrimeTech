import React from 'react';
import { Laptop, MessageSquareWarning, Calculator, Settings } from 'lucide-react';

interface QuickToolsBarProps {
  onOpenLaptopFinder: () => void;
  onOpenComplain: () => void;
  onOpenACCalculator: () => void;
  onOpenServicing: () => void;
  onOpenWinterDeals: () => void;
}

export const QuickToolsBar: React.FC<QuickToolsBarProps> = ({
  onOpenLaptopFinder,
  onOpenComplain,
  onOpenACCalculator,
  onOpenServicing,
  onOpenWinterDeals,
}) => {
  const tools = [
    {
      label: 'Laptop Finder',
      desc: 'Match budget & specs',
      icon: Laptop,
      onClick: onOpenLaptopFinder,
    },
    {
      label: 'Raise a Complain',
      desc: 'Share feedback',
      icon: MessageSquareWarning,
      onClick: onOpenComplain,
    },
    {
      label: 'AC Ton Calculator',
      desc: 'Size your room AC',
      icon: Calculator,
      onClick: onOpenACCalculator,
    },
    {
      label: 'Servicing Center',
      desc: '15+ hubs nationwide',
      icon: Settings,
      onClick: onOpenServicing,
    },
  ];

  return (
    <section className="max-w-[1280px] mx-auto px-4 mt-4">
      {/* 4 Service Cards (2x2 on mobile, 4x1 on desktop) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {tools.map((tool) => {
          const Icon = tool.icon;
          return (
            <button
              key={tool.label}
              type="button"
              onClick={tool.onClick}
              className="bg-white hover:bg-slate-50 border border-slate-200/80 rounded-xl p-3 sm:p-4 flex items-center gap-3 text-left shadow-xs hover:shadow-sm transition-all"
            >
              <span className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#ef4a23] text-white flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5" />
              </span>
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-bold text-slate-900 truncate">
                  {tool.label}
                </p>
                <p className="hidden sm:block text-xs text-slate-500 truncate">
                  {tool.desc}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Winter Festival Horizontal Strip Banner (matches Screenshot 1 & 2) */}
      <button
        type="button"
        onClick={onOpenWinterDeals}
        className="w-full mt-4 rounded-xl overflow-hidden bg-gradient-to-r from-[#4c1d95] via-[#a21caf] to-[#1d4ed8] text-white px-4 py-3 sm:px-6 sm:py-3.5 flex flex-wrap items-center justify-between gap-3 shadow-sm hover:brightness-110 transition-all text-left"
      >
        <div className="flex items-center gap-3">
          <div className="leading-none">
            <span className="block text-[10px] font-bold uppercase tracking-widest text-amber-300">
              PrimeTech
            </span>
            <span className="text-base sm:text-xl font-extrabold tracking-tight text-white">
              Great Winter Festival
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 font-bengali text-xs sm:text-sm font-bold">
          <span className="bg-pink-600/90 px-2.5 py-1 rounded-md">
            ২,০০০৳ গিফট ভাউচার
          </span>
          <span className="bg-white text-[#7e22ce] px-2.5 py-1 rounded-md font-extrabold">
            ৭০,০০০৳ পর্যন্ত মূল্যছাড়
          </span>
          <span className="hidden sm:inline-block bg-sky-500 text-white px-2.5 py-1 rounded-md">
            ফ্রি ডেলিভারি
          </span>
        </div>

        <span className="text-xs font-bold underline underline-offset-4 whitespace-nowrap">
          View Winter Deals
        </span>
      </button>
    </section>
  );
};
