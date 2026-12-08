import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useMemo,
  type ReactNode,
} from 'react';
import type { CartItem, Product, Colorway, SizeOption } from '../types';

const CART_STORAGE_KEY = 'nike_clone_cart_v1';

interface LastAddedNotification {
  item: CartItem;
  timestamp: number;
}

interface CartContextValue {
  items: CartItem[];
  totalItems: number;
  subtotal: number;
  estimatedDelivery: number;
  estimatedTax: number;
  total: number;
  lastAdded: LastAddedNotification | null;
  dismissNotification: () => void;
  addToCart: (
    product: Product,
    colorway: Colorway,
    size: SizeOption,
    quantity?: number
  ) => void;
  removeFromCart: (cartItemId: string) => void;
  updateQuantity: (cartItemId: string, quantity: number) => void;
  updateSize: (cartItemId: string, newSize: SizeOption) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

function loadInitialCart(): CartItem[] {
  try {
    const stored = localStorage.getItem(CART_STORAGE_KEY);
    if (!stored) return [];
    const parsed: unknown = JSON.parse(stored);
    if (Array.isArray(parsed)) {
      return parsed as CartItem[];
    }
    return [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(loadInitialCart);
  const [lastAdded, setLastAdded] = useState<LastAddedNotification | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  }, [items]);

  const dismissNotification = useCallback(() => {
    setLastAdded(null);
  }, []);

  const addToCart = useCallback(
    (product: Product, colorway: Colorway, size: SizeOption, quantity = 1) => {
      const cartItemId = `${product.id}__${colorway.id}__${size.us}`;
      const newItem: CartItem = {
        id: cartItemId,
        productId: product.id,
        slug: product.slug,
        name: product.name,
        subtitle: product.subtitle,
        colorwayId: colorway.id,
        colorwayName: colorway.name,
        styleCode: colorway.styleCode,
        sizeUs: size.us,
        sizeEu: size.eu,
        price: product.price,
        originalPrice: product.originalPrice,
        quantity,
        image: colorway.images[0] ?? colorway.thumbnail,
        imageFilter: colorway.imageFilter,
        availableSizes: product.sizes,
      };

      setItems((prev) => {
        const existingIndex = prev.findIndex((item) => item.id === cartItemId);
        if (existingIndex >= 0) {
          const updated = [...prev];
          const existing = updated[existingIndex];
          updated[existingIndex] = {
            ...existing,
            quantity: Math.min(10, existing.quantity + quantity),
          };
          return updated;
        }
        return [...prev, newItem];
      });

      setLastAdded({ item: newItem, timestamp: Date.now() });
    },
    []
  );

  const removeFromCart = useCallback((cartItemId: string) => {
    setItems((prev) => prev.filter((item) => item.id !== cartItemId));
  }, []);

  const updateQuantity = useCallback((cartItemId: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((item) => item.id !== cartItemId));
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        item.id === cartItemId
          ? { ...item, quantity: Math.min(10, Math.max(1, quantity)) }
          : item
      )
    );
  }, []);

  const updateSize = useCallback((cartItemId: string, newSize: SizeOption) => {
    setItems((prev) => {
      const target = prev.find((item) => item.id === cartItemId);
      if (!target) return prev;
      const newId = `${target.productId}__${target.colorwayId}__${newSize.us}`;
      if (newId === cartItemId) return prev;

      const existingSameSize = prev.find((item) => item.id === newId);
      if (existingSameSize) {
        return prev
          .filter((item) => item.id !== cartItemId)
          .map((item) =>
            item.id === newId
              ? { ...item, quantity: Math.min(10, item.quantity + target.quantity) }
              : item
          );
      }

      return prev.map((item) =>
        item.id === cartItemId
          ? {
              ...item,
              id: newId,
              sizeUs: newSize.us,
              sizeEu: newSize.eu,
            }
          : item
      );
    });
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const totals = useMemo(() => {
    const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const estimatedDelivery = subtotal === 0 || subtotal >= 150 ? 0 : 8;
    const estimatedTax = subtotal === 0 ? 0 : Math.round(subtotal * 0.08 * 100) / 100;
    const total = Math.round((subtotal + estimatedDelivery + estimatedTax) * 100) / 100;
    return { totalItems, subtotal, estimatedDelivery, estimatedTax, total };
  }, [items]);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      ...totals,
      lastAdded,
      dismissNotification,
      addToCart,
      removeFromCart,
      updateQuantity,
      updateSize,
      clearCart,
    }),
    [
      items,
      totals,
      lastAdded,
      dismissNotification,
      addToCart,
      removeFromCart,
      updateQuantity,
      updateSize,
      clearCart,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
}
