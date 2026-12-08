export type Collection = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
};

export type ProductColor = {
  name: string;
  hex: string;
};

export type ProductStatus = "active" | "draft" | "out_of_stock";

export type Product = {
  id: string;
  slug: string;
  name: string;
  price: number;
  compareAtPrice?: number;
  collection: string;
  category: string;
  images: string[];
  colors: ProductColor[];
  sizes: string[];
  stock: number;
  status: ProductStatus;
  rating: number;
  reviews: number;
  description: string;
  details: string[];
  badge?: "New" | "Sale" | "Best Seller";
  createdAt: string;
};

export type CartItem = {
  productId: string;
  size: string;
  color: string;
  qty: number;
};

export type WishlistItem = {
  productId: string;
  addedAt: string;
};

export type Address = {
  line1: string;
  city: string;
  state: string;
  pincode: string;
  country: string;
};

export type Customer = {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: Address;
  joined: string;
};

export type OrderItem = {
  productId: string;
  name: string;
  image: string;
  price: number;
  size: string;
  color: string;
  qty: number;
};

export type OrderStatus =
  | "Placed"
  | "Processing"
  | "Packed"
  | "Shipped"
  | "Out for Delivery"
  | "Delivered"
  | "Cancelled";

export type OrderTimelineEntry = {
  status: OrderStatus;
  date: string;
  note?: string;
};

export type Order = {
  id: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  total: number;
  status: OrderStatus;
  paymentMethod: string;
  address: Address;
  createdAt: string;
  timeline: OrderTimelineEntry[];
};

export type User = {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: Address;
  joined: string;
};

export type AdminUser = {
  name: string;
  email: string;
};
