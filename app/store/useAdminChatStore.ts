import { create } from 'zustand';

// Tipe data chat session (sementara dimemory)
export interface ChatSession {
  sessionId: string;
  userId: string;
  userName?: string; // Nanti bisa diisi dari data user
  lastMessage: string;
  status: 'bot' | 'queue' | 'live'; // 'queue' = butuh bantuan
  unreadCount: number;
  messages: ChatMessage[];
}

export interface ChatMessage {
  sender: 'user' | 'admin' | 'bot';
  message: string;
  created_at: string;
}

interface AdminChatState {
  sessions: ChatSession[];
  activeSessionId: string | null;
  
  // Actions
  setActiveSession: (sessionId: string) => void;
  
  // Socket Handlers
  handleIncomingMessage: (data: { userId: string, message: string, sessionId: string, status: string }) => void;
  handleSyncMessage: (data: { userId: string, sender: string, message: string, sessionId: string }) => void; // Pesan admin sendiri
  handleAlert: (data: { userId: string, reason: string, sessionId: string }) => void;
}

export const useAdminChatStore = create<AdminChatState>((set, get) => ({
  sessions: [],
  activeSessionId: null,

  setActiveSession: (sessionId) => {
    set({ activeSessionId: sessionId });
    // Reset unread count saat dibuka
    set((state) => ({
      sessions: state.sessions.map(s => 
        s.sessionId === sessionId ? { ...s, unreadCount: 0 } : s
      )
    }));
  },

  // Dipanggil saat socket menerima event 'incoming_message'
  handleIncomingMessage: ({ userId, message, sessionId, status }) => {
    set((state) => {
      const existingSession = state.sessions.find(s => s.sessionId === sessionId);
      const newMessage: ChatMessage = { 
        sender: 'user', 
        message, 
        created_at: new Date().toISOString() 
      };

      if (existingSession) {
        // Update sesi yang ada
        return {
          sessions: state.sessions.map(s => s.sessionId === sessionId ? {
            ...s,
            messages: [...s.messages, newMessage],
            lastMessage: message,
            status: status as any, // update status (misal jadi 'queue')
            unreadCount: state.activeSessionId === sessionId ? 0 : s.unreadCount + 1
          } : s)
        };
      } else {
        // Sesi baru masuk
        const newSession: ChatSession = {
          sessionId,
          userId,
          userName: `User ${userId.substring(0, 5)}...`, // Placeholder nama
          lastMessage: message,
          status: status as any,
          unreadCount: 1,
          messages: [newMessage]
        };
        return { sessions: [newSession, ...state.sessions] };
      }
    });
  },

  // Dipanggil saat socket menerima event 'sync_message' (Pesan yang dikirim admin lain/diri sendiri)
  handleSyncMessage: ({ sender, message, sessionId }) => {
    set((state) => ({
      sessions: state.sessions.map(s => s.sessionId === sessionId ? {
        ...s,
        messages: [...s.messages, { sender: sender as any, message, created_at: new Date().toISOString() }],
        lastMessage: `(You): ${message}`,
        status: 'live' // Pastikan status live kalau admin balas
      } : s)
    }));
  },
  
  // Handler untuk notifikasi alert (Marah/Tanya Harga)
  handleAlert: ({ reason, sessionId }) => {
      // Logic tambahan: misal kasih badge 'URGENT' di sesi list
      set((state) => ({
        sessions: state.sessions.map(s => s.sessionId === sessionId ? {
            ...s,
            status: 'queue' // Paksa status jadi queue agar admin sadar
        } : s)
      }));
  }
}));