'use client';

import React, { useState, useEffect, useCallback } from 'react';
import AiSidebar from '@/components/AiSidebar';
import ChatWindow from '@/components/ChatWindow';

interface IChat {
  _id: string;
  title?: string;
  updatedAt?: string;
}

export default function AiPage() {
  const FIXED_USER_ID = "69dc3388b9cb92067a2f8529";

  const [selectedChatId, setSelectedChatId] = useState<string | null>(null);
  const [userChats, setUserChats] = useState<IChat[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  // 🔥 Load chats function (reusable + clean)
  const loadChats = useCallback(async () => {
    try {
      setLoading(true);

      const res = await fetch(
       ` /api/chat?userId=${FIXED_USER_ID}`,
        { method: "GET" }
      );

      if (!res.ok) throw new Error("Failed to load chats");

      const data: IChat[] = await res.json();
      setUserChats(data);

    } catch (error) {
      console.error("Load chats error:", error);
      setUserChats([]);
    } finally {
      setLoading(false);
    }
  }, []);

  // 🔥 Load on first render
  useEffect(() => {
    loadChats();
  }, [loadChats]);

  // 🟢 NEW CHAT HANDLER
  const handleNewChat = () => {
    setSelectedChatId(null);
    loadChats(); // refresh sidebar
  };

  // 🟢 SELECT CHAT HANDLER
  const handleSelectChat = (id: string) => {
    setSelectedChatId(id);
  };

  return (
    <div className="flex h-screen bg-black overflow-hidden">

      {/* SIDEBAR */}
      <AiSidebar
        chats={userChats}
        activeChatId={selectedChatId}
        onSelectChat={handleSelectChat}
        onNewChat={handleNewChat}
      />

      {/* MAIN CHAT */}
      <main className="flex-1 flex flex-col bg-[#0F0F0F]">

        <ChatWindow
          key={selectedChatId || "new-chat"}
          selectedChatId={selectedChatId}
          onMessageSent={loadChats} // 🔥 refresh after every message
        />

        {loading && (
          <div className="absolute bottom-4 right-4 text-gray-400 text-sm">
            Loading chats...
          </div>
        )}

      </main>
    </div>
  );
}