export type CategoryId =
  | 'all'
  | 'ac'
  | 'power-station'
  | 'air-fryer'
  | 'drone'
  | 'gimbal'
  | 'tablet'
  | 'tv'
  | 'fridge'
  | 'mobile'
  | 'mobile-accessories'
  | 'bp-monitor'
  | 'wifi-camera'
  | 'trimmer'
  | 'smart-watch'
  | 'earbuds'
  | 'torch-light'
  | 'laptop'
  | 'geyser'
  | 'washing-machine'
  | 'router'
  | 'monitor'
  | 'gaming-gear';

export type ArtworkVariant =
  | 'geyser-horizontal'
  | 'geyser-vertical-gold'
  | 'geyser-vertical-white'
  | 'washer-top-dark'
  | 'washer-top-silver'
  | 'washer-front-load'
  | 'laptop-gaming'
  | 'laptop-ultrabook'
  | 'ac-inverter'
  | 'router-backup'
  | 'drone'
  | 'smartwatch'
  | 'earbuds'
  | 'power-station'
  | 'air-fryer'
  | 'tv-4k'
  | 'fridge'
  | 'smartphone'
  | 'tablet'
  | 'gimbal'
  | 'wifi-camera'
  | 'trimmer'
  | 'bp-monitor'
  | 'torch'
  | 'adapter'
  | 'monitor'
  | 'keyboard'
  | 'mouse'
  | 'speaker'
  | 'powerbank';

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: CategoryId;
  categoryLabel: string;
  price: number;
  regularPrice: number;
  inStock: boolean;
  officialWarranty: string;
  artwork: ArtworkVariant;
  imageUrl?: string;
  isWinterFest?: boolean;
  isFlashSale?: boolean;
  flashGroup?: 'geyser' | 'washer';
  rating: number;
  reviewsCount: number;
  shortDesc: string;
  specs: Record<string, string>;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface OrderRecord {
  id: string;
  date: string;
  customerName: string;
  phone: string;
  address: string;
  zone: 'inside-dhaka' | 'outside-dhaka';
  paymentMethod: 'cod' | 'bkash' | 'nagad' | 'card' | 'emi';
  items: { id: string; name: string; price: number; quantity: number }[];
  subtotal: number;
  discount: number;
  deliveryFee: number;
  total: number;
  status: 'Confirmed' | 'Preparing Shipment';
}

export interface ComplaintTicket {
  id: string;
  date: string;
  name: string;
  phone: string;
  branch: string;
  invoiceNo?: string;
  topic: string;
  message: string;
  status: 'Received' | 'Under Review';
}

export interface PCComponentOption {
  id: string;
  slot: 'cpu' | 'motherboard' | 'ram' | 'storage' | 'gpu' | 'psu' | 'casing' | 'monitor';
  name: string;
  brand: string;
  price: number;
  wattage: number;
  spec: string;
}

export interface StoreBranch {
  id: string;
  city: string;
  name: string;
  address: string;
  phone: string;
  hours: string;
  hasServiceCenter: boolean;
}
