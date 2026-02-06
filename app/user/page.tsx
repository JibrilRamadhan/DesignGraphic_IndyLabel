"use client"

import { useAuthStore } from "../store/useAuthStore"
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { ShieldCheck, Clock, Activity } from "lucide-react"

export default function DashboardPage() {
  const { user, isLoading, fetchUser } = useAuthStore();
  const router = useRouter();
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      await fetchUser();
      setIsChecking(false);
    };
    checkAuth();
  }, [fetchUser]);

  useEffect(() => {
    if (!isChecking && !user) {
      router.push("/login"); 
    }
  }, [user, isChecking, router]);

  if (isChecking || !user) {
    return (
      <div className="flex items-center justify-center h-screen">
        Loading User Dashboard...
      </div>
    );
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  }

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8 mt-10"
    >
      {/* Header */}
      <motion.div variants={itemVariants} className="flex flex-col gap-2">
        <h1 className="text-4xl font-bold text-white tracking-tight">
          Welcome back, <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-zinc-500">{user?.name || 'User'}</span>
        </h1>
        <p className="text-zinc-400 text-lg">Here's what's happening with your account today.</p>
      </motion.div>

      {/* Stats Grid */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-zinc-900/50 border border-white/10 p-6 rounded-2xl backdrop-blur-sm hover:border-white/20 transition-colors">
          <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center mb-4 text-blue-400">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h3 className="text-zinc-400 text-sm font-medium mb-1">Account Status</h3>
          <p className="text-2xl font-bold text-white">Active</p>
        </div>

        <div className="bg-zinc-900/50 border border-white/10 p-6 rounded-2xl backdrop-blur-sm hover:border-white/20 transition-colors">
          <div className="w-10 h-10 rounded-full bg-purple-500/10 flex items-center justify-center mb-4 text-purple-400">
            <Activity className="w-5 h-5" />
          </div>
          <h3 className="text-zinc-400 text-sm font-medium mb-1">Role</h3>
          <p className="text-2xl font-bold text-white capitalize">{user?.role || 'Member'}</p>
        </div>

        <div className="bg-zinc-900/50 border border-white/10 p-6 rounded-2xl backdrop-blur-sm hover:border-white/20 transition-colors">
          <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center mb-4 text-emerald-400">
            <Clock className="w-5 h-5" />
          </div>
          <h3 className="text-zinc-400 text-sm font-medium mb-1">Member Since</h3>
          <p className="text-2xl font-bold text-white">2025</p>
        </div>
      </motion.div>
    </motion.div>
  )
}