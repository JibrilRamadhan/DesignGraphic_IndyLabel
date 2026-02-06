"use client";

import { useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { usePortfolioStore } from "@/app/store/usePortofolioStore"; 
import { getImageUrl } from "@/lib/axios"; 
export default function PortfolioSection() {
  const { portfolios, fetchPortfolios, isLoading } = usePortfolioStore();

  useEffect(() => {
    fetchPortfolios(); 
  }, [fetchPortfolios]);

  if (isLoading && portfolios.length === 0) {
    return (
      <section className="bg-black text-white py-20 text-center">
        <div className="flex flex-col items-center justify-center gap-2">
           <div className="w-6 h-6 border-2 border-white/20 border-t-white rounded-full animate-spin" />
           <p className="text-gray-400 text-sm">Memuat karya terbaik...</p>
        </div>
      </section>
    );
  }

  return (
    <section
      id="portfolio"
      className="bg-black text-white py-20 px-4 md:px-8 lg:px-16 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: false, amount: 0.3 }}
          className="text-5xl font-extrabold text-center mb-16 tracking-wider text-gray-100 uppercase"
        >
          Selected <span className="text-gray-500">Works</span>
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolios.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
              viewport={{ once: false, amount: 0.3 }}
              className="group relative overflow-hidden rounded-xl shadow-2xl bg-black transition-all duration-500 ease-in-out hover:scale-105 hover:shadow-[0_0_30px_rgba(255,255,255,0.15)]"
            >
              <Image
                src={getImageUrl(item.image)}
                alt={item.title}
                width={800}
                height={600}
                className="object-cover w-full h-72 md:h-96 transition-all duration-500 group-hover:scale-110 group-hover:opacity-60"
                unoptimized
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                {item.category_name && (
                  <motion.span className="text-sm font-medium text-gray-400 mb-2 uppercase tracking-widest">
                    {item.category_name}
                  </motion.span>
                )}
                <motion.h3 className="text-2xl font-bold text-gray-100 mb-3">
                  {item.title}
                </motion.h3>
                <motion.p className="text-base text-gray-300">
                  {item.description}
                </motion.p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}