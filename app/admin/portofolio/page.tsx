"use client";

import { useEffect, useState } from "react";
import { usePortfolioStore, Portfolio } from "../../store/usePortofolioStore";
import { useCategoryStore } from "../../store/useCategoryStore";
import { 
  Trash2, 
  Edit, 
  Plus, 
  X, 
  Upload, 
  Image as ImageIcon, 
  Search, 
  Briefcase, 
  Heart, 
  Layers,
  Loader2
} from "lucide-react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

export default function AdminPortfolioPage() {
  const { portfolios, fetchPortfolios, createPortfolio, updatePortfolio, deletePortfolio, isLoading } = usePortfolioStore();
  const { categories, fetchCategories } = useCategoryStore();
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category_id: "",
  });
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchPortfolios();
    fetchCategories();
  }, [fetchPortfolios, fetchCategories]);

  const getImageUrl = (path: string | null | undefined) => {
    if (!path) return "/placeholder.svg";
    if (path.startsWith("http")) return path;
    const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
    let cleanPath = path.replace(/\\/g, "/");
    if (cleanPath.startsWith("upload/")) cleanPath = cleanPath.replace("upload/", "uploads/");
    else if (!cleanPath.startsWith("uploads/")) cleanPath = `uploads/${cleanPath}`;
    if (cleanPath.startsWith("/")) cleanPath = cleanPath.substring(1);
    return `${baseUrl}/${cleanPath}`;
  };

  const handleOpenModal = (portfolio?: Portfolio) => {
    if (portfolio && portfolio.id) {
      setEditingId(portfolio.id);
      setFormData({
        title: portfolio.title || "",
        description: portfolio.description || "",
        category_id: portfolio.category_id || "",
      });
      setPreview(getImageUrl(portfolio.image));
    } else {
      setEditingId(null);
      setFormData({ title: "", description: "", category_id: "" });
      setPreview(null);
    }
    setFile(null);
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    const data = new FormData();
    data.append("title", formData.title);
    data.append("description", formData.description);
    data.append("category_id", formData.category_id || "");
    if (file) {
      data.append("image", file);
    }

    try {
      if (editingId) {
        await updatePortfolio(editingId, data);
      } else {
        await createPortfolio(data);
      }
      setIsModalOpen(false);
    } catch (error) {
      alert("Gagal menyimpan portfolio");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
    }
  };

  const filteredPortfolios = portfolios.filter(p => 
    p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (p.category_name && p.category_name.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-black text-white p-6 md:p-8 font-sans relative overflow-hidden">
      
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[800px] h-[800px] bg-white/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-zinc-800/20 rounded-full blur-[150px]" />
        <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.03] mix-blend-overlay"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto space-y-8">
        
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 border-b border-white/5 pb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 tracking-tight flex items-center gap-3">
              <Briefcase className="text-white fill-white/10" /> 
              Portfolio
            </h1>
            <p className="text-zinc-400 font-light max-w-md">
              Kelola showcase project. <span className="text-white font-medium">{portfolios.length} Project Aktif.</span>
            </p>
          </div>

          <div className="flex flex-col md:flex-row gap-3 w-full md:w-auto">
            <div className="relative w-full md:w-64">
               <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 w-4 h-4" />
               <input 
                 type="text" 
                 placeholder="Cari project..." 
                 value={searchQuery}
                 onChange={(e) => setSearchQuery(e.target.value)}
                 className="w-full bg-zinc-900/50 border border-white/10 rounded-full py-2.5 pl-9 pr-4 text-sm text-white focus:outline-none focus:border-white/30 transition-all placeholder:text-zinc-600"
               />
            </div>

            <button
              onClick={() => handleOpenModal()}
              className="group bg-white text-black px-5 py-2.5 rounded-full flex items-center justify-center gap-2 font-bold text-sm hover:bg-zinc-200 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.2)]"
            >
              <Plus size={16} className="transition-transform group-hover:rotate-90" /> 
              Add New
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {isLoading && portfolios.length === 0 ? (
               <div className="col-span-full py-20 flex flex-col items-center justify-center opacity-50">
                 <Loader2 className="w-10 h-10 animate-spin mb-4" />
                 <p className="text-xs uppercase tracking-widest text-zinc-500">Memuat Data...</p>
               </div>
            ) : filteredPortfolios.length === 0 ? (
               <div className="col-span-full py-20 text-center border border-dashed border-white/10 rounded-3xl bg-white/5">
                <ImageIcon className="mx-auto h-12 w-12 text-zinc-600 mb-4 opacity-50" />
                <h3 className="text-zinc-400 font-bold">Tidak ada project ditemukan.</h3>
                <p className="text-zinc-600 text-sm mt-1">Coba kata kunci lain atau tambahkan baru.</p>
               </div>
            ) : (
              filteredPortfolios.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="group relative bg-zinc-900/40 backdrop-blur-md border border-white/5 hover:border-white/20 rounded-3xl overflow-hidden transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,0,0,0.5)] flex flex-col"
                >
                  {/* Image Area */}
                  <div className="relative h-56 w-full bg-black overflow-hidden">
                    <Image
                      src={getImageUrl(item.image)}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                      unoptimized
                    />
                    
                    {/* Overlay Action Buttons */}
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3 backdrop-blur-sm">
                      <button 
                        onClick={() => handleOpenModal(item)} 
                        className="p-3 bg-white text-black rounded-full hover:scale-110 transition-transform shadow-lg"
                        title="Edit Project"
                      >
                        <Edit size={18} />
                      </button>
                      <button 
                        onClick={() => {
                          if(confirm('Hapus project ini?')) deletePortfolio(item.id)
                        }} 
                        className="p-3 bg-red-500 text-white rounded-full hover:scale-110 transition-transform shadow-lg"
                        title="Delete Project"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>

                    {/* Likes Badge */}
                    <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-md px-2 py-1 rounded-full border border-white/10 flex items-center gap-1 text-xs text-white">
                      <Heart size={10} className="fill-red-500 text-red-500" />
                      {item.total_likes}
                    </div>
                  </div>

                  {/* Info Area */}
                  <div className="p-5 flex-1 flex flex-col">
                    <div className="mb-3">
                      <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded text-[10px] uppercase font-bold tracking-widest bg-white/5 border border-white/10 text-zinc-400">
                        <Layers size={10} />
                        {item.category_name || "Uncategorized"}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2 leading-tight">{item.title}</h3>
                    <p className="text-sm text-zinc-400 line-clamp-2 font-light">{item.description}</p>
                  </div>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* --- MODAL FORM --- */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-black/90 backdrop-blur-md"
            />
            
            <motion.div 
              initial={{ scale: 0.95, opacity: 0, y: 20 }} 
              animate={{ scale: 1, opacity: 1, y: 0 }} 
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="relative w-full max-w-lg bg-[#0a0a0a] border border-white/10 rounded-3xl p-8 shadow-2xl overflow-hidden"
            >
              {/* Internal Modal Glow */}
              <div className="absolute top-[-50%] right-[-50%] w-[100%] h-[100%] bg-white/5 rounded-full blur-[100px] pointer-events-none" />

              <div className="relative z-10">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-white tracking-tight">
                    {editingId ? "Edit Project" : "New Project"}
                  </h2>
                  <button onClick={() => setIsModalOpen(false)} className="p-2 bg-zinc-900 hover:bg-zinc-800 rounded-full transition-colors text-zinc-400 hover:text-white border border-white/5">
                    <X size={18} />
                  </button>
                </div>
                
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest ml-1">Title</label>
                    <input
                      type="text"
                      required
                      placeholder="Project Name"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      className="w-full bg-zinc-900 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:border-white/30 focus:outline-none transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest ml-1">Category</label>
                    <select
                      required
                      value={formData.category_id}
                      onChange={(e) => setFormData({ ...formData, category_id: e.target.value })}
                      className="w-full bg-zinc-900 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:border-white/30 focus:outline-none appearance-none cursor-pointer"
                    >
                      <option value="" disabled>Select Category</option>
                      {categories.map((cat) => (
                        <option key={cat.id} value={cat.id}>{cat.name}</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest ml-1">Description</label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Project details..."
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className="w-full bg-zinc-900 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:border-white/30 focus:outline-none transition-colors resize-none"
                    />
                  </div>
                  
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest ml-1">Project Image</label>
                    <div className="border border-dashed border-white/20 rounded-xl p-4 text-center hover:bg-white/5 transition-colors cursor-pointer relative overflow-hidden group">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
                      />
                      {preview ? (
                        <div className="relative h-40 w-full rounded-lg overflow-hidden">
                          <Image src={preview} alt="Preview" fill className="object-cover" unoptimized />
                          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-xs text-white z-10">
                             Change Image
                          </div>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center py-6 text-zinc-500">
                          <Upload size={24} className="mb-2" />
                          <span className="text-xs">Click or drag to upload</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="pt-4">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-white text-black font-bold py-3.5 rounded-xl hover:bg-zinc-200 transition-all shadow-[0_0_20px_rgba(255,255,255,0.1)] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                      {isSubmitting && <Loader2 size={16} className="animate-spin" />}
                      {isSubmitting ? "Saving..." : "Save Project"}
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}