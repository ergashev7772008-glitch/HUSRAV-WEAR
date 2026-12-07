export type Language = 'uz' | 'ru';

export type AudienceSegment = 'all' | 'new' | 'sale';

export type ProductCategory = 'all' | 'outerwear' | 'denim' | 'casual';

export type SortOption = 'popular' | 'price_asc' | 'price_desc' | 'newest';

export type GarmentSilhouette =
  | 'jacket'
  | 'denim'
  | 'sweatset'
  | 'trousers';

export interface ProductColor {
  id: string;
  nameUz: string;
  nameRu: string;
  hex: string;
}

export interface Product {
  id: string;
  sku: string;
  audience: 'men';
  category: Exclude<ProductCategory, 'all'>;
  nameUz: string;
  nameRu: string;
  descriptionUz: string;
  descriptionRu: string;
  compositionUz: string;
  compositionRu: string;
  careUz: string;
  careRu: string;
  price: number;
  oldPrice?: number;
  isNew?: boolean;
  inStock: boolean;
  image?: string;
  video?: string;
  silhouette: GarmentSilhouette;
  sizes: string[];
  colors: ProductColor[];
  popularityScore: number;
}

export interface CartItem {
  key: string;
  productId: string;
  size: string;
  colorId: string;
  quantity: number;
}

export interface StoreBranch {
  id: string;
  cityUz: string;
  cityRu: string;
  name: string;
  addressUz: string;
  addressRu: string;
  hours: string;
  phone: string;
  mapUrl: string;
  hasFitting: boolean;
}

export type OrderStatus = 'new' | 'confirmed' | 'delivering' | 'completed' | 'cancelled';

export interface OrderItemRecord {
  productId: string;
  sku: string;
  nameUz: string;
  nameRu: string;
  size: string;
  colorId: string;
  colorNameUz: string;
  colorNameRu: string;
  quantity: number;
  unitPrice: number;
  image?: string;
}

export interface OrderRecord {
  id: string;
  orderNumber: string;
  customerName: string;
  phone: string;
  city: string;
  address: string;
  paymentMethod: 'cash' | 'payme' | 'click' | 'uzum';
  withFitting: boolean;
  subtotal: number;
  deliveryFee: number;
  total: number;
  itemsCount: number;
  items: OrderItemRecord[];
  status: OrderStatus;
  isRead: boolean;
  createdAt: string;
}

export interface SiteSettings {
  brandTitle: string;
  brandSlogan: string;
  heroEyebrowUz: string;
  heroEyebrowRu: string;
  heroSubtitleUz: string;
  heroSubtitleRu: string;
  announcementUz: string;
  announcementRu: string;
  phoneDisplay: string;
  mapUrl: string;
  storeHours: string;
  instagramHandle: string;
  instagramReelUrl: string;
  freeDeliveryThreshold: number;
  standardDeliveryFee: number;
}
