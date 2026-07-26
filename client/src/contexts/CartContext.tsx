import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { Product } from '../services/productService';
import { getDiscountedPrice } from '../lib/utils';

export type CartItem = {
  productId: string;
  name: string;
  sku: string;
  price: number;
  quantity: number;
  stock: number;
  image?: string;
};

type CartContextValue = {
  items: CartItem[];
  count: number;
  subtotal: number;
  addItem: (product: Product, quantity?: number) => void;
  updateItem: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = 'mythri_cart';

function parseCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as CartItem[];
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  useEffect(() => {
    setItems(parseCart());
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const addItem = (product: Product, quantity = 1) => {
    setItems((current) => {
      const existing = current.find((item) => item.productId === product._id);
      if (existing) {
        const updatedQty = Math.min(existing.quantity + quantity, product.stock);
        return current.map((item) => item.productId === product._id ? { ...item, quantity: updatedQty } : item);
      }
      const discountedPrice = getDiscountedPrice(product.price, product.discountPercentage);
      return [...current, {
        productId: product._id,
        name: product.name,
        sku: product.sku,
        price: discountedPrice,
        quantity: Math.min(Math.max(quantity, 1), product.stock),
        stock: product.stock,
        image: product.images?.[0],
      }];
    });
  };

  const updateItem = (productId: string, quantity: number) => {
    setItems((current) => current
      .map((item) => item.productId === productId ? { ...item, quantity: Math.max(1, Math.min(quantity, item.stock)) } : item)
      .filter((item) => item.quantity > 0));
  };

  const removeItem = (productId: string) => setItems((current) => current.filter((item) => item.productId !== productId));
  const clearCart = () => setItems([]);

  const count = useMemo(() => items.reduce((sum, item) => sum + item.quantity, 0), [items]);
  const subtotal = useMemo(() => items.reduce((sum, item) => sum + item.price * item.quantity, 0), [items]);

  return (
    <CartContext.Provider value={{ items, count, subtotal, addItem, updateItem, removeItem, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
