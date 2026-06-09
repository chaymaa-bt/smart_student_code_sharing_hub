"use client";
import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { Heart, MessageCircle, Copy, Code2, UserCircle, Send } from 'lucide-react';
import { useSession } from "next-auth/react";

interface Comment {
  userName: string;
  text: string;
  createdAt: string;
}

interface CodeCardProps {
  postId: string;
  studentName: string;
  studentAvatar?: string; 
  postedAt: string; 
  language: string; 
  description?: string; 
  codeSnippet: string; 
  likes: string[]; 
  comments: Comment[]; 
}

const CodeCard: React.FC<CodeCardProps> = ({
  postId,
  studentName,
  studentAvatar,
  postedAt,
  language,
  description,
  codeSnippet,
  likes = [],
  comments = [],
}) => {
  const { data: session } = useSession(); 
  
  // 1. تعريف الحالات المحلية
  const [localLikes, setLocalLikes] = useState<string[]>(likes);
  const [localComments, setLocalComments] = useState<Comment[]>(comments);
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState("");

  // 2. الحل النهائي لمنع "Too many re-renders"
  // نستخدم useRef لمراقبة القيم القادمة من الـ Props ومنع التحديث العشوائي
  const prevLikesRef = useRef(likes);
  const prevCommentsRef = useRef(comments);

  useEffect(() => {
    if (JSON.stringify(prevLikesRef.current) !== JSON.stringify(likes)) {
      setLocalLikes(likes);
      prevLikesRef.current = likes;
    }
  }, [likes]);

  useEffect(() => {
    if (JSON.stringify(prevCommentsRef.current) !== JSON.stringify(comments)) {
      setLocalComments(comments);
      prevCommentsRef.current = comments;
    }
  }, [comments]);
  
  const currentUserId = session?.user?.id;
  const currentUserName = session?.user?.name || "User"; 
  const isLiked = currentUserId ? localLikes.includes(currentUserId) : false;

  // 3. دالة الإعجاب (handleLike)
  const handleLike = async () => {
    if (!currentUserId) return;
    try {
      const response = await fetch(`/api/posts/${postId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'like', userId: currentUserId }),
      });
      if (response.ok) {
        const updatedPost = await response.json();
        setLocalLikes(updatedPost.likes);
      }
    } catch (_error) { // استخدام _ لتفادي تحذير ESLint
      console.error("Like operation failed");
    }
  };

  // 4. دالة التعليق (handleSendComment)
  const handleSendComment = async () => {
    if (!commentText.trim() || !currentUserId) return;
    try {
      const response = await fetch(`/api/posts/${postId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          action: 'comment', 
          userName: currentUserName, 
          text: commentText 
        }),
      });
      if (response.ok) {
        const updatedPost = await response.json();
        setLocalComments(updatedPost.comments);
        setCommentText(""); 
      }
    } catch (_error) {
      console.error("Comment operation failed");
    }
  };

  return (
    <div dir="ltr" className="bg-gradient-to-br from-[#c084fc] via-[#f0abfc] to-[#93c5fd] rounded-[40px] p-8 shadow-lg mb-8 text-left relative overflow-hidden">
      
      {/* Header - التصميم من الصورة */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <div className="relative">
            {studentAvatar ? (
              <Image src={studentAvatar} alt={studentName} width={56} height={56} className="w-14 h-14 rounded-full border-2 border-white/30 object-cover" />
            ) : (
              <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center border border-white/30">
                <UserCircle className="w-10 h-10 text-black/20" />
                </div>
            )}
          </div>
          <div className="flex flex-col">
            <span className="text-black font-bold text-xl">{studentName}</span>
            <span className="text-black/40 text-sm">{postedAt}</span>
          </div>
        </div>
        
        <div className="flex items-center gap-2 bg-white/40 px-5 py-2 rounded-full border border-white/20 shadow-sm">
          <Code2 className="w-4 h-4 text-black" />
          <span className="text-black uppercase text-xs font-bold tracking-widest">{language}</span>
        </div>
      </div>

      {description && <p className="text-black/80 text-lg italic mb-6 px-2 font-medium">{description}</p>}

      {/* Code Box - التصميم الغامق */}
      <div className="relative bg-[#333541] rounded-[30px] p-8 mb-6 shadow-inner border border-white/5">
        <button onClick={() => {navigator.clipboard.writeText(codeSnippet); alert('Copied!');}} className="absolute top-5 right-5 p-2 hover:bg-white/10 rounded-xl transition-all">
          <Copy className="w-5 h-5 text-white/40" />
        </button>
        <pre className="text-[15px] text-white font-mono overflow-x-auto leading-relaxed custom-scrollbar">
          <code>{codeSnippet}</code>
        </pre>
      </div>

      {/* Interactions */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-8 px-2">
          <button onClick={handleLike} className="flex items-center gap-2 group active:scale-95 transition-transform">
            <Heart className={`w-6 h-6 transition-all ${isLiked ? 'text-[#e11d48] fill-[#e11d48]' : 'text-[#e11d48]'}`} />
            <span className="text-[#e11d48] font-bold">{localLikes.length} Likes</span>
          </button>

          <button onClick={() => setShowComments(!showComments)} className="flex items-center gap-2 group active:scale-95 transition-transform">
            <MessageCircle className="w-6 h-6 text-black/70" />
            <span className="text-black font-bold">{localComments.length} Comments</span>
          </button>
        </div>

        {showComments && (
          <div className="mt-4 space-y-4 animate-in fade-in slide-in-from-top-2 duration-300">
            <div className="max-h-48 overflow-y-auto space-y-3 pr-2 custom-scrollbar">
              {localComments.map((comment, index) => (
                <div key={index} className="bg-white/30 backdrop-blur-sm p-4 rounded-[20px] border border-white/20">
                  <span className="text-black font-bold text-[10px] uppercase block mb-1">{comment.userName}</span>
                  <p className="text-black/80 text-sm leading-snug">{comment.text}</p>
                </div>
              ))}
            </div>
            
            <div className="flex gap-2 bg-white/20 p-2 rounded-[20px] border border-white/30 shadow-inner">
              <input 
                type="text"
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendComment()}
                placeholder="Write a comment..."
                className="flex-1 bg-transparent px-4 py-2 text-sm text-black placeholder:text-black/40 focus:outline-none"
              />
              <button onClick={handleSendComment} className="p-3 bg-[#db2777] rounded-[15px] text-white shadow-lg hover:bg-[#be185d] transition-all">
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CodeCard;