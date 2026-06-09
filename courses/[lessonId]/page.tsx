"use client";
import React from 'react';
import { useParams, useSearchParams } from 'next/navigation';
import { coursesData } from '../data';
import { useVault } from '@/app/lib/VaultContext'; 

export default function LessonPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  
  const courseId = params.lessonId as string;
  const subId = searchParams.get('sub') || 'intro'; 
  
  // استدعاء الوظائف من الـ Context
  // أضفت addToHistory هنا (تأكدي أن هذه الوظيفة موجودة في VaultContext)
  const { bookmarks, toggleVault, addToHistory } = useVault();

  const lessonContent = coursesData[courseId]?.[subId];

  // وظيفة النسخ وحفظ الكود في سجل النسخ
  const handleCopy = (codeText: string) => {
    navigator.clipboard.writeText(codeText);
    
    // إرسال الكود للمكتبة (Copy History)
    if (addToHistory) {
      addToHistory({
        id: Date.now().toString(),
        code: codeText,
        timestamp: new Date().toLocaleTimeString()
      });
    }
    alert("Code copied to Library!");
  };

  if (!lessonContent) {
    return <h2 style={{ color: '#4b1d3f' }}>Select a lesson to start learning.</h2>;
  }

  const lessonKey = `${courseId}-${subId}`;

  return (
    <div style={{ color: '#333', lineHeight: '1.6' }}>
      
      {/* العنوان مع القلب (بدون تغيير في التصميم) */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '20px' }}>
        <h1 style={{ fontSize: '2.5rem', color: '#4b1d3f', margin: 0 }}>
          {lessonContent.title}
        </h1>

        <button 
          onClick={() => toggleVault({ 
            id: lessonKey, 
            title: lessonContent.title 
          })}
          style={{ 
            background: 'none', 
            border: 'none', 
            cursor: 'pointer', 
            fontSize: '2rem',
            padding: 0,
            lineHeight: 1
          }}
        >
         {bookmarks.some((b: { id: string }) => b.id === lessonKey) ? "💜" : "🤍"}
        </button>
      </div>
      
      <p style={{ fontSize: '1.2rem', marginBottom: '30px', color: '#555' }}>
        {lessonContent.description}
      </p>

      {/* منطقة الكود مع إضافة زر النسخ الذكي */}
      <div style={{ marginBottom: '30px', position: 'relative' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 style={{ color: '#a855f7' }}>Code Example:</h3>
          <button 
            onClick={() => handleCopy(String(lessonContent.example))}
            style={{
              backgroundColor: '#a855f7',
              color: 'white',
              border: 'none',
              padding: '5px 15px',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '0.8rem',
              fontWeight: 'bold'
            }}
          >
            Copy & Save
          </button>
        </div>
        
        <pre style={{
          backgroundColor: '#2d2d2d',
          color: '#f8f8f2',
          padding: '20px',
          borderRadius: '12px',
          overflowX: 'auto',
          fontSize: '1rem',
          marginTop: '10px'
        }}>
          <code>{lessonContent.example}</code>
        </pre>
      </div>

      <div>
        <h3 style={{ color: '#a855f7', marginBottom: '15px' }}>Video Tutorial:</h3>
        <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden', borderRadius: '15px' }}>
          <iframe
            style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 0 }}
            src={lessonContent.video}
            title="YouTube video player"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </div>
  );
}