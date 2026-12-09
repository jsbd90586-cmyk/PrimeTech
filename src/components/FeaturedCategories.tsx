import React from 'react';
import {
  AirVent,
  BatteryCharging,
  Flame,
  Plane,
  Video,
  Tablet,
  Tv,
  Refrigerator,
  Smartphone,
  PlugZap,
  HeartPulse,
  Camera,
  Scissors,
  Watch,
  Headphones,
  Flashlight,
} from 'lucide-react';
import { FEATURED_CATEGORIES } from '../data/products';
import { CategoryId } from '../types/store';

interface FeaturedCategoriesProps {
  activeCategory: CategoryId;
  onSelectCategory: (c: CategoryId) => void;
}

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  ac: AirVent,
  'power-station': BatteryCharging,
  'air-fryer': Flame,
  drone: Plane,
  gimbal: Video,
  tablet: Tablet,
  tv: Tv,
  fridge: Refrigerator,
  mobile: Smartphone,
  'mobile-accessories': PlugZap,
  'bp-monitor': HeartPulse,
  'wifi-camera': Camera,
  trimmer: Scissors,
  'smart-watch': Watch,
  earbuds: Headphones,
  'torch-light': Flashlight,
};

export const FeaturedCategories: React.FC<FeaturedCategoriesProps> = ({
  activeCategory,
  onSelectCategory,
}) => {
  return (
    <section className="max-w-[1280px] mx-auto px-4 mt-8">
      <div className="text-center mb-5">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
          Featured Category
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 mt-1">
          Get Your Desired Product from Featured Category!
        </p>
      </div>

      {/* 4 cols on mobile, 8 cols on desktop (matches Screenshot 2 4x4 grid) */}
      <div className="grid grid-cols-4 sm:grid-cols-4 md:grid-cols-8 gap-2.5 sm:gap-3.5">
        {FEATURED_CATEGORIES.map((cat) => {
          const Icon = CATEGORY_ICONS[cat.id] || Smartphone;
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectCategory(cat.id)}
              className={`group rounded-xl p-3 sm:p-4 flex flex-col items-center justify-center gap-2 text-center border transition-all ${
                isActive
                  ? 'bg-[#ef4a23]/5 border-[#ef4a23] text-[#ef4a23] shadow-sm'
                  : 'bg-white border-slate-200/80 text-slate-800 hover:border-[#ef4a23] hover:text-[#ef4a23] shadow-xs'
              }`}
            >
              <Icon
                className={`w-7 h-7 sm:w-8 sm:h-8 stroke-[1.6] transition-transform duration-200 group-hover:-translate-y-0.5 ${
                  isActive ? 'text-[#ef4a23]' : 'text-slate-700 group-hover:text-[#ef4a23]'
                }`}
              />
              <span className="text-[11px] sm:text-xs font-semibold leading-tight line-clamp-2">
                {cat.label}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
};
