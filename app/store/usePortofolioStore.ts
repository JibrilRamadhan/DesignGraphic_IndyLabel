import { create } from 'zustand';
import api from '@/lib/axios';

export interface Comment {
  id: string;
  user_name: string;
  user_avatar: string;
  content: string;
  created_at: string;
  parent_id?: string | null;
  replies?: Comment[]; 
}

export interface Portfolio {
  id: string;
  title: string;
  description: string;
  image: string;
  category_id: string;
  category_name?: string;
  total_likes: number;
  is_liked: boolean;
  comments?: Comment[];
  created_at?: string;
}

interface PortfolioState {
  portfolios: Portfolio[];
  likedPortfolios: Portfolio[]; 
  selectedPortfolio: Portfolio | null;
  isLoading: boolean;

  // Actions
  fetchPortfolios: (params?: { search?: string; category_id?: string }) => Promise<void>;
  fetchLikedPortfolios: () => Promise<void>; 
  fetchDetail: (id: string) => Promise<void>;
  createPortfolio: (data: FormData) => Promise<void>;
  updatePortfolio: (id: string, data: FormData) => Promise<void>;
  deletePortfolio: (id: string) => Promise<void>;
  
  // Interaksi User
  toggleLike: (id: string) => Promise<void>;
  addComment: (id: string, content: string, parentId?: string | null) => Promise<void>;
}

export const usePortfolioStore = create<PortfolioState>((set, get) => ({
  portfolios: [],
  likedPortfolios: [], 
  selectedPortfolio: null,
  isLoading: false,

  fetchPortfolios: async (params) => {
    set({ isLoading: true });
    try {
      const res = await api.get('/portfolios', { params });
      set({ portfolios: res.data.data, isLoading: false });
    } catch (error) {
      set({ isLoading: false });
      console.error("Gagal ambil portofolio:", error);
    }
  },

  fetchLikedPortfolios: async () => {
    set({ isLoading: true });
    try {
      const res = await api.get('/portfolios/me/likes');
      set({ likedPortfolios: res.data.data, isLoading: false });
    } catch (error) {
      set({ isLoading: false });
      console.error("Gagal ambil liked portfolios:", error);
    }
  },

  fetchDetail: async (id) => {
    set({ isLoading: true });
    try {
      const res = await api.get(`/portfolios/${id}`);
      set({ selectedPortfolio: res.data.data, isLoading: false });
    } catch (error) {
      set({ isLoading: false });
      console.error("Gagal ambil detail:", error);
    }
  },

  createPortfolio: async (data) => {
    set({ isLoading: true });
    try {
      await api.post('/portfolios', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      await get().fetchPortfolios(); 
    } catch (error: any) {
      set({ isLoading: false });
      throw error.response?.data?.message || 'Gagal upload portofolio';
    }
  },

  updatePortfolio: async (id, data) => {
    set({ isLoading: true });
    try {
      await api.put(`/portfolios/${id}`, data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      await get().fetchPortfolios();
    } catch (error: any) {
      set({ isLoading: false });
      throw error.response?.data?.message || 'Gagal update portofolio';
    }
  },

  deletePortfolio: async (id) => {
    set({ isLoading: true });
    try {
      await api.delete(`/portfolios/${id}`);
      set((state) => ({
        portfolios: state.portfolios.filter((p) => p.id !== id),
        isLoading: false
      }));
    } catch (error: any) {
      set({ isLoading: false });
      throw error.response?.data?.message || 'Gagal hapus portofolio';
    }
  },

  toggleLike: async (id) => {
    const { portfolios, selectedPortfolio, likedPortfolios } = get();
    
    const toggleLogic = (p: Portfolio) => ({
      ...p,
      is_liked: !p.is_liked,
      total_likes: p.is_liked ? Math.max(0, p.total_likes - 1) : p.total_likes + 1
    });

    const updatedPortfolios = portfolios.map(p => p.id === id ? toggleLogic(p) : p);
    
    const updatedSelected = selectedPortfolio?.id === id ? toggleLogic(selectedPortfolio) : selectedPortfolio;

    let updatedLiked = [...likedPortfolios];
    const isExistsInLiked = likedPortfolios.find(p => p.id === id);

    if (isExistsInLiked) {
      updatedLiked = updatedLiked.filter(p => p.id !== id);
    } else {
      const itemToAdd = portfolios.find(p => p.id === id);
      if (itemToAdd) {
        updatedLiked.unshift(toggleLogic(itemToAdd));
      }
    }

    set({ 
      portfolios: updatedPortfolios, 
      selectedPortfolio: updatedSelected,
      likedPortfolios: updatedLiked 
    });

    try {
      await api.post(`/portfolios/${id}/like`);
    } catch (error) {
      console.error("Gagal like:", error);
      set({ portfolios, selectedPortfolio, likedPortfolios });
    }
  },

  addComment: async (id, content, parentId = null) => {
    try {
      await api.post(`/portfolios/${id}/comment`, { content, parentId });
      await get().fetchDetail(id);
    } catch (error: any) {
      throw error.response?.data?.message || 'Gagal kirim komentar';
    }
  }
}));