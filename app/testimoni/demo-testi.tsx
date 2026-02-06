"use client"

import { useEffect } from "react"
import AOS from "aos"
import "aos/dist/aos.css"
import { TestimonialsSection } from "./testimonials-with-marquee"
import { useTestimonialStore } from "../store/useTestimonialStore" 

const getAvatarUrl = (path: string | null | undefined, name: string) => {
  if (!path) return `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=random&color=fff`;
  if (path.startsWith("http")) return path;
  
  const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
  let cleanPath = path.replace(/\\/g, "/");
  if (cleanPath.startsWith("upload/")) cleanPath = cleanPath.replace("upload/", "uploads/");
  else if (!cleanPath.startsWith("uploads/")) cleanPath = `uploads/${cleanPath}`;
  if (cleanPath.startsWith("/")) cleanPath = cleanPath.substring(1);

  return `${baseUrl}/${cleanPath}`;
};

export default function TestimoniSection() {
  const { publicTestimonials, fetchPublic, isLoading } = useTestimonialStore()

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: false,
      offset: 100,
    })

    fetchPublic()
  }, [fetchPublic])

  const formattedTestimonials = publicTestimonials.map((t) => ({
    author: {
      name: t.name,
      handle: t.handle || "Client", 
      avatar: getAvatarUrl(t.avatar, t.name), 
    },
    text: t.text,
    href: t.href || "#",
  }));

  if (!isLoading && formattedTestimonials.length === 0) {
    return null;
  }

  return (
    <section className="py-20 bg-black relative overflow-hidden">
      <div className="container mx-auto px-6 text-center">
        <h2
          className="text-3xl md:text-4xl font-bold text-white mb-4"
          data-aos="fade-up"
        >
          Dipercaya oleh Brand & Partner
        </h2>

        <p
          className="text-gray-400 max-w-2xl mx-auto mb-12"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          Indy Label berkolaborasi dengan berbagai mitra untuk
          menciptakan hasil karya yang elegan dan modern.
        </p>

        {formattedTestimonials.length > 0 && (
          <div className="relative" data-aos="fade-up" data-aos-delay="400">
            <TestimonialsSection
              title=""
              description=""
              testimonials={formattedTestimonials}
            />
          </div>
        )}
      </div>
    </section>
  )
}