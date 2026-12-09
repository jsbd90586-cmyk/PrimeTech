import React, { useState } from 'react';
import { X, Plus, Minus, Trash2, CheckCircle2, ShoppingBag, Tag, ChevronDown, ChevronUp } from 'lucide-react';
import { CartItem, OrderRecord } from '../types/store';
import { ProductArtwork } from './ProductArtwork';
import { formatTaka } from '../data/products';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onPlaceOrder: (order: OrderRecord) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onPlaceOrder,
}) => {
  const [step, setStep] = useState<'cart' | 'checkout' | 'confirmed'>('cart');
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(false);

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [zone, setZone] = useState<'inside-dhaka' | 'outside-dhaka'>('inside-dhaka');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'bkash' | 'nagad' | 'card' | 'emi'>('cod');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);
  const [expandedItemId, setExpandedItemId] = useState<string | null>(null);

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const discount = appliedPromo && subtotal >= 5000 ? 2000 : 0;
  const hasFreeDelivery = items.some((i) => i.product.isWinterFest);
  const deliveryFee = items.length === 0 ? 0 : hasFreeDelivery && zone === 'inside-dhaka' ? 0 : zone === 'inside-dhaka' ? 60 : 120;
  const total = Math.max(0, subtotal - discount + deliveryFee);

  const handleApplyPromo = () => {
    if (promoInput.trim().toUpperCase() === 'WINTER2000') {
      setAppliedPromo(true);
    }
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim() || !address.trim()) return;

    const newOrder: OrderRecord = {
      id: `ST-${Math.floor(100000 + Math.random() * 900000)}`,
      date: new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      customerName: customerName.trim(),
      phone: phone.trim(),
      address: address.trim(),
      zone,
      paymentMethod,
      items: items.map((i) => ({
        id: i.product.id,
        name: i.product.name,
        price: i.product.price,
        quantity: i.quantity,
      })),
      subtotal,
      discount,
      deliveryFee,
      total,
      status: 'Confirmed',
    };

    onPlaceOrder(newOrder);
    setConfirmedOrder(newOrder);
    setStep('confirmed');
  };

  const resetAndClose = () => {
    setStep('cart');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="fixed inset-0 bg-black/50" onClick={resetAndClose} />
      <aside className="relative w-full max-w-md bg-white h-full flex flex-col shadow-2xl z-10">
        {/* Drawer Header */}
        <div className="bg-[#081621] text-white px-5 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#ef4a23]" />
            <h2 className="font-bold text-sm sm:text-base">
              {step === 'cart' && `Shopping Cart (${items.reduce((s, i) => s + i.quantity, 0)})`}
              {step === 'checkout' && 'Checkout & Delivery'}
              {step === 'confirmed' && 'Order Confirmed'}
            </h2>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close cart"
            className="p-1.5 rounded-lg hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart View */}
        {step === 'cart' && (
          <>
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center px-6 py-12">
                  <ShoppingBag className="w-12 h-12 text-slate-300 mb-3" />
                  <p className="text-base font-bold text-slate-800">Your shopping cart is empty</p>
                  <p className="text-xs text-slate-500 mt-1">
                    Add laptops, geysers, ACs, or build a custom PC to get started.
                  </p>
                </div>
              ) : (
                items.map(({ product, quantity }) => {
                  const isExpanded = expandedItemId === product.id;
                  const specEntries = Object.entries(product.specs || {});
                  const isCustomBuild = product.id.startsWith('custom-pc-');

                  return (
                    <div
                      key={product.id}
                      className="p-3 rounded-xl border border-slate-200 bg-white space-y-2.5"
                    >
                      <div className="flex gap-3 items-center">
                        <button
                          type="button"
                          onClick={() => setExpandedItemId(isExpanded ? null : product.id)}
                          className="w-16 h-16 bg-white rounded-lg border border-slate-100 p-1 flex items-center justify-center shrink-0 overflow-hidden hover:border-slate-300 transition-colors"
                          aria-label={`Toggle details for ${product.name}`}
                        >
                          <ProductArtwork
                            variant={product.artwork}
                            brand={product.brand}
                            name={product.name}
                            imageUrl={product.imageUrl}
                            specs={product.specs}
                            compact
                          />
                        </button>
                        <div className="flex-1 min-w-0">
                          <button
                            type="button"
                            onClick={() => setExpandedItemId(isExpanded ? null : product.id)}
                            className="w-full text-left flex items-start justify-between gap-1.5 group"
                          >
                            <span className="text-xs font-semibold text-slate-900 group-hover:text-[#ef4a23] line-clamp-2 transition-colors">
                              {product.name}
                            </span>
                            {specEntries.length > 0 && (
                              <span className="text-slate-400 group-hover:text-[#ef4a23] pt-0.5 shrink-0">
                                {isExpanded ? (
                                  <ChevronUp className="w-4 h-4" />
                                ) : (
                                  <ChevronDown className="w-4 h-4" />
                                )}
                              </span>
                            )}
                          </button>

                          {isCustomBuild && !isExpanded && (
                            <button
                              type="button"
                              onClick={() => setExpandedItemId(product.id)}
                              className="text-[11px] font-semibold text-[#3749bb] hover:underline mt-0.5"
                            >
                              Click to view all components
                            </button>
                          )}

                          <p className="text-sm font-extrabold text-[#ef4a23] mt-1 tabular-nums">
                            {formatTaka(product.price * quantity)}
                          </p>
                          <div className="mt-2 flex items-center justify-between">
                            <div className="flex items-center border border-slate-200 rounded-md">
                              <button
                                type="button"
                                onClick={() => onUpdateQty(product.id, -1)}
                                className="p-1 hover:bg-slate-100"
                                aria-label="Decrease"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="px-2.5 text-xs font-bold tabular-nums">{quantity}</span>
                              <button
                                type="button"
                                onClick={() => onUpdateQty(product.id, 1)}
                                className="p-1 hover:bg-slate-100"
                                aria-label="Increase"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                            <button
                              type="button"
                              onClick={() => onRemoveItem(product.id)}
                              aria-label="Remove item"
                              className="text-slate-400 hover:text-red-600 p-1"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Expanded Components / Specs Breakdown */}
                      {isExpanded && (
                        <div className="pt-2.5 border-t border-slate-100 bg-slate-50/80 rounded-lg p-2.5 space-y-1.5">
                          <p className="text-[11px] font-bold text-slate-700">
                            {isCustomBuild ? 'Included PC Components' : 'Key Specifications'}
                          </p>
                          {specEntries.length > 0 ? (
                            <ul className="divide-y divide-slate-200/70 text-[11px]">
                              {specEntries.map(([slotName, val]) => (
                                <li
                                  key={slotName}
                                  className="py-1.5 flex items-start justify-between gap-2"
                                >
                                  <span className="font-bold text-slate-500 uppercase shrink-0">
                                    {slotName}
                                  </span>
                                  <span className="font-medium text-slate-800 text-right">
                                    {val}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <p className="text-[11px] text-slate-600">{product.shortDesc}</p>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-slate-200 p-4 bg-slate-50 space-y-3">
                {/* Voucher */}
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder="Voucher code (try WINTER2000)"
                      className="w-full h-9 pl-8 pr-3 text-xs rounded-lg border border-slate-300 bg-white focus:outline-none focus:border-[#ef4a23]"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={handleApplyPromo}
                    className="px-3 h-9 rounded-lg bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold whitespace-nowrap"
                  >
                    Apply
                  </button>
                </div>

                <div className="space-y-1 text-xs">
                  <div className="flex justify-between text-slate-600">
                    <span>Subtotal</span>
                    <span className="font-semibold tabular-nums">{formatTaka(subtotal)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-emerald-700 font-semibold">
                      <span>Winter Voucher (WINTER2000)</span>
                      <span className="tabular-nums">-{formatTaka(discount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-slate-600">
                    <span>Estimated Delivery</span>
                    <span className="font-semibold tabular-nums">
                      {deliveryFee === 0 ? 'Free' : formatTaka(deliveryFee)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm font-extrabold text-slate-900 pt-1.5 border-t border-slate-200">
                    <span>Total</span>
                    <span className="text-[#ef4a23] tabular-nums">{formatTaka(total)}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setStep('checkout')}
                  className="w-full py-2.5 rounded-lg bg-[#ef4a23] hover:bg-[#d93d18] text-white text-sm font-bold transition-colors"
                >
                  Proceed to Checkout
                </button>
              </div>
            )}
          </>
        )}

        {/* Checkout Form View */}
        {step === 'checkout' && (
          <form onSubmit={handleSubmitOrder} className="flex-1 overflow-y-auto p-5 space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Full Name *</label>
              <input
                type="text"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="e.g. Tariqul Islam"
                className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#ef4a23]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Mobile Number *</label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="017XX-XXXXXX"
                className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#ef4a23]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Delivery Zone</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setZone('inside-dhaka')}
                  className={`p-2.5 rounded-lg border text-xs font-bold text-left ${
                    zone === 'inside-dhaka'
                      ? 'border-[#ef4a23] bg-[#ef4a23]/5 text-[#ef4a23]'
                      : 'border-slate-200 text-slate-700'
                  }`}
                >
                  Inside Dhaka
                  <span className="block font-normal text-[11px] text-slate-500">
                    {hasFreeDelivery ? 'Free (Winter Fest)' : '60৳ · Same/Next Day'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setZone('outside-dhaka')}
                  className={`p-2.5 rounded-lg border text-xs font-bold text-left ${
                    zone === 'outside-dhaka'
                      ? 'border-[#ef4a23] bg-[#ef4a23]/5 text-[#ef4a23]'
                      : 'border-slate-200 text-slate-700'
                  }`}
                >
                  Outside Dhaka (64 Districts)
                  <span className="block font-normal text-[11px] text-slate-500">
                    120৳ · 48–72 hrs
                  </span>
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Full Delivery Address *</label>
              <textarea
                required
                rows={2}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="House, Road, Area, Thana / District"
                className="w-full p-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#ef4a23]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Payment Method</label>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {(
                  [
                    ['cod', 'Cash on Delivery'],
                    ['bkash', 'bKash Payment'],
                    ['nagad', 'Nagad'],
                    ['emi', '0% Bank EMI'],
                  ] as const
                ).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setPaymentMethod(id)}
                    className={`py-2 px-3 rounded-lg border font-bold text-left ${
                      paymentMethod === id
                        ? 'border-[#3749bb] bg-[#3749bb]/5 text-[#3749bb]'
                        : 'border-slate-200 text-slate-700'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-600">Payable Total</span>
                <span className="text-base font-extrabold text-[#ef4a23] tabular-nums">
                  {formatTaka(total)}
                </span>
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => setStep('cart')}
                className="px-4 py-2.5 rounded-lg border border-slate-300 text-xs font-bold text-slate-700"
              >
                Back
              </button>
              <button
                type="submit"
                className="flex-1 py-2.5 rounded-lg bg-[#ef4a23] hover:bg-[#d93d18] text-white text-sm font-bold"
              >
                Confirm Order
              </button>
            </div>
          </form>
        )}

        {/* Confirmation Receipt */}
        {step === 'confirmed' && confirmedOrder && (
          <div className="flex-1 overflow-y-auto p-6 flex flex-col items-center text-center justify-center space-y-4">
            <CheckCircle2 className="w-14 h-14 text-emerald-600" />
            <div>
              <h3 className="text-xl font-extrabold text-slate-900">
                Order #{confirmedOrder.id} Confirmed
              </h3>
              <p className="text-xs text-slate-600 mt-1">
                Preparing Shipment for {confirmedOrder.customerName} ({confirmedOrder.phone})
              </p>
            </div>

            <div className="w-full p-4 rounded-xl bg-slate-50 border border-slate-200 text-left text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-500">Order Date</span>
                <span className="font-semibold text-slate-900">{confirmedOrder.date}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Payment</span>
                <span className="font-semibold uppercase text-slate-900">{confirmedOrder.paymentMethod}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Total Paid / Payable</span>
                <span className="font-extrabold text-[#ef4a23] tabular-nums">
                  {formatTaka(confirmedOrder.total)}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={resetAndClose}
              className="w-full py-2.5 rounded-lg bg-[#081621] text-white text-sm font-bold"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </aside>
    </div>
  );
};
