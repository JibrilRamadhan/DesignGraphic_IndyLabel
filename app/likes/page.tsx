"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { usePortfolioStore } from "../store/usePortofolioStore";
import { useAuthStore } from "../store/useAuthStore";
import { Heart, ArrowLeft, Loader2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const getImageUrl = (path: string) => {
  if (!path) return "/placeholder.svg";
  if (path.startsWith("http")) return path;
  const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
  return `${baseUrl}${path.startsWith("/") ? "" : "/"}${path}`;
};

export default function LikedPage() {
  const { likedPortfolios, fetchLikedPortfolios, toggleLike, isLoading } = usePortfolioStore();
  const { user } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (user) {
      fetchLikedPortfolios();
    }
  }, [user, fetchLikedPortfolios]);

  // Redirect jika belum login
  if (!user && !isLoading) {
    return (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center text-white space-y-4">
        <p className="text-zinc-400">Silakan login untuk melihat koleksi Anda.</p>
        <Link href="/login" className="px-6 py-2 bg-white text-black rounded-full font-bold">Login</Link>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#050505] text-white pt-24 px-6 md:px-12 pb-20">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex items-center gap-4 mb-12 animate-fade-in-up">
          <Link href="/" className="p-3 rounded-full bg-zinc-900 border border-white/10 hover:bg-white hover:text-black transition-all">
            <ArrowLeft size={20} />
          </Link>
          <div>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight">Koleksi Saya</h1>
            <p className="text-zinc-400 text-sm mt-1">Project yang Anda sukai.</p>
          </div>
        </div>

        {/* Content */}
        {isLoading ? (
           <div className="flex justify-center py-20">
             <Loader2 className="animate-spin text-zinc-500" />
           </div>
        ) : likedPortfolios.length === 0 ? (
           <div className="text-center py-20 border border-dashed border-white/10 rounded-3xl bg-zinc-900/20">
             <Heart className="mx-auto w-12 h-12 text-zinc-700 mb-4" />
             <h3 className="text-lg font-bold text-zinc-300">Belum ada yang disukai</h3>
             <p className="text-zinc-500 text-sm mb-6">Jelajahi portfolio kami dan berikan like pada karya favoritmu.</p>
             <Link href="/" className="px-6 py-2 bg-white text-black rounded-full font-bold text-sm hover:bg-zinc-200 transition-colors">
               Jelajahi Portfolio
             </Link>
           </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {likedPortfolios.map((item) => (
              <div
                key={item.id}
                className="group relative rounded-2xl overflow-hidden cursor-pointer border border-zinc-900 bg-zinc-950 hover:border-zinc-700 transition-all duration-300"
              >
                {/* Image */}
                <div className="relative aspect-[4/5] w-full">
                  <Image
                    src={getImageUrl(item.image)}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    unoptimized
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
                  
                  {/* Floating Like Button (Active) */}
                  <button 
                    onClick={(e) => { e.preventDefault(); toggleLike(item.id); }}
                    className="absolute top-3 right-3 p-2 bg-white/10 backdrop-blur-md rounded-full text-red-500 hover:scale-110 transition-transform"
                  >
                    <Heart size={18} fill="currentColor" />
                  </button>
                </div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 w-full p-5 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-zinc-400 mb-1 block">
                    {item.category_name}
                  </span>
                  <h3 className="text-lg font-bold text-white leading-tight">{item.title}</h3>
                </div>
                
                {/* Link Wrapper (Agar card bisa diklik ke detail) */}
                <Link href={`/portfolio/${item.id}`} className="absolute inset-0 z-0" />
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}