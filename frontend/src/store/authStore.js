import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const API_BASE = 'https://kitek.ktkv.dev/marketplace';

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,

      login: async (username, password) => {
        const response = await fetch(`${API_BASE}/api/auth/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username, password }),
        });

        if (!response.ok) {
          const error = await response.json();
          throw new Error(error.message || 'Ошибка входа');
        }

        const data = await response.json();
        set({ user: data.user, token: data.token, isAuthenticated: true });
        return data;
      },

      register: async (username, password, email) => {
        const response = await fetch(`${API_BASE}/api/auth/register`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username, password, email }),
        });

        if (!response.ok) {
          const error = await response.json();
          throw new Error(error.message || 'Ошибка регистрации');
        }

        const data = await response.json();
        set({ user: data.user, token: data.token, isAuthenticated: true });
        return data;
      },

      logout: () => {
        set({ user: null, token: null, isAuthenticated: false });
      },

      getAuthHeader: () => {
        const token = get().token;
        return token ? { Authorization: `Bearer ${token}` } : {};
      },
    }),
    {
      name: 'auth-storage',
    }
  )
);
