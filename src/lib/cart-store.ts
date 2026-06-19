import { useSyncExternalStore } from "react";
import { getCombo, getOffering } from "./courses-data";

export type CartItemType = "offering" | "combo";

export type CartItem = {
  slug: string;
  type: CartItemType;
  title: string;
  qty: number;
  priceCurrent: number;
};

type CartState = { items: CartItem[] };

let state: CartState = { items: [] };
const listeners = new Set<() => void>();
function emit() {
  listeners.forEach((l) => l());
}
function setState(next: CartState) {
  state = next;
  emit();
}

export const cartStore = {
  getSnapshot: () => state,
  subscribe: (l: () => void) => {
    listeners.add(l);
    return () => listeners.delete(l);
  },
  add: (slug: string, type: CartItemType) => {
    const ref = type === "offering" ? getOffering(slug) : getCombo(slug);
    if (!ref) return;
    const existing = state.items.find((i) => i.slug === slug && i.type === type);
    if (existing) {
      setState({ items: state.items.map((i) => (i === existing ? { ...i, qty: i.qty + 1 } : i)) });
    } else {
      setState({
        items: [
          ...state.items,
          { slug, type, title: ref.title, qty: 1, priceCurrent: ref.priceCurrent },
        ],
      });
    }
  },
  setQty: (slug: string, type: CartItemType, qty: number) => {
    if (qty <= 0) {
      cartStore.remove(slug, type);
      return;
    }
    setState({
      items: state.items.map((i) => (i.slug === slug && i.type === type ? { ...i, qty } : i)),
    });
  },
  remove: (slug: string, type: CartItemType) => {
    setState({ items: state.items.filter((i) => !(i.slug === slug && i.type === type)) });
  },
  clear: () => setState({ items: [] }),
};

export function useCart() {
  const snap = useSyncExternalStore(
    cartStore.subscribe,
    cartStore.getSnapshot,
    cartStore.getSnapshot,
  );
  const itemCount = snap.items.reduce((n, i) => n + i.qty, 0);
  const subtotal = snap.items.reduce((n, i) => n + i.qty * i.priceCurrent, 0);
  return { items: snap.items, itemCount, subtotal };
}
