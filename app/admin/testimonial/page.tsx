"use client";

import { useEffect, useState } from "react";
import { useTestimonialStore } from "../../store/useTestimonialStore";
import { 
  Trash2, 
  CheckCircle, 
  EyeOff, 
  MessageSquare, 
  Eye, 
  Filter, 
  Quote, 
  AlertCircle,
  Clock,
  Search
} from "lucide-react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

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

export default function AdminTestimonialPage() {
  const { adminTestimonials, fetchAllAdmin, moderateTestimonial, deleteTestimonial, isLoading } = useTestimonialStore();
  const [filter, setFilter] = useState<'all' | 'visible' | 'pending' | 'hidden'>('all');
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    fetchAllAdmin();
  }, [fetchAllAdmin]);

  // Filter Logic
  const filteredData = adminTestimonials.filter(t => {
    const matchesFilter = filter === 'all' ? true : t.status === filter;
    const matchesSearch = t.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          t.text.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const stats = {
    total: adminTestimonials.length,
    pending: adminTestimonials.filter(t => t.status === 'pending').length,
    visible: adminTestimonials.filter(t => t.status === 'visible').length
  };

  return (
    <div className="min-h-screen bg-black text-white p-6 md:p-8 font-sans relative overflow-hidden">
      
      {/* Background Ambient Glow */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[800px] h-[800px] bg-white/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-zinc-800/20 rounded-full blur-[150px]" />
        <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.03] mix-blend-overlay"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto space-y-8">
        
        {/* --- HEADER --- */}
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 border-b border-white/5 pb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 tracking-tight flex items-center gap-3">
              <MessageSquare className="text-white fill-white/10" /> 
              Testimonials
            </h1>
            <p className="text-zinc-400 font-light max-w-md">
              Kelola ulasan pengguna. <span className="text-white font-medium">{stats.pending} menunggu moderasi.</span>
            </p>
          </div>

          {/* Search Bar */}
          <div className="relative w-full md:w-64">
             <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 w-4 h-4" />
             <input 
               type="text" 
               placeholder="Cari nama atau isi..." 
               value={searchQuery}
               onChange={(e) => setSearchQuery(e.target.value)}
               className="w-full bg-zinc-900/50 border border-white/10 rounded-full py-2 pl-9 pr-4 text-sm text-white focus:outline-none focus:border-white/30 transition-all placeholder:text-zinc-600"
             />
          </div>
        </div>

        {/* --- FILTER TABS --- */}
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'all', label: 'All Reviews', count: stats.total },
            { id: 'pending', label: 'Pending', count: stats.pending, icon: Clock },
            { id: 'visible', label: 'Published', count: stats.visible, icon: Eye },
            { id: 'hidden', label: 'Hidden', icon: EyeOff }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all border ${
                filter === tab.id 
                  ? 'bg-white text-black border-white shadow-[0_0_15px_rgba(255,255,255,0.3)]' 
                  : 'bg-zinc-900/50 text-zinc-500 border-white/5 hover:text-white hover:border-white/20'
              }`}
            >
              {tab.icon && <tab.icon size={14} />}
              {tab.label}
              {tab.count !== undefined && (
                <span className={`ml-1 px-1.5 py-0.5 rounded text-[9px] ${filter === tab.id ? 'bg-black text-white' : 'bg-white/10 text-zinc-400'}`}>
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* --- CONTENT GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {isLoading && adminTestimonials.length === 0 ? (
               <div className="col-span-full py-20 flex flex-col items-center justify-center opacity-50">
                 <div className="w-10 h-10 border-2 border-white/20 border-t-white rounded-full animate-spin mb-4"></div>
                 <p className="text-xs uppercase tracking-widest text-zinc-500">Memuat Data...</p>
               </div>
            ) : filteredData.length === 0 ? (
              <motion.div 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                className="col-span-full py-20 text-center border border-dashed border-white/10 rounded-3xl bg-white/5"
              >
                <Filter className="mx-auto h-10 w-10 text-zinc-600 mb-4" />
                <p className="text-zinc-400">Tidak ada testimoni dengan filter ini.</p>
              </motion.div>
            ) : (
              filteredData.map((t) => (
                <motion.div
                  key={t.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className={`group relative flex flex-col bg-zinc-900/40 backdrop-blur-md border rounded-3xl p-6 transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,0,0,0.5)] ${
                    t.status === 'pending' ? 'border-yellow-500/30' : 'border-white/5 hover:border-white/20'
                  }`}
                >
                  {/* Status Indicator Stripe */}
                  <div className={`absolute top-0 left-0 w-full h-1 rounded-t-3xl ${
                     t.status === 'visible' ? 'bg-gradient-to-r from-emerald-500 to-emerald-900' :
                     t.status === 'pending' ? 'bg-gradient-to-r from-yellow-500 to-yellow-900' :
                     'bg-zinc-800'
                  }`} />

                  {/* Header: Avatar & Info */}
                  <div className="flex items-start justify-between mb-4 mt-2">
                    <div className="flex items-center gap-3">
                       <div className="relative w-10 h-10 rounded-full overflow-hidden border border-white/10 group-hover:border-white/30 transition-colors bg-zinc-800">
                          <Image 
                            src={getAvatarUrl(t.avatar, t.name)} 
                            alt={t.name} 
                            fill 
                            className="object-cover" 
                            unoptimized 
                          />
                       </div>
                       <div>
                         <h3 className="text-sm font-bold text-white leading-tight">{t.name}</h3>
                         <p className="text-xs text-zinc-500">{t.handle || "Client"}</p>
                       </div>
                    </div>
                    
                    {/* Status Badge Small */}
                    <div className={`px-2 py-1 rounded border text-[10px] uppercase font-bold tracking-wider ${
                      t.status === 'visible' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                      t.status === 'pending' ? 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20 animate-pulse' :
                      'bg-zinc-800 text-zinc-500 border-zinc-700'
                    }`}>
                      {t.status}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="relative flex-1 mb-6">
                     <Quote className="absolute -top-1 -left-1 w-4 h-4 text-white/10 transform -scale-x-100" />
                     <p className="text-zinc-300 text-sm leading-relaxed pl-4 line-clamp-4 italic font-light">
                       "{t.text}"
                     </p>
                  </div>

                  {/* Actions Toolbar */}
                  <div className="flex items-center justify-between pt-4 border-t border-white/5 mt-auto">
                    <div className="text-[10px] text-zinc-600 font-mono">
                      {new Date(t.created_at || Date.now()).toLocaleDateString()}
                    </div>
                    
                    <div className="flex items-center gap-1">
                      {/* Approve Button */}
                      {t.status !== 'visible' && (
                        <button 
                          onClick={() => moderateTestimonial(t.id, 'visible')}
                          className="p-2 rounded-full hover:bg-emerald-500/20 text-zinc-500 hover:text-emerald-400 transition-colors"
                          title="Publish"
                        >
                          <CheckCircle size={18} />
                        </button>
                      )}

                      {/* Hide Button */}
                      {t.status !== 'hidden' && (
                        <button 
                          onClick={() => moderateTestimonial(t.id, 'hidden')}
                          className="p-2 rounded-full hover:bg-amber-500/20 text-zinc-500 hover:text-amber-400 transition-colors"
                          title="Hide / Archive"
                        >
                          <EyeOff size={18} />
                        </button>
                      )}

                      {/* Delete Button */}
                      <button 
                        onClick={() => {
                          if(confirm('Yakin ingin menghapus testimoni ini permanen?')) deleteTestimonial(t.id)
                        }}
                        className="p-2 rounded-full hover:bg-red-500/20 text-zinc-500 hover:text-red-400 transition-colors"
                        title="Delete Permanently"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}