"use client";

import { useEffect } from "react";
import { useDashboardStore } from "../store/useDashboardStore";
import { useAuthStore } from "../store/useAuthStore";
import { 
  Users, Briefcase, Eye, MessageSquare, 
  Activity, Calendar, MoreHorizontal, 
  TrendingUp, Clock, Star, ArrowUpRight
} from "lucide-react";
import Image from "next/image";
import VisitorChart from "./component/VisitorChart"; 

// --- Helper Avatar URL ---
const getAvatarUrl = (path: string | null | undefined, name: string = "User") => {
  if (!path) return `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=18181b&color=fff&size=128`;
  if (path.startsWith("http")) return path;

  let cleanPath = path.replace(/\\/g, "/");
  if (cleanPath.startsWith("upload/")) cleanPath = cleanPath.replace("upload/", "uploads/");
  else if (!cleanPath.startsWith("uploads/")) cleanPath = `uploads/${cleanPath}`;
  if (cleanPath.startsWith("/")) cleanPath = cleanPath.substring(1);

  const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
  return `${baseUrl}/${cleanPath}`;
};

export default function AdminDashboard() {
  const { data, isLoading, fetchDashboardData } = useDashboardStore();
  const { user } = useAuthStore();

  useEffect(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);

  if (isLoading || !data) {
    return (
      <div className="flex flex-col items-center justify-center h-[calc(100vh-100px)] bg-black text-white">
        <LoaderComponent />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white p-6 md:p-8 font-sans relative overflow-hidden">
      
      {/* Background Ambient Glow */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[800px] h-[800px] bg-white/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-zinc-800/20 rounded-full blur-[150px]" />
        <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.03] mix-blend-overlay"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto space-y-10">
        
        {/* --- HEADER --- */}
        <div className="flex flex-col md:flex-row justify-between items-end gap-4 border-b border-white/5 pb-8">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2 tracking-tight">Dashboard.</h1>
            <p className="text-zinc-400 font-light">
              Selamat datang kembali, <span className="text-white font-medium">{user?.name}</span>.
            </p>
          </div>
          <div className="flex items-center gap-3 px-4 py-2 bg-zinc-900/50 border border-white/10 rounded-full backdrop-blur-sm">
            <Clock size={14} className="text-zinc-400" />
            <span className="text-xs text-zinc-300 font-mono">
              Last Update: {new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}
            </span>
          </div>
        </div>

        {/* --- STATS CARDS --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard 
            icon={<Users size={20} />} 
            label="Total Users" 
            value={data.stats.totalUsers} 
            subLabel="Pengguna Terdaftar"
          />
          <StatCard 
            icon={<Eye size={20} />} 
            label="Total Visitors" 
            value={data.stats.totalVisitors} 
            subLabel="Total Kunjungan"
            trend={true}
          />
          <StatCard 
            icon={<Briefcase size={20} />} 
            label="Portfolios" 
            value={data.stats.totalPortfolios} 
            subLabel="Proyek Aktif"
          />
          <StatCard 
            icon={<MessageSquare size={20} />} 
            label="Pending Items" 
            value={data.stats.chatQueue + data.stats.pendingTestimonials} 
            subLabel="Chat & Review"
            isAlert={data.stats.chatQueue > 0}
          />
        </div>

        {/* --- MAIN CONTENT GRID --- */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* --- ANALYTICS CHART (Recharts) --- */}
          <div className="lg:col-span-2 bg-zinc-900/20 border border-white/5 rounded-3xl p-8 backdrop-blur-md">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <Activity size={18} className="text-white"/> Traffic Overview
                </h3>
                <p className="text-sm text-zinc-500 mt-1">Statistik pengunjung unik 7 hari terakhir.</p>
              </div>
              <div className="text-[10px] font-bold text-white px-3 py-1 bg-white/10 rounded-full border border-white/10 uppercase tracking-wider">
                Last 7 Days
              </div>
            </div>
            
            {/* Panggil Component Chart Library Disini */}
            <div className="w-full">
               <VisitorChart data={data.chart} />
            </div>
          </div>

          {/* --- RECENT ACTIVITY --- */}
          <div className="bg-zinc-900/20 border border-white/5 rounded-3xl p-8 backdrop-blur-md flex flex-col h-[450px]">
             <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Calendar size={18} className="text-zinc-400"/> New Users
              </h3>
              <button className="text-zinc-500 hover:text-white transition-colors"><MoreHorizontal size={18}/></button>
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar pr-2 space-y-3">
              {data.recent.length > 0 ? (
                data.recent.map((activity, i) => (
                  <div key={i} className="flex items-center gap-4 p-3 hover:bg-white/5 rounded-2xl transition-colors border border-transparent hover:border-white/5 group">
                    <div className="relative w-10 h-10 rounded-full overflow-hidden border border-white/10 group-hover:border-white/30 transition-colors">
                      <Image 
                        src={getAvatarUrl(activity.avatar, activity.name)} 
                        alt={activity.name}
                        fill
                        className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                        unoptimized
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-bold text-white truncate">{activity.name}</h4>
                      <p className="text-[10px] text-zinc-500 truncate">{activity.email}</p>
                    </div>
                    <div className="text-right">
                      <span className="block text-[9px] font-bold text-black bg-white px-2 py-0.5 rounded-full shadow-[0_0_10px_rgba(255,255,255,0.2)]">
                        NEW
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center py-10 opacity-50">
                  <Star className="w-8 h-8 text-zinc-600 mb-2" />
                  <p className="text-zinc-500 text-sm">Belum ada aktivitas baru.</p>
                </div>
              )}
            </div>
            
            <div className="mt-4 pt-4 border-t border-white/5 text-center">
              <button className="text-xs font-bold uppercase tracking-widest text-zinc-500 hover:text-white transition-colors flex items-center justify-center gap-1 mx-auto group">
                View All Activity 
                <ArrowUpRight size={12} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

// --- Sub-Components untuk Kebersihan Kode ---

const LoaderComponent = () => (
  <>
    <div className="relative">
      <div className="w-16 h-16 border-2 border-white/10 border-t-white rounded-full animate-spin"></div>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
      </div>
    </div>
    <p className="mt-4 text-xs font-bold uppercase tracking-[0.3em] text-zinc-500 animate-pulse">Memuat Data...</p>
  </>
);

const StatCard = ({ icon, label, value, subLabel, trend, isAlert }: any) => (
  <div className="group relative bg-zinc-900/30 border border-white/5 hover:border-white/20 p-6 rounded-3xl transition-all duration-500 hover:shadow-[0_0_40px_rgba(255,255,255,0.05)]">
    <div className="flex justify-between items-start mb-4">
      <div className="p-3 bg-zinc-800/50 rounded-2xl group-hover:bg-white/10 transition-colors text-zinc-400 group-hover:text-white">
        {icon}
      </div>
      {trend && (
        <span className="flex items-center gap-1 text-[10px] uppercase tracking-widest text-emerald-400/80 bg-emerald-900/10 px-2 py-1 rounded border border-emerald-500/10">
          <TrendingUp size={10} /> Live
        </span>
      )}
      {isAlert && (
        <span className="w-2 h-2 bg-white rounded-full animate-pulse shadow-[0_0_10px_rgba(255,255,255,0.8)]"></span>
      )}
    </div>
    <h3 className="text-4xl font-bold text-white mb-1 group-hover:scale-105 transition-transform origin-left">
      {value}
    </h3>
    <p className="text-sm text-zinc-500">{subLabel}</p>
  </div>
);