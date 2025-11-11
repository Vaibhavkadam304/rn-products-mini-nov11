import { create } from "zustand";

export const useCart = create((set, get) => ({
  items: [], // [{ id, title, price, thumbnail, qty }]
  addItem: (product) => {
    const items = get().items.slice();
    const idx = items.findIndex((p) => p.id === product.id);
    if (idx === -1) {
      items.push({ ...product, qty: 1 });
    } else {
      items[idx] = { ...items[idx], qty: items[idx].qty + 1 };
    }
    set({ items });
  },
  removeItem: (id) => {
    const items = get().items.slice();
    const idx = items.findIndex((p) => p.id === id);
    if (idx === -1) return;
    const q = items[idx].qty - 1;
    if (q <= 0) {
      items.splice(idx, 1);
    } else {
      items[idx] = { ...items[idx], qty: q };
    }
    set({ items });
  },
  clear: () => set({ items: [] }),
  cartCount: () => get().items.reduce((sum, p) => sum + p.qty, 0),
  totalPrice: () => get().items.reduce((sum, p) => sum + p.qty * (p.price ?? 0), 0),
}));
