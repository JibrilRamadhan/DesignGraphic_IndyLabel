"use client";

import { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import { ChevronRight, X, Heart, MessageSquare, Send, Lock } from "lucide-react";
import { usePortfolioStore } from "../store/usePortofolioStore"; 
import { useCategoryStore } from "../store/useCategoryStore";
import { useAuthStore } from "../store/useAuthStore"; 

const getImageUrl = (path: string) => {
  if (!path) return "/placeholder.svg";
  if (path.startsWith("http")) return path;
  const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
  return `${baseUrl}${path.startsWith("/") ? "" : "/"}${path}`;
};

const PortfolioHeroPage = () => {
  return (
    <section className="bg-black text-white min-h-[60vh] flex items-center py-20 px-4 md:px-8 lg:px-16 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
          <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-white/5 rounded-full blur-[120px]" />
          <div className="absolute bottom-[-10%] left-[-5%] w-[600px] h-[600px] bg-zinc-800/20 rounded-full blur-[100px]" />
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] bg-white/3 rounded-full blur-[150px]" />
      </div>

      <div className="max-w-6xl mx-auto w-full space-y-12 relative z-10 pt-20">

        <div className="space-y-4 opacity-0 animate-fade-in-up animation-delay-200">
          <h1 className="font-sans font-bold text-5xl md:text-7xl lg:text-8xl leading-tight tracking-tight">
            Our Creative <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-200 to-zinc-500 drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">Portfolio</span>
          </h1>
          <p className="text-xl text-zinc-400 max-w-3xl leading-relaxed">
            Discover a curated collection of our most impactful graphic design and printing projects. 
            Monochrome aesthetics meet limitless creativity.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12 border-t border-zinc-800 opacity-0 animate-fade-in-up animation-delay-400">
          {[
            { label: "Projects Completed", value: "150+" },
            { label: "Happy Clients", value: "85+" },
            { label: "Years Experience", value: "8+" },
            { label: "Awards Won", value: "12" },
          ].map((stat, i) => (
            <div key={i} className="space-y-2 group cursor-default">
              <p className="text-white text-3xl md:text-4xl font-bold transition-all duration-300 group-hover:drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]">
                {stat.value}
              </p>
              <p className="text-sm text-zinc-500 uppercase tracking-widest group-hover:text-zinc-300 transition-colors">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const PortfolioSection = () => {
  const { 
    portfolios, 
    selectedPortfolio, 
    isLoading, 
    fetchPortfolios, 
    fetchDetail, 
    toggleLike,
    addComment 
  } = usePortfolioStore(); 
  
  const { categories, fetchCategories } = useCategoryStore();
  const { user } = useAuthStore();

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [localSelected, setLocalSelected] = useState<any | null>(null);
  const [commentText, setCommentText] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchPortfolios();
    fetchCategories();
  }, [fetchPortfolios, fetchCategories]);

  useEffect(() => {
    if (localSelected?.id) {
      fetchDetail(localSelected.id);
    }
  }, [localSelected, fetchDetail]);

  const activeItem = selectedPortfolio && selectedPortfolio.id === localSelected?.id 
    ? selectedPortfolio 
    : localSelected;

  const categoryList = useMemo(() => {
    const loadedCats = categories.map(c => c.name);
    return ["All", ...loadedCats];
  }, [categories]);

  const handleLike = async (e: React.MouseEvent) => {
    e.stopPropagation();
    
    if (!user) return alert("Silakan login untuk memberikan like.");

    if (activeItem) {
      await toggleLike(activeItem.id);
    }
  };

  const handleComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !commentText.trim() || !activeItem) return;
    
    setIsSubmitting(true);
    try {
      await addComment(activeItem.id, commentText);
      setCommentText("");
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const filteredPortfolios = useMemo(() => {
    if (selectedCategory === "All") return portfolios;
    return portfolios.filter((p) => p.category_name === selectedCategory);
  }, [portfolios, selectedCategory]);

  const getGridClass = (index: number) => {
    if (index === 0) return "col-span-1 md:col-span-2 md:row-span-2";
    if (index % 5 === 2) return "col-span-1 md:col-span-2";
    if (index % 5 === 3) return "col-span-1 md:row-span-2";
    return "col-span-1";
  };

  if (isLoading) {
    return (
      <section className="bg-black text-white py-20 px-4 md:px-8 lg:px-16 min-h-[50vh] flex flex-col items-center justify-center">
        <div className="relative">
          <div className="h-16 w-16 rounded-full border-t-2 border-b-2 border-white animate-spin shadow-[0_0_15px_rgba(255,255,255,0.5)]"></div>
          <div className="absolute inset-0 h-16 w-16 rounded-full border-r-2 border-l-2 border-zinc-700 animate-pulse"></div>
        </div>
        <p className="mt-6 text-zinc-400 tracking-widest text-sm uppercase">Loading masterpieces...</p>
      </section>
    );
  }

  return (
    <section id="portfolio" className="bg-black text-white py-24 px-4 md:px-8 lg:px-16 overflow-hidden relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-zinc-900/20 blur-[120px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto">
        <div className="mb-16 md:mb-24 opacity-0 animate-fade-in-up">
          <div className="inline-block mb-4 border border-zinc-800 px-4 py-1 rounded-full backdrop-blur-sm">
            <span className="text-zinc-300 text-xs font-medium uppercase tracking-[0.2em]">Selected Works</span>
          </div>
          <h2 className="font-bold text-5xl md:text-6xl lg:text-7xl mb-6 leading-tight">
            Showcase of <br />
            <span className="text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">Excellence</span>
          </h2>
          <p className="text-lg text-zinc-400 max-w-2xl leading-relaxed border-l-2 border-zinc-800 pl-6">
            Explore our selected portfolio of graphic design and printing projects. 
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-4 mb-16 pb-8 border-b border-zinc-900 opacity-0 animate-fade-in-up animation-delay-200">
          {categoryList.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-8 py-3 text-sm font-medium transition-all duration-300 rounded-full border backdrop-blur-md ${
                selectedCategory === category
                  ? "bg-white text-black border-white shadow-[0_0_20px_rgba(255,255,255,0.4)] transform scale-105"
                  : "text-zinc-500 border-zinc-800 hover:text-white hover:border-zinc-600 hover:shadow-[0_0_10px_rgba(255,255,255,0.1)] bg-black/50"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-[350px]">
          {filteredPortfolios.map((item, index) => (
            <div
              key={item.id}
              className={`${getGridClass(index)} group relative overflow-hidden rounded-none cursor-pointer border border-zinc-900 bg-zinc-950`}
              onClick={() => setLocalSelected(item)}
            >
              <div className="relative w-full h-full overflow-hidden">
                <Image
                  src={getImageUrl(item.image)}
                  alt={item.title}
                  fill
                  className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110 filter grayscale group-hover:grayscale-0"
                  unoptimized
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
                <div className="absolute inset-0 flex flex-col justify-end p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <div className="space-y-3">
                    {item.category_name && (
                      <span className="inline-block px-2 py-1 bg-white/10 backdrop-blur-md border border-white/10 text-[10px] font-bold text-white uppercase tracking-widest rounded-sm">
                        {item.category_name}
                      </span>
                    )}
                    <h3 className="text-2xl font-bold text-white transition-all">{item.title}</h3>
                    <p className="text-sm text-zinc-400 line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                      {item.description}
                    </p>
                    <div className="pt-4 flex items-center gap-2 text-white text-xs font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all duration-500 delay-200">
                      View Project <ChevronRight size={12} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredPortfolios.length === 0 && (
          <div className="text-center py-32 border border-dashed border-zinc-800 rounded-lg opacity-0 animate-fade-in">
            <p className="text-zinc-500 text-lg">No masterpieces found in this category.</p>
          </div>
        )}
      </div>

      {/* Lightbox Modal Updated */}
      {localSelected && activeItem && (
        <div
          onClick={() => setLocalSelected(null)}
          className="fixed inset-0 bg-black/95 backdrop-blur-xl z-[999] flex items-center justify-center p-0 md:p-4 animate-fade-in"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-black border border-zinc-800 w-full max-w-6xl h-full md:h-[90vh] md:rounded-xl overflow-hidden flex flex-col md:flex-row animate-scale-in relative"
          >
            <button
              onClick={() => setLocalSelected(null)}
              className="absolute top-4 left-4 md:left-auto md:right-4 z-50 bg-black/50 hover:bg-white hover:text-black border border-zinc-700 hover:border-white rounded-full p-2 transition-all"
            >
              <X size={20} />
            </button>

            {/* Left: Image */}
            <div className="relative w-full md:w-3/5 h-[40vh] md:h-full bg-zinc-900 flex items-center justify-center group">
               <Image
                src={getImageUrl(activeItem.image)}
                alt={activeItem.title}
                width={1200}
                height={800}
                className="object-contain w-full h-full"
                unoptimized
              />
            </div>

            {/* Right: Details */}
            <div className="flex-1 flex flex-col bg-black border-l border-zinc-900 h-full overflow-hidden">
              <div className="flex-1 overflow-y-auto p-6 md:p-8 custom-scrollbar">
                
                <div className="mb-8">
                  <div className="flex items-center justify-between mb-4">
                     <span className="text-zinc-500 text-xs font-bold uppercase tracking-[0.2em] border border-zinc-800 px-2 py-1 rounded">
                      {activeItem.category_name || "Portfolio"}
                    </span>
                    <span className="text-zinc-600 text-xs font-mono">
                      {activeItem.created_at ? new Date(activeItem.created_at).toLocaleDateString() : '2026'}
                    </span>
                  </div>
                  
                  <h2 className="font-bold text-2xl md:text-4xl text-white mb-4 leading-tight">
                    {activeItem.title}
                  </h2>
                  <p className="text-zinc-400 font-light leading-relaxed">
                    {activeItem.description}
                  </p>
                </div>

                <div className="flex items-center gap-6 py-6 border-y border-zinc-900 mb-8">
                  <button 
                    onClick={handleLike}
                    disabled={!user}
                    className={`flex items-center gap-2 transition-all group ${
                      activeItem.is_liked ? "text-red-500" : "text-zinc-500 hover:text-white"
                    } ${!user && "cursor-not-allowed opacity-50"}`}
                  >
                    <Heart 
                      size={24} 
                      className={`${activeItem.is_liked ? "fill-red-500" : ""} transition-transform group-active:scale-75`} 
                    />
                    <span className="font-mono text-lg font-medium">{activeItem.total_likes || 0}</span>
                  </button>

                  <div className="flex items-center gap-2 text-zinc-500">
                    <MessageSquare size={24} />
                    <span className="font-mono text-lg font-medium">
                      {activeItem.comments ? activeItem.comments.length : 0}
                    </span>
                  </div>
                </div>

                {/* Comments Section */}
                <div className="space-y-6">
                  <h3 className="text-sm font-bold text-white uppercase tracking-widest">Comments</h3>
                  
                  <div className="space-y-4">
                    {activeItem.comments && activeItem.comments.length > 0 ? (
                      activeItem.comments.map((comment: any) => (
                        <div key={comment.id} className="flex gap-4 animate-fade-in">
                          <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center shrink-0 border border-zinc-700 overflow-hidden relative">
                             {comment.user_avatar ? (
                               <Image 
                                 src={getImageUrl(comment.user_avatar)} 
                                 fill 
                                 className="object-cover" 
                                 alt="av" 
                                 unoptimized
                               />
                             ) : (
                               <span className="text-xs font-bold text-zinc-400">
                                 {comment.user_name ? comment.user_name.charAt(0) : "?"}
                               </span>
                             )}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-baseline justify-between">
                              <span className="text-sm font-bold text-zinc-200">
                                {comment.user_name || "Anonymous"}
                              </span>
                              <span className="text-[10px] text-zinc-600">
                                {new Date(comment.created_at).toLocaleDateString()}
                              </span>
                            </div>
                            <p className="text-sm text-zinc-400 mt-1 leading-relaxed">
                              {comment.content}
                            </p>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="text-zinc-600 text-sm italic">No comments yet.</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Input Comment */}
              <div className="p-4 md:p-6 bg-black border-t border-zinc-900">
                {user ? (
                  <form onSubmit={handleComment} className="relative">
                    <input
                      type="text"
                      value={commentText}
                      onChange={(e) => setCommentText(e.target.value)}
                      placeholder="Add a comment..."
                      className="w-full bg-zinc-900/50 border border-zinc-800 rounded-full py-3 pl-5 pr-12 text-sm text-white focus:outline-none focus:border-zinc-600 focus:bg-zinc-900 transition-all placeholder:text-zinc-600"
                    />
                    <button 
                      type="submit"
                      disabled={isSubmitting || !commentText.trim()}
                      className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-white text-black rounded-full hover:bg-zinc-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      <Send size={16} />
                    </button>
                  </form>
                ) : (
                  <div className="flex items-center justify-between p-4 rounded-lg bg-zinc-900/50 border border-zinc-800 border-dashed">
                    <div className="flex items-center gap-3 text-zinc-400">
                      <Lock size={18} />
                      <span className="text-sm">Login to join the discussion</span>
                    </div>
                    <a href="/login" className="text-xs font-bold text-white bg-zinc-800 px-4 py-2 rounded-full hover:bg-zinc-700 transition-colors">
                      LOGIN
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default function PortfolioPage() {
  return (
    <>
      <style jsx global>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fade-in-up { animation: fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        .animate-scale-in { animation: scaleIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .animation-delay-200 { animation-delay: 0.2s; }
        .animation-delay-400 { animation-delay: 0.4s; }
        ::-webkit-scrollbar { width: 8px; }
        ::-webkit-scrollbar-track { background: #000; }
        ::-webkit-scrollbar-thumb { background: #333; border-radius: 4px; }
        ::-webkit-scrollbar-thumb:hover { background: #555; }
      `}</style>
      <PortfolioHeroPage />
      <PortfolioSection />
    </>
  );
}