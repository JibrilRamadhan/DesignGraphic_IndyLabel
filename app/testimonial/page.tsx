"use client";

import React, { useEffect, useState, useMemo } from 'react';
import Image from 'next/image';
import { useTestimonialStore } from '../store/useTestimonialStore'; 
import { useAuthStore } from '../store/useAuthStore'; 
import { Quote, Search, PenTool, X, Filter, Loader2, Star, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

// --- 1. Helper URL yang Lebih Kuat ---
const getAvatarUrl = (path: string | null | undefined, name: string = "User") => {
  // Fallback default
  const fallback = `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=18181b&color=fff&size=128`;

  if (!path) return fallback;
  if (path.startsWith("http")) return path;

  // Debugging: Cek path asli di console browser
  // console.log("Original Path:", path); 

  // Normalisasi Path
  let cleanPath = path.replace(/\\/g, "/"); // Ganti backslash windows
  
  // Hapus prefix folder fisik yang sering tertulis ganda/salah di DB
  // Backend serve static di route '/uploads', jadi path harus bersih setelahnya
  if (cleanPath.startsWith("public/")) cleanPath = cleanPath.replace("public/", "");
  if (cleanPath.startsWith("src/")) cleanPath = cleanPath.replace("src/", "");
  
  // Logic konversi folder fisik 'upload' (singular) ke route 'uploads' (plural)
  // Misal DB: upload/avatar/img.jpg -> URL: uploads/avatar/img.jpg
  if (cleanPath.startsWith("upload/")) {
    cleanPath = cleanPath.replace("upload/", "uploads/");
  }
  // Jika path belum ada prefix 'uploads/', tambahkan
  else if (!cleanPath.startsWith("uploads/")) {
    cleanPath = `uploads/${cleanPath}`;
  }

  // Hapus double slash jika ada
  cleanPath = cleanPath.replace("//", "/");
  
  if (cleanPath.startsWith("/")) cleanPath = cleanPath.substring(1);

  const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
  return `${baseUrl}/${cleanPath}`;
};

// --- 2. Komponen Card Terpisah (Agar bisa handle Error Gambar) ---
const TestimonialCard = ({ item }: { item: any }) => {
  // Generate URL awal
  const initialUrl = getAvatarUrl(item.avatar, item.name);
  // State untuk gambar, jika error maka ganti ke fallback
  const [imgSrc, setImgSrc] = useState(initialUrl);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      whileHover={{ y: -5 }}
      className="relative bg-zinc-900/30 border border-white/5 p-8 rounded-2xl backdrop-blur-sm hover:bg-zinc-900/60 hover:border-white/20 transition-all duration-500 group"
    >
      {/* Quote Icon Background */}
      <div className="absolute top-6 right-6 text-white/5 group-hover:text-white/10 transition-colors transform group-hover:scale-110 duration-500">
        <Quote size={48} fill="currentColor" strokeWidth={0} />
      </div>

      {/* User Info */}
      <div className="flex items-center gap-4 mb-6 relative z-10">
        <div className="relative w-10 h-10 rounded-full overflow-hidden border border-white/10 group-hover:border-white/30 transition-colors bg-zinc-800">
          <Image 
            src={imgSrc} 
            alt={item.name} 
            fill 
            className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
            unoptimized={true} // PENTING: Bypass optimasi Next.js agar load langsung
            onError={() => {
              // Jika gambar gagal load (404), ganti ke UI Avatars
              console.warn(`Gagal load gambar untuk ${item.name}, switch ke fallback.`);
              setImgSrc(`https://ui-avatars.com/api/?name=${encodeURIComponent(item.name)}&background=18181b&color=fff&size=128`);
            }}
          />
        </div>
        <div>
          <h3 className="font-bold text-white text-sm leading-tight tracking-wide">{item.name}</h3>
          <p className="text-[10px] text-zinc-500 uppercase tracking-wider font-medium mt-0.5">{item.handle || "Klien"}</p>
        </div>
      </div>

      {/* Stars */}
      <div className="flex gap-1 mb-5 opacity-40 group-hover:opacity-100 transition-opacity">
        {[1, 2, 3, 4, 5].map((_, i) => (
          <Star key={i} size={10} className="fill-white text-white" />
        ))}
      </div>

      {/* Testimonial Text */}
      <p className="text-zinc-300 leading-relaxed font-light text-sm mb-8 relative z-10">
        "{item.text}"
      </p>

      {/* Project Link */}
      {item.href && (
        <div className="pt-5 border-t border-white/5 flex items-center justify-between group/link">
          <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-600 group-hover/link:text-zinc-400 transition-colors">
            Project
          </span>
          <a 
            href={item.href} 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-8 h-8 flex items-center justify-center rounded-full bg-white/5 text-zinc-400 group-hover/link:bg-white group-hover/link:text-black transition-all duration-300"
          >
            <ArrowUpRight size={14} />
          </a>
        </div>
      )}
    </motion.div>
  );
};

// --- 3. Komponen Masonry Grid ---
const MasonryGrid = ({ items }: { items: any[] }) => {
  const [columns, setColumns] = useState(1);

  useEffect(() => {
    const updateColumns = () => {
      if (window.innerWidth >= 1024) setColumns(3);
      else if (window.innerWidth >= 768) setColumns(2);
      else setColumns(1);
    };
    updateColumns();
    window.addEventListener('resize', updateColumns);
    return () => window.removeEventListener('resize', updateColumns);
  }, []);

  const columnWrappers: any[][] = Array.from({ length: columns }, () => []);
  items.forEach((item, i) => {
    columnWrappers[i % columns].push(item);
  });

  return (
    <div className="flex gap-6 items-start">
      {columnWrappers.map((colItems, colIndex) => (
        <div key={colIndex} className="flex-1 flex flex-col gap-6">
          {colItems.map((item) => (
            // Render TestimonialCard di sini
            <TestimonialCard key={item.id} item={item} />
          ))}
        </div>
      ))}
    </div>
  );
};

export default function TestimonialPage() {
  const { publicTestimonials, fetchPublic, isLoading, createTestimonial } = useTestimonialStore();
  const { user } = useAuthStore();
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [newReview, setNewReview] = useState({ text: "", href: "", handle: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchPublic();
  }, [fetchPublic]);

  const filteredTestimonials = useMemo(() => {
    return publicTestimonials.filter(t => {
      const q = searchQuery.toLowerCase();
      return (
        t.text.toLowerCase().includes(q) || 
        t.name.toLowerCase().includes(q) ||
        (t.handle && t.handle.toLowerCase().includes(q))
      );
    });
  }, [publicTestimonials, searchQuery]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setIsSubmitting(true);
    try {
      await createTestimonial({
        text: newReview.text,
        handle: newReview.handle || "Client",
        href: newReview.href,
        name: user.name,
        // Kirim path avatar user apa adanya, biar backend yang handle
        avatar: user.avatar 
      });
      setIsModalOpen(false);
      setNewReview({ text: "", href: "", handle: "" });
      alert("Terima kasih! Testimoni Anda telah dikirim dan menunggu moderasi admin.");
    } catch (error) {
      alert("Gagal mengirim testimoni. Silakan coba lagi.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white relative selection:bg-white/20 font-sans overflow-hidden">
      
      {/* Background Glow Effect */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-white/5 rounded-full blur-[150px] opacity-60" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-zinc-800/30 rounded-full blur-[120px] opacity-50" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-white/3 rounded-full blur-[100px]" />
        <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.03] mix-blend-overlay"></div>
      </div>

      <main className="relative z-10 max-w-7xl mx-auto px-6 md:px-8 lg:px-12 py-24 md:py-32">
        
        {/* Header */}
        <div className="flex flex-col lg:flex-row justify-between items-end gap-12 mb-20 border-b border-white/5 pb-10">
          <div className="max-w-3xl space-y-6">

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="font-sans font-bold text-5xl md:text-7xl lg:text-8xl leading-[0.9] tracking-tight text-white"
            >
              Client <br />
              <span className="text-zinc-500">Perspectives.</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg text-zinc-400 max-w-xl leading-relaxed font-light"
            >
              Kumpulan pengalaman nyata dari partner dan klien kami.
            </motion.p>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="w-full lg:w-auto flex flex-col gap-4"
          >
            <div className="relative group w-full lg:w-80">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600 w-4 h-4 group-focus-within:text-white transition-colors" />
              <input 
                type="text" 
                placeholder="Cari pengalaman..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-zinc-900/50 border border-white/10 rounded-full py-3.5 pl-10 pr-6 text-sm text-white focus:outline-none focus:border-white/30 focus:bg-zinc-900 transition-all placeholder:text-zinc-600"
              />
            </div>

            {user ? (
              <button 
                onClick={() => setIsModalOpen(true)}
                className="w-full lg:w-80 group relative px-6 py-3.5 bg-white text-black rounded-full font-bold text-sm flex items-center justify-center gap-3 overflow-hidden transition-all hover:bg-zinc-200"
              >
                <span className="relative z-10">Bagikan Cerita Anda</span>
                <PenTool size={16} className="relative z-10" />
              </button>
            ) : (
              <div className="w-full lg:w-80 px-6 py-3.5 rounded-full border border-dashed border-zinc-700 bg-transparent flex items-center justify-center gap-2 text-sm text-zinc-500">
                <span>Ingin menulis review?</span>
                <Link href="/login" className="text-white font-medium hover:underline decoration-white/50 underline-offset-4">
                  Login
                </Link>
              </div>
            )}
          </motion.div>
        </div>

        {/* Content */}
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-40 space-y-6">
            <Loader2 className="w-10 h-10 animate-spin text-zinc-500" />
            <p className="text-zinc-500 text-xs font-medium tracking-[0.2em] uppercase animate-pulse">Memuat Cerita...</p>
          </div>
        ) : filteredTestimonials.length > 0 ? (
          // Panggil Masonry Grid yang sudah direfactor
          <MasonryGrid items={filteredTestimonials} />
        ) : (
          <div className="text-center py-40 border border-dashed border-zinc-800 rounded-3xl bg-zinc-900/20">
            <Filter className="w-10 h-10 text-zinc-700 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-zinc-400">Belum ada cerita.</h3>
            <p className="text-zinc-600 text-sm mt-2">Jadilah yang pertama menuliskan pengalaman Anda.</p>
          </div>
        )}

      </main>

      {/* Modal Form */}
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
              className="relative w-full max-w-lg bg-[#0a0a0a] border border-white/10 rounded-2xl p-8 md:p-10 shadow-2xl overflow-hidden"
            >
              <div className="absolute top-[-50%] right-[-50%] w-[100%] h-[100%] bg-white/5 rounded-full blur-[100px] pointer-events-none" />

              <div className="relative z-10">
                <div className="flex justify-between items-start mb-8">
                  <div>
                    <h2 className="text-2xl font-bold text-white tracking-tight">Tulis Pengalaman</h2>
                    <p className="text-zinc-500 text-xs mt-2 uppercase tracking-widest">Feedback Anda sangat berarti</p>
                  </div>
                  <button 
                    onClick={() => setIsModalOpen(false)} 
                    className="p-2 bg-zinc-900 hover:bg-zinc-800 rounded-full transition-colors text-zinc-400 hover:text-white border border-white/5"
                  >
                    <X size={18} />
                  </button>
                </div>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest ml-1">Role / Jabatan</label>
                    <input 
                      type="text" 
                      placeholder="Contoh: CEO, Freelancer"
                      className="w-full bg-zinc-900 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:border-white/30 focus:outline-none transition-colors placeholder:text-zinc-700"
                      value={newReview.handle}
                      onChange={e => setNewReview({...newReview, handle: e.target.value})}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest ml-1">Link Project (Opsional)</label>
                    <input 
                      type="url" 
                      placeholder="https://"
                      className="w-full bg-zinc-900 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:border-white/30 focus:outline-none transition-colors placeholder:text-zinc-700"
                      value={newReview.href}
                      onChange={e => setNewReview({...newReview, href: e.target.value})}
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest ml-1">Testimonial *</label>
                    <textarea 
                      rows={5}
                      required
                      placeholder="Ceritakan kepuasan Anda..."
                      className="w-full bg-zinc-900 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:border-white/30 focus:outline-none transition-colors resize-none placeholder:text-zinc-700"
                      value={newReview.text}
                      onChange={e => setNewReview({...newReview, text: e.target.value})}
                    />
                  </div>

                  <div className="pt-6 flex gap-3">
                    <button 
                      type="button" 
                      onClick={() => setIsModalOpen(false)}
                      className="flex-1 py-3 rounded-xl text-xs font-bold uppercase tracking-widest text-zinc-500 hover:text-white hover:bg-white/5 transition-colors"
                    >
                      Batal
                    </button>
                    <button 
                      type="submit" 
                      disabled={isSubmitting || !newReview.text}
                      className="flex-1 py-3 rounded-xl text-xs font-bold uppercase tracking-widest bg-white text-black hover:bg-zinc-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                      {isSubmitting && <Loader2 size={14} className="animate-spin" />}
                      Kirim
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