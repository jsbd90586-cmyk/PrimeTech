import React, { useState } from 'react';
import { X, Cpu, Check, ShoppingBag, RotateCcw } from 'lucide-react';
import { PC_BUILDER_OPTIONS, formatTaka } from '../data/products';
import { PCComponentOption, Product } from '../types/store';

interface PCBuilderModalProps {
  open: boolean;
  onClose: () => void;
  onAddBuildToCart: (customProduct: Product) => void;
}

const SLOTS: { key: PCComponentOption['slot']; label: string }[] = [
  { key: 'cpu', label: 'Processor (CPU)' },
  { key: 'motherboard', label: 'Motherboard' },
  { key: 'ram', label: 'Memory (RAM)' },
  { key: 'storage', label: 'NVMe SSD Storage' },
  { key: 'gpu', label: 'Graphics Card (GPU)' },
  { key: 'psu', label: 'Power Supply (PSU)' },
  { key: 'casing', label: 'PC Casing' },
  { key: 'monitor', label: 'Gaming Monitor' },
];

export const PCBuilderModal: React.FC<PCBuilderModalProps> = ({
  open,
  onClose,
  onAddBuildToCart,
}) => {
  const [selected, setSelected] = useState<Record<string, PCComponentOption>>({});
  const [activeSlot, setActiveSlot] = useState<PCComponentOption['slot'] | null>(null);

  if (!open) return null;

  const chosenList = Object.values(selected);
  const totalPrice = chosenList.reduce((sum, p) => sum + p.price, 0);
  const totalWattage = chosenList.reduce((sum, p) => sum + p.wattage, 0);

  const handleAddBuild = () => {
    if (chosenList.length === 0) return;
    const summary = chosenList.map((c) => c.name).join(' + ');
    const customPC: Product = {
      id: `custom-pc-${Date.now()}`,
      name: `Custom PrimeTech PC Build (${chosenList.length} Components)`,
      brand: 'PrimeTech Custom',
      category: 'laptop',
      categoryLabel: 'Custom Desktop PC',
      price: totalPrice,
      regularPrice: totalPrice,
      inStock: true,
      officialWarranty: 'Component-wise Official Brand Warranty',
      artwork: 'monitor',
      imageUrl: '/src/assets/images/real_product_monitor_1796805506440.jpg',
      rating: 5.0,
      reviewsCount: 1,
      shortDesc: summary,
      specs: Object.fromEntries(
        chosenList.map((c) => [c.slot.toUpperCase(), `${c.name} — ${formatTaka(c.price)}`])
      ),
    };
    onAddBuildToCart(customPC);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
      <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
        {/* Header */}
        <div className="bg-[#081621] text-white px-5 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Cpu className="w-5 h-5 text-[#ef4a23]" />
            <div>
              <h2 className="text-sm sm:text-base font-bold">PrimeTech PC Builder</h2>
              <p className="text-[11px] text-slate-300">
                Free assembly &amp; BIOS test across all branches
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <span className="block text-[10px] text-slate-300">Estimated Total</span>
              <span className="text-sm sm:text-base font-extrabold text-[#ef4a23] tabular-nums">
                {formatTaka(totalPrice)}
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close PC Builder"
              className="p-1.5 rounded-lg hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Summary Metrics */}
        <div className="bg-slate-50 border-b border-slate-200 px-5 py-2.5 flex items-center justify-between text-xs">
          <span className="font-semibold text-slate-700 tabular-nums">
            Selected: {chosenList.length} / {SLOTS.length} parts · Est. Power Draw: {totalWattage}W
          </span>
          <button
            type="button"
            onClick={() => {
              setSelected({});
              setActiveSlot(null);
            }}
            className="flex items-center gap-1 text-slate-600 hover:text-[#ef4a23] font-bold"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset Build
          </button>
        </div>

        {/* Component Slots */}
        <div className="flex-1 overflow-y-auto p-5 space-y-2.5">
          {SLOTS.map((slot) => {
            const picked = selected[slot.key];
            const isExpanded = activeSlot === slot.key;
            const options = PC_BUILDER_OPTIONS.filter((o) => o.slot === slot.key);

            return (
              <div
                key={slot.key}
                className="border border-slate-200 rounded-xl overflow-hidden bg-white"
              >
                <div className="px-4 py-3 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-500">{slot.label}</p>
                    {picked ? (
                      <p className="text-sm font-bold text-slate-900 truncate mt-0.5">
                        {picked.name}{' '}
                        <span className="text-[#ef4a23] tabular-nums ml-1">
                          ({formatTaka(picked.price)})
                        </span>
                      </p>
                    ) : (
                      <p className="text-xs text-slate-400 mt-0.5">No component selected</p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveSlot(isExpanded ? null : slot.key)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap ${
                      picked
                        ? 'bg-slate-100 text-slate-800 hover:bg-slate-200'
                        : 'bg-[#3749bb] text-white hover:bg-[#2c3a99]'
                    }`}
                  >
                    {isExpanded ? 'Close' : picked ? 'Change' : 'Choose'}
                  </button>
                </div>

                {isExpanded && (
                  <div className="border-t border-slate-100 bg-slate-50 p-3 space-y-2">
                    {options.map((opt) => {
                      const isPicked = picked?.id === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => {
                            setSelected((prev) => ({ ...prev, [slot.key]: opt }));
                            setActiveSlot(null);
                          }}
                          className={`w-full p-3 rounded-lg border text-left flex items-center justify-between gap-3 transition-colors ${
                            isPicked
                              ? 'bg-[#ef4a23]/5 border-[#ef4a23]'
                              : 'bg-white border-slate-200 hover:border-[#3749bb]'
                          }`}
                        >
                          <div className="min-w-0">
                            <p className="text-xs sm:text-sm font-bold text-slate-900">{opt.name}</p>
                            <p className="text-[11px] text-slate-500">{opt.spec}</p>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <span className="text-sm font-extrabold text-[#ef4a23] tabular-nums">
                              {formatTaka(opt.price)}
                            </span>
                            {isPicked && <Check className="w-4 h-4 text-[#ef4a23]" />}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Footer CTA */}
        <div className="border-t border-slate-200 px-5 py-3.5 bg-white flex items-center justify-between gap-4">
          <div className="text-xs text-slate-600">
            Total Build Cost:{' '}
            <span className="text-base font-extrabold text-[#ef4a23] tabular-nums">
              {formatTaka(totalPrice)}
            </span>
          </div>
          <button
            type="button"
            disabled={chosenList.length === 0}
            onClick={handleAddBuild}
            className="px-5 py-2.5 rounded-lg bg-[#ef4a23] hover:bg-[#d93d18] disabled:bg-slate-300 text-white text-xs sm:text-sm font-bold flex items-center gap-2"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Add Build to Cart</span>
          </button>
        </div>
      </div>
    </div>
  );
};
