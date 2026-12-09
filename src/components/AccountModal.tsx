import React, { useState } from 'react';
import { X, User, Package, MessageSquareWarning } from 'lucide-react';
import { ComplaintTicket, OrderRecord } from '../types/store';
import { formatTaka } from '../data/products';

interface AccountModalProps {
  open: boolean;
  orders: OrderRecord[];
  tickets: ComplaintTicket[];
  onClose: () => void;
}

export const AccountModal: React.FC<AccountModalProps> = ({
  open,
  orders,
  tickets,
  onClose,
}) => {
  const [tab, setTab] = useState<'orders' | 'tickets'>('orders');

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
      <div className="bg-white rounded-2xl max-w-xl w-full max-h-[85vh] overflow-y-auto shadow-2xl border border-slate-200">
        <div className="sticky top-0 z-10 bg-[#081621] text-white px-5 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-sm sm:text-base">
            <User className="w-5 h-5 text-[#ef4a23]" />
            <span>My PrimeTech Account</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close account"
            className="p-1.5 rounded-lg hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          {/* Tabs */}
          <div className="flex gap-2 bg-slate-100 p-1 rounded-xl">
            <button
              type="button"
              onClick={() => setTab('orders')}
              className={`flex-1 py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 ${
                tab === 'orders' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
              }`}
            >
              <Package className="w-4 h-4 text-[#ef4a23]" />
              <span>Orders ({orders.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setTab('tickets')}
              className={`flex-1 py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 ${
                tab === 'tickets' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
              }`}
            >
              <MessageSquareWarning className="w-4 h-4 text-[#ef4a23]" />
              <span>Support Tickets ({tickets.length})</span>
            </button>
          </div>

          {tab === 'orders' && (
            <div className="space-y-3">
              {orders.length === 0 ? (
                <p className="text-xs text-slate-500 text-center py-8">
                  You haven&apos;t placed any orders yet. Orders completed at checkout appear here.
                </p>
              ) : (
                orders.map((order) => (
                  <div
                    key={order.id}
                    className="p-4 rounded-xl border border-slate-200 space-y-2 text-xs"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-extrabold text-slate-900">Order #{order.id}</span>
                      <span className="font-bold text-emerald-700">{order.status}</span>
                    </div>
                    <p className="text-slate-500">
                      {order.date} · {order.items.length} item(s) · {order.paymentMethod.toUpperCase()}
                    </p>
                    <div className="flex justify-between pt-2 border-t border-slate-100 font-bold">
                      <span className="text-slate-700">{order.address}</span>
                      <span className="text-[#ef4a23] tabular-nums">{formatTaka(order.total)}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {tab === 'tickets' && (
            <div className="space-y-3">
              {tickets.length === 0 ? (
                <p className="text-xs text-slate-500 text-center py-8">
                  No complaints or feedback tickets submitted.
                </p>
              ) : (
                tickets.map((t) => (
                  <div
                    key={t.id}
                    className="p-4 rounded-xl border border-slate-200 space-y-1.5 text-xs"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-extrabold text-slate-900">#{t.id} · {t.topic}</span>
                      <span className="font-bold text-sky-700">{t.status}</span>
                    </div>
                    <p className="text-slate-600">{t.message}</p>
                    <p className="text-[11px] text-slate-400">
                      {t.date} · {t.branch}
                    </p>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
