import AsyncStorage from "@react-native-async-storage/async-storage";
import { CartItem, Order } from "./types";

const CART_KEY = "@mvp_cart";
const ORDERS_KEY = "@mvp_orders";

const safeParse = <T>(value: string | null, fallback: T): T => {
  if (!value) return fallback;
  try {
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
};

export async function loadCart(): Promise<CartItem[]> {
  const raw = await AsyncStorage.getItem(CART_KEY);
  return safeParse<CartItem[]>(raw, []);
}

export async function saveCart(cart: CartItem[]) {
  await AsyncStorage.setItem(CART_KEY, JSON.stringify(cart));
}

export async function loadOrders(): Promise<Order[]> {
  const raw = await AsyncStorage.getItem(ORDERS_KEY);
  return safeParse<Order[]>(raw, []);
}

export async function saveOrders(orders: Order[]) {
  await AsyncStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
}
