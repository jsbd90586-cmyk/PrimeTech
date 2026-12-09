import React, { useState } from 'react';
import {
  X,
  Laptop,
  Calculator,
  MessageSquareWarning,
  MapPin,
  Phone,
  Clock,
  CheckCircle2,
  Wrench,
} from 'lucide-react';
import { ComplaintTicket, Product } from '../types/store';
import { STORE_BRANCHES, INFO_TOPICS, formatTaka } from '../data/products';

export type ActiveToolModal =
  | null
  | 'laptop-finder'
  | 'ac-calculator'
  | 'complain'
  | 'servicing'
  | 'store-locator'
  | { type: 'info'; topic: string };

interface ToolModalsProps {
  activeModal: ActiveToolModal;
  products: Product[];
  onClose: () => void;
  onSelectProduct: (p: Product) => void;
  onAddToCart: (p: Product) => void;
  onSubmitComplaint: (ticket: ComplaintTicket) => void;
}

export const ToolModals: React.FC<ToolModalsProps> = ({
  activeModal,
  products,
  onClose,
  onSelectProduct,
  onAddToCart,
  onSubmitComplaint,
}) => {
  // Laptop Finder state
  const [maxBudget, setMaxBudget] = useState(140000);
  const [usageType, setUsageType] = useState<'all' | 'gaming' | 'ultrabook'>('all');

  // AC Ton Calculator state
  const [roomLength, setRoomLength] = useState(14);
  const [roomWidth, setRoomWidth] = useState(12);
  const [isTopFloor, setIsTopFloor] = useState(false);
  const [peopleCount, setPeopleCount] = useState(2);

  // Complaint Form state
  const [cName, setCName] = useState('');
  const [cPhone, setCPhone] = useState('');
  const [cBranch, setCBranch] = useState('Multiplan Branch (Flagship)');
  const [cInvoice, setCInvoice] = useState('');
  const [cTopic, setCTopic] = useState('Delivery / Courier');
  const [cMessage, setCMessage] = useState('');
  const [submittedTicket, setSubmittedTicket] = useState<ComplaintTicket | null>(null);

  // Branch filter state
  const [cityFilter, setCityFilter] = useState('All');

  if (!activeModal) return null;

  const laptops = products.filter((p) => {
    if (p.category !== 'laptop') return false;
    if (p.price > maxBudget) return false;
    if (usageType === 'gaming' && p.artwork !== 'laptop-gaming') return false;
    if (usageType === 'ultrabook' && p.artwork !== 'laptop-ultrabook') return false;
    return true;
  });

  // AC Calculation
  const areaSqFt = Math.max(40, roomLength * roomWidth);
  const baseBtu = areaSqFt * 80 + (isTopFloor ? 3000 : 0) + Math.max(0, peopleCount - 2) * 600;
  const recommendedTon =
    baseBtu <= 12500 ? '1.0 Ton' : baseBtu <= 18500 ? '1.5 Ton' : baseBtu <= 24500 ? '2.0 Ton' : '2.5 Ton';
  const matchingACs = products.filter((p) => p.category === 'ac');

  const cities = ['All', ...Array.from(new Set(STORE_BRANCHES.map((b) => b.city)))];
  const visibleBranches =
    cityFilter === 'All' ? STORE_BRANCHES : STORE_BRANCHES.filter((b) => b.city === cityFilter);

  const handleComplaintSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cName.trim() || !cPhone.trim() || !cMessage.trim()) return;
    const ticket: ComplaintTicket = {
      id: `CMP-${Math.floor(10000 + Math.random() * 90000)}`,
      date: new Date().toLocaleDateString('en-GB'),
      name: cName.trim(),
      phone: cPhone.trim(),
      branch: cBranch,
      invoiceNo: cInvoice.trim() || undefined,
      topic: cTopic,
      message: cMessage.trim(),
      status: 'Received',
    };
    onSubmitComplaint(ticket);
    setSubmittedTicket(ticket);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[88vh] overflow-y-auto shadow-2xl border border-slate-200">
        {/* Modal Header */}
        <div className="sticky top-0 z-10 bg-[#081621] text-white px-5 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm sm:text-base font-bold">
            {activeModal === 'laptop-finder' && (
              <>
                <Laptop className="w-5 h-5 text-[#ef4a23]" />
                <span>Laptop Finder Wizard</span>
              </>
            )}
            {activeModal === 'ac-calculator' && (
              <>
                <Calculator className="w-5 h-5 text-[#ef4a23]" />
                <span>AC Ton &amp; BTU Calculator</span>
              </>
            )}
            {activeModal === 'complain' && (
              <>
                <MessageSquareWarning className="w-5 h-5 text-[#ef4a23]" />
                <span>Raise a Complain or Feedback</span>
              </>
            )}
            {(activeModal === 'servicing' || activeModal === 'store-locator') && (
              <>
                {activeModal === 'servicing' ? (
                  <Wrench className="w-5 h-5 text-[#ef4a23]" />
                ) : (
                  <MapPin className="w-5 h-5 text-[#ef4a23]" />
                )}
                <span>
                  {activeModal === 'servicing'
                    ? 'PrimeTech Servicing Centers'
                    : 'Store Locator — All Branches'}
                </span>
              </>
            )}
            {typeof activeModal === 'object' && activeModal.type === 'info' && (
              <span>{INFO_TOPICS[activeModal.topic]?.title || activeModal.topic}</span>
            )}
          </div>
          <button
            type="button"
            onClick={() => {
              setSubmittedTicket(null);
              onClose();
            }}
            aria-label="Close modal"
            className="p-1.5 rounded-lg hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Laptop Finder Body */}
        {activeModal === 'laptop-finder' && (
          <div className="p-5 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Max Budget: <span className="text-[#ef4a23] tabular-nums">{formatTaka(maxBudget)}</span>
                </label>
                <input
                  type="range"
                  min={60000}
                  max={160000}
                  step={5000}
                  value={maxBudget}
                  onChange={(e) => setMaxBudget(Number(e.target.value))}
                  className="w-full accent-[#ef4a23]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Primary Usage</label>
                <div className="flex gap-1.5">
                  {(
                    [
                      ['all', 'All'],
                      ['ultrabook', 'Office / Study'],
                      ['gaming', 'Gaming / RTX'],
                    ] as const
                  ).map(([id, label]) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setUsageType(id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold border ${
                        usageType === id
                          ? 'bg-[#ef4a23] text-white border-[#ef4a23]'
                          : 'bg-white text-slate-700 border-slate-200'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-2.5">
              <p className="text-xs font-bold text-slate-500">
                {laptops.length} Recommended Laptops Found
              </p>
              {laptops.map((laptop) => (
                <div
                  key={laptop.id}
                  className="p-3.5 rounded-xl border border-slate-200 flex items-center justify-between gap-3 hover:border-[#ef4a23] transition-colors"
                >
                  <div className="min-w-0">
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onSelectProduct(laptop);
                      }}
                      className="text-sm font-bold text-slate-900 hover:text-[#ef4a23] text-left truncate block max-w-full"
                    >
                      {laptop.name}
                    </button>
                    <p className="text-xs text-slate-500 mt-0.5">{laptop.shortDesc}</p>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="text-sm font-extrabold text-[#ef4a23] tabular-nums">
                      {formatTaka(laptop.price)}
                    </p>
                    <button
                      type="button"
                      onClick={() => onAddToCart(laptop)}
                      className="mt-1 px-3 py-1 rounded bg-[#3749bb] text-white text-[11px] font-bold"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              ))}
              {laptops.length === 0 && (
                <p className="text-sm text-slate-500 py-6 text-center">
                  Increase your budget slider to view matching laptops.
                </p>
              )}
            </div>
          </div>
        )}

        {/* AC Ton Calculator Body */}
        {activeModal === 'ac-calculator' && (
          <div className="p-5 space-y-5">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-4 rounded-xl border border-slate-200">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Length (ft)</label>
                <input
                  type="number"
                  min={6}
                  max={50}
                  value={roomLength}
                  onChange={(e) => setRoomLength(Number(e.target.value) || 10)}
                  className="w-full h-9 px-2.5 rounded-lg border border-slate-300 bg-white text-sm font-bold tabular-nums"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Width (ft)</label>
                <input
                  type="number"
                  min={6}
                  max={50}
                  value={roomWidth}
                  onChange={(e) => setRoomWidth(Number(e.target.value) || 10)}
                  className="w-full h-9 px-2.5 rounded-lg border border-slate-300 bg-white text-sm font-bold tabular-nums"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">People</label>
                <input
                  type="number"
                  min={1}
                  max={20}
                  value={peopleCount}
                  onChange={(e) => setPeopleCount(Number(e.target.value) || 1)}
                  className="w-full h-9 px-2.5 rounded-lg border border-slate-300 bg-white text-sm font-bold tabular-nums"
                />
              </div>
              <div className="flex items-end">
                <label className="flex items-center gap-2 text-xs font-bold text-slate-700 h-9 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isTopFloor}
                    onChange={(e) => setIsTopFloor(e.target.checked)}
                    className="w-4 h-4 accent-[#ef4a23]"
                  />
                  Top Floor / Sun
                </label>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-sky-50 border border-sky-200 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-sky-800">
                  Room Area: {areaSqFt} sq ft · Estimated Cooling Load: {baseBtu.toLocaleString()} BTU/hr
                </p>
                <p className="text-lg sm:text-xl font-extrabold text-slate-900 mt-0.5">
                  Recommended Capacity: <span className="text-[#ef4a23]">{recommendedTon}</span>
                </p>
              </div>
            </div>

            <div className="space-y-2.5">
              <p className="text-xs font-bold text-slate-600">Recommended Inverter ACs in Stock</p>
              {matchingACs.map((ac) => (
                <div
                  key={ac.id}
                  className="p-3.5 rounded-xl border border-slate-200 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onSelectProduct(ac);
                      }}
                      className="text-sm font-bold text-slate-900 hover:text-[#ef4a23] text-left truncate block max-w-full"
                    >
                      {ac.name}
                    </button>
                    <p className="text-xs text-slate-500">{ac.specs.Capacity} · {ac.officialWarranty}</p>
                  </div>
                  <div className="shrink-0 text-right">
                    <span className="block text-sm font-extrabold text-[#ef4a23] tabular-nums">
                      {formatTaka(ac.price)}
                    </span>
                    <button
                      type="button"
                      onClick={() => onAddToCart(ac)}
                      className="mt-1 px-3 py-1 rounded bg-[#3749bb] text-white text-[11px] font-bold"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Complain Form Body */}
        {activeModal === 'complain' && (
          <div className="p-5">
            {submittedTicket ? (
              <div className="py-8 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h3 className="text-lg font-extrabold text-slate-900">
                  Ticket #{submittedTicket.id} Submitted
                </h3>
                <p className="text-xs text-slate-600 max-w-md mx-auto">
                  Thank you, {submittedTicket.name}. Our Customer Care team will call you at{' '}
                  {submittedTicket.phone} within 4 business hours.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedTicket(null);
                    onClose();
                  }}
                  className="px-5 py-2 rounded-lg bg-[#081621] text-white text-xs font-bold"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleComplaintSubmit} className="space-y-3.5">
                <p className="font-bengali text-xs sm:text-sm text-slate-600">
                  প্রাইম টেকের যেকোনো সেবা, ডেলিভারি বা ব্রাঞ্চ সম্পর্কে আপনার অভিযোগ বা মতামত সরাসরি জানান।
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Your Name *</label>
                    <input
                      type="text"
                      required
                      value={cName}
                      onChange={(e) => setCName(e.target.value)}
                      className="w-full h-9 px-3 rounded-lg border border-slate-300 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      value={cPhone}
                      onChange={(e) => setCPhone(e.target.value)}
                      placeholder="01XXXXXXXXX"
                      className="w-full h-9 px-3 rounded-lg border border-slate-300 text-sm"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Branch</label>
                    <select
                      value={cBranch}
                      onChange={(e) => setCBranch(e.target.value)}
                      className="w-full h-9 px-3 rounded-lg border border-slate-300 text-sm bg-white"
                    >
                      {STORE_BRANCHES.map((b) => (
                        <option key={b.id} value={b.name}>
                          {b.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Invoice No (Optional)</label>
                    <input
                      type="text"
                      value={cInvoice}
                      onChange={(e) => setCInvoice(e.target.value)}
                      placeholder="e.g. ST-402918"
                      className="w-full h-9 px-3 rounded-lg border border-slate-300 text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Topic</label>
                  <select
                    value={cTopic}
                    onChange={(e) => setCTopic(e.target.value)}
                    className="w-full h-9 px-3 rounded-lg border border-slate-300 text-sm bg-white"
                  >
                    <option>Delivery / Courier</option>
                    <option>Warranty &amp; Servicing</option>
                    <option>Branch Behavior / Support</option>
                    <option>Product Suggestion</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Details *</label>
                  <textarea
                    required
                    rows={3}
                    value={cMessage}
                    onChange={(e) => setCMessage(e.target.value)}
                    placeholder="Describe your issue or feedback..."
                    className="w-full p-3 rounded-lg border border-slate-300 text-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-lg bg-[#ef4a23] hover:bg-[#d93d18] text-white text-sm font-bold"
                >
                  Submit Feedback
                </button>
              </form>
            )}
          </div>
        )}

        {/* Servicing & Store Locator */}
        {(activeModal === 'servicing' || activeModal === 'store-locator') && (
          <div className="p-5 space-y-4">
            {activeModal === 'servicing' && (
              <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
                PrimeTech operates 15+ dedicated service centers nationwide plus Computer Home Service in Dhaka. Bring your original invoice or digital order ID for official warranty support.
              </div>
            )}

            <div className="flex flex-wrap gap-1.5">
              {cities.map((city) => (
                <button
                  key={city}
                  type="button"
                  onClick={() => setCityFilter(city)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold border ${
                    cityFilter === city
                      ? 'bg-[#ef4a23] text-white border-[#ef4a23]'
                      : 'bg-slate-50 text-slate-700 border-slate-200'
                  }`}
                >
                  {city}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {visibleBranches.map((branch) => (
                <div
                  key={branch.id}
                  className="p-4 rounded-xl border border-slate-200 bg-white space-y-1.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="text-sm font-bold text-slate-900">{branch.name}</h4>
                    <span className="text-[11px] font-bold text-emerald-700">Open</span>
                  </div>
                  <p className="text-xs text-slate-600">{branch.address}</p>
                  <div className="pt-1 space-y-1 text-xs text-slate-500">
                    <p className="flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-[#ef4a23]" />
                      <span className="font-mono-num">{branch.phone}</span>
                    </p>
                    <p className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      <span>{branch.hours}</span>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Info Topic Modal */}
        {typeof activeModal === 'object' && activeModal.type === 'info' && (
          <div className="p-6 space-y-3">
            {(INFO_TOPICS[activeModal.topic]?.body || ['Information available at PrimeTech Hotline 16793.']).map(
              (paragraph, idx) => (
                <p key={idx} className="text-sm text-slate-700 leading-relaxed">
                  {paragraph}
                </p>
              )
            )}
          </div>
        )}
      </div>
    </div>
  );
};
