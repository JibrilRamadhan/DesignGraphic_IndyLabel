"use client"

import { motion, useScroll, useTransform, useSpring } from "framer-motion"
import { useRef } from "react"
import { ArrowRight, Flower } from "lucide-react"

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  })

  // 🎭 Animasi parallax gambar
  const rawY = useTransform(scrollYProgress, [0, 1], [0, 100])
  const imageY = useSpring(rawY, { stiffness: 70, damping: 20 })

  const rawScale = useTransform(scrollYProgress, [0, 1], [1, 1.05])
  const imageScale = useSpring(rawScale, { stiffness: 70, damping: 20 })

  const rawOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])
  const imageOpacity = useSpring(rawOpacity, { stiffness: 70, damping: 20 })

  // ✨ Parallax untuk teks & button
  const textY = useTransform(scrollYProgress, [0, 1], [0, -50])
  const buttonY = useTransform(scrollYProgress, [0, 1], [0, -30])

  return (
    <div
      ref={containerRef}
      style={{ position: "relative" }}
      className="relative isolate overflow-hidden text-white min-h-screen flex items-center p-4 sm:p-8 pt-8 sm:pt-10 lg:pt-12"
    >
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-16 sm:py-20 lg:flex lg:items-center lg:gap-x-12 lg:px-8 relative z-10 w-full">
        {/* Konten Teks */}
        <motion.div
          className="max-w-2xl mt-6 sm:mt-8 mx-auto lg:mx-0 lg:max-w-2xl"
          style={{ y: textY }}
        >
          {/* Label */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true }}
            className="flex items-center justify-center lg:justify-start space-x-2 mb-4"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
              <Flower className="h-5 w-5 text-white" />
            </motion.div>
            <p className="text-xs sm:text-sm font-semibold text-white tracking-wider text-center lg:text-left">
              Creative Print & Digital
            </p>
          </motion.div>

          {/* Title dengan shimmer effect */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            viewport={{ once: true }}
            className="mt-2 sm:mt-4 text-2xl sm:text-4xl md:text-5xl lg:text-7xl xl:text-8xl font-extrabold leading-tight text-center lg:text-left"
          >
            <span className="bg-linear-to-r from-white via-gray-400 to-white bg-clip-text text-transparent bg-size[200%_auto] animate-text-shimmer">
              Design Solution
            </span>
          </motion.h1>

          {/* Deskripsi */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
            viewport={{ once: true }}
            className="mt-4 sm:mt-6 text-base sm:text-lg md:text-xl leading-7 sm:leading-8 text-gray-300 text-center lg:text-left px-2 sm:px-0"
          >
            Elevate your brand with innovative graphic design and high-quality printing services. We deliver creative solutions for digital and print media to help your business stand out and make a lasting impression.
          </motion.p>

          {/* Tombol */}
          <motion.div
            className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 sm:gap-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4, ease: "easeOut" }}
            viewport={{ once: true }}
            style={{ y: buttonY }}
          >
            <motion.a
              href=""
              target="_blank"
              rel="noopener noreferrer"
              className="relative inline-flex items-center px-6 py-3 sm:px-7 sm:py-3 rounded-full text-black font-semibold shadow-lg bg-white hover:scale-[1.03] hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] transition-all duration-300 w-full sm:w-auto justify-center"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
            >
              Explore Our Work
              <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
            </motion.a>
            <motion.a
              href="#about"
              className="relative inline-flex items-center px-6 py-3 sm:px-7 sm:py-3 rounded-full text-white border border-white/30 font-medium hover:bg-white/10 hover:scale-[1.03] transition-all duration-300 w-full sm:w-auto justify-center"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
            >
              Learn More
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Bagian Gambar */}
        <motion.div
          className="mt-12 sm:mt-16 lg:mt-0 lg:ml-auto relative max-w-md sm:max-w-xl lg:max-w-xl mx-auto lg:mx-0"
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <motion.img
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/creative-SW6QDQbcVuwPgb6a2CYtYmRbsJa4k1.png"
            alt="Flowers & Saints Concept"
            width={450}
            height={450}
            className="w-full max-w-75 sm:max-w-87.5 mx-auto lg:mx-0"
            style={{
              y: imageY,
              scale: imageScale,
              opacity: imageOpacity,
            }}
            whileHover={{ scale: 1.05, rotate: -1 }}
            transition={{ duration: 0.5 }}
          />
        </motion.div>
      </div>
    </div>
  )
}
