import { create } from 'zustand';

const API_BASE = 'https://kitek.ktkv.dev/marketplace';

export const useItemsStore = create((set, get) => ({
  items: [],
  stats: null,
  loading: false,
  error: null,

  fetchItems: async () => {
    set({ loading: true, error: null });
    try {
      const response = await fetch(`${API_BASE}/api/items`);
      if (!response.ok) throw new Error('Ошибка загрузки товаров');
      const data = await response.json();
      set({ items: data, loading: false });
    } catch (error) {
      set({ error: error.message, loading: false });
    }
  },

  fetchStats: async () => {
    try {
      const response = await fetch(`${API_BASE}/api/stats`);
      if (!response.ok) throw new Error('Ошибка загрузки статистики');
      const data = await response.json();
      set({ stats: data });
    } catch (error) {
      console.error('Stats error:', error);
    }
  },

  createItem: async (itemData, token) => {
    const response = await fetch(`${API_BASE}/api/items`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(itemData),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Ошибка создания товара');
    }

    const data = await response.json();
    set({ items: [data, ...get().items] });
    return data;
  },

  deleteItem: async (itemId, token) => {
    const response = await fetch(`${API_BASE}/api/items/${itemId}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Ошибка удаления товара');
    }

    set({ items: get().items.filter((item) => item.id !== itemId) });
  },
}));
