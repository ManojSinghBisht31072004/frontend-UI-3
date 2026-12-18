export type ProductCategory =
  | 'handbags'
  | 'ready-to-wear'
  | 'footwear'
  | 'small-leather-goods';

export type DepartmentSlug =
  | 'all'
  | 'leather-goods'
  | 'ready-to-wear'
  | 'handbags'
  | 'footwear'
  | 'small-leather-goods';

export interface ProductColorOption {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  category: ProductCategory;
  categoryLabel: string;
  collectionId: string;
  price: number;
  isNewArrival: boolean;
  isFeatured?: boolean;
  availability: 'in-stock' | 'limited-edition';
  image: string;
  gallery: string[];
  colors: ProductColorOption[];
  sizes: string[];
  description: string;
  craftsmanship: string[];
  careInstructions: string;
  deliveryNote: string;
}

export interface CollectionItem {
  id: string;
  slug: string;
  season: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  productCount: number;
  filterCategory: DepartmentSlug;
}

export interface LookbookPlate {
  id: string;
  plateNumber: string;
  title: string;
  location: string;
  caption: string;
  image: string;
  collectionSlug: string;
  featuredProductIds: string[];
}

export interface CartItem {
  productId: string;
  selectedColor: string;
  selectedSize: string;
  quantity: number;
}

export interface SavedAddress {
  id: string;
  label: string;
  fullName: string;
  line1: string;
  line2?: string;
  city: string;
  postalCode: string;
  country: string;
  phone: string;
  isDefault: boolean;
}

export type OrderStage =
  | 'Placed'
  | 'Confirmed'
  | 'Dispatched'
  | 'Out for Delivery'
  | 'Delivered';

export interface OrderLineItem {
  productId: string;
  name: string;
  image: string;
  color: string;
  size: string;
  quantity: number;
  unitPrice: number;
}

export interface OrderRecord {
  id: string;
  orderNumber: string;
  date: string;
  status: OrderStage;
  trackingNumber: string;
  carrier: string;
  estimatedDelivery: string;
  shippingAddress: Omit<SavedAddress, 'id' | 'isDefault' | 'label'>;
  items: OrderLineItem[];
  subtotal: number;
  shippingFee: number;
  total: number;
  stageTimestamps: Partial<Record<OrderStage, string>>;
}

export interface UserProfile {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  preferredBoutique: string;
  newsletterOptIn: boolean;
}
