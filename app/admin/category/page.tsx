"use client";

import { useEffect, useState } from "react";
import { useCategoryStore } from "../../store/useCategoryStore";
import { 
  Trash2, 
  Plus, 
  Tag, 
  Loader2, 
  Search, 
  Layers, 
  Hash,
  AlertCircle
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function AdminCategoryPage() {
  const { categories, fetchCategories, createCategory, deleteCategory, isLoading } = useCategoryStore();
  const [newCategoryName, setNewCategoryName] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  const handleAddCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCategoryName.trim()) return;

    setIsSubmitting(true);
    try {
      await createCategory(newCategoryName);
      setNewCategoryName("");
    } catch (error) {
      alert("Gagal membuat kategori");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Yakin ingin menghapus kategori ini? Portfolio yang menggunakan kategori ini mungkin akan terpengaruh.")) {
      try {
        await deleteCategory(id);
      } catch (error) {
        alert("Gagal menghapus kategori");
      }
    }
  };

  // Client-side filtering
  const filteredCategories = categories.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-black text-white p-6 md:p-8 font-sans relative overflow-hidden">
      
      {/* Background Ambient Glow */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[800px] h-[800px] bg-white/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-zinc-800/20 rounded-full blur-[150px]" />
        <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.03] mix-blend-overlay"></div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto space-y-8">
        
        {/* --- HEADER --- */}
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 border-b border-white/5 pb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 tracking-tight flex items-center gap-3">
              <Layers className="text-white fill-white/10" /> 
              Categories
            </h1>
            <p className="text-zinc-400 font-light max-w-md">
              Kelola label kategori untuk mengelompokkan project portfolio.
            </p>
          </div>

          <div className="flex items-center gap-4 w-full md:w-auto">
             {/* Total Count Badge */}
             <div className="hidden md:flex flex-col items-end mr-4">
                <span className="text-3xl font-bold text-white leading-none">{categories.length}</span>
                <span className="text-[10px] uppercase tracking-widest text-zinc-500">Total</span>
             </div>

             {/* Search */}
             <div className="relative w-full md:w-64">
               <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 w-4 h-4" />
               <input 
                 type="text" 
                 placeholder="Cari kategori..." 
                 value={searchQuery}
                 onChange={(e) => setSearchQuery(e.target.value)}
                 className="w-full bg-zinc-900/50 border border-white/10 rounded-full py-2.5 pl-9 pr-4 text-sm text-white focus:outline-none focus:border-white/30 transition-all placeholder:text-zinc-600"
               />
             </div>
          </div>
        </div>

        {/* --- INPUT FORM AREA --- */}
        <div className="bg-zinc-900/30 border border-white/5 p-6 rounded-3xl backdrop-blur-md">
           <h2 className="text-sm font-bold text-white uppercase tracking-widest mb-4 flex items-center gap-2">
             <Plus size={14} className="text-purple-400" /> Tambah Baru
           </h2>
           
           <form onSubmit={handleAddCategory} className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative group">
                 <Tag className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 w-4 h-4 group-focus-within:text-white transition-colors" />
                 <input
                  type="text"
                  value={newCategoryName}
                  onChange={(e) => setNewCategoryName(e.target.value)}
                  placeholder="Nama Kategori (contoh: Branding, UI/UX)"
                  className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 pl-10 text-white focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 outline-none transition-all placeholder:text-zinc-600"
                  disabled={isSubmitting}
                />
              </div>
              <button
                type="submit"
                disabled={isSubmitting || !newCategoryName.trim()}
                className="bg-white text-black hover:bg-zinc-200 px-8 py-3 rounded-xl flex items-center justify-center gap-2 font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_20px_rgba(255,255,255,0.1)]"
              >
                {isSubmitting ? <Loader2 className="animate-spin" size={18} /> : <Plus size={18} />}
                Add Category
              </button>
           </form>
        </div>

        {/* --- CATEGORY LIST --- */}
        <div className="space-y-4">
          <div className="flex items-center justify-between px-2">
             <h3 className="text-sm font-bold text-zinc-500 uppercase tracking-widest">Daftar Kategori</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <AnimatePresence mode="popLayout">
              {isLoading && categories.length === 0 ? (
                 <div className="col-span-full py-12 flex flex-col items-center justify-center opacity-50">
                   <Loader2 className="w-8 h-8 animate-spin mb-2" />
                   <p className="text-xs uppercase tracking-widest text-zinc-500">Memuat...</p>
                 </div>
              ) : filteredCategories.length === 0 ? (
                 <motion.div 
                   initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                   className="col-span-full py-12 text-center border border-dashed border-white/10 rounded-3xl bg-white/5"
                 >
                   <AlertCircle className="mx-auto h-8 w-8 text-zinc-600 mb-2" />
                   <p className="text-zinc-500 text-sm">Tidak ada kategori ditemukan.</p>
                 </motion.div>
              ) : (
                filteredCategories.map((category, index) => (
                  <motion.div
                    key={category.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ delay: index * 0.05 }}
                    className="group flex items-center justify-between p-4 bg-zinc-900/40 border border-white/5 hover:border-white/20 rounded-2xl backdrop-blur-sm transition-all hover:bg-zinc-900/60"
                  >
                    <div className="flex items-center gap-4">
                      {/* Icon Box */}
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-zinc-800 to-black border border-white/10 flex items-center justify-center text-zinc-400 group-hover:text-white group-hover:border-white/20 transition-all">
                        <Hash size={16} />
                      </div>
                      
                      <div>
                        <h4 className="text-white font-bold text-lg leading-none">{category.name}</h4>
                        <span className="text-[10px] text-zinc-600 font-mono uppercase">ID: {category.id.substring(0, 8)}...</span>
                      </div>
                    </div>

                    <button
                      onClick={() => handleDelete(category.id)}
                      className="p-2.5 text-zinc-500 hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-all opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0"
                      title="Hapus Kategori"
                    >
                      <Trash2 size={18} />
                    </button>
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </div>
        </div>

      </div>
    </div>
  );
}