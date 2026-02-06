"use client"

import { useRef, useState, useEffect } from "react"
import { io, Socket } from "socket.io-client" 
import { TypingIndicator } from "./typing-indicator" 
import { Send, Bot, Headphones, User } from "lucide-react"
import { useAuthStore } from "../store/useAuthStore" 

interface Message {
  id: string;
  sender: 'user' | 'bot' | 'admin';
  message: string; 
  created_at: string;
}

export default function ChatBox() {
  const { user } = useAuthStore();
  const [messages, setMessages] = useState<Message[]>([])
  const [inputMessage, setInputMessage] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [sessionStatus, setSessionStatus] = useState<'bot' | 'queue' | 'live'>('bot')
  const [socket, setSocket] = useState<Socket | null>(null);
  
  const chatContainerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!user) return;

    const socketInstance = io(process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000", {
        path: "/socket.io/",
        transports: ['websocket']
    });

    setSocket(socketInstance);

    socketInstance.on("connect", () => {
        socketInstance.emit("join_room", user.id); 
    });

    socketInstance.on("chat_history", (data: { messages: any[], status: string }) => {
        setMessages(data.messages);
        setSessionStatus(data.status as any);
        setIsLoading(false);
    });

    socketInstance.on("receive_message", (data: any) => {
      setIsLoading(false);
      setMessages((prev) => [...prev, data]);
    });

    socketInstance.on("session_status_update", (status: any) => {
        setSessionStatus(status);
    });

    return () => {
      socketInstance.disconnect();
    };
  }, [user]);

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTo({
        top: chatContainerRef.current.scrollHeight,
        behavior: "smooth"
      });
    }
  }, [messages, isLoading])

  const handleSendMessage = async () => {
    const text = inputMessage.trim()
    if (!text || !socket || !user) return

    const userMsg: Message = { 
        id: Math.random().toString(), 
        sender: 'user', 
        message: text, 
        created_at: new Date().toISOString() 
    };
    setMessages((prev) => [...prev, userMsg]);
    
    setInputMessage("")
    if (sessionStatus === 'bot') setIsLoading(true) 

    socket.emit("send_message", { userId: user.id, message: text });
  }

  if (!user) {
     return (
        <div className="flex flex-col h-full bg-zinc-950 items-center justify-center text-center p-6 space-y-4">
            <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-2 animate-pulse">
                <Bot className="w-8 h-8 text-white/50" />
            </div>
            <div>
              <h3 className="text-white font-bold text-lg">Login Required</h3>
              <p className="text-white/40 text-sm mt-1 max-w-50 mx-auto">
                Silakan masuk untuk memulai percakapan dengan AI & Support kami.
              </p>
            </div>
            <a href="/login" className="px-8 py-2.5 bg-white text-black hover:bg-zinc-200 transition-colors rounded-full font-bold text-sm shadow-lg shadow-white/5">
              Login Sekarang
            </a>
        </div>
     )
  }

  return (
    <div className="flex flex-col h-full bg-[#0a0a0a] text-white relative">
      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background-color: #3f3f46;
          border-radius: 20px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background-color: #52525b;
        }
      `}</style>

      <div className="px-5 py-4 border-b border-white/5 bg-zinc-900/50 backdrop-blur-md flex items-center justify-between shrink-0 z-10">
        <div className="flex items-center gap-3">
          <div className={`relative w-10 h-10 rounded-full flex items-center justify-center border border-white/10 ${
            sessionStatus === 'live' ? 'bg-blue-500/10' : 'bg-emerald-500/10'
          }`}>
            {sessionStatus === 'live' ? (
              <Headphones size={20} className="text-blue-400 drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]"/>
            ) : (
              <Bot size={20} className="text-emerald-400 drop-shadow-[0_0_8px_rgba(16,185,129,0.5)]"/>
            )}
            
            <span className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-[#0a0a0a] ${
                sessionStatus === 'live' ? 'bg-blue-500' : 'bg-emerald-500'
            } animate-pulse`}></span>
          </div>
          <div>
            <p className="text-sm font-bold text-white leading-tight">
              {sessionStatus === 'live' ? "Live Support" : "Indy AI"}
            </p>
            <p className="text-[10px] font-medium text-white/40">
              {sessionStatus === 'live' ? "Human Agent" : sessionStatus === 'queue' ? "Menunggu Admin..." : "Automated Assistant"}
            </p>
          </div>
        </div>
      </div>

      <div ref={chatContainerRef} className="flex-1 overflow-y-auto p-5 space-y-6 custom-scrollbar bg-[url('/noise.png')] bg-opacity-[0.02]">
        
        {messages.length === 0 && (
            <div className="flex flex-col items-center justify-center h-full text-center space-y-3 opacity-30 mt-10">
                <Bot size={40} />
                <p className="text-sm">Halo! Ada yang bisa saya bantu terkait desain & printing?</p>
            </div>
        )}

        {messages.map((m, i) => (
          <div
            key={i}
            className={`flex w-full ${m.sender === "user" ? "justify-end" : "justify-start"}`}
          >
            <div className={`relative max-w-[85%] px-4 py-3 text-sm leading-relaxed shadow-sm ${
              m.sender === "user"
                ? "bg-white text-black rounded-2xl rounded-tr-sm font-medium"
                : m.sender === "admin"
                ? "bg-linear-to-br from-blue-600 to-blue-700 text-white rounded-2xl rounded-tl-sm shadow-[0_4px_15px_rgba(37,99,235,0.2)]"
                : "bg-zinc-800/80 border border-white/5 text-zinc-200 rounded-2xl rounded-tl-sm backdrop-blur-sm"
            }`}>
               
               {m.sender === 'admin' && (
                 <div className="flex items-center gap-1 mb-1 opacity-80">
                    <User size={10} />
                    <span className="text-[9px] font-bold uppercase tracking-wider">Admin</span>
                 </div>
               )}

               <div dangerouslySetInnerHTML={{ __html: m.message }} />
               
               <span className={`text-[9px] block text-right mt-1.5 ${
                   m.sender === 'user' ? 'text-black/40' : 'text-white/30'
               }`}>
                 {new Date(m.created_at).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
               </span>
            </div>
          </div>
        ))}
        
        {isLoading && (
          <div className="flex justify-start animate-pulse">
             <div className="bg-zinc-800/50 border border-white/5 px-4 py-3 rounded-2xl rounded-tl-sm">
               <TypingIndicator />
             </div>
          </div>
        )}
      </div>

      <div className="p-4 bg-[#0a0a0a] border-t border-white/5">
        <div className="relative flex items-center gap-2 bg-zinc-900/50 border border-white/10 rounded-full px-2 py-2 focus-within:border-white/20 focus-within:bg-zinc-900 transition-all shadow-lg">
          <input
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
            placeholder={sessionStatus === 'queue' ? "Menunggu admin..." : "Ketik pesan..."}
            className="flex-1 bg-transparent border-none text-white text-sm px-4 focus:outline-none placeholder:text-zinc-600"
            disabled={isLoading && sessionStatus === 'bot'}
          />
          <button
            onClick={handleSendMessage}
            disabled={!inputMessage.trim()}
            className="p-2.5 rounded-full bg-white text-black hover:bg-zinc-200 disabled:opacity-30 disabled:cursor-not-allowed transition-transform active:scale-90"
          >
            <Send className="w-4 h-4 fill-current" />
          </button>
        </div>
        <div className="text-center mt-2">
            <p className="text-[9px] text-zinc-600">
                {sessionStatus === 'bot' ? 'Powered by DesignGraphic AI' : 'Live Chat Session Active'}
            </p>
        </div>
      </div>
    </div>
  )
}