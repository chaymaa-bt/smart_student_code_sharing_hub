"use client";

import React, { useState, useEffect, useRef } from "react";
import { Send, Bot, User } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

interface Props {
  selectedChatId: string | null;
  onMessageSent: () => void;
}

const ChatWindow: React.FC<Props> = ({ selectedChatId, onMessageSent }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // التمرير لأسفل عند ظهور رسالة جديدة
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  // جلب الرسائل عند تغيير الـ ID المختار
  useEffect(() => {
    const fetchMessages = async () => {
      if (!selectedChatId) {
        setMessages([]);
        return;
      }
      try {
        // نستخدم المسار الصحيح للـ ID Route
        const res = await fetch(`/api/chat/${selectedChatId}`);
        if (res.ok) {
          const data = await res.json();
          // ملاحظة: الـ API الخاص بك يعيد كائن الشات كاملاً
          setMessages(data.messages || []);
        }
      } catch (err) {
        console.error("Error fetching messages:", err);
      }
    };

    fetchMessages();
  }, [selectedChatId]);

  const handleSendMessage = async () => {
    if (!input.trim() || isTyping) return;

    const userContent = input.trim();
    setInput("");
    
    // إضافة رسالة المستخدم فوراً للواجهة لتحسين تجربة المستخدم
    const tempUserMsg: Message = { role: "user", content: userContent };
    setMessages((prev) => [...prev, tempUserMsg]);
    setIsTyping(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: "69dc3388b9cb92067a2f8529", // معرف المستخدم الثابت الخاص بك
          message: userContent,
          chatId: selectedChatId || undefined,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        
        // الـ API الخاص بك يعيد كائن الشات المحدث كاملاً
        // نأخذ آخر رسالة مضافة (رسالة الـ Bot)
        if (data.chat && data.chat.messages) {
          const lastBotMsg = data.chat.messages[data.chat.messages.length - 1];
          setMessages((prev) => [...prev, lastBotMsg]);
        }
        
        // تحديث الـ Sidebar لرؤية المحادثة الجديدة أو تحديث الترتيب
        onMessageSent();
      }
    } catch (err) {
      console.error("Error sending message:", err);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-[#0F0F0F] text-white">
      {/* منطقة الرسائل */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
        {messages.length === 0 && !isTyping && (
          <div className="h-full flex flex-col items-center justify-center text-gray-500">
            <Bot className="w-12 h-12 mb-4 opacity-20" />
            <p className="text-white text-lg tracking-wide">
  Welcome to the coding hub 👨‍💻✨ I’m your AI assistant, here to help you learn, code, and build amazing things
</p>
          </div>
        )}

        {messages.map((msg, index) => (
          <div key={index} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
            <div className={`max-w-[80%] p-4 rounded-2xl ${
              msg.role === "user" 
                ? "bg-purple-600 text-white rounded-tr-none shadow-lg shadow-purple-900/20" 
                : "bg-[#1A1A1A] border border-gray-800 text-gray-200 rounded-tl-none"
            }`}>
              <div className="flex items-center gap-2 mb-1 opacity-50 text-[10px] uppercase font-bold tracking-widest">
                {msg.role === "user" ? <User className="w-3 h-3" /> : <Bot className="w-3 h-3" />}
                {msg.role}
              </div>
              <p className="text-sm leading-relaxed whitespace-pre-wrap font-sans">{msg.content}</p>
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-[#1A1A1A] border border-gray-800 p-4 rounded-2xl text-gray-500 text-xs animate-pulse">
              AI is thinking...
            </div>
          </div>
        )}
      </div>

      {/* منطقة الإدخال */}
      <div className="p-6 border-t border-gray-800 bg-[#0A0A0A]">
        <div className="relative max-w-4xl mx-auto">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
            placeholder="Ask AI about your code..."
            className="w-full bg-[#1A1A1A] border border-gray-700 rounded-xl py-4 px-6 pr-16 focus:outline-none focus:border-purple-500 transition-all text-sm text-gray-200"
          />
          <button
            onClick={handleSendMessage}
            disabled={isTyping}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-purple-600 hover:bg-purple-500 rounded-lg transition-all disabled:opacity-50"
          >
            <Send className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatWindow;