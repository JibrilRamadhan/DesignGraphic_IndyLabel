import { create } from 'zustand';
import api from '@/lib/axios';

export interface DashboardStats {
  totalUsers: number;
  totalPortfolios: number;
  totalVisitors: number;
  chatQueue: number;
  pendingTestimonials: number;
}

export interface VisitorChart {
  day_name: string;
  count: number;
}

export interface RecentActivity {
  name: string;
  email: string;
  avatar: string;
  action: string;
  created_at: string;
}

export interface DashboardData {
  stats: DashboardStats;
  chart: VisitorChart[];
  recent: RecentActivity[];
}

export interface SiteSettings {
  site_name: string;
  site_description: string;
  contact_email: string;
  contact_phone: string;
  meta_keywords: string;
  logo_path: string;
  is_maintenance: boolean;
}

interface DashboardState {
  data: DashboardData | null;    
  settings: SiteSettings | null;  
  isLoading: boolean;

  fetchDashboardData: () => Promise<void>;
  fetchSettings: (isPublic?: boolean) => Promise<void>;
  updateSettings: (data: Partial<SiteSettings>) => Promise<void>;
  downloadReport: (type: 'excel' | 'pdf') => Promise<void>;
}

export const useDashboardStore = create<DashboardState>((set, get) => ({
  data: null,
  settings: null,
  isLoading: false,

  fetchDashboardData: async () => {
    set({ isLoading: true });
    try {
      const res = await api.get('/dashboard/stats');
      set({ 
        data: res.data.data, 
        isLoading: false 
      });
    } catch (error) {
      console.error("Gagal load dashboard data:", error);
      set({ isLoading: false });
    }
  },

  fetchSettings: async (isPublic = false) => {
    try {
      const url = isPublic ? '/dashboard/settings/public' : '/dashboard/settings';
      const res = await api.get(url);
      set({ settings: res.data.data });
    } catch (error) {
      console.error("Gagal load settings:", error);
    }
  },

  updateSettings: async (data) => {
    set({ isLoading: true });
    try {
      await api.put('/dashboard/settings', data);
      await get().fetchSettings();
      set({ isLoading: false });
    } catch (error: any) {
      set({ isLoading: false });
      throw error.response?.data?.message || 'Gagal update setting';
    }
  },

  downloadReport: async (type) => {
    try {
      const response = await api.get(`/dashboard/export?type=${type}`, { 
        responseType: 'blob'
      });
      
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `Laporan_DesignGraphic.${type === 'excel' ? 'xlsx' : 'pdf'}`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      console.error("Download failed", error);
      throw 'Gagal download laporan';
    }
  }
}));