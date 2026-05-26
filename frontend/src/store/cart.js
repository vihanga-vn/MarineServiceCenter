import { create } from "zustand";
import axios from "axios";
import { useAuthStore } from "./auth";

const API_BASE_URL = import.meta.env.VITE_API_URL?.replace(/\/$/, "") || "";
axios.defaults.baseURL = API_BASE_URL;

const authHeaders = () => {
  const token = useAuthStore.getState().token;
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export const useCartStore = create((set) => ({
  items: [],
  loading: false,

  setItems: (items) => set({ items }),
  clear: () => set({ items: [] }),

  fetchCart: async () => {
    if (!useAuthStore.getState().token) {
      set({ items: [] });
      return;
    }
    try {
      set({ loading: true });
      const { data } = await axios.get("/api/cart", { headers: authHeaders() });
      if (data?.success) {
        set({ items: data.data.cart || [] });
      }
    } catch (error) {
      console.error("Failed to fetch cart", error);
    } finally {
      set({ loading: false });
    }
  },

  addItem: async ({ productId, quantity }) => {
    const token = useAuthStore.getState().token;
    if (!token) {
      return { success: false, message: "Please sign in to add items." };
    }

    try {
      set({ loading: true });
      const { data } = await axios.post(
        "/api/cart",
        { productId, quantity },
        { headers: authHeaders() }
      );
      if (data?.success) {
        set({ items: data.data.cart || [] });
      }
      return {
        success: !!data?.success,
        message: data?.message || "Added to cart",
      };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || "Unable to add to cart",
      };
    } finally {
      set({ loading: false });
    }
  },

  updateQuantity: async (productId, quantity) => {
    try {
      set({ loading: true });
      const { data } = await axios.patch(
        `/api/cart/${productId}`,
        { quantity },
        { headers: authHeaders() }
      );
      if (data?.success) {
        set({ items: data.data.cart || [] });
      }
    } catch (error) {
      console.error("Failed to update quantity", error);
    } finally {
      set({ loading: false });
    }
  },

  removeItem: async (productId) => {
    try {
      set({ loading: true });
      const { data } = await axios.delete(`/api/cart/${productId}`, {
        headers: authHeaders(),
      });
      if (data?.success) {
        set({ items: data.data.cart || [] });
      }
    } catch (error) {
      console.error("Failed to remove item", error);
    } finally {
      set({ loading: false });
    }
  },
}));

