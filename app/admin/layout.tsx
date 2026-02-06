"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useAuthStore } from "../store/useAuthStore"
import NotificationDropdown from "../component/layout/notification"
import { useState, useEffect } from "react"
import { 
  LayoutDashboard, 
  MessageSquareQuote, 
  Briefcase, 
  FolderTree, 
  ChevronLeft, 
  ChevronRight, 
  LogOut, 
  Zap, 
  Search,
  Bell,
  Settings,
  Menu,
  Users
} from "lucide-react"
import Image from "next/image"

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const { logout, user } = useAuthStore()
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const links = [
    { href: "/admin", label: "Overview", icon: LayoutDashboard },
    { href: "/admin/user", label: "Users", icon: Users },
    { href: "/admin/portofolio", label: "Portfolios", icon: Briefcase },
    { href: "/admin/testimonial", label: "Testimonials", icon: MessageSquareQuote },
    { href: "/admin/category", label: "Categories", icon: FolderTree },
    { href: "/admin/chat", label: "Live Chat", icon: MessageSquareQuote },

  ]

  if (!mounted) return null

  return (
    <div className="min-h-screen bg-[#050505] flex font-sans text-gray-200">
      
      <aside
        className={`fixed left-0 top-0 z-50 h-screen border-r border-white/10 bg-[#0a0a0a] transition-all duration-300 ease-in-out ${
          sidebarOpen ? 'w-64' : 'w-20'
        }`}
      >
        {/* Brand / Logo */}
        <div className="flex h-16 items-center border-b border-white/5 px-6">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-black">
              <Zap size={16} strokeWidth={3} />
            </div>
            <span
              className={`text-sm font-bold tracking-wide text-white transition-opacity duration-300 ${
                sidebarOpen ? 'opacity-100' : 'opacity-0 hidden'
              }`}
            >
              ADMIN PANEL
            </span>
          </div>
        </div>

        <div className="flex flex-col justify-between h-[calc(100vh-64px)] p-3">
          <nav className="space-y-1 mt-4">
            {links.map((link) => {
              const isActive = link.href === "/admin" 
                ? pathname === "/admin" 
                : pathname === link.href || pathname.startsWith(`${link.href}/`)
              
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-white text-black shadow-[0_1px_2px_rgba(255,255,255,0.2)]'
                      : 'text-zinc-400 hover:bg-white/5 hover:text-white'
                  }`}
                  title={!sidebarOpen ? link.label : undefined}
                >
                  <link.icon
                    size={18}
                    className={`shrink-0 transition-colors ${isActive ? 'text-black' : 'text-zinc-400 group-hover:text-white'}`}
                  />
                  <span
                    className={`whitespace-nowrap transition-all duration-300 ${
                      sidebarOpen ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4 hidden'
                    }`}
                  >
                    {link.label}
                  </span>
                </Link>
              )
            })}
          </nav>

          <div className="space-y-4">
             <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="flex w-full items-center justify-center rounded-lg border border-white/5 bg-white/5 p-2 text-zinc-400 transition-colors hover:bg-white/10 hover:text-white"
            >
              {sidebarOpen ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
            </button>

            <div className={`flex items-center gap-3 rounded-xl border border-white/5 bg-white/5 p-2 transition-all ${!sidebarOpen && 'justify-center'}`}>
              <div className="h-8 w-8 shrink-0 overflow-hidden rounded-full bg-zinc-800 border border-white/10">
                 <div className="h-full w-full flex items-center justify-center text-xs font-bold text-white">
                    {user?.name?.charAt(0) || 'A'}
                 </div>
              </div>
              
              {sidebarOpen && (
                <div className="flex flex-1 flex-col overflow-hidden">
                  <span className="truncate text-xs font-semibold text-white">{user?.name || 'Admin'}</span>
                  <span className="truncate text-[10px] text-zinc-500">{user?.role || 'Super Admin'}</span>
                </div>
              )}
              
              {sidebarOpen && (
                 <button onClick={logout} className="text-zinc-500 hover:text-red-400 transition-colors">
                    <LogOut size={16} />
                 </button>
              )}
            </div>
          </div>
        </div>
      </aside>

      {/* --- MAIN CONTENT --- */}
      <main 
        className={`flex-1 flex flex-col min-h-screen transition-all duration-300 ease-in-out ${
          sidebarOpen ? 'ml-64' : 'ml-20'
        }`}
      >
        <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-white/5 bg-[#050505]/80 px-6 backdrop-blur-md">
          
          <div className="flex items-center gap-4">
             <h2 className="text-sm font-medium text-zinc-400 capitalize">
                
             </h2>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative hidden sm:block">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
              <input
                type="text"
                placeholder="Search..."
                className="h-9 w-64 rounded-full border border-white/10 bg-white/5 pl-9 pr-4 text-xs text-white placeholder-zinc-600 focus:border-white/20 focus:outline-none focus:ring-1 focus:ring-white/20 transition-all"
              />
            </div>
            
            <div className="h-4 w-px bg-white/10 mx-1"></div>

<NotificationDropdown />
          </div>
        </header>

          <div className="mx-auto max-w-7xl animate-fade-in">
            {children}
          </div>
      </main>

    </div>
  )
}