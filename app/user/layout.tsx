"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useAuthStore } from "../store/useAuthStore"
import { Home, User, LogOut, LayoutDashboard } from "lucide-react"

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const { logout } = useAuthStore()

  const links = [
    { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
    { href: "/", label: "Back to Home", icon: Home },
  ]

  return (
    <div className="min-h-screen flex bg-black text-gray-100 font-sans selection:bg-white selection:text-black">
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/10 p-6 flex flex-col bg-zinc-950/50 backdrop-blur-xl fixed h-full z-10">
        <div className="mb-10 flex items-center gap-3 px-2">
           <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center">
             <span className="text-black font-bold text-lg">U</span>
           </div>
           <h2 className="text-lg font-bold text-white tracking-wide">User Panel</h2>
        </div>
        
        <nav className="flex flex-col gap-2 flex-1">
          {links.map((link) => {
            const Icon = link.icon
            const isActive = pathname === link.href
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`group flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                  isActive
                    ? "bg-white text-black font-bold shadow-[0_0_15px_rgba(255,255,255,0.3)]"
                    : "text-zinc-400 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon className={`w-5 h-5 transition-colors ${isActive ? "text-black" : "text-zinc-500 group-hover:text-white"}`} />
                {link.label}
              </Link>
            )
          })}
        </nav>

        <button
          onClick={() => logout()}
          className="mt-auto flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-400 hover:bg-red-500/10 hover:text-red-400 transition-all duration-300 group"
        >
          <LogOut className="w-5 h-5 transition-transform group-hover:-translate-x-1" />
          <span className="font-medium">Sign Out</span>
        </button>
      </aside>

      {/* Content */}
      <main className="flex-1 ml-64 p-8 relative">
        {/* Background Gradients */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
            <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-zinc-900/50 to-transparent" />
        </div>
        <div className="max-w-5xl mx-auto">
            {children}
        </div>
      </main>
    </div>
  )
}