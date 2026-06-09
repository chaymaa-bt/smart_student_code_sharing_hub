"use client";
import React, { useState, useEffect, useCallback } from 'react';
import { useSession } from 'next-auth/react'; 
import CodeCard from '@/components/feed/CodeCard';
import { Send, Code2, AlignLeft, Loader2 } from 'lucide-react';

// For better fonts, you might need to import them in layout.tsx. 
// For now, using standard sans-serif with strong styling.

interface IComment {
  user: string;
  text: string;
  createdAt: string;
}

interface IPost {
  _id: string;
  studentName: string;
  language: string;
  description?: string;
  codeSnippet: string;
  likesCount: number;
  comments?: IComment[];
  createdAt: string;
}

export default function FeedPage() {
  const { data: session } = useSession(); 
  const [posts, setPosts] = useState<IPost[]>([]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    language: 'JavaScript',
    description: '',
    codeSnippet: ''
  });

  const fetchPosts = useCallback(async () => {
    try {
      const res = await fetch('/api/posts');
      const data = await res.json();
      setPosts(data);
    } catch (error) {
      console.error("Error fetching posts:", error);
    }
  }, []);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!session?.user?.name) return alert("Please sign in first to share your code! 🚀");
    
    setLoading(true);
    try {
      const res = await fetch('/api/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          studentName: session.user.name, 
        }),
      });

      if (res.ok) {
        setFormData({ language: 'JavaScript', description: '', codeSnippet: '' });
        fetchPosts(); 
      }
    } catch (error) {
      console.error("Post failed:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] pt-16 pb-40 px-4 relative text-left" dir="ltr">
      
      {/* ========================================================= */}
      {/* 🛠️ NEW BEAUTIFIED HEADER SECTION */}
      {/* ========================================================= */}
      <div className="max-w-4xl mx-auto text-center mb-16">
        {/* BIG GRADIENT TEXT with extra spacing and beauty */}
        <h1 className="text-6xl md:text-7xl font-extrabold tracking-tighter mb-4 pb-2 bg-gradient-to-br from-purple-500 via-pink-300 to-blue-300 bg-clip-text text-transparent leading-[1.1]">
          Student Feed
        </h1>
        {/* Beautiful subtitle */}
        <p className="text-gray-400 text-base md:text-lg font-medium leading-relaxed max-w-2xl mx-auto">
          Explore programs and solutions shared by your peers
        </p>
      </div>
      {/* ========================================================= */}

      {/* Posts List */}
      <div className="max-w-2xl mx-auto space-y-8">
        {posts.map((post) => (
          <CodeCard 
            key={post._id}
            postId={post._id}
            studentName={post.studentName}
            language={post.language}
            description={post.description || ''}
            postedAt={new Date(post.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} 
            codeSnippet={post.codeSnippet}
            likesCount={post.likesCount}
            commentsCount={post.comments?.length || 0}
          />
        ))}
      </div>

      {/* Modern Input Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-[#0a0a0a]/95 backdrop-blur-2xl border-t border-white/10 p-4 z-50">
        <form onSubmit={handleSubmit} className="max-w-3xl mx-auto">
          <div className="flex flex-col gap-3 bg-white/5 p-4 rounded-[2rem] border border-white/10 shadow-2xl">
          {/* Top Part: Language & Description */}
            <div className="flex gap-3 items-center">
              <div className="flex items-center bg-black/40 rounded-full px-4 py-2 border border-white/5">
                <Code2 size={16} className="text-blue-400 mr-2" />
                <select 
                  className="bg-transparent text-sm text-white outline-none cursor-pointer"
                  value={formData.language}
                  onChange={(e) => setFormData({...formData, language: e.target.value})}
                  >
                    <option value="Html" className="bg-gray-900">Html</option>
                    <option value="Css" className="bg-gray-900">Css</option>
                  <option value="JavaScript" className="bg-gray-900">JavaScript</option>
                  <option value="Python" className="bg-gray-900">Python</option>
                  <option value="Java" className="bg-gray-900">Java</option>
                  <option value="C++" className="bg-gray-900">C++</option>
                </select>
              </div>
              
              <div className="flex-1 flex items-center bg-black/40 rounded-full px-4 py-2 border border-white/5">
                <AlignLeft size={16} className="text-pink-400 mr-2" />
                <input 
                  type="text" 
                  placeholder="Describe your code..."
                  className="bg-transparent text-sm text-white outline-none w-full text-left"
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                />
              </div>
            </div>

            {/* Bottom Part: Code Area & Send Button */}
            <div className="flex items-end gap-3">
              {/* 🛠️ FIXED SCROLL PROBLEM HERE */}
              <textarea 
                placeholder="Paste your code snippet here..."
                required
                rows={1}
                // REMOVED 'resize-none' and 'min-h', added 'overflow-y-auto' for automatic scroll
                className="flex-1 bg-black/30 text-sm text-purple-200 font-mono p-4 rounded-2xl outline-none focus:ring-2 ring-purple-500/30 max-h-[250px] overflow-y-auto text-left"
                dir="ltr"
                value={formData.codeSnippet}
                onChange={(e) => setFormData({...formData, codeSnippet: e.target.value})}
              ></textarea>
              
              <button 
                type="submit" 
                disabled={loading}
                className="bg-gradient-to-tr from-purple-600 to-pink-500 p-4 rounded-2xl text-white hover:scale-105 active:scale-95 transition-all shadow-lg disabled:opacity-50"
              >
                {loading ? <Loader2 className="animate-spin" size={24} /> : <Send size={24} />}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}