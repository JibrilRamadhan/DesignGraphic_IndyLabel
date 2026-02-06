'use client';

import { Palette, Package, ShieldCheck, PenTool, Layers, Sparkles } from 'lucide-react';
import { FeatureCard } from '../component/reactbits/grid-feature-cards';
import Image from 'next/image';

const features = [
  { title: 'Creative Design', icon: Palette, description: 'Desain grafis unik dan profesional.' },
  { title: 'Premium Packaging', icon: Package, description: 'Kemasan berkualitas tinggi.' },
  { title: 'Brand Protection', icon: ShieldCheck, description: 'Menjaga konsistensi visual brand.' },
  { title: 'Custom Artwork', icon: PenTool, description: 'Desain eksklusif sesuai kebutuhan.' },
  { title: 'Collaboration', icon: Layers, description: 'Kolaborasi dengan percetakan besar.' },
  { title: 'Future Ready', icon: Sparkles, description: 'Branding modern dan relevan.' },
];

const logos = [
  { src: '/img/photoshop.svg', alt: 'Photoshop' },
  { src: '/img/corel.png', alt: 'CorelDRAW' },
  { src: '/img/illustrator.png', alt: 'Illustrator' },
  { src: '/img/figma.png', alt: 'Figma' },
  { src: '/img/canva.jpeg', alt: 'Canva' },
];

export default function DemoOne() {
  return (
    <section className="relative py-24 md:py-32">
      {/* background texture */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.04),transparent_65%)] -z-10" />

      <div className="mx-auto max-w-6xl px-6 space-y-20">
        {/* HEADER */}
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Creative Packaging & Branding
          </h2>
          <p className="mt-5 text-gray-300 text-sm md:text-base">
            Solusi desain grafis, packaging, dan printing profesional untuk membangun identitas brand yang kuat.
          </p>
        </div>

        {/* FEATURES */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <div
              key={i}
              className="transition-transform duration-300 hover:-translate-y-1"
            >
              <FeatureCard feature={feature} />
            </div>
          ))}
        </div>

        {/* SOCIAL PROOF */}
        <div className="text-center pt-6">
          <p className="text-sm text-gray-400 mb-8">
            Tools we trust for design creation
          </p>

          <div className="flex justify-center items-center gap-10 flex-wrap">
            {logos.map((logo, i) => (
              <Image
                key={i}
                src={logo.src}
                alt={logo.alt}
                width={100}
                height={60}
                loading="lazy"
                style={{ width: 'auto' }}
                className="opacity-60 grayscale hover:opacity-100 hover:grayscale-0 transition h-8 w-auto"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
