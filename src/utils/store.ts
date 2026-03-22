import { create } from "zustand";
import { Product } from "../types/types";

interface StoreState {
  count: number; 
  products: number[];
  increment: () => void;
  decrement: () => void;
  decrementBy: (amount: number) => void;
  reset: () => void;
  addProduct: (productId: number) => void;
  removeSingleProduct: (productId: number) => void;
  removeAllByProduct: (productId: number) => void;
  fetchData: () => Promise<void>;
  data: null | Product[];
  loading: boolean;
  error: string | null;
}


const useStore = create<StoreState>((set) => ({
  count: 0,
  products: [],
  data: null, 
  loading: false, 
  error: null,
  increment: () => set((state) => ({ count: state.count + 1 })),
  decrement: () => set((state) => ({ count: state.count - 1 })),
  decrementBy: (amount) =>
    set((state) => ({ count: Math.max(0, state.count - amount) })),
  reset: () => set({ count: 0 }),
  addProduct: (productId) =>
    set((state) => ({ products: [...state.products, productId] })), 
  removeSingleProduct: (productId) =>
    set((state) => {
      const index = state.products.indexOf(productId);

      if (index === -1) return state;

      const nextProducts = [...state.products];
      nextProducts.splice(index, 1);

      return { products: nextProducts };
    }),
  removeAllByProduct: (productId) =>
    set((state) => ({
      products: state.products.filter((id) => id !== productId),
    })),
  fetchData: async () => {
    // Implementation for fetching data
    set({ loading: true, error: null });
    try {
      const response = await fetch("https://fakestoreapi.com/products");
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      const data = await response.json();
      set({ data, loading: false });
    } catch (error) {
      set({ error: (error as Error).message, loading: false });
    }
  }
}));

export default useStore;
