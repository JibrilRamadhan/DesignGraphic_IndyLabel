"use client";

import { useRef, useEffect } from "react";
import { useNotificationStore } from "@/app/store/useNotificationStore";
import { useAuthStore } from "@/app/store/useAuthStore";
import { useSocket } from "@/app/hooks/useSocket";
import { Bell, Check, Info, AlertTriangle, CheckCircle, XCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { formatDistanceToNow } from "date-fns";
import { id as idLocale } from "date-fns/locale";

export default function NotificationDropdown() {
  useSocket();
  
  const { user } = useAuthStore();
  const { 
    notifications, 
    unreadCount, 
    isOpen, 
    toggleDropdown, 
    setOpen,
    fetchNotifications, 
    markAsRead, 
    markAllRead 
  } = useNotificationStore();
  
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (user) fetchNotifications();
  }, [user, fetchNotifications]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [setOpen]);

  const getIcon = (type: string) => {
    switch (type) {
      case 'success': return <CheckCircle size={16} className="text-emerald-400" />;
      case 'warning': return <AlertTriangle size={16} className="text-amber-400" />;
      case 'error': return <XCircle size={16} className="text-red-400" />;
      default: return <Info size={16} className="text-blue-400" />;
    }
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button 
        onClick={toggleDropdown}
        className="relative p-2 rounded-full hover:bg-white/10 transition-colors text-zinc-400 hover:text-white group"
      >
        <Bell size={20} className="group-hover:rotate-12 transition-transform" />
        {unreadCount > 0 && (
          <span className="absolute top-1.5 right-1.5 flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500 border-2 border-black"></span>
          </span>
        )}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="absolute right-0 mt-3 w-80 md:w-96 bg-[#0a0a0a] border border-white/10 rounded-2xl shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden z-50 origin-top-right backdrop-blur-xl ring-1 ring-white/5"
          >
            <div className="flex items-center justify-between p-4 border-b border-white/5 bg-zinc-900/50">
              <div className="flex items-center gap-2">
                 <h3 className="font-bold text-white text-sm">Notifikasi</h3>
                 {unreadCount > 0 && (
                   <span className="bg-red-500/10 text-red-400 text-[10px] font-bold px-2 py-0.5 rounded-full border border-red-500/20">
                     {unreadCount} Baru
                   </span>
                 )}
              </div>
              {unreadCount > 0 && (
                <button 
                  onClick={() => markAllRead()}
                  className="text-[10px] text-zinc-400 hover:text-white flex items-center gap-1 transition-colors hover:bg-white/5 px-2 py-1 rounded-md"
                >
                  <Check size={12} /> Tandai dibaca
                </button>
              )}
            </div>

            <div className="max-h-[400px] overflow-y-auto custom-scrollbar">
              {notifications.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
                  <Bell className="w-8 h-8 text-zinc-800 mb-3" />
                  <p className="text-zinc-500 text-xs">Belum ada notifikasi untuk Anda.</p>
                </div>
              ) : (
                notifications.map((notif) => (
                  <div 
                    key={notif.id}
                    onClick={() => !notif.is_read && markAsRead(notif.id)}
                    className={`group relative p-4 border-b border-white/5 cursor-pointer transition-all hover:bg-white/5 flex gap-3 ${
                      !notif.is_read ? 'bg-blue-500/[0.03]' : ''
                    }`}
                  >
                    {!notif.is_read && (
                      <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]"></div>
                    )}

                    <div className={`mt-0.5 shrink-0 ${!notif.is_read ? 'opacity-100' : 'opacity-40 grayscale group-hover:grayscale-0 transition-all'}`}>
                      {getIcon(notif.type)}
                    </div>
                    
                    <div className="flex-1 space-y-1">
                      <p className={`text-sm leading-tight ${!notif.is_read ? 'text-white font-semibold' : 'text-zinc-400'}`}>
                        {notif.title}
                      </p>
                      <p className="text-xs text-zinc-500 leading-relaxed line-clamp-2 group-hover:text-zinc-300 transition-colors">
                        {notif.message}
                      </p>
                      <p className="text-[10px] text-zinc-600 pt-1 flex items-center gap-1">
                        {formatDistanceToNow(new Date(notif.created_at), { addSuffix: true, locale: idLocale })}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
            
            <div className="p-2 border-t border-white/5 bg-zinc-900/30 text-center">
               <button className="text-[10px] text-zinc-500 hover:text-white transition-colors w-full py-1">
                 Lihat Semua Aktivitas
               </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}