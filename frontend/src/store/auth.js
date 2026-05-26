import { create } from "zustand";
import axios from "axios";
import { useCartStore } from "./cart";

const API_BASE_URL = import.meta.env.VITE_API_URL?.replace(/\/$/, "") || "";
axios.defaults.baseURL = API_BASE_URL;

const storedUser = localStorage.getItem("auth_user");
const storedToken = localStorage.getItem("auth_token");

const setAuthHeader = (token) => {
  if (token) {
    axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  } else {
    delete axios.defaults.headers.common["Authorization"];
  }
};

if (storedToken) setAuthHeader(storedToken);

export const useAuthStore = create((set, get) => ({
  user: storedUser ? JSON.parse(storedUser) : null,
  token: storedToken || null,
  loading: false,

  login: async ({ email, password }) => {
    try {
      set({ loading: true });
      const { data } = await axios.post("/api/auth/login", { email, password });

      if (data?.success) {
        localStorage.setItem("auth_token", data.token);
        localStorage.setItem("auth_user", JSON.stringify(data.data));
        setAuthHeader(data.token);
        set({ user: data.data, token: data.token });
        useCartStore.getState().setItems(data.data.cart || []);
      }

      return {
        success: !!data?.success,
        message: data?.message || "Logged in successfully",
      };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || "Login failed",
      };
    } finally {
      set({ loading: false });
    }
  },

  register: async ({ name, email, password }) => {
    try {
      set({ loading: true });
      const { data } = await axios.post("/api/auth/register", {
        name,
        email,
        password,
      });

      if (data?.success) {
        localStorage.setItem("auth_token", data.token);
        localStorage.setItem("auth_user", JSON.stringify(data.data));
        setAuthHeader(data.token);
        set({ user: data.data, token: data.token });
        useCartStore.getState().setItems(data.data.cart || []);
      }

      return {
        success: !!data?.success,
        message: data?.message || "Registration successful",
      };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || "Registration failed",
      };
    } finally {
      set({ loading: false });
    }
  },

  hydrate: async () => {
    const token = get().token;
    if (!token) return;
    try {
      set({ loading: true });
      setAuthHeader(token);
      const { data } = await axios.get("/api/auth/me");
      if (data?.success) {
        localStorage.setItem("auth_user", JSON.stringify(data.data));
        set({ user: data.data });
        useCartStore.getState().setItems(data.data.cart || []);
      } else {
        get().logout();
      }
    } catch (error) {
      get().logout();
    } finally {
      set({ loading: false });
    }
  },

  logout: () => {
    localStorage.removeItem("auth_token");
    localStorage.removeItem("auth_user");
    setAuthHeader(null);
    useCartStore.getState().clear();
    set({ user: null, token: null });
  },
}));
