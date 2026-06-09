"use client";

import React from "react";
import { useSession } from "next-auth/react";

interface IChat {
  _id: string;
  title?: string;
  updatedAt?: string;
}

interface Props {
  onSelectChat?: (chatId: string) => void;
  onNewChat?: () => void;
  chats: IChat[];
  activeChatId?: string | null; // 🔥 FIX IMPORTANT
}

const AiSidebar: React.FC<Props> = ({
  onSelectChat,
  onNewChat,
  chats,
  activeChatId,
}) => {
  const { data: session } = useSession();

  return (
    <aside className="w-80 h-screen bg-[#0A0A0A] p-6 flex flex-col border-r border-gray-800">

      {/* HEADER */}
      <div className="flex items-center justify-between mb-10">
        <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 via-pink-400 to-blue-400">
          CHAYMA AI
        </h1>
        <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
      </div>

      {/* NEW CHAT */}
      <button
        onClick={() => onNewChat?.()}
        className="w-full p-4 mb-10 text-white border border-gray-700 rounded-xl hover:border-pink-400 transition"
      >
        + New Chat
      </button>

      {/* CHATS LIST */}
      <div className="flex-1 overflow-y-auto space-y-3">

        <h2 className="text-gray-400 text-sm mb-3">Recent Chats</h2>

        {chats && chats.length > 0 ? (
          chats.map((chat) => (
          <div
  key={chat._id}
  onClick={() => onSelectChat?.(chat._id)}
  className={`p-3 rounded-lg cursor-pointer transition border ${
    activeChatId === chat._id
      ? "bg-purple-600/20 border-purple-500 text-white"
      : "hover:bg-white/10 border-transparent text-gray-300"
  }`}
>
              <div className="font-medium truncate text-white">
                {chat.title?.trim() || "Untitled Chat"}
              </div>

              <div className="text-xs text-gray-500 mt-1">
                {chat.updatedAt
                  ? new Date(chat.updatedAt).toLocaleString()
                  : "Just now"}
              </div>
            </div>
          ))
        ) : (
          <p className="text-gray-500 text-sm">No chats yet</p>
        )}
      </div>

      {/* PROFILE */}
      <div className="mt-auto pt-6 border-t border-gray-800">
        <div className="flex items-center gap-3">

          <div className="w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center text-white font-bold">
            {session?.user?.name
              ? session.user.name.substring(0, 2).toUpperCase()
              : "CH"}
          </div>

          <div>
            <div className="text-white text-sm font-semibold">
              {session?.user?.name || "Chayma"}
            </div>
            <div className="text-gray-500 text-xs">Developer</div>
          </div>

        </div>
      </div>

    </aside>
  );
};

export default AiSidebar;