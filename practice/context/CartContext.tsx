"use client";

import React, { createContext, useContext, useMemo, useReducer } from "react";
import { CartProduct } from "@/types/cart";
import {
  calculateGrandTotal,
  calculateShipping,
  calculateSubtotal,
  remainingForFreeShipping,
} from "@/utils/cart";

type CartState = {
  items: CartProduct[];
  selectedIds: Set<string>;
};

type CartAction =
  | { type: "TOGGLE_SELECT"; id: string }
  | { type: "TOGGLE_SELECT_ALL" }
  | { type: "UPDATE_QUANTITY"; id: string; quantity: number }
  | { type: "REMOVE_ITEM"; id: string };

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "TOGGLE_SELECT": {
      const next = new Set(state.selectedIds);
      if (next.has(action.id)) next.delete(action.id);
      else next.add(action.id);
      return { ...state, selectedIds: next };
    }
    case "TOGGLE_SELECT_ALL": {
      const allIds = state.items.map((i) => i.id);
      const isAllSelected = allIds.every((id) => state.selectedIds.has(id));
      return {
        ...state,
        selectedIds: isAllSelected ? new Set() : new Set(allIds),
      };
    }
    case "UPDATE_QUANTITY": {
      const items = state.items.map((i) =>
        i.id === action.id
          ? {
              ...i,
              quantity: Math.max(1, action.quantity),
            }
          : i
      );
      return { ...state, items };
    }
    case "REMOVE_ITEM": {
      const items = state.items.filter((i) => i.id !== action.id);
      const nextSelected = new Set(state.selectedIds);
      nextSelected.delete(action.id);
      return { items, selectedIds: nextSelected };
    }
    default:
      return state;
  }
}

type CartContextValue = {
  items: CartProduct[];
  selectedIds: Set<string>;
  selectedItems: CartProduct[];
  totalItemsCount: number;
  selectedCount: number;
  isAllSelected: boolean;
  subtotal: number;
  shipping: number;
  remaining: number;
  grandTotal: number;
  toggleSelect: (id: string) => void;
  toggleSelectAll: () => void;
  updateQuantity: (id: string, quantity: number) => void;
  removeItem: (id: string) => void;
};

const CartContext = createContext<CartContextValue | null>(null);

const initialItems: CartProduct[] = [
  {
    id: "p1",
    name: "무선 블루투스 헤드폰",
    price: 89000,
    quantity: 1,
    image: "/products/headphones.svg",
  },
  {
    id: "p2",
    name: "스마트워치",
    price: 199000,
    quantity: 2,
    image: "/products/watch.svg",
  },
  {
    id: "p3",
    name: "노트북 거치대",
    price: 35000,
    quantity: 1,
    image: "/products/stand.svg",
  },
  {
    id: "p4",
    name: "USB-C 충전 케이블",
    price: 15000,
    quantity: 3,
    image: "/products/cable.svg",
  },
];

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, {
    items: initialItems,
    selectedIds: new Set<string>(),
  });

  const value = useMemo<CartContextValue>(() => {
    const selectedItems = state.items.filter((i) => state.selectedIds.has(i.id));
    const totalItemsCount = state.items.length;
    const selectedCount = selectedItems.length;
    const isAllSelected =
      totalItemsCount > 0 && selectedCount === totalItemsCount;
    const subtotal = calculateSubtotal(selectedItems);
    const shipping = calculateShipping(subtotal);
    const remaining = remainingForFreeShipping(subtotal);
    const grandTotal = calculateGrandTotal(subtotal);

    return {
      items: state.items,
      selectedIds: state.selectedIds,
      selectedItems,
      totalItemsCount,
      selectedCount,
      isAllSelected,
      subtotal,
      shipping,
      remaining,
      grandTotal,
      toggleSelect: (id: string) => dispatch({ type: "TOGGLE_SELECT", id }),
      toggleSelectAll: () => dispatch({ type: "TOGGLE_SELECT_ALL" }),
      updateQuantity: (id: string, quantity: number) =>
        dispatch({ type: "UPDATE_QUANTITY", id, quantity }),
      removeItem: (id: string) => dispatch({ type: "REMOVE_ITEM", id }),
    };
  }, [state]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}


