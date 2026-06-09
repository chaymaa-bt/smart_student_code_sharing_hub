'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface VaultItem {
  id: string;
  title: string;
  courseId?: string;
  [key: string]: unknown;
}

interface HistoryItem {
  id: string;
  code: string;
  timestamp: string;
}

interface VaultContextType {
  bookmarks: VaultItem[];
  toggleVault: (item: VaultItem) => void;
  copyHistory: HistoryItem[];
  addToHistory: (item: HistoryItem) => void;
  removeFromHistory: (id: string) => void; // إضافة وظيفة الحذف من السجل
}

const VaultContext = createContext<VaultContextType | undefined>(undefined);

export function VaultProvider({ children }: { children: ReactNode }) {
  const [bookmarks, setBookmarks] = useState<VaultItem[]>([]);
  const [copyHistory, setCopyHistory] = useState<HistoryItem[]>([]);

  useEffect(() => {
    const savedBookmarks = localStorage.getItem('my_vault_data');
    const savedHistory = localStorage.getItem('copy_history_data');

    setTimeout(() => {
      if (savedBookmarks) {
        try {
          setBookmarks(JSON.parse(savedBookmarks));
        } catch (e) { console.error("Error loading bookmarks", e); }
      }

      if (savedHistory) {
        try {
          setCopyHistory(JSON.parse(savedHistory));
        } catch (e) { console.error("Error loading history", e); }
      }
    }, 0);
  }, []);

  const toggleVault = (item: VaultItem) => {
    setBookmarks((prev) => {
      const isAlreadySaved = prev.find((b) => b.id === item.id);
      const updated = isAlreadySaved 
        ? prev.filter((b) => b.id !== item.id) 
        : [...prev, item];
      
      localStorage.setItem('my_vault_data', JSON.stringify(updated));
      return updated;
    });
  };

  const addToHistory = (item: HistoryItem) => {
    setCopyHistory((prev) => {
      const updatedHistory = [item, ...prev].slice(0, 10);
      localStorage.setItem('copy_history_data', JSON.stringify(updatedHistory));
      return updatedHistory;
    });
  };

  // وظيفة جديدة لحذف عنصر محدد من سجل النسخ
  const removeFromHistory = (id: string) => {
    setCopyHistory((prev) => {
      const updatedHistory = prev.filter((item) => item.id !== id);
      localStorage.setItem('copy_history_data', JSON.stringify(updatedHistory));
      return updatedHistory;
    });
  };

  return (
    <VaultContext.Provider value={{ bookmarks, toggleVault, copyHistory, addToHistory, removeFromHistory }}>
      {children}
    </VaultContext.Provider>
  );
}

export const useVault = () => {
  const context = useContext(VaultContext);
  if (context === undefined) {
    throw new Error('useVault must be used within a VaultProvider');
  }
  return context;
};