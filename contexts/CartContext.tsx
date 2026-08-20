"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { toast } from "sonner";

export interface CartItem {
  id: string;
  menuItemId: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
  notes?: string;
}

interface CartContextType {
  items: CartItem[];
  orderType: "dine-in" | "delivery";
  tableNo: string;
  deliveryAddress: string;
  tipAmount: number;
  setOrderType: (type: "dine-in" | "delivery") => void;
  setTableNo: (tableNo: string) => void;
  setDeliveryAddress: (address: string) => void;
  setTipAmount: (amount: number) => void;
  addItem: (item: Omit<CartItem, "id">) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  itemCount: number;
  subtotal: number;
  tax: number;
  deliveryFee: number;
  total: number;
  finalTotal: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [orderType, setOrderType] = useState<"dine-in" | "delivery">("dine-in");
  const [tableNo, setTableNo] = useState("");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [tipAmount, setTipAmount] = useState(0);

  const TAX_RATE = 0.08;
  const DELIVERY_FEE = 4.99;

  useEffect(() => {
    const saved = localStorage.getItem("cart");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setItems(parsed.items || []);
        setOrderType(parsed.orderType || "dine-in");
        setTableNo(parsed.tableNo || "");
        setDeliveryAddress(parsed.deliveryAddress || "");
        setTipAmount(parsed.tipAmount || 0);
      } catch (e) {
        console.error("Failed to parse cart:", e);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "cart",
      JSON.stringify({ items, orderType, tableNo, deliveryAddress, tipAmount })
    );
  }, [items, orderType, tableNo, deliveryAddress, tipAmount]);

  const addItem = (item: Omit<CartItem, "id">) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.menuItemId === item.menuItemId);
      if (existing) {
        return prev.map((i) =>
          i.menuItemId === item.menuItemId
            ? { ...i, quantity: i.quantity + item.quantity }
            : i
        );
      }
      return [...prev, { ...item, id: Date.now().toString() + Math.random() }];
    });
    toast.success(`${item.name} added to cart`);
  };

  const removeItem = (id: string) => {
    setItems((prev) => {
      const item = prev.find((i) => i.id === id);
      if (item) toast.success(`${item.name} removed from cart`);
      return prev.filter((i) => i.id !== id);
    });
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(id);
      return;
    }
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, quantity } : i))
    );
  };

  const clearCart = () => {
    setItems([]);
    setTableNo("");
    setDeliveryAddress("");
    setTipAmount(0);
    toast.success("Cart cleared");
  };

  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const tax = subtotal * TAX_RATE;
  const deliveryFee = orderType === "delivery" ? DELIVERY_FEE : 0;
  const total = subtotal + tax + deliveryFee + tipAmount;
  const finalTotal = total - (items.length > 0 ? 0 : 0);

  return (
    <CartContext.Provider
      value={{
        items,
        orderType,
        tableNo,
        deliveryAddress,
        tipAmount,
        setOrderType,
        setTableNo,
        setDeliveryAddress,
        setTipAmount,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        itemCount,
        subtotal,
        tax,
        deliveryFee,
        total,
        finalTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
