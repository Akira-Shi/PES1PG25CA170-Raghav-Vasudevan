"use client";

import { createContext, useContext, useEffect, useMemo, useReducer, useState, ReactNode } from "react";
import type { Product } from "@/lib/products";

export type CartItem = { product: Product; quantity: number };

type Action =
  | { type: "add"; product: Product }
  | { type: "remove"; id: string }
  | { type: "setQty"; id: string; quantity: number }
  | { type: "clear" }
  | { type: "load"; items: CartItem[] };

function reducer(state: CartItem[], action: Action): CartItem[] {
  switch (action.type) {
    case "add": {
      const existing = state.find((i) => i.product.id === action.product.id);
      if (existing) {
        return state.map((i) => i.product.id === action.product.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...state, { product: action.product, quantity: 1 }];
    }
    case "remove":
      return state.filter((i) => i.product.id !== action.id);
    case "setQty":
      if (action.quantity <= 0) return state.filter((i) => i.product.id !== action.id);
      return state.map((i) => i.product.id === action.id ? { ...i, quantity: Math.min(action.quantity, 99) } : i);
    case "clear":
      return [];
    case "load":
      return action.items;
  }
}

type CartContextType = {
  items: CartItem[];
  count: number;
  subtotal: number;
  ready: boolean;
  addToCart: (p: Product) => void;
  removeFromCart: (id: string) => void;
  setQuantity: (id: string, q: number) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextType | null>(null);
const KEY = "waf-cart-v1";

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, dispatch] = useReducer(reducer, []);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) dispatch({ type: "load", items: JSON.parse(raw) });
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try { localStorage.setItem(KEY, JSON.stringify(items)); } catch {}
  }, [items, ready]);

  const value = useMemo<CartContextType>(() => ({
    items,
    ready,
    count: items.reduce((n, i) => n + i.quantity, 0),
    subtotal: items.reduce((s, i) => s + i.quantity * i.product.price, 0),
    addToCart: (product) => dispatch({ type: "add", product }),
    removeFromCart: (id) => dispatch({ type: "remove", id }),
    setQuantity: (id, quantity) => dispatch({ type: "setQty", id, quantity }),
    clearCart: () => dispatch({ type: "clear" }),
  }), [items, ready]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
