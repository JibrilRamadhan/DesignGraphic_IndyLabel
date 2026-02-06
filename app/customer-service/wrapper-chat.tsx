"use client"

import FloatingChat from "./csfloating"
import { ChatProvider } from "../component/context/ChatContext"

export default function CustomerSupportWrapper() {
  return (
    <ChatProvider>
      <FloatingChat />
    </ChatProvider>
  )
}
