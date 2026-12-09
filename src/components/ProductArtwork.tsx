import React, { useState } from 'react';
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
  Wifi,
  Keyboard,
  Mouse,
  Speaker,
  Monitor,
  Laptop,
} from 'lucide-react';
import { ArtworkVariant } from '../types/store';

interface ProductArtworkProps {
  variant: ArtworkVariant;
  brand?: string;
  name?: string;
  imageUrl?: string;
  specs?: Record<string, string>;
  compact?: boolean;
  className?: string;
}

const VARIANT_ICON: Record<ArtworkVariant, React.ComponentType<{ className?: string }>> = {
  'geyser-horizontal': Flame,
  'geyser-vertical-gold': Flame,
  'geyser-vertical-white': Flame,
  'washer-top-dark': Refrigerator,
  'washer-top-silver': Refrigerator,
  'washer-front-load': Refrigerator,
  'laptop-gaming': Laptop,
  'laptop-ultrabook': Laptop,
  'ac-inverter': AirVent,
  'router-backup': Wifi,
  drone: Plane,
  smartwatch: Watch,
  earbuds: Headphones,
  'power-station': BatteryCharging,
  'air-fryer': Flame,
  'tv-4k': Tv,
  fridge: Refrigerator,
  smartphone: Smartphone,
  tablet: Tablet,
  gimbal: Video,
  'wifi-camera': Camera,
  trimmer: Scissors,
  'bp-monitor': HeartPulse,
  torch: Flashlight,
  adapter: PlugZap,
  monitor: Monitor,
  keyboard: Keyboard,
  mouse: Mouse,
  speaker: Speaker,
  powerbank: BatteryCharging,
};

export const ProductArtwork: React.FC<ProductArtworkProps> = ({
  variant,
  brand = '',
  name = '',
  imageUrl,
  specs,
  compact = false,
  className = 'w-full h-full',
}) => {
  const [imgError, setImgError] = useState(false);

  if (imageUrl && !imgError) {
    return (
      <div className={`relative flex items-center justify-center overflow-hidden rounded-lg bg-white ${className}`}>
        <img
          src={imageUrl}
          alt={name || `${brand} product`}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgError(true)}
          className="w-full h-full object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-105"
        />
      </div>
    );
  }

  // Clean typographic technical showcase fallback (zero cartoon SVG drawings)
  const Icon = VARIANT_ICON[variant] || Laptop;

  if (compact) {
    return (
      <div
        className={`w-full h-full rounded-lg bg-slate-100 border border-slate-200/80 flex items-center justify-center text-slate-600 overflow-hidden ${className}`}
      >
        <Icon className="w-6 h-6 stroke-[1.75]" />
      </div>
    );
  }

  const specEntries = specs ? Object.entries(specs).slice(0, 2) : [];

  return (
    <div
      className={`w-full h-full rounded-xl bg-gradient-to-br from-slate-50 to-slate-100 border border-slate-200/80 p-3 flex flex-col justify-between text-left overflow-hidden ${className}`}
    >
      <div className="flex items-center justify-between gap-2 min-w-0">
        <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 truncate">
          {brand || 'PRIMETECH'}
        </span>
        <span className="w-7 h-7 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-slate-700 shrink-0">
          <Icon className="w-4 h-4 stroke-[1.75]" />
        </span>
      </div>

      <div className="my-auto py-1 space-y-1">
        {specEntries.length > 0 ? (
          specEntries.map(([k, v]) => (
            <div key={k} className="leading-tight">
              <span className="block text-[9px] font-semibold uppercase tracking-wide text-slate-400">
                {k}
              </span>
              <span className="block text-[11px] font-bold text-slate-800 truncate">
                {v}
              </span>
            </div>
          ))
        ) : (
          <p className="text-xs font-bold text-slate-700 line-clamp-2">{name || brand}</p>
        )}
      </div>

      <div className="text-[9px] font-semibold text-slate-400 border-t border-slate-200/70 pt-1.5 truncate">
        Official Authorized Unit
      </div>
    </div>
  );
};
