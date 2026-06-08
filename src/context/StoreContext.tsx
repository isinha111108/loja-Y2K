import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { loadCart, loadOrders, saveCart, saveOrders } from "../storage";
import { CartItem, Order, Product } from "../types";

type StoreContextValue = {
  cart: CartItem[];
  orders: Order[];
  isReady: boolean;
  cartCount: number;
  cartTotal: number;
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  decrementItem: (productId: string) => void;
  clearCart: () => void;
  checkout: () => Promise<void>;
};

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

const sumTotal = (items: CartItem[]) =>
  items.reduce((acc, item) => acc + item.price * item.quantity, 0);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    (async () => {
      const [savedCart, savedOrders] = await Promise.all([
        loadCart(),
        loadOrders(),
      ]);
      setCart(savedCart);
      setOrders(savedOrders);
      setIsReady(true);
    })();
  }, []);

  useEffect(() => {
    if (!isReady) return;
    saveCart(cart);
  }, [cart, isReady]);

  useEffect(() => {
    if (!isReady) return;
    saveOrders(orders);
  }, [orders, isReady]);

  const addToCart = useCallback((product: Product) => {
    setCart((current) => {
      const found = current.find((item) => item.id === product.id);
      if (found) {
        return current.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [...current, { ...product, quantity: 1 }];
    });
  }, []);

  const removeFromCart = useCallback((productId: string) => {
    setCart((current) => current.filter((item) => item.id !== productId));
  }, []);

  const decrementItem = useCallback((productId: string) => {
    setCart((current) =>
      current
        .map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const checkout = useCallback(async () => {
    if (!cart.length) return;

    const total = sumTotal(cart);
    const order: Order = {
      id: `order-${Date.now()}`,
      createdAt: new Date().toISOString(),
      items: cart,
      total,
    };

    setOrders((current) => [order, ...current]);
    setCart([]);
  }, [cart]);

  const value = useMemo<StoreContextValue>(
    () => ({
      cart,
      orders,
      isReady,
      cartCount: cart.reduce((acc, item) => acc + item.quantity, 0),
      cartTotal: sumTotal(cart),
      addToCart,
      removeFromCart,
      decrementItem,
      clearCart,
      checkout,
    }),
    [
      cart,
      orders,
      isReady,
      addToCart,
      removeFromCart,
      decrementItem,
      clearCart,
      checkout,
    ],
  );

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error("useStore must be used inside StoreProvider");
  }
  return context;
}
