import React, { useState, useEffect, useRef, useMemo } from 'react';
import { SlidersHorizontal, ArrowUpDown, Clock } from 'lucide-react';
import {
  PRODUCTS,
  FEATURED_CATEGORIES,
} from './data/products';
import {
  CartItem,
  CategoryId,
  ComplaintTicket,
  OrderRecord,
  Product,
} from './types/store';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { QuickToolsBar } from './components/QuickToolsBar';
import { FeaturedCategories } from './components/FeaturedCategories';
import { FlashSaleSections } from './components/DealSections';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { ToolModals, ActiveToolModal } from './components/ToolModals';
import { PCBuilderModal } from './components/PCBuilderModal';
import { CompareModal } from './components/CompareModal';
import { AccountModal } from './components/AccountModal';
import { Footer } from './components/Footer';

const STORAGE_KEYS = {
  CART: 'startech_cart_v1',
  COMPARE: 'startech_compare_v1',
  ORDERS: 'startech_orders_v1',
  TICKETS: 'startech_tickets_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [cart, setCart] = useState<CartItem[]>(() => readStorage(STORAGE_KEYS.CART, []));
  const [compareIds, setCompareIds] = useState<string[]>(() =>
    readStorage(STORAGE_KEYS.COMPARE, [])
  );
  const [orders, setOrders] = useState<OrderRecord[]>(() =>
    readStorage(STORAGE_KEYS.ORDERS, [])
  );
  const [tickets, setTickets] = useState<ComplaintTicket[]>(() =>
    readStorage(STORAGE_KEYS.TICKETS, [])
  );

  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [onlyWinterFest, setOnlyWinterFest] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [pcBuilderOpen, setPcBuilderOpen] = useState(false);
  const [compareOpen, setCompareOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [toolModal, setToolModal] = useState<ActiveToolModal>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const catalogRef = useRef<HTMLElement>(null);
  const dealsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.COMPARE, JSON.stringify(compareIds));
  }, [compareIds]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.TICKETS, JSON.stringify(tickets));
  }, [tickets]);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg((curr) => (curr === msg ? null : curr));
    }, 2600);
  };

  const handleAddToCart = (product: Product, qty = 1) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + qty } : i
        );
      }
      return [...prev, { product, quantity: qty }];
    });
    showToast(`Added "${product.name.slice(0, 34)}..." to cart`);
  };

  const handleBuyNow = (product: Product, qty = 1) => {
    handleAddToCart(product, qty);
    setCartOpen(true);
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === id ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveCartItem = (id: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== id));
  };

  const handleToggleCompare = (product: Product) => {
    setCompareIds((prev) => {
      if (prev.includes(product.id)) {
        showToast('Removed from comparison list');
        return prev.filter((id) => id !== product.id);
      }
      if (prev.length >= 4) {
        showToast('Compare up to 4 products at a time');
        return prev;
      }
      showToast('Added to comparison list');
      return [...prev, product.id];
    });
  };

  const handlePlaceOrder = (order: OrderRecord) => {
    setOrders((prev) => [order, ...prev]);
    setCart([]);
  };

  const handleSubmitComplaint = (ticket: ComplaintTicket) => {
    setTickets((prev) => [ticket, ...prev]);
  };

  const scrollToCatalog = () => {
    setTimeout(() => {
      catalogRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const handleSelectCategory = (cat: CategoryId) => {
    setActiveCategory(cat);
    setOnlyWinterFest(false);
    scrollToCatalog();
  };

  const handleOpenWinterDeals = () => {
    setActiveCategory('all');
    setOnlyWinterFest(true);
    scrollToCatalog();
  };

  const handleOpenOffers = () => {
    setActiveCategory('all');
    setOnlyWinterFest(false);
    dealsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleGoHome = () => {
    setActiveCategory('all');
    setOnlyWinterFest(false);
    setSearchQuery('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const filteredProducts = useMemo(() => {
    let list = PRODUCTS.filter((p) => {
      if (onlyWinterFest && !p.isWinterFest) return false;
      if (activeCategory !== 'all' && p.category !== activeCategory) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.categoryLabel.toLowerCase().includes(q)
        );
      }
      return true;
    });

    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    } else {
      list = [...list].sort((a, b) => Number(Boolean(b.imageUrl)) - Number(Boolean(a.imageUrl)));
    }
    return list;
  }, [activeCategory, onlyWinterFest, searchQuery, sortBy]);

  const geyserProducts = useMemo(
    () => PRODUCTS.filter((p) => p.flashGroup === 'geyser'),
    []
  );
  const washerProducts = useMemo(
    () => PRODUCTS.filter((p) => p.flashGroup === 'washer'),
    []
  );
  const compareItems = useMemo(
    () => PRODUCTS.filter((p) => compareIds.includes(p.id)),
    [compareIds]
  );

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const categoryFilterButtons: { id: CategoryId; label: string }[] = [
    { id: 'all', label: 'All Products' },
    { id: 'laptop', label: 'Laptops' },
    { id: 'monitor', label: 'Monitors' },
    { id: 'gaming-gear', label: 'Gaming Gear' },
    { id: 'geyser', label: 'Geysers' },
    { id: 'washing-machine', label: 'Washing Machines' },
    { id: 'ac', label: 'Inverter ACs' },
    { id: 'router', label: 'WiFi Routers' },
    ...FEATURED_CATEGORIES.filter((c) => !['ac'].includes(c.id)),
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#f2f4f8] text-slate-900">
      <Header
        cartCount={cartCount}
        compareCount={compareIds.length}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        products={PRODUCTS}
        onSelectProduct={setSelectedProduct}
        onSelectCategory={handleSelectCategory}
        onOpenCart={() => setCartOpen(true)}
        onOpenPCBuilder={() => setPcBuilderOpen(true)}
        onOpenCompare={() => setCompareOpen(true)}
        onOpenAccount={() => setAccountOpen(true)}
        onGoHome={handleGoHome}
      />

      <main className="flex-1">
        <HeroSection
          onSelectCategory={handleSelectCategory}
          onOpenWinterDeals={handleOpenWinterDeals}
          onOpenComplain={() => setToolModal('complain')}
          onOpenPCBuilder={() => setPcBuilderOpen(true)}
        />

        <QuickToolsBar
          onOpenLaptopFinder={() => setToolModal('laptop-finder')}
          onOpenComplain={() => setToolModal('complain')}
          onOpenACCalculator={() => setToolModal('ac-calculator')}
          onOpenServicing={() => setToolModal('servicing')}
          onOpenWinterDeals={handleOpenWinterDeals}
        />

        <FeaturedCategories
          activeCategory={activeCategory}
          onSelectCategory={handleSelectCategory}
        />

        <div ref={dealsRef}>
          <FlashSaleSections
            geyserProducts={geyserProducts}
            washerProducts={washerProducts}
            compareIds={compareIds}
            onSelectProduct={setSelectedProduct}
            onAddToCart={(p) => handleAddToCart(p, 1)}
            onToggleCompare={handleToggleCompare}
          />
        </div>

        {/* Full Filterable Featured Products Catalog */}
        <section ref={catalogRef} className="max-w-[1280px] mx-auto px-4 mt-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-4">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                {onlyWinterFest
                  ? 'Great Winter Festival Deals'
                  : activeCategory === 'all'
                  ? 'Featured Products'
                  : `${categoryFilterButtons.find((c) => c.id === activeCategory)?.label || activeCategory.replace('-', ' ')} Collection`}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                Check &amp; Get Your Desired Product — {filteredProducts.length} items available
              </p>
            </div>

            <div className="flex items-center gap-2">
              {onlyWinterFest && (
                <button
                  type="button"
                  onClick={() => setOnlyWinterFest(false)}
                  className="px-3 py-1.5 rounded-lg bg-[#6e2594] text-white text-xs font-bold whitespace-nowrap"
                >
                  Clear Winter Filter
                </button>
              )}
              <div className="flex items-center gap-1.5 bg-white border border-slate-200 rounded-lg px-2.5 h-9">
                <ArrowUpDown className="w-3.5 h-3.5 text-slate-500" />
                <select
                  aria-label="Sort products"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                  className="text-xs font-semibold text-slate-700 bg-transparent focus:outline-none"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>
            </div>
          </div>

          {/* Interactive Category Filter Chips */}
          <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-4">
            <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 shrink-0 mr-1">
              <SlidersHorizontal className="w-3.5 h-3.5" /> Filter:
            </span>
            {categoryFilterButtons.map((btn) => {
              const isSelected = activeCategory === btn.id && !onlyWinterFest;
              return (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => {
                    setActiveCategory(btn.id);
                    setOnlyWinterFest(false);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 border transition-colors ${
                    isSelected
                      ? 'bg-[#ef4a23] text-white border-[#ef4a23]'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-[#ef4a23]'
                  }`}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>

          {/* Product Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
              {filteredProducts.map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  isCompared={compareIds.includes(p.id)}
                  onSelect={setSelectedProduct}
                  onAddToCart={(prod) => handleAddToCart(prod, 1)}
                  onToggleCompare={handleToggleCompare}
                />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-xl border border-slate-200 p-10 text-center space-y-2">
              <p className="text-base font-bold text-slate-800">No products match your filter</p>
              <p className="text-xs text-slate-500">
                Try clearing your search query or switching back to All Products.
              </p>
              <button
                type="button"
                onClick={handleGoHome}
                className="mt-2 px-4 py-2 rounded-lg bg-[#ef4a23] text-white text-xs font-bold"
              >
                Reset Filters
              </button>
            </div>
          )}
        </section>
      </main>

      <Footer
        compareCount={compareIds.length}
        onOpenStoreLocator={() => setToolModal('store-locator')}
        onOpenInfoTopic={(topic) => setToolModal({ type: 'info', topic })}
        onOpenWinterDeals={handleOpenWinterDeals}
        onOpenOffers={handleOpenOffers}
        onOpenPCBuilder={() => setPcBuilderOpen(true)}
        onOpenCompare={() => setCompareOpen(true)}
        onOpenAccount={() => setAccountOpen(true)}
      />

      {/* Floating 12.12 Campaign Quick Button (desktop/tablet right edge, matching Screenshots 1-5) */}
      <button
        type="button"
        onClick={handleOpenWinterDeals}
        aria-label="12.12 Flash Deals"
        className="hidden sm:flex fixed right-4 bottom-20 lg:bottom-8 z-30 w-14 h-14 rounded-xl bg-[#ef4a23] hover:bg-[#d93d18] text-white shadow-lg flex-col items-center justify-center gap-0.5 transition-transform hover:scale-105"
      >
        <Clock className="w-5 h-5" />
        <span className="text-[11px] font-extrabold font-mono-num">12.12</span>
      </button>

      {/* Modals & Drawers */}
      <ProductDetailModal
        product={selectedProduct}
        isCompared={selectedProduct ? compareIds.includes(selectedProduct.id) : false}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
        onBuyNow={handleBuyNow}
        onToggleCompare={handleToggleCompare}
      />

      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveCartItem}
        onPlaceOrder={handlePlaceOrder}
      />

      <ToolModals
        activeModal={toolModal}
        products={PRODUCTS}
        onClose={() => setToolModal(null)}
        onSelectProduct={setSelectedProduct}
        onAddToCart={(p) => handleAddToCart(p, 1)}
        onSubmitComplaint={handleSubmitComplaint}
      />

      <PCBuilderModal
        open={pcBuilderOpen}
        onClose={() => setPcBuilderOpen(false)}
        onAddBuildToCart={(customPC) => handleBuyNow(customPC, 1)}
      />

      <CompareModal
        open={compareOpen}
        items={compareItems}
        onClose={() => setCompareOpen(false)}
        onRemove={(id) => setCompareIds((prev) => prev.filter((x) => x !== id))}
        onClear={() => setCompareIds([])}
        onAddToCart={(p) => handleAddToCart(p, 1)}
      />

      <AccountModal
        open={accountOpen}
        orders={orders}
        tickets={tickets}
        onClose={() => setAccountOpen(false)}
      />

      {/* Toast Feedback */}
      {toastMsg && (
        <div className="fixed bottom-16 lg:bottom-6 left-1/2 -translate-x-1/2 z-50 bg-[#081621] text-white text-xs font-semibold px-4 py-2.5 rounded-xl shadow-xl border border-slate-700">
          {toastMsg}
        </div>
      )}
    </div>
  );
}
