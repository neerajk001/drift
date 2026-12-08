"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type {
  AdminUser,
  CartItem,
  Customer,
  Order,
  OrderItem,
  OrderStatus,
  Product,
  User,
  WishlistItem,
} from "./types";
import { customers as seedCustomers, orders as seedOrders, products as seedProducts } from "./seed";
import { uid } from "./utils";

const KEYS = {
  products: "drift.products",
  productImageRevision: "drift.productImageRevision",
  cart: "drift.cart",
  wishlist: "drift.wishlist",
  orders: "drift.orders",
  customers: "drift.customers",
  user: "drift.user",
  admin: "drift.admin",
};

const PRODUCT_IMAGE_REVISION = 1;

const ADMIN_EMAIL = "admin@drift.com";
const ADMIN_PASSWORD = "admin123";

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* ignore quota errors */
  }
}

export type CartLine = CartItem & {
  product: Product;
  lineTotal: number;
};

type StoreValue = {
  hydrated: boolean;
  products: Product[];
  cart: CartItem[];
  wishlist: WishlistItem[];
  orders: Order[];
  customers: Customer[];
  user: User | null;
  admin: AdminUser | null;
  cartLines: CartLine[];
  cartCount: number;
  cartSubtotal: number;
  wishlistProducts: Product[];
  addToCart: (productId: string, size: string, color: string, qty?: number) => void;
  updateCartQty: (index: number, qty: number) => void;
  removeFromCart: (index: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  placeOrder: (address: Customer["address"], paymentMethod: string) => Order;
  getOrder: (id: string) => Order | undefined;
  updateOrderStatus: (id: string, status: OrderStatus) => void;
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (id: string) => void;
  addCustomer: (customer: Customer) => void;
  login: (email: string, name?: string) => void;
  logout: () => void;
  adminLogin: (email: string, password: string) => boolean;
  adminLogout: () => void;
};

const StoreContext = createContext<StoreValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const [products, setProducts] = useState<Product[]>(seedProducts);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<WishlistItem[]>([]);
  const [orders, setOrders] = useState<Order[]>(seedOrders);
  const [customers, setCustomers] = useState<Customer[]>(seedCustomers);
  const [user, setUser] = useState<User | null>(null);
  const [admin, setAdmin] = useState<AdminUser | null>(null);

  // One-time rehydration from localStorage. This intentionally runs after the
  // first paint so server and client markup match before persisted state loads.
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    const savedProducts = read(KEYS.products, seedProducts);
    const savedImageRevision = read(KEYS.productImageRevision, 0);
    if (savedImageRevision < PRODUCT_IMAGE_REVISION) {
      const seedImages = new Map(seedProducts.map((product) => [product.id, product.images]));
      setProducts(
        savedProducts.map((product) => {
          const images = seedImages.get(product.id);
          return images ? { ...product, images } : product;
        }),
      );
      write(KEYS.productImageRevision, PRODUCT_IMAGE_REVISION);
    } else {
      setProducts(savedProducts);
    }
    setCart(read(KEYS.cart, []));
    setWishlist(read(KEYS.wishlist, []));
    setOrders(read(KEYS.orders, seedOrders));
    setCustomers(read(KEYS.customers, seedCustomers));
    setUser(read(KEYS.user, null));
    setAdmin(read(KEYS.admin, null));
    setHydrated(true);
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  useEffect(() => {
    if (hydrated) write(KEYS.products, products);
  }, [products, hydrated]);
  useEffect(() => {
    if (hydrated) write(KEYS.cart, cart);
  }, [cart, hydrated]);
  useEffect(() => {
    if (hydrated) write(KEYS.wishlist, wishlist);
  }, [wishlist, hydrated]);
  useEffect(() => {
    if (hydrated) write(KEYS.orders, orders);
  }, [orders, hydrated]);
  useEffect(() => {
    if (hydrated) write(KEYS.customers, customers);
  }, [customers, hydrated]);
  useEffect(() => {
    if (hydrated) write(KEYS.user, user);
  }, [user, hydrated]);
  useEffect(() => {
    if (hydrated) write(KEYS.admin, admin);
  }, [admin, hydrated]);

  const addToCart = useCallback(
    (productId: string, size: string, color: string, qty = 1) => {
      setCart((prev) => {
        const idx = prev.findIndex(
          (c) => c.productId === productId && c.size === size && c.color === color,
        );
        if (idx >= 0) {
          const next = [...prev];
          next[idx] = { ...next[idx], qty: next[idx].qty + qty };
          return next;
        }
        return [...prev, { productId, size, color, qty }];
      });
    },
    [],
  );

  const updateCartQty = useCallback((index: number, qty: number) => {
    setCart((prev) => {
      if (qty <= 0) return prev.filter((_, i) => i !== index);
      return prev.map((c, i) => (i === index ? { ...c, qty } : c));
    });
  }, []);

  const removeFromCart = useCallback((index: number) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const toggleWishlist = useCallback((productId: string) => {
    setWishlist((prev) => {
      const exists = prev.some((w) => w.productId === productId);
      if (exists) return prev.filter((w) => w.productId !== productId);
      return [...prev, { productId, addedAt: new Date().toISOString() }];
    });
  }, []);

  const isWishlisted = useCallback(
    (productId: string) => wishlist.some((w) => w.productId === productId),
    [wishlist],
  );

  const cartLines = useMemo<CartLine[]>(
    () =>
      cart
        .map((c) => {
          const product = products.find((p) => p.id === c.productId);
          if (!product) return null;
          return { ...c, product, lineTotal: product.price * c.qty };
        })
        .filter((x): x is CartLine => x !== null),
    [cart, products],
  );

  const cartCount = useMemo(
    () => cartLines.reduce((sum, l) => sum + l.qty, 0),
    [cartLines],
  );
  const cartSubtotal = useMemo(
    () => cartLines.reduce((sum, l) => sum + l.lineTotal, 0),
    [cartLines],
  );

  const wishlistProducts = useMemo(
    () =>
      wishlist
        .map((w) => products.find((p) => p.id === w.productId))
        .filter((p): p is Product => Boolean(p)),
    [wishlist, products],
  );

  const placeOrder = useCallback(
    (address: Customer["address"], paymentMethod: string) => {
      const lines = cartLines;
      const subtotal = lines.reduce((s, l) => s + l.lineTotal, 0);
      const nextNum =
        orders.reduce((max, o) => {
          const n = Number(o.id.replace(/[^0-9]/g, ""));
          return Number.isFinite(n) ? Math.max(max, n) : max;
        }, 1024) + 1;
      const id = `DRFT${nextNum}`;
      const items: OrderItem[] = lines.map((l) => ({
        productId: l.productId,
        name: l.product.name,
        image: l.product.images[0],
        price: l.product.price,
        size: l.size,
        color: l.color,
        qty: l.qty,
      }));
      const customerName = user?.name ?? "Guest Customer";
      const customerEmail = user?.email ?? "guest@drift.com";
      const order: Order = {
        id,
        customerId:
          customers.find((c) => c.email === customerEmail)?.id ?? `c-${uid("guest")}`,
        customerName,
        customerEmail,
        items,
        subtotal,
        shipping: 0,
        total: subtotal,
        status: "Placed",
        paymentMethod,
        address,
        createdAt: new Date().toISOString(),
        timeline: [
          {
            status: "Placed",
            date: new Date().toLocaleString("en-IN"),
            note: "Order confirmed",
          },
        ],
      };
      setOrders((prev) => [order, ...prev]);

      setCustomers((prev) => {
        if (prev.some((c) => c.email === customerEmail)) return prev;
        return [
          ...prev,
          {
            id: order.customerId,
            name: customerName,
            email: customerEmail,
            phone: user?.phone ?? "",
            address,
            joined: new Date().toISOString().slice(0, 10),
          },
        ];
      });

      setProducts((prev) =>
        prev.map((p) => {
          const bought = items
            .filter((i) => i.productId === p.id)
            .reduce((s, i) => s + i.qty, 0);
          if (!bought) return p;
          const stock = Math.max(0, p.stock - bought);
          return { ...p, stock, status: stock === 0 ? "out_of_stock" : p.status };
        }),
      );

      setCart([]);
      return order;
    },
    [cartLines, customers, orders, user],
  );

  const getOrder = useCallback(
    (id: string) => orders.find((o) => o.id.toLowerCase() === id.toLowerCase()),
    [orders],
  );

  const updateOrderStatus = useCallback((id: string, status: OrderStatus) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === id
          ? {
              ...o,
              status,
              timeline: [
                ...o.timeline,
                { status, date: new Date().toLocaleString("en-IN") },
              ],
            }
          : o,
      ),
    );
  }, []);

  const addProduct = useCallback((product: Product) => {
    setProducts((prev) => [product, ...prev]);
  }, []);
  const updateProduct = useCallback((product: Product) => {
    setProducts((prev) => prev.map((p) => (p.id === product.id ? product : p)));
  }, []);
  const deleteProduct = useCallback((id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const addCustomer = useCallback((customer: Customer) => {
    setCustomers((prev) => [customer, ...prev]);
  }, []);

  const login = useCallback((email: string, name?: string) => {
    const existing = seedCustomers.find((c) => c.email === email);
    setUser({
      id: existing?.id ?? `u-${uid("user")}`,
      name: name || existing?.name || email.split("@")[0],
      email,
      phone: existing?.phone ?? "",
      address:
        existing?.address ?? {
          line1: "221B Baker Street",
          city: "Mumbai",
          state: "Maharashtra",
          pincode: "400001",
          country: "India",
        },
      joined: existing?.joined ?? new Date().toISOString().slice(0, 10),
    });
  }, []);

  const logout = useCallback(() => setUser(null), []);

  const adminLogin = useCallback((email: string, password: string) => {
    if (email.trim().toLowerCase() === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      setAdmin({ name: "Admin", email: ADMIN_EMAIL });
      return true;
    }
    return false;
  }, []);

  const adminLogout = useCallback(() => setAdmin(null), []);

  const value: StoreValue = {
    hydrated,
    products,
    cart,
    wishlist,
    orders,
    customers,
    user,
    admin,
    cartLines,
    cartCount,
    cartSubtotal,
    wishlistProducts,
    addToCart,
    updateCartQty,
    removeFromCart,
    clearCart,
    toggleWishlist,
    isWishlisted,
    placeOrder,
    getOrder,
    updateOrderStatus,
    addProduct,
    updateProduct,
    deleteProduct,
    addCustomer,
    login,
    logout,
    adminLogin,
    adminLogout,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}
