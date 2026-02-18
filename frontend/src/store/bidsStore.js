import { create } from 'zustand';

const API_BASE = 'https://kitek.ktkv.dev/marketplace';

export const useBidsStore = create((set) => ({
  bids: [],
  myBids: [],
  loading: false,
  error: null,

  fetchItemBids: async (itemId) => {
    set({ loading: true, error: null });
    try {
      const response = await fetch(`${API_BASE}/api/items/${itemId}/bids`);
      if (!response.ok) throw new Error('Ошибка загрузки ставок');
      const data = await response.json();
      set({ bids: data, loading: false });
    } catch (error) {
      set({ error: error.message, loading: false });
    }
  },

  fetchMyBids: async (token) => {
    set({ loading: true, error: null });
    try {
      const response = await fetch(`${API_BASE}/api/bids/my`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!response.ok) throw new Error('Ошибка загрузки моих ставок');
      const data = await response.json();
      set({ myBids: data, loading: false });
    } catch (error) {
      set({ error: error.message, loading: false });
    }
  },

  createBid: async (itemId, amount, token) => {
    const response = await fetch(`${API_BASE}/api/items/${itemId}/bids`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ amount }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Ошибка создания ставки');
    }

    return await response.json();
  },
}));
