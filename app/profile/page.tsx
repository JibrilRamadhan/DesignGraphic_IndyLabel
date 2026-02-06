"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useAuthStore } from "../store/useAuthStore";
import { Camera, User, Mail, Phone, MapPin, Lock, Save, Loader2, LogOut } from "lucide-react";
import { motion } from "framer-motion";

export default function ProfilePage() {
  const { user, fetchUser, updateProfile, changePassword, isLoading, logout } = useAuthStore();
  const router = useRouter();
  
  const [activeTab, setActiveTab] = useState<'info' | 'security'>('info');
  const [preview, setPreview] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
  });

  const [passData, setPassData] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  // Load User Data
  useEffect(() => {
    if (!user) {
      fetchUser().catch(() => router.push("/login"));
    } else {
      setFormData({
        name: user.name || "",
        phone: user.phone || "", 
        address: user.address || "", 
      });
    }
  }, [user, fetchUser, router]);

  const getImageUrl = (path: string | null | undefined) => {
    if (!path) return null;
    if (path.startsWith("http")) return path;
    const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
    return `${baseUrl}${path.startsWith("/") ? "" : "/"}${path}`;
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (selected) {
      setFile(selected);
      setPreview(URL.createObjectURL(selected));
    }
  };

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    const data = new FormData();
    data.append("name", formData.name);
    data.append("phone", formData.phone);
    data.append("address", formData.address);
    if (file) data.append("avatar", file);

    try {
      await updateProfile(data);
      alert("Profile berhasil diperbarui!");
    } catch (error: any) {
      alert(error);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (passData.newPassword !== passData.confirmPassword) {
      return alert("Konfirmasi password tidak cocok");
    }
    try {
      await changePassword({ 
        oldPassword: passData.oldPassword, 
        newPassword: passData.newPassword 
      });
      alert("Password berhasil diubah!");
      setPassData({ oldPassword: "", newPassword: "", confirmPassword: "" });
    } catch (error: any) {
      alert(error);
    }
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-black text-white pt-24 pb-20 px-4 md:px-8 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        <h1 className="text-4xl font-bold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
          Account Settings
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column: Profile Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-1"
          >
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 text-center shadow-2xl relative overflow-hidden group">
              <div className="relative w-32 h-32 mx-auto mb-4 rounded-full border-4 border-white/10 p-1">
                <div className="relative w-full h-full rounded-full overflow-hidden bg-gray-800">
                  <Image 
                    src={preview || getImageUrl(user.avatar) || "/placeholder.jpg"} 
                    alt="Avatar" 
                    fill 
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    unoptimized
                  />
                  {/* Upload Overlay */}
                  <label className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                    <Camera className="text-white w-8 h-8" />
                    <input type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
                  </label>
                </div>
              </div>
              
              <h2 className="text-2xl font-bold text-white mb-1">{user.name}</h2>
              <p className="text-gray-400 text-sm mb-4">{user.email}</p>
              
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-white-400 text-xs font-bold uppercase tracking-wider mb-6">
                {user.role}
              </div>

              <div className="border-t border-white/10 pt-6 mt-2">
                <button 
                  onClick={logout}
                  className="w-full py-3 flex items-center justify-center gap-2 text-red-400 hover:bg-red-500/10 rounded-xl transition-colors font-medium"
                >
                  <LogOut size={18} /> Logout
                </button>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Forms */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-2"
          >
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
              
              {/* Tabs */}
              <div className="flex border-b border-white/10">
                <button
                  onClick={() => setActiveTab('info')}
                  className={`flex-1 py-4 text-sm font-bold uppercase tracking-wider transition-colors ${
                    activeTab === 'info' ? 'bg-white/10 text-white border-b-2 border-white' : 'text-gray-500 hover:text-gray-300 hover:bg-white/5'
                  }`}
                >
                  Personal Info
                </button>
                <button
                  onClick={() => setActiveTab('security')}
                  className={`flex-1 py-4 text-sm font-bold uppercase tracking-wider transition-colors ${
                    activeTab === 'security' ? 'bg-white/10 text-white border-b-2 border-white' : 'text-gray-500 hover:text-gray-300 hover:bg-white/5'
                  }`}
                >
                  Security
                </button>
              </div>

              <div className="p-6 md:p-8">
                {activeTab === 'info' ? (
                  /* --- PERSONAL INFO FORM --- */
                  <form onSubmit={handleUpdateProfile} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm text-gray-400 font-medium ml-1">Full Name</label>
                        <div className="relative">
                          <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
                          <input 
                            type="text" 
                            value={formData.name}
                            onChange={(e) => setFormData({...formData, name: e.target.value})}
                            className="w-full bg-black/40 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-white-500 transition-colors"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm text-gray-400 font-medium ml-1">Email (Read Only)</label>
                        <div className="relative">
                          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
                          <input 
                            type="email" 
                            value={user.email}
                            disabled
                            className="w-full bg-black/20 border border-white/5 rounded-xl py-3 pl-12 pr-4 text-gray-500 cursor-not-allowed"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm text-gray-400 font-medium ml-1">Phone Number</label>
                        <div className="relative">
                          <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
                          <input 
                            type="text" 
                            value={formData.phone}
                            onChange={(e) => setFormData({...formData, phone: e.target.value})}
                            placeholder="+62..."
                            className="w-full bg-black/40 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-white-500 transition-colors"
                          />
                        </div>
                      </div>
                      <div className="space-y-2 md:col-span-2">
                        <label className="text-sm text-gray-400 font-medium ml-1">Address</label>
                        <div className="relative">
                          <MapPin className="absolute left-4 top-3 text-gray-500 w-5 h-5" />
                          <textarea 
                            rows={3}
                            value={formData.address}
                            onChange={(e) => setFormData({...formData, address: e.target.value})}
                            className="w-full bg-black/40 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-white-500 transition-colors resize-none"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 flex justify-end">
                      <button 
                        type="submit" 
                        disabled={isLoading}
                        className="bg-white text-black px-8 py-3 rounded-xl font-bold hover:bg-gray-200 transition-colors flex items-center gap-2 disabled:opacity-50"
                      >
                        {isLoading ? <Loader2 className="animate-spin" /> : <Save size={18} />}
                        Save Changes
                      </button>
                    </div>
                  </form>
                ) : (
                  /* --- SECURITY FORM --- */
                  <form onSubmit={handleChangePassword} className="space-y-6 max-w-lg">
                     <div className="bg-yellow-500/10 border border-yellow-500/20 p-4 rounded-xl text-yellow-200 text-sm mb-6">
                        Pastikan password baru Anda kuat (minimal 8 karakter, kombinasi huruf dan angka).
                     </div>

                     <div className="space-y-2">
                        <label className="text-sm text-gray-400 font-medium ml-1">Current Password</label>
                        <div className="relative">
                          <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
                          <input 
                            type="password"
                            value={passData.oldPassword}
                            onChange={(e) => setPassData({...passData, oldPassword: e.target.value})} 
                            className="w-full bg-black/40 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-white-500 transition-colors"
                          />
                        </div>
                     </div>
                     <div className="space-y-2">
                        <label className="text-sm text-gray-400 font-medium ml-1">New Password</label>
                        <div className="relative">
                          <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
                          <input 
                            type="password"
                            value={passData.newPassword}
                            onChange={(e) => setPassData({...passData, newPassword: e.target.value})} 
                            className="w-full bg-black/40 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-white-500 transition-colors"
                          />
                        </div>
                     </div>
                     <div className="space-y-2">
                        <label className="text-sm text-gray-400 font-medium ml-1">Confirm New Password</label>
                        <div className="relative">
                          <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
                          <input 
                            type="password"
                            value={passData.confirmPassword}
                            onChange={(e) => setPassData({...passData, confirmPassword: e.target.value})} 
                            className="w-full bg-black/40 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-white-500 transition-colors"
                          />
                        </div>
                     </div>

                     <div className="pt-4">
                      <button 
                        type="submit" 
                        disabled={isLoading}
                        className="bg-white-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-white-500 transition-colors flex items-center gap-2 disabled:opacity-50"
                      >
                        {isLoading ? <Loader2 className="animate-spin" /> : <Save size={18} />}
                        Update Password
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}