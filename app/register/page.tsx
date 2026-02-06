"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, Variants } from "framer-motion";
import { 
  Eye, 
  EyeOff, 
  Mail, 
  Lock, 
  User, 
  ArrowLeft,
  ArrowRight, 
  Loader2, 
  ShieldCheck 
} from "lucide-react";
import api from "@/lib/axios"; // Import axios helper kita

// --- ANIMATION VARIANTS (Sama Persis dengan Login) ---
const containerVariants: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: { 
      staggerChildren: 0.1, 
      delayChildren: 0.2, 
      duration: 0.5, 
      ease: "easeOut" 
    } 
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function RegisterPage() {
  const router = useRouter();
  
  // State Form
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  
  // State UI
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      // Panggil API Register Backend
      await api.post("/auth/register", {
        name,
        email,
        password
      });

      // Jika sukses, arahkan ke login
      router.push("/login?registered=true");
    } catch (err: any) {
      setError(err.response?.data?.message || "Gagal mendaftar. Silakan coba lagi.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSSO = (provider: string) => {
    const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
    window.location.href = `${API_URL}/auth/${provider}`;
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4 relative overflow-hidden font-sans selection:bg-zinc-800 selection:text-white">
      
      {/* Background Grid Effect */}
      <div className="absolute inset-0 bg-gradient-to-tr from-zinc-950 via-black to-zinc-900 pointer-events-none" />
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none"></div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="w-full max-w-md relative z-10"
      >
        {/* Back Button */}
        <motion.button
          onClick={() => router.push("/")}
          className="mb-8 group flex items-center gap-2 text-zinc-500 hover:text-white transition-colors duration-300"
          variants={itemVariants}
        >
          <div className="p-2 rounded-full bg-zinc-900/50 border border-zinc-800 group-hover:border-zinc-700 transition-all">
            <ArrowLeft className="w-4 h-4" />
          </div>
          <span className="text-xs font-bold uppercase tracking-widest">Return</span>
        </motion.button>

        {/* Header */}
        <div className="text-center mb-8">

          <motion.h1 
            variants={itemVariants} 
            className="text-3xl font-bold tracking-tight text-white mb-2"
          >
            Create Account
          </motion.h1>
          <motion.p 
            variants={itemVariants} 
            className="text-zinc-500 text-sm"
          >
            Join us and start your journey today.
          </motion.p>
        </div>

        {/* Card Container */}
        <div className="bg-zinc-900/40 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-[0_0_50px_-12px_rgba(255,255,255,0.1)]">
          <motion.form variants={containerVariants} onSubmit={handleRegister} className="space-y-5">
            
            {/* Error Message */}
            {error && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }} 
                animate={{ opacity: 1, height: "auto" }}
                className="bg-red-500/10 border border-red-500/20 rounded-lg p-3 text-red-400 text-xs text-center"
              >
                {error}
              </motion.div>
            )}

            {/* Input: Name */}
            <motion.div variants={itemVariants} className="space-y-1.5">
              <label className="text-xs font-medium text-zinc-400 ml-1">Full Name</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-4 w-4 text-zinc-500 group-focus-within:text-white transition-colors" />
                </div>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="block w-full pl-10 pr-3 py-2.5 bg-black/50 border border-zinc-800 rounded-xl text-zinc-200 placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-white/10 focus:border-zinc-600 transition-all text-sm sm:text-sm"
                  placeholder="John Doe"
                  required
                />
              </div>
            </motion.div>

            {/* Input: Email */}
            <motion.div variants={itemVariants} className="space-y-1.5">
              <label className="text-xs font-medium text-zinc-400 ml-1">Email Address</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-4 w-4 text-zinc-500 group-focus-within:text-white transition-colors" />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="block w-full pl-10 pr-3 py-2.5 bg-black/50 border border-zinc-800 rounded-xl text-zinc-200 placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-white/10 focus:border-zinc-600 transition-all text-sm sm:text-sm"
                  placeholder="name@example.com"
                  required
                />
              </div>
            </motion.div>

            {/* Input: Password */}
            <motion.div variants={itemVariants} className="space-y-1.5">
              <label className="text-xs font-medium text-zinc-400 ml-1">Password</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-4 w-4 text-zinc-500 group-focus-within:text-white transition-colors" />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="block w-full pl-10 pr-10 py-2.5 bg-black/50 border border-zinc-800 rounded-xl text-zinc-200 placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-white/10 focus:border-zinc-600 transition-all text-sm sm:text-sm"
                  placeholder="••••••••"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-zinc-500 hover:text-white transition-colors cursor-pointer"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </motion.div>

            {/* Submit Button */}
            <motion.button
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              disabled={isLoading}
              type="submit"
              className="w-full py-2.5 px-4 bg-white text-black text-sm font-semibold rounded-xl hover:bg-zinc-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-black focus:ring-white/5 transition-all duration-300 flex items-center justify-center gap-2 mt-4"
            >
              {isLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  <span>Create Account</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </motion.button>
          </motion.form>



          {/* Footer Card */}
          <div className="mt-8 pt-8 border-t border-white/5 flex flex-col items-center gap-4">
            <p className="text-sm text-zinc-500">
              Already have an account?{" "}
              <a href="/login" className="text-white font-bold hover:underline decoration-zinc-500 underline-offset-4">
                Sign in
              </a>
            </p>
          </div>
        </div>

        {/* Security Badge */}
        <motion.div 
          variants={itemVariants}
          className="mt-8 flex items-center justify-center gap-2 text-zinc-600"
        >
          <ShieldCheck className="w-3.5 h-3.5" />
          <span className="text-[10px] uppercase tracking-[0.2em] font-medium">Secured by End-to-End Encryption</span>
        </motion.div>
      </motion.div>
    </div>
  );
}