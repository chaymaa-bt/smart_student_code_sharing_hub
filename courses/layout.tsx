"use client";
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams, useSearchParams } from 'next/navigation';
import { coursesData } from './data';

export default function CoursesLayout({ children }: { children: React.ReactNode }) {
  const params = useParams();
  const searchParams = useSearchParams();
  const courseId = params.lessonId as string;
  const activeSub = searchParams.get('sub') || 'intro';

  const subLessons = coursesData && courseId && coursesData[courseId] 
    ? Object.values(coursesData[courseId]) 
    : [];

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(to bottom right, #a855f7, #f9a8d4, #93c5fd)',
      display: 'flex',
      fontFamily: 'sans-serif'
    }}>
      
      {/* SIDEBAR */}
      <aside style={{
        width: '280px',
        backgroundColor: 'rgba(255, 255, 255, 0.4)',
        backdropFilter: 'blur(15px)',
        height: '100vh',
        position: 'fixed',
        left: 0,
        top: 0,
        overflowY: 'auto',
        borderRight: '1px solid rgba(255, 255, 255, 0.3)',
        zIndex: 100
      }}>
        <h2 style={{ padding: '30px 20px', color: '#4b1d3f', fontSize: '1.5rem', fontWeight: 'bold' }}>
          {courseId?.toUpperCase()} Tutorials
        </h2>

        <nav>
          {subLessons.map((lesson, index) => {
            const myHref = "/courses/" + courseId + "?sub=" + lesson.id;
            const isActive = activeSub === lesson.id;

            return (
              <Link 
                key={lesson.id} 
                href={myHref} 
                style={{
                  display: 'block',
                  padding: '15px 25px',
                  textDecoration: 'none',
                  fontSize: '1rem',
                  color: isActive ? '#fff' : '#4b1d3f',
                  backgroundColor: isActive ? 'rgba(168, 85, 247, 0.8)' : 'transparent',
                  borderBottom: '1px solid rgba(255, 255, 255, 0.2)',
                  transition: 'all 0.3s ease',
                  fontWeight: isActive ? 'bold' : '500',
                  // طريقة بديلة للأنيميشن بدون أخطاء
                  opacity: 1, 
                  transform: 'translateY(0)',
                }}
              >
                {lesson.title}
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main style={{ flex: 1, marginLeft: '280px', padding: '40px' }}>
        <div style={{
          backgroundColor: 'rgba(255, 255, 255, 0.8)',
          padding: '40px',
          borderRadius: '24px',
          minHeight: '85vh',
          boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
          backdropFilter: 'blur(5px)'
        }}>
          {children}
        </div>
      </main>
    </div>
  );
}