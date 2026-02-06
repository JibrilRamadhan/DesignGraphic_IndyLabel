"use client";

import Link from "next/link";
import Image from "next/image"; 
import { useAuthStore } from "../../store/useAuthStore";
import { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { LogOut, User, LayoutDashboard, ChevronDown, Settings, Heart } from "lucide-react"; 
import NotificationDropdown from "./notification";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const { user, logout } = useAuthStore();

  const getAvatarUrl = (path: string) => {
    if (!path) return null;
    if (path.startsWith("http")) return path;
    const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
    return `${baseUrl}${path.startsWith("/") ? "" : "/"}${path}`;
  };

  const getInitials = (name: string) => {
    return name ? name.charAt(0).toUpperCase() : "U";
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      if (mobileMenuOpen) setMobileMenuOpen(false);
      if (profileDropdownOpen) setProfileDropdownOpen(false); // Tutup dropdown saat scroll
    };
    window.addEventListener("scroll", handleScroll);
    
    // Close dropdown when clicking outside
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setProfileDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [mobileMenuOpen, profileDropdownOpen]);

  useEffect(() => {
    if (!panelRef.current || !toggleBtnRef.current) return;
    const panel = panelRef.current;
    gsap.set(panel, { x: "100%" });
    return () => {
      if (timelineRef.current) timelineRef.current.kill();
    };
  }, []);

  const toggleMenu = () => {
    if (timelineRef.current) timelineRef.current.kill();
    const isOpening = !mobileMenuOpen;
    setMobileMenuOpen(isOpening);

    const panel = panelRef.current;
    if (!panel) return;

    timelineRef.current = gsap.timeline();
    if (isOpening) {
      timelineRef.current
        .to(panel, { x: "0%", duration: 0.8, ease: "power4.out" })
        .fromTo(panel.querySelectorAll(".menu-item"),
          { opacity: 0, y: 30, rotate: 5 },
          { opacity: 1, y: 0, rotate: 0, duration: 0.7, stagger: 0.08, ease: "power3.out" }, "-=0.6")
        .fromTo(panel.querySelector(".mobile-cta"),
          { opacity: 0, scale: 0.8 },
          { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(1.7)" }, "-=0.3");
    } else {
      timelineRef.current
        .to(panel.querySelectorAll(".menu-item"), { opacity: 0, y: -20, duration: 0.3, stagger: -0.05, ease: "power2.in" })
        .to(panel, { x: "100%", duration: 0.5, ease: "power3.in" }, "-=0.2");
    }
  };

  const handleLogout = () => {
    setProfileDropdownOpen(false);
    logout();
  };

  const baseMenuItems = [
    { href: "/", label: "Home" },
    { href: "/services", label: "Services" },
    { href: "/portofolio", label: "Portfolio" },
    { href: "/testimonial", label: "testimonial" },
    { href: "/contact", label: "Contact" },
  ];

  const filteredMenuItems = baseMenuItems.filter((item) => {
    return user ? item.href !== "/contact" : true;
  });

  return (
    <header
      className={`fixed top-4 left-1/2 transform -translate-x-1/2 z-50 transition-all duration-700 ease-out ${scrolled
        ? "w-full max-w-6xl backdrop-blur-xl shadow-2xl border border-white/30 bg-black/40"
        : "w-full max-w-5xl backdrop-blur-xl bg-black/20 shadow-xl border border-white/20"
        } rounded-full`}
    >
      {/* Decorative background */}
      <div className="absolute inset-0 bg-linear-to-r from-white/10 via-white/5 to-white/10 opacity-40 rounded-full pointer-events-none"></div>

      <div className="relative px-6 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="group relative flex items-center space-x-3 transition-all duration-500 hover:scale-110">
          <div className="relative">
            <img
              src="../img/logov2.png" // Pastikan path ini benar
              alt="Logo"
              className="w-[50px] h-[50px] object-contain transition-all duration-500 group-hover:drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]"
            />
          </div>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center space-x-1">
          {filteredMenuItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group relative px-5 py-2 text-white font-medium text-sm tracking-wide hover:text-white rounded-full transition-all duration-400"
            >
              <span className="relative z-10">{item.label}</span>
              <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 rounded-full transition-all duration-400"></div>
            </Link>
          ))}
        </nav>

        {/* Desktop Authentication State */}
        <div className="hidden md:flex items-center gap-4">
          {user ? (
            // --- STATE: SUDAH LOGIN ---
            <>
              <NotificationDropdown />
              <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                className="flex items-center gap-3 pl-2 pr-4 py-1.5 bg-white/10 hover:bg-white/20 border border-white/10 rounded-full transition-all duration-300"
              >
                {/* Avatar */}
                <div className="relative w-8 h-8 rounded-full overflow-hidden border border-white/30 bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center">
                  {user.avatar ? (
                    <Image 
                      src={getAvatarUrl(user.avatar) || ""} 
                      alt="Profile" 
                      fill 
                      className="object-cover" 
                      unoptimized 
                    />
                  ) : (
                    <span className="text-white font-bold text-xs">{getInitials(user.name)}</span>
                  )}
                </div>
                
                {/* Nama & Chevron */}
                <div className="flex items-center gap-2">
                  <span className="text-white text-sm font-medium max-w-[100px] truncate">{user.name.split(" ")[0]}</span>
                  <ChevronDown size={14} className={`text-white/70 transition-transform duration-300 ${profileDropdownOpen ? "rotate-180" : ""}`} />
                </div>
              </button>

              {/* Dropdown Menu */}
              {profileDropdownOpen && (
                <div className="absolute top-full right-0 mt-4 w-60 bg-black/80 backdrop-blur-xl border border-white/15 rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.5)] overflow-hidden animate-fade-in-up origin-top-right">
                  <div className="p-4 border-b border-white/10 bg-white/5">
                    <p className="text-white font-bold text-sm truncate">{user.name}</p>
                    <p className="text-white/50 text-xs truncate">{user.email}</p>
                    <span className="inline-block mt-2 px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-blue-500/20 text-blue-400 border border-blue-500/30">
                      {user.role}
                    </span>
                  </div>

                  {/* Links */}
                  <div className="p-2 space-y-1">
                    {(user.role === 'admin' || user.role === 'moderator') && (
                      <Link 
                        href="/admin" 
                        onClick={() => setProfileDropdownOpen(false)}
                        className="flex items-center gap-3 px-3 py-2.5 text-sm text-white/80 hover:text-white hover:bg-white/10 rounded-xl transition-colors"
                      >
                        <LayoutDashboard size={16} />
                        Dashboard Admin
                      </Link>
                    )}
                    
                    <Link 
                      href="/profile" 
                      onClick={() => setProfileDropdownOpen(false)}
                      className="flex items-center gap-3 px-3 py-2.5 text-sm text-white/80 hover:text-white hover:bg-white/10 rounded-xl transition-colors"
                    >
                      <User size={16} />
                      My Profile
                    </Link>

                    <Link 
                      href="/likes" 
                      onClick={() => setProfileDropdownOpen(false)}
                      className="flex items-center gap-3 px-3 py-2.5 text-sm text-white/80 hover:text-white hover:bg-white/10 rounded-xl transition-colors"
                    >
                      <Heart size={16} />
                      Likes
                    </Link>
                  </div>

                  <div className="h-px bg-white/10 mx-2 my-1"></div>

                  {/* Logout */}
                  <div className="p-2">
                    <button
                      onClick={handleLogout}
                      className="flex w-full items-center gap-3 px-3 py-2.5 text-sm text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-xl transition-colors"
                    >
                      <LogOut size={16} />
                      Logout
                    </button>
                  </div>
                </div>
              )}
              </div>
            </>
          ) : (
            <Link
              href="/login"
              className="group relative px-8 py-3 bg-black/50 text-white font-bold text-sm rounded-full border border-white/20 shadow hover:shadow-[0_0_20px_rgba(255,255,255,0.15)] hover:scale-105 transition-all duration-500 overflow-hidden block"
            >
              <span className="relative z-10">Login</span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
            </Link>
          )}
        </div>

        {/* MOBILE TOGGLE */}
        <button
          ref={toggleBtnRef}
          className="md:hidden p-3 text-white/80 hover:text-white transition-all duration-300 hover:bg-white/10 rounded-xl hover:shadow-[0_0_10px_rgba(255,255,255,0.1)] relative z-50"
          onClick={toggleMenu}
        >
          <div className="relative w-6 h-6 flex items-center justify-center">
             {/* Icon Hamburger / Close animation */}
             <div className={`absolute w-full h-0.5 bg-current rounded-full transition-all duration-300 ${mobileMenuOpen ? "rotate-45 translate-y-0" : "rotate-0 translate-y-[-6px]"}`} />
             <div className={`absolute w-full h-0.5 bg-current rounded-full transition-all duration-300 ${mobileMenuOpen ? "opacity-0" : "opacity-100"}`} />
             <div className={`absolute w-full h-0.5 bg-current rounded-full transition-all duration-300 ${mobileMenuOpen ? "-rotate-45 translate-y-0" : "rotate-0 translate-y-[6px]"}`} />
          </div>
        </button>
      </div>

      {/* Mobile Slide Panel */}
      <div
        ref={panelRef}
        className="fixed top-0 right-0 h-full w-full max-w-sm bg-black/80 backdrop-blur-xl border-l border-white/20 md:hidden z-50"
        style={{ pointerEvents: mobileMenuOpen ? "auto" : "none" }}
      >
        <div className="pt-24 px-8 flex flex-col h-full">
          {/* Mobile Profile Header (Jika Login) */}
          {user && (
            <div className="mb-8 p-4 bg-white/5 rounded-2xl border border-white/10 flex items-center gap-4 menu-item opacity-0">
               <div className="w-12 h-12 rounded-full bg-gray-700 overflow-hidden relative border border-white/20">
                  {user.avatar ? (
                     <Image src={getAvatarUrl(user.avatar) || ""} alt="Av" fill className="object-cover" unoptimized/>
                  ) : (
                     <div className="w-full h-full flex items-center justify-center text-white font-bold">{getInitials(user.name)}</div>
                  )}
               </div>
               <div className="overflow-hidden">
                 <p className="text-white font-bold truncate">{user.name}</p>
                 <p className="text-white/50 text-xs truncate">{user.email}</p>
               </div>
            </div>
          )}

          {/* Menu Items Mobile */}
          <nav className="flex-1 space-y-4">
            {filteredMenuItems.map((item) => (
              <div key={item.href} className="menu-item opacity-0">
                <Link href={item.href} onClick={toggleMenu} className="block py-3 text-xl font-bold text-white/90 hover:text-white relative group">
                  <span className="relative z-10">{item.label}</span>
                </Link>
              </div>
            ))}

            {user && (
               <>
                 <div className="h-px bg-white/10 my-4 menu-item opacity-0"></div>
                 <div className="menu-item opacity-0">
                    <Link href="/profile" onClick={toggleMenu} className="flex items-center gap-3 py-3 text-lg font-medium text-white/80 hover:text-white">
                       <User size={20}/> My Profile
                    </Link>
                 </div>
                 <div className="menu-item opacity-0">
                    <Link href="/likes" onClick={toggleMenu} className="flex items-center gap-3 py-3 text-lg font-medium text-white/80 hover:text-white">
                       <Heart size={20}/> Likes
                    </Link>
                 </div>
                 {(user.role === 'admin' || user.role === 'moderator') && (
                    <div className="menu-item opacity-0">
                      <Link href="/admin" onClick={toggleMenu} className="flex items-center gap-3 py-3 text-lg font-medium text-white/80 hover:text-white">
                        <LayoutDashboard size={20}/> Admin Dashboard
                      </Link>
                    </div>
                 )}
                 <div className="menu-item opacity-0">
                    <button onClick={() => { handleLogout(); toggleMenu(); }} className="flex w-full items-center gap-3 py-3 text-lg font-medium text-red-400 hover:text-red-300">
                       <LogOut size={20}/> Logout
                    </button>
                 </div>
               </>
            )}
          </nav>
          
          {/* CTA Mobile (Hanya jika belum login) */}
          {!user && (
            <div className="pb-8 mobile-cta opacity-0">
              <Link
                href="/login"
                onClick={toggleMenu}
                className="block w-full py-4 text-center bg-white text-black font-bold text-lg rounded-2xl hover:scale-105 transition-transform"
              >
                Login
              </Link>
            </div>
          )}
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm md:hidden z-40" onClick={toggleMenu}></div>
      )}
    </header>
  );
}