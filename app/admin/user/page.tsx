"use client";

import { useEffect, useState, useMemo } from "react";
import { useUserManagementStore } from "../../store/useUserManagementStore";
import { 
  Search, 
  Users, 
  Shield, 
  UserCheck, 
  UserX, 
  Mail, 
  Calendar,
  CheckCircle2,
  AlertCircle,
  Loader2
} from "lucide-react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const getAvatarUrl = (path: string | null | undefined, name: string) => {
  if (!path || path.includes("default") || path === "") {
    return `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=random&color=fff&bold=true`;
  }
  if (path.startsWith("http")) return path;
  
  const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
  let cleanPath = path.replace(/\\/g, "/");
  if (cleanPath.startsWith("/")) cleanPath = cleanPath.substring(1);
  
  return `${baseUrl}/${cleanPath}`;
};

export default function AdminUsersPage() {
  const { users, fetchUsers, updateUserStatus, isLoading } = useUserManagementStore();
  const [searchQuery, setSearchQuery] = useState("");
  const [filterRole, setFilterRole] = useState<'all' | 'user'>("all");
  const [actionLoadingId, setActionLoadingId] = useState<string | null>(null);

  // --- Fetch Data ---
  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  // --- Filter Logic ---
  const filteredUsers = useMemo(() => {
    return users.filter(user => {
      // 1. Sembunyikan Admin dari list
      if (user.role === 'admin') return false;

      // 2. Logic Search
      const matchesSearch = 
        user.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        user.email.toLowerCase().includes(searchQuery.toLowerCase());
      
      // 3. Logic Filter Tab
      const matchesRole = filterRole === 'all' ? true : user.role === filterRole;

      return matchesSearch && matchesRole;
    });
  }, [users, searchQuery, filterRole]);

  // --- Stats Calculation ---
  const stats = useMemo(() => ({
    total: users.length, // Total semua termasuk admin (untuk data internal)
    active: users.filter(u => u.status === 'active' && u.role !== 'admin').length, // Active non-admin
    blocked: users.filter(u => u.status === 'blocked').length,
    usersCount: users.filter(u => u.role === 'user').length
  }), [users]);

  // --- Handlers ---
  // (Handler role change dihapus karena role tidak boleh dirubah)

  const handleStatusChange = async (userId: string, currentStatus: string) => {
    const newStatus = currentStatus === 'active' ? 'blocked' : 'active';
    const action = newStatus === 'blocked' ? 'BLOKIR' : 'AKTIFKAN';
    
    if(!confirm(`Yakin ingin ${action} user ini?`)) return;

    setActionLoadingId(userId);
    try {
      await updateUserStatus(userId, newStatus);
    } finally {
      setActionLoadingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-6 md:p-8 font-sans relative overflow-hidden">
      
      {/* Background Ambient Glow */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-blue-900/10 rounded-full blur-[150px]" />
        <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] bg-purple-900/10 rounded-full blur-[150px]" />
        <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.03] mix-blend-overlay"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto space-y-8">
        
        {/* --- HEADER & STATS --- */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="md:col-span-4 flex flex-col md:flex-row justify-between items-end gap-4 border-b border-white/5 pb-6 mb-2">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 tracking-tight flex items-center gap-3">
                <Users className="text-white fill-white/10" /> 
                User Management
              </h1>
              <p className="text-zinc-400 font-light">
                Kelola akses dan status pengguna platform.
              </p>
            </div>
          </div>

          {/* Stat Cards */}
          <div className="bg-zinc-900/30 border border-white/5 p-5 rounded-2xl backdrop-blur-md flex items-center gap-4">
             <div className="p-3 bg-blue-500/10 rounded-xl text-blue-400"><Users size={24} /></div>
             <div><p className="text-zinc-500 text-xs uppercase tracking-wider">Registered Users</p><h3 className="text-2xl font-bold">{stats.usersCount}</h3></div>
          </div>
          <div className="bg-zinc-900/30 border border-white/5 p-5 rounded-2xl backdrop-blur-md flex items-center gap-4">
             <div className="p-3 bg-emerald-500/10 rounded-xl text-emerald-400"><CheckCircle2 size={24} /></div>
             <div><p className="text-zinc-500 text-xs uppercase tracking-wider">Active Users</p><h3 className="text-2xl font-bold">{stats.active}</h3></div>
          </div>
          <div className="bg-zinc-900/30 border border-white/5 p-5 rounded-2xl backdrop-blur-md flex items-center gap-4">
             <div className="p-3 bg-red-500/10 rounded-xl text-red-400"><AlertCircle size={24} /></div>
             <div><p className="text-zinc-500 text-xs uppercase tracking-wider">Blocked</p><h3 className="text-2xl font-bold">{stats.blocked}</h3></div>
          </div>
        </div>

        {/* --- CONTROLS --- */}
        <div className="flex flex-col md:flex-row gap-4 justify-between items-center bg-zinc-900/20 p-4 rounded-2xl border border-white/5 backdrop-blur-sm">
           {/* Search */}
           <div className="relative w-full md:w-80">
             <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 w-4 h-4" />
             <input 
               type="text" 
               placeholder="Cari nama atau email..." 
               value={searchQuery}
               onChange={(e) => setSearchQuery(e.target.value)}
               className="w-full bg-black/50 border border-white/10 rounded-xl py-2.5 pl-9 pr-4 text-sm text-white focus:outline-none focus:border-white/30 transition-all placeholder:text-zinc-600"
             />
           </div>

           {/* Filter Tabs (Dihapus opsi Admin) */}
           <div className="flex bg-black/50 p-1 rounded-xl border border-white/5">
              {['all', 'user'].map(role => (
                <button
                  key={role}
                  onClick={() => setFilterRole(role as any)}
                  className={`px-4 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                    filterRole === role 
                    ? 'bg-white text-black shadow-lg' 
                    : 'text-zinc-500 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {role}
                </button>
              ))}
           </div>
        </div>

        {/* --- USERS TABLE / LIST --- */}
        <div className="bg-zinc-900/30 border border-white/5 rounded-3xl overflow-hidden backdrop-blur-md min-h-[400px]">
          {/* Table Header */}
          <div className="grid grid-cols-12 gap-4 p-5 border-b border-white/5 bg-black/20 text-xs font-bold text-zinc-500 uppercase tracking-widest">
             <div className="col-span-5 md:col-span-4">User Details</div>
             <div className="col-span-3 md:col-span-3 text-center">Role</div>
             <div className="col-span-2 md:col-span-2 text-center">Status</div>
             <div className="hidden md:block md:col-span-2 text-right">Joined</div>
             <div className="col-span-2 md:col-span-1 text-right">Actions</div>
          </div>

          <div className="divide-y divide-white/5">
            <AnimatePresence mode="popLayout">
              {isLoading && users.length === 0 ? (
                 <div className="py-20 flex flex-col items-center justify-center text-zinc-500">
                    <Loader2 className="w-8 h-8 animate-spin mb-3"/>
                    <p className="text-xs uppercase tracking-widest">Memuat Data Users...</p>
                 </div>
              ) : filteredUsers.length === 0 ? (
                 <div className="py-20 text-center text-zinc-500">
                    <p>Tidak ada user yang ditemukan.</p>
                 </div>
              ) : (
                filteredUsers.map((user) => (
                  <motion.div 
                    key={user.id}
                    layout
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    className="grid grid-cols-12 gap-4 p-4 items-center hover:bg-white/5 transition-colors group"
                  >
                    {/* 1. User Info */}
                    <div className="col-span-5 md:col-span-4 flex items-center gap-4">
                       <div className="relative w-10 h-10 rounded-full overflow-hidden border border-white/10 group-hover:border-white/30 transition-colors bg-zinc-800">
                            <Image 
                            src={getAvatarUrl((user as any).avatar, user.name)} 
                            alt={user.name} 
                            fill 
                            className="object-cover" 
                            unoptimized
                          />
                       </div>
                       <div className="overflow-hidden">
                          <h4 className="font-bold text-white text-sm truncate">{user.name}</h4>
                          <div className="flex items-center gap-1.5 text-xs text-zinc-500">
                             <Mail size={10} />
                             <span className="truncate">{user.email}</span>
                          </div>
                       </div>
                    </div>

                    {/* 2. Role Display (READ ONLY) */}
                    <div className="col-span-3 md:col-span-3 flex justify-center">
                       <span className={`px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wide border bg-zinc-900/50 text-zinc-400 border-zinc-700`}>
                         {user.role}
                       </span>
                    </div>

                    {/* 3. Status Badge */}
                    <div className="col-span-2 md:col-span-2 flex justify-center">
                       <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide border ${
                         user.status === 'active' 
                         ? 'border-emerald-500/20 bg-emerald-500/10 text-emerald-400' 
                         : 'border-red-500/20 bg-red-500/10 text-red-400'
                       }`}>
                         <span className={`w-1.5 h-1.5 rounded-full ${user.status === 'active' ? 'bg-emerald-500' : 'bg-red-500'} animate-pulse`} />
                         {user.status}
                       </span>
                    </div>

                    {/* 4. Joined Date */}
                    <div className="hidden md:block md:col-span-2 text-right text-xs text-zinc-500 font-mono">
                       <div className="flex items-center justify-end gap-2">
                         <Calendar size={12} />
                         {new Date(user.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                       </div>
                    </div>

                    {/* 5. Action Buttons (Only Status Change) */}
                    <div className="col-span-2 md:col-span-1 flex justify-end gap-2">
                       <button
                         onClick={() => handleStatusChange(user.id, user.status)}
                         disabled={actionLoadingId === user.id}
                         className={`p-2 rounded-lg transition-all ${
                           user.status === 'active' 
                           ? 'text-zinc-500 hover:text-red-400 hover:bg-red-500/10' 
                           : 'text-zinc-500 hover:text-emerald-400 hover:bg-emerald-500/10'
                         }`}
                         title={user.status === 'active' ? 'Blokir User' : 'Aktifkan User'}
                       >
                         {actionLoadingId === user.id ? (
                            <Loader2 size={18} className="animate-spin" />
                         ) : (
                            user.status === 'active' ? <UserX size={18} /> : <UserCheck size={18} />
                         )}
                       </button>
                    </div>

                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </div>
        </div>

      </div>
    </div>
  );
}