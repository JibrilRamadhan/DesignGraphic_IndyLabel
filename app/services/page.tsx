"use client";

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import {
  Palette, Package, ShieldCheck, PenTool, Layers, Sparkles,
  ArrowRight, ArrowUpRight, MessageCircle, MousePointer2,
  CheckCircle2, Box, Smartphone, Printer
} from 'lucide-react';

// --- DATA: Integrated from Demo-one.tsx ---
const services = [
  {
    id: "01",
    title: 'Identity & Branding',
    description: 'Membangun wajah bisnis yang tak terlupakan. Bukan sekadar logo, tapi sistem visual yang bercerita.',
    icon: Palette,
    colSpan: "md:col-span-2",
    bg: "bg-zinc-900/50"
  },
  {
    id: "02",
    title: 'Packaging Experience',
    description: 'Struktur kemasan yang melindungi produk sekaligus memikat mata di rak toko.',
    icon: Package,
    colSpan: "md:col-span-1",
    bg: "bg-zinc-900/30"
  },
  {
    id: "03",
    title: 'Asset Protection',
    description: 'Menjaga konsistensi master file agar warna & bentuk tetap presisi di semua media.',
    icon: ShieldCheck,
    colSpan: "md:col-span-1",
    bg: "bg-zinc-900/30"
  },
  {
    id: "04",
    title: 'Custom Illustrations',
    description: 'Karya seni orisinil yang dibuat khusus untuk kampanye unik Anda. Tidak ada stok generik.',
    icon: PenTool,
    colSpan: "md:col-span-2",
    bg: "bg-zinc-900/50"
  },
  {
    id: "05",
    title: 'Print Management',
    description: 'Kami berbicara bahasa percetakan. Memastikan hasil cetak sesuai dengan desain di layar.',
    icon: Layers,
    colSpan: "md:col-span-1",
    bg: "bg-zinc-900/30"
  },
  {
    id: "06",
    title: 'Future-Proof Design',
    description: 'Strategi visual yang relevan dengan tren pasar 5-10 tahun ke depan.',
    icon: Sparkles,
    colSpan: "md:col-span-2",
    bg: "bg-gradient-to-br from-zinc-900 to-zinc-800"
  },
];

const tools = [
  { name: 'Adobe Photoshop', src: '/img/photoshop.svg' },
  { name: 'CorelDraw', src: '/img/corel.png' },
  { name: 'Adobe Illustrator', src: '/img/illustrator.png' },
  { name: 'Figma', src: '/img/figma.png' },
  { name: 'Canva Pro', src: '/img/canva.jpeg' },
];

const steps = [
  { title: "Discovery", desc: "Kami menggali inti bisnis dan target audiens Anda." },
  { title: "Concept", desc: "Eksplorasi visual dan sketsa ide-ide liar." },
  { title: "Crafting", desc: "Eksekusi desain pixel-perfect dengan detail tinggi." },
  { title: "Delivery", desc: "Serah terima aset master siap produksi." },
];

export default function LandingPage() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  // Efek Spotlight Mouse (Premium Feel)
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <main className="min-h-screen bg-[#050505] text-zinc-200 selection:bg-white selection:text-black font-sans overflow-x-hidden">
      
      {/* Background Noise Texture */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-[0.03]" 
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}>
      </div>

      {/* Mouse Follower Glow (Subtle) */}
      <div 
        className="fixed w-[800px] h-[800px] bg-white/[0.03] rounded-full blur-[120px] pointer-events-none -translate-x-1/2 -translate-y-1/2 z-0 transition-transform duration-75 ease-linear"
        style={{ left: mousePosition.x, top: mousePosition.y }}
      />

      {/* --- HERO SECTION --- */}
      <section className="relative z-10 pt-32 pb-24 md:pt-48 md:pb-40 px-6">
        <div className="max-w-[1400px] mx-auto">
          
          {/* Top Label */}
          <div className="flex items-center gap-4 mb-8 animate-fade-in opacity-0" style={{ animationDelay: '0.1s', animationFillMode: 'forwards' }}>
            <span className="h-px w-12 bg-zinc-700"></span>
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-zinc-400">
              Est. 2009 — Surabaya, ID
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="text-5xl md:text-8xl lg:text-9xl font-bold tracking-tighter text-white leading-[0.9] mb-12 mix-blend-difference animate-fade-in opacity-0" style={{ animationDelay: '0.2s', animationFillMode: 'forwards' }}>
            VISUALS <br />
            THAT <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-200 via-zinc-500 to-zinc-200">SPEAK</span> <br />
            LOUDER.
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-end animate-fade-in opacity-0" style={{ animationDelay: '0.4s', animationFillMode: 'forwards' }}>
            <div className="md:col-span-5">
              <p className="text-lg md:text-xl text-zinc-400 leading-relaxed">
                Kami adalah mitra strategis untuk UMKM dan Korporat yang ingin menaikkan level branding. 
                Dari desain logo hingga cetak kemasan fisik yang presisi.
              </p>
              
              <div className="mt-8 flex flex-wrap gap-4">
                <button className="group relative px-8 py-4 bg-white text-black font-bold rounded-full overflow-hidden transition-all hover:scale-105">
                  <div className="absolute inset-0 bg-zinc-200 translate-y-full group-hover:translate-y-0 transition-transform duration-300"/>
                  <span className="relative flex items-center gap-2">
                    Mulai Project
                    <ArrowUpRight size={18} />
                  </span>
                </button>
                <button className="px-8 py-4 border border-zinc-800 text-white rounded-full hover:bg-zinc-900 transition-colors">
                  Lihat Showreel
                </button>
              </div>
            </div>

            <div className="md:col-span-7 flex justify-end gap-8 text-right md:text-left">
              <div className="space-y-1">
                <h4 className="text-3xl font-bold text-white">15+</h4>
                <p className="text-sm text-zinc-500 uppercase tracking-wider">Years Exp</p>
              </div>
              <div className="space-y-1">
                <h4 className="text-3xl font-bold text-white">500+</h4>
                <p className="text-sm text-zinc-500 uppercase tracking-wider">Projects</p>
              </div>
              <div className="space-y-1">
                <h4 className="text-3xl font-bold text-white">4.9</h4>
                <p className="text-sm text-zinc-500 uppercase tracking-wider">Rating</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- TOOLS TICKER (Infinite Scroll) --- */}
      <section className="border-y border-white/5 bg-zinc-900/20 py-12 overflow-hidden relative z-10">
        <div className="max-w-[1400px] mx-auto px-6 flex flex-col md:flex-row items-center gap-8 md:gap-16">
          <p className="text-xs font-mono uppercase tracking-widest text-zinc-500 whitespace-nowrap">
            Powered by Industry Standard:
          </p>
          <div className="flex flex-wrap justify-center md:justify-start items-center gap-8 md:gap-12 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            {tools.map((logo, i) => (
              <div key={i} className="relative h-8 w-24 hover:opacity-100 transition-opacity cursor-pointer">
                <Image src={logo.src} alt={logo.name} fill className="object-contain" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- SERVICES (BENTO GRID) --- */}
      <section id="services" className="py-32 px-6 relative z-10">
        <div className="max-w-[1400px] mx-auto">
          <div className="mb-20">
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">Our Expertise.</h2>
            <div className="h-1 w-20 bg-white mb-6"></div>
            <p className="text-xl text-zinc-400 max-w-2xl">
              Pendekatan holistik yang menggabungkan estetika desain digital dengan ketepatan teknis percetakan.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.map((item, i) => (
              <div 
                key={i} 
                className={`group relative p-8 md:p-10 rounded-3xl border border-white/5 hover:border-white/20 transition-all duration-500 ${item.colSpan} ${item.bg} overflow-hidden`}
              >
                {/* Hover Reveal Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative z-10 flex flex-col h-full justify-between gap-12">
                  <div className="flex justify-between items-start">
                    <div className="p-3 bg-white/5 rounded-2xl border border-white/5 text-zinc-300 group-hover:text-white group-hover:bg-white/10 transition-colors">
                      <item.icon size={28} strokeWidth={1.5} />
                    </div>
                    <span className="text-4xl font-bold text-white/5 font-mono group-hover:text-white/10 transition-colors">
                      {item.id}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold text-white mb-3 group-hover:translate-x-2 transition-transform duration-300">
                      {item.title}
                    </h3>
                    <p className="text-zinc-400 text-sm md:text-base leading-relaxed group-hover:text-zinc-300 transition-colors">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- PROCESS SECTION --- */}
      <section className="py-32 px-6 bg-zinc-900/20 border-y border-white/5 relative z-10">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 sticky top-32">
                How we turn <br/>
                <span className="text-zinc-500">ideas</span> into <span className="text-white">assets</span>.
              </h2>
            </div>
            
            <div className="space-y-12">
              {steps.map((step, i) => (
                <div key={i} className="flex gap-6 group">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full border border-zinc-800 flex items-center justify-center text-sm font-mono text-zinc-500 group-hover:border-white group-hover:text-white transition-colors duration-500 bg-black">
                    0{i+1}
                  </div>
                  <div className="pt-2">
                    <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-zinc-300 transition-colors">
                      {step.title}
                    </h3>
                    <p className="text-zinc-400 leading-relaxed border-b border-zinc-800 pb-8 group-hover:border-zinc-600 transition-colors">
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* --- CTA / FOOTER PREVIEW --- */}
      <section className="py-40 px-6 relative z-10 overflow-hidden">
        <div className="max-w-4xl mx-auto text-center relative">
          
          {/* Decorative Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-white/[0.02] rounded-full blur-[100px] pointer-events-none" />

          <h2 className="text-5xl md:text-7xl font-bold text-white mb-10 tracking-tight relative z-10">
            Let's build something <br/>
            <span className="italic font-serif text-zinc-500">extraordinary.</span>
          </h2>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 relative z-10">
            <a 
              href="/portfolio" 
              className="px-10 py-5 rounded-full border border-white/10 text-white hover:bg-white hover:text-black hover:scale-105 transition-all duration-300 font-bold tracking-wide"
            >
              Explore Portfolio
            </a>
            <a 
              href="https://wa.me/628571416422" 
              className="px-10 py-5 rounded-full bg-white text-black hover:bg-zinc-200 hover:scale-105 transition-all duration-300 font-bold tracking-wide flex items-center gap-3 shadow-[0_0_40px_rgba(255,255,255,0.1)]"
            >
              <MessageCircle size={20} />
              Start Consultation
            </a>
          </div>
        </div>
      </section>

    </main>
  );
}