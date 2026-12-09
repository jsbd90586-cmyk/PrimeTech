import React from 'react';
import { X, GitCompareArrows, Trash2, ShoppingBag } from 'lucide-react';
import { Product } from '../types/store';
import { ProductArtwork } from './ProductArtwork';
import { formatTaka } from '../data/products';

interface CompareModalProps {
  open: boolean;
  items: Product[];
  onClose: () => void;
  onRemove: (id: string) => void;
  onClear: () => void;
  onAddToCart: (p: Product) => void;
}

export const CompareModal: React.FC<CompareModalProps> = ({
  open,
  items,
  onClose,
  onRemove,
  onClear,
  onAddToCart,
}) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[88vh] overflow-y-auto shadow-2xl border border-slate-200">
        <div className="sticky top-0 z-10 bg-[#081621] text-white px-5 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-sm sm:text-base">
            <GitCompareArrows className="w-5 h-5 text-[#ef4a23]" />
            <span>Product Comparison ({items.length})</span>
          </div>
          <div className="flex items-center gap-3">
            {items.length > 0 && (
              <button
                type="button"
                onClick={onClear}
                className="text-xs font-semibold text-slate-300 hover:text-white"
              >
                Clear All
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close comparison"
              className="p-1.5 rounded-lg hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-5">
          {items.length === 0 ? (
            <div className="py-12 text-center space-y-2">
              <GitCompareArrows className="w-10 h-10 text-slate-300 mx-auto" />
              <p className="text-sm font-bold text-slate-800">No products selected for comparison</p>
              <p className="text-xs text-slate-500">
                Click the compare icon on any product card to compare prices, warranties, and specs side-by-side.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[540px]">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th className="py-3 px-3 text-xs font-bold text-slate-500 w-36 align-top">
                      Product
                    </th>
                    {items.map((item) => (
                      <th key={item.id} className="py-3 px-3 align-top min-w-[180px]">
                        <div className="relative bg-slate-50 rounded-xl p-3 border border-slate-200">
                          <button
                            type="button"
                            onClick={() => onRemove(item.id)}
                            aria-label="Remove from comparison"
                            className="absolute top-2 right-2 p-1 text-slate-400 hover:text-red-600"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                          <div className="h-24 flex items-center justify-center bg-white rounded-lg p-1 overflow-hidden">
                            <ProductArtwork
                              variant={item.artwork}
                              brand={item.brand}
                              name={item.name}
                              imageUrl={item.imageUrl}
                              specs={item.specs}
                              compact
                              className="h-full w-full"
                            />
                          </div>
                          <p className="text-xs font-bold text-slate-900 mt-2 line-clamp-2">
                            {item.name}
                          </p>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-xs">
                  <tr>
                    <td className="py-2.5 px-3 font-bold text-slate-600">Price</td>
                    {items.map((item) => (
                      <td key={item.id} className="py-2.5 px-3 font-extrabold text-[#ef4a23] text-sm tabular-nums">
                        {formatTaka(item.price)}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3 font-bold text-slate-600">Brand</td>
                    {items.map((item) => (
                      <td key={item.id} className="py-2.5 px-3 font-semibold text-slate-800">
                        {item.brand}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3 font-bold text-slate-600">Official Warranty</td>
                    {items.map((item) => (
                      <td key={item.id} className="py-2.5 px-3 text-emerald-700 font-semibold">
                        {item.officialWarranty}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3 font-bold text-slate-600">Key Specs</td>
                    {items.map((item) => (
                      <td key={item.id} className="py-2.5 px-3 text-slate-600 space-y-1">
                        {Object.entries(item.specs).map(([k, v]) => (
                          <div key={k}>
                            <span className="font-semibold text-slate-800">{k}:</span> {v}
                          </div>
                        ))}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 px-3" />
                    {items.map((item) => (
                      <td key={item.id} className="py-3 px-3">
                        <button
                          type="button"
                          onClick={() => onAddToCart(item)}
                          className="w-full py-2 rounded-lg bg-[#3749bb] text-white font-bold flex items-center justify-center gap-1.5"
                        >
                          <ShoppingBag className="w-3.5 h-3.5" /> Add to Cart
                        </button>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
