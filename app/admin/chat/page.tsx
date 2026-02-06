"use client";

import { useEffect, useState, useRef } from "react";
import { io, Socket } from "socket.io-client";
import { useAuthStore } from "../../store/useAuthStore";
import api from "@/lib/axios"; 
import { Send, Search, CheckCircle, MessageSquare, Clock, User, Bot } from "lucide-react";
import Image from "next/image";

const getAvatarUrl = (path: string | null, name: string) => {
  if (!path) return `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=random`;
  const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
  return path.startsWith("http") ? path : `${baseUrl}/${path}`;
};

export default function AdminChatPage() {
  const { user } = useAuthStore();
  const [socket, setSocket] = useState<Socket | null>(null);
  const [activeUsers, setActiveUsers] = useState<any[]>([]);
  const [selectedUser, setSelectedUser] = useState<any | null>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [replyText, setReplyText] = useState("");
  const [loading, setLoading] = useState(false);

  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetchActiveUsers();
  }, []);

  const fetchActiveUsers = async () => {
    try {
      const res = await api.get("/admin/chat/users");
      setActiveUsers(res.data.data);
    } catch (error) {
      console.error("Gagal load users", error);
    }
  };

  useEffect(() => {
    const socketInstance = io(process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000", {
        path: "/socket.io/",
        transports: ['websocket']
    });

    setSocket(socketInstance);

    socketInstance.on("connect", () => {
        socketInstance.emit("join_admin");
    });

    socketInstance.on("incoming_message", (data) => {
        const { userId, message, session_status } = data;
        
        setActiveUsers(prev => {
            const exists = prev.find(u => u.id === userId);
            const newUser = exists 
                ? { ...exists, last_message: message.message, session_status, last_message_time: new Date() }
                : { id: userId, name: "User Baru", session_status, last_message: message.message, last_message_time: new Date() }; // Idealnya fetch data user jika baru
            
            const others = prev.filter(u => u.id !== userId);
            return [newUser, ...others];
        });

        if (selectedUser?.id === userId) {
            setMessages(prev => [...prev, message]);
            scrollToBottom();
        }
    });

    socketInstance.on("sync_message", (data) => {
        if (selectedUser?.id === data.userId) {
            setMessages(prev => [...prev, { sender: 'admin', message: data.message, created_at: new Date() }]);
            scrollToBottom();
        }
    });

    socketInstance.on("session_status_changed", (data) => {
        setActiveUsers(prev => prev.map(u => 
            u.session_id === data.sessionId ? { ...u, session_status: data.status } : u
        ));
        
        if (selectedUser?.session_id === data.sessionId) {
            setSelectedUser((prev: any) => ({ ...prev, session_status: data.status }));
        }
     });

    return () => { socketInstance.disconnect(); };
  }, [selectedUser]);

  const handleSelectUser = async (user: any) => {
    setSelectedUser(user);
    setLoading(true);
    try {
        const res = await api.get(`/admin/chat/${user.id}/history`);
        setMessages(res.data.data);
        setTimeout(scrollToBottom, 100);
    } catch (error) {
        console.error("Gagal load history");
    } finally {
        setLoading(false);
    }
  };

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSendReply = () => {
    if (!replyText.trim() || !selectedUser || !socket) return;

    socket.emit("admin_reply", {
        userId: selectedUser.id,
        message: replyText
    });
    setReplyText("");
  };

  // Handler Toggle Manual
  const toggleStatus = (newStatus: 'bot' | 'live') => {
      if (!selectedUser || !socket) return;
      
      const confirmMsg = newStatus === 'bot' 
        ? "Kembalikan ke AI? Bot akan menjawab pesan user selanjutnya."
        : "Ambil alih chat? AI akan dimatikan.";

      if (confirm(confirmMsg)) {
          socket.emit("toggle_session_status", {
              userId: selectedUser.id,
              status: newStatus
          });
      }
  };

  return (
    <div className="flex h-[calc(100vh-100px)] bg-black border border-white/10 rounded-2xl overflow-hidden text-white font-sans shadow-2xl">
      
      {/* SIDEBAR */}
      <div className="w-80 border-r border-white/10 bg-zinc-900/30 flex flex-col backdrop-blur-md">
        <div className="p-5 border-b border-white/10">
            <h2 className="font-bold text-lg mb-4 flex items-center gap-2">
                <MessageSquare className="text-white" size={20}/> Inbox
            </h2>
            <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 w-4 h-4"/>
                <input 
                    placeholder="Cari chat..." 
                    className="w-full bg-black/50 border border-white/10 rounded-xl py-2.5 pl-9 text-sm text-white focus:outline-none focus:border-white/30 transition-all placeholder:text-zinc-600"
                />
            </div>
        </div>
        
        <div className="flex-1 overflow-y-auto custom-scrollbar">
            {activeUsers.length === 0 && (
                <div className="flex flex-col items-center justify-center h-40 text-zinc-500">
                    <p className="text-sm">Belum ada chat.</p>
                </div>
            )}
            {activeUsers.map(u => (
                <div
                    key={u.id} 
                    onClick={() => handleSelectUser(u)}
                    className={`p-4 border-b border-white/5 cursor-pointer hover:bg-white/5 transition-all duration-200 ${
                        selectedUser?.id === u.id ? 'bg-white/10 border-l-4 border-l-white' : 'border-l-4 border-l-transparent'
                    }`}
                >
                    <div className="flex justify-between items-start mb-1">
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                            <span className="font-bold text-sm text-zinc-200">{u.name}</span>
                        </div>
                        <span className="text-[10px] text-zinc-600">
                            {u.last_message_time ? new Date(u.last_message_time).toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'}) : ''}
                        </span>
                    </div>
                    <p className="text-xs text-zinc-400 truncate line-clamp-1">{u.last_message || "No messages"}</p>
                    
                    <div className="flex gap-2 mt-2">
                        {u.session_status === 'queue' && (
                            <span className="text-[9px] bg-red-500/20 text-red-400 px-2 py-0.5 rounded border border-red-500/30">
                                BUTUH BANTUAN
                            </span>
                        )}
                        {u.session_status === 'live' && (
                            <span className="text-[9px] bg-blue-500/20 text-blue-400 px-2 py-0.5 rounded border border-blue-500/30">
                                LIVE
                            </span>
                        )}
                    </div>
                </div>
            ))}
        </div>
      </div>

      {/* CHAT AREA */}
      <div className="flex-1 flex flex-col bg-black relative">
        {selectedUser ? (
            <>
                {/* Header Chat */}
                <div className="p-4 border-b border-white/10 bg-zinc-900/50 flex justify-between items-center backdrop-blur-md z-10">
                    <div className="flex items-center gap-3">
                        <div className="relative w-10 h-10 rounded-full overflow-hidden border border-white/20">
                            <Image 
                                src={getAvatarUrl(selectedUser.avatar, selectedUser.name)} 
                                alt={selectedUser.name}
                                fill
                                className="object-cover"
                            />
                        </div>
                        <div>
                            <h3 className="font-bold text-white text-sm">{selectedUser.name}</h3>
                            <p className="text-xs text-zinc-400 flex items-center gap-1">
                                Status: 
                                <span className={`font-bold ${selectedUser.session_status === 'live' ? 'text-blue-400' : 'text-emerald-400'}`}>
                                    {selectedUser.session_status === 'live' ? 'HUMAN AGENT' : 'AI BOT'}
                                </span>
                            </p>
                        </div>
                    </div>
                    
                    <div className="flex gap-2">
                        {selectedUser.session_status === 'live' ? (
                            <button 
                                onClick={() => toggleStatus('bot')}
                                className="flex items-center gap-2 text-xs font-bold bg-emerald-600 text-white px-4 py-2 rounded-full hover:bg-emerald-500 transition-colors shadow-lg"
                            >
                                <Bot size={14} />
                                Return to AI
                            </button>
                        ) : (
                            <button 
                                onClick={() => toggleStatus('live')}
                                className="flex items-center gap-2 text-xs font-bold bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-500 transition-colors shadow-lg"
                            >
                                <User size={14} />
                                Take Over
                            </button>
                        )}
                    </div>
                </div>

                {/* Messages List */}
                <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-[url('/noise.png')] bg-opacity-5">
                    {loading ? (
                        <div className="flex items-center justify-center h-full text-zinc-500 text-xs animate-pulse">
                            Memuat riwayat chat...
                        </div>
                    ) : (
                        messages.map((m, i) => (
                            <div key={i} className={`flex ${m.sender === 'admin' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`flex flex-col max-w-[70%] ${m.sender === 'admin' ? 'items-end' : 'items-start'}`}>
                                    <div className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                                        m.sender === 'admin' 
                                        ? 'bg-white text-black rounded-br-none shadow-[0_0_15px_rgba(255,255,255,0.1)]' 
                                        : m.sender === 'bot'
                                        ? 'bg-zinc-800 text-zinc-300 border border-white/5 rounded-bl-none italic'
                                        : 'bg-zinc-800 text-white rounded-bl-none border border-white/10'
                                    }`}>
                                        <p dangerouslySetInnerHTML={{ __html: m.message }}></p>
                                    </div>
                                    <span className="text-[10px] text-zinc-600 mt-1 px-1">
                                        {m.sender === 'bot' ? 'AI Assistant • ' : ''}
                                        {new Date(m.created_at).toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'})}
                                    </span>
                                </div>
                            </div>
                        ))
                    )}
                    <div ref={chatEndRef} />
                </div>

                {/* Input */}
                <div className="p-4 border-t border-white/10 bg-zinc-900/30">
                    <div className="flex gap-3 bg-zinc-900 border border-white/10 rounded-2xl p-2 pl-4 focus-within:border-white/30 transition-colors">
                        <input 
                            className="flex-1 bg-transparent text-sm text-white focus:outline-none py-2"
                            placeholder="Ketik balasan..."
                            value={replyText}
                            onChange={e => setReplyText(e.target.value)}
                            onKeyDown={e => e.key === 'Enter' && handleSendReply()}
                        />
                        <button 
                            onClick={handleSendReply} 
                            disabled={!replyText.trim()}
                            className="bg-white text-black p-2.5 rounded-xl hover:bg-zinc-200 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                        >
                            <Send size={16} />
                        </button>
                    </div>
                    <p className="text-[10px] text-zinc-600 mt-2 text-center">
                        Membalas pesan akan mengubah mode chat menjadi <b>Live Agent</b>.
                    </p>
                </div>
            </>
        ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-zinc-500 opacity-50">
                <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mb-4">
                    <MessageSquare size={32} />
                </div>
                <p className="text-sm">Pilih percakapan untuk memulai.</p>
            </div>
        )}
      </div>
    </div>
  )
}