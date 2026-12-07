import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { CartItem, Product } from '../types';

const CART_STORAGE_KEY = 'ali_haider_auto_studio_cart_v1';

interface CartContextValue {
  items: CartItem[];
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  addToCart: (
    product: Product,
    quantity?: number,
    selectedMaterial?: string,
    selectedColor?: string,
  ) => void;
  removeFromCart: (productId: string, selectedMaterial: string, selectedColor?: string) => void;
  updateQuantity: (
    productId: string,
    selectedMaterial: string,
    quantity: number,
    selectedColor?: string,
  ) => void;
  clearCart: () => void;
  totalItems: number;
  subtotal: number;
}

const CartContext = createContext<CartContextValue | null>(null);

function loadStoredCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(loadStoredCart);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  }, [items]);

  const addToCart = (
    product: Product,
    quantity = 1,
    selectedMaterial?: string,
    selectedColor?: string,
  ) => {
    const material = selectedMaterial || product.materials[0] || 'Standard';
    const color = selectedColor || product.colors[0];

    setItems((prev) => {
      const idx = prev.findIndex(
        (item) =>
          item.product.id === product.id &&
          item.selectedMaterial === material &&
          item.selectedColor === color,
      );

      if (idx >= 0) {
        const updated = [...prev];
        updated[idx] = {
          ...updated[idx],
          quantity: updated[idx].quantity + quantity,
        };
        return updated;
      }

      return [...prev, { product, quantity, selectedMaterial: material, selectedColor: color }];
    });

    setIsOpen(true);
  };

  const removeFromCart = (productId: string, selectedMaterial: string, selectedColor?: string) => {
    setItems((prev) =>
      prev.filter(
        (item) =>
          !(
            item.product.id === productId &&
            item.selectedMaterial === selectedMaterial &&
            item.selectedColor === selectedColor
          ),
      ),
    );
  };

  const updateQuantity = (
    productId: string,
    selectedMaterial: string,
    quantity: number,
    selectedColor?: string,
  ) => {
    if (quantity <= 0) {
      removeFromCart(productId, selectedMaterial, selectedColor);
      return;
    }

    setItems((prev) =>
      prev.map((item) =>
        item.product.id === productId &&
        item.selectedMaterial === selectedMaterial &&
        item.selectedColor === selectedColor
          ? { ...item, quantity }
          : item,
      ),
    );
  };

  const clearCart = () => setItems([]);

  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items],
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.product.pricePKR * item.quantity, 0),
    [items],
  );

  const value: CartContextValue = {
    items,
    isOpen,
    openCart: () => setIsOpen(true),
    closeCart: () => setIsOpen(false),
    toggleCart: () => setIsOpen((v) => !v),
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    totalItems,
    subtotal,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
