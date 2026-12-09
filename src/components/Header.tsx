import React, { useState, useRef, useEffect } from 'react';
import {
  Menu,
  Search,
  ShoppingBag,
  X,
  Cpu,
  GitCompareArrows,
  User,
  ChevronRight,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { CategoryId, Product } from '../types/store';
import { FEATURED_CATEGORIES, formatTaka } from '../data/products';

interface HeaderProps {
  cartCount: number;
  compareCount: number;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  products: Product[];
  onSelectProduct: (p: Product) => void;
  onSelectCategory: (c: CategoryId) => void;
  onOpenCart: () => void;
  onOpenPCBuilder: () => void;
  onOpenCompare: () => void;
  onOpenAccount: () => void;
  onGoHome: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  cartCount,
  compareCount,
  searchQuery,
  onSearchChange,
  products,
  onSelectProduct,
  onSelectCategory,
  onOpenCart,
  onOpenPCBuilder,
  onOpenCompare,
  onOpenAccount,
  onGoHome,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const searchResults =
    searchQuery.trim().length > 1
      ? products
          .filter(
            (p) =>
              p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
              p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
              p.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase())
          )
          .slice(0, 6)
      : [];

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#081621] text-white shadow-md">
        <div className="max-w-[1280px] mx-auto px-4 h-16 flex items-center justify-between gap-4">
          {/* Left: Mobile Menu Trigger + Brand Logo */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open category menu"
              className="lg:hidden p-2 -ml-2 rounded-lg text-slate-200 hover:text-white hover:bg-white/10 transition-colors"
            >
              <Menu className="w-6 h-6" />
            </button>

            <button
              type="button"
              onClick={onGoHome}
              className="flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ef4a23] rounded"
            >
              <BrandLogo className="h-9 sm:h-10 w-auto" />
            </button>
          </div>

          {/* Center: Desktop Search Bar */}
          <div ref={searchRef} className="hidden md:block flex-1 max-w-xl relative">
            <div className="relative flex items-center">
              <input
                type="text"
                value={searchQuery}
                onFocus={() => setSearchFocused(true)}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search laptops, geysers, washing machines, ACs..."
                className="w-full h-10 pl-4 pr-10 rounded-md bg-white text-slate-900 placeholder:text-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-[#ef4a23]"
              />
              {searchQuery ? (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Clear search"
                  className="absolute right-9 text-slate-400 hover:text-slate-600 p-1"
                >
                  <X className="w-4 h-4" />
                </button>
              ) : null}
              <Search className="w-4 h-4 text-slate-500 absolute right-3 pointer-events-none" />
            </div>

            {/* Instant Search Dropdown */}
            {searchFocused && searchQuery.trim().length > 1 && (
              <div className="absolute left-0 right-0 top-11 bg-white text-slate-900 rounded-lg shadow-xl border border-slate-200 overflow-hidden z-50">
                {searchResults.length > 0 ? (
                  <ul className="divide-y divide-slate-100">
                    {searchResults.map((p) => (
                      <li key={p.id}>
                        <button
                          type="button"
                          onClick={() => {
                            onSelectProduct(p);
                            setSearchFocused(false);
                          }}
                          className="w-full px-4 py-2.5 flex items-center justify-between gap-3 hover:bg-slate-50 text-left transition-colors"
                        >
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-slate-900 truncate">{p.name}</p>
                            <p className="text-xs text-slate-500">
                              {p.brand} · {p.categoryLabel}
                            </p>
                          </div>
                          <span className="text-sm font-bold text-[#ef4a23] tabular-nums whitespace-nowrap">
                            {formatTaka(p.price)}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="px-4 py-4 text-sm text-slate-500 text-center">
                    No products matched &ldquo;{searchQuery}&rdquo;
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right: Desktop Actions + Mobile Search/Cart */}
          <div className="flex items-center gap-2 sm:gap-4 shrink-0">
            <button
              type="button"
              onClick={onOpenCompare}
              className="hidden lg:flex items-center gap-1.5 text-xs font-semibold text-slate-200 hover:text-[#ef4a23] transition-colors whitespace-nowrap shrink-0 px-2 py-1.5"
            >
              <GitCompareArrows className="w-4 h-4 text-[#ef4a23]" />
              <span>Compare ({compareCount})</span>
            </button>

            <button
              type="button"
              onClick={onOpenAccount}
              className="hidden lg:flex items-center gap-1.5 text-xs font-semibold text-slate-200 hover:text-[#ef4a23] transition-colors whitespace-nowrap shrink-0 px-2 py-1.5"
            >
              <User className="w-4 h-4 text-[#ef4a23]" />
              <span>Account</span>
            </button>

            <button
              type="button"
              onClick={onOpenPCBuilder}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] hover:brightness-110 text-xs font-bold text-white transition-all whitespace-nowrap shrink-0"
            >
              <Cpu className="w-3.5 h-3.5" />
              <span>PC Builder</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileSearchOpen((v) => !v)}
              aria-label="Toggle search"
              className="md:hidden p-2 rounded-lg text-slate-200 hover:text-white hover:bg-white/10 transition-colors"
            >
              <Search className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label="Open shopping cart"
              className="relative p-2 rounded-lg text-slate-100 hover:text-white hover:bg-white/10 transition-colors flex items-center gap-1.5"
            >
              <ShoppingBag className="w-5 h-5" />
              <span className="hidden sm:inline text-xs font-semibold whitespace-nowrap">Cart</span>
              <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#ef4a23] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                {cartCount}
              </span>
            </button>
          </div>
        </div>

        {/* Desktop Secondary Category Bar */}
        <nav className="hidden lg:block bg-white text-slate-800 border-b border-slate-200">
          <div className="max-w-[1280px] mx-auto px-4 flex items-center gap-6 h-10 overflow-x-auto text-[13px] font-semibold">
            {(
              [
                ['all', 'All Deals'],
                ['laptop', 'Laptop'],
                ['monitor', 'Monitor'],
                ['gaming-gear', 'Gaming Gear'],
                ['geyser', 'Geyser'],
                ['washing-machine', 'Washing Machine'],
                ['ac', 'AC'],
                ['tv', 'TV'],
                ['fridge', 'Fridge'],
                ['mobile', 'Phone'],
                ['smart-watch', 'Smart Watch'],
                ['earbuds', 'Earbuds'],
                ['drone', 'Drone'],
                ['power-station', 'Power Station'],
              ] as [CategoryId, string][]
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => onSelectCategory(id)}
                className="hover:text-[#ef4a23] transition-colors whitespace-nowrap shrink-0 py-2"
              >
                {label}
              </button>
            ))}
          </div>
        </nav>

        {/* Mobile Expandable Search */}
        {mobileSearchOpen && (
          <div className="md:hidden px-4 pb-3 bg-[#081621]">
            <div className="relative">
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search laptops, geysers, ACs..."
                className="w-full h-10 pl-3 pr-9 rounded-md bg-white text-slate-900 text-sm focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  className="absolute right-2.5 top-2.5 text-slate-400"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Mobile Slide-Over Category Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative w-72 max-w-[85vw] bg-white h-full flex flex-col shadow-2xl z-10">
            <div className="bg-[#081621] text-white px-4 h-14 flex items-center justify-between">
              <BrandLogo className="h-8 w-auto" />
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="p-1.5 rounded-lg hover:bg-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto divide-y divide-slate-100">
              <button
                type="button"
                onClick={() => {
                  onSelectCategory('all');
                  setMobileMenuOpen(false);
                }}
                className="w-full px-4 py-3 text-left text-sm font-bold text-[#ef4a23] flex items-center justify-between"
              >
                <span>All Featured Products</span>
                <ChevronRight className="w-4 h-4" />
              </button>
              {(
                [
                  { id: 'laptop', label: 'Laptop & Notebook' },
                  { id: 'monitor', label: 'Gaming & IPS Monitor' },
                  { id: 'gaming-gear', label: 'Keyboard, Mouse & Audio' },
                  { id: 'geyser', label: 'Water Heater / Geyser' },
                  { id: 'washing-machine', label: 'Washing Machine' },
                  { id: 'router', label: 'WiFi & Backup Router' },
                  ...FEATURED_CATEGORIES,
                ] as { id: CategoryId; label: string }[]
              ).map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    onSelectCategory(cat.id);
                    setMobileMenuOpen(false);
                  }}
                  className="w-full px-4 py-3 text-left text-sm font-medium text-slate-800 hover:bg-slate-50 flex items-center justify-between"
                >
                  <span>{cat.label}</span>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </button>
              ))}
            </div>
          </aside>
        </div>
      )}
    </>
  );
};
