"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"
import ChatBox from "./ChatBox"
import { useAuthStore } from "../store/useAuthStore" 
import { usePathname } from "next/navigation"
import { MessageCircle, X, ChevronDown } from "lucide-react"

export default function FloatingChat() {
  const [isOpen, setIsOpen] = useState(false)
  const { user } = useAuthStore();
  const pathname = usePathname()

  // Sembunyikan di halaman khusus CS jika ada
  if (pathname === "/customer-services") {
    return null
  }

  return (
    <div className="fixed bottom-6 right-6 z-[9999] flex flex-col items-end">
      <AnimatePresence mode="wait">
        {isOpen ? (
          <motion.div
            key="chatbox"
            initial={{ opacity: 0, y: 20, scale: 0.95, transformOrigin: "bottom right" }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="w-[350px] sm:w-[380px] h-[600px] max-h-[80vh] bg-[#0a0a0a] border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col ring-1 ring-white/5"
          >
            {/* Header Custom Floating (Overlay di atas ChatBox Header) */}
            <div className="absolute top-0 right-0 p-3 z-20">
               <button 
                 onClick={() => setIsOpen(false)} 
                 className="p-1.5 bg-black/40 hover:bg-white/10 text-white/60 hover:text-white rounded-full backdrop-blur-md transition-all border border-white/5"
               >
                <X size={16} />
              </button>
            </div>

            {/* ChatBox Component */}
            <div className="flex-1 w-full h-full">
              <ChatBox />
            </div>
          </motion.div>
        ) : (
          <motion.button
            key="chatbutton"
            onClick={() => setIsOpen(true)}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-white text-black shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)] transition-all duration-300"
          >
            {/* Icon */}
            <MessageCircle className="w-6 h-6 fill-current" />
            
            {/* Notification Dot (Jika user login) */}
            {user && (
              <span className="absolute top-0 right-0 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500 border-2 border-black"></span>
              </span>
            )}

            {/* Tooltip Hover */}
            <span className="absolute right-full mr-4 px-3 py-1.5 bg-zinc-900 border border-white/10 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
               Chat Support
            </span>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  )
}