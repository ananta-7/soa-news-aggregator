"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Country, Category, NewsArticle } from '@/types/news';

interface NewsContextType {
  country: Country;
  setCountry: (country: Country) => void;
  category: Category;
  setCategory: (category: Category) => void;
  dateFilter: { from: Date | undefined; to: Date | undefined };
  setDateFilter: (date: { from: Date | undefined; to: Date | undefined }) => void;
  bookmarks: NewsArticle[];
  addBookmark: (article: NewsArticle) => void;
  removeBookmark: (url: string) => void;
  isBookmarked: (url: string) => boolean;
}

const NewsContext = createContext<NewsContextType | undefined>(undefined);

export function NewsProvider({ children }: { children: React.ReactNode }) {
  const [country, setCountry] = useState<Country>('us');
  const [category, setCategory] = useState<Category>('general');
  const [dateFilter, setDateFilter] = useState<{ from: Date | undefined; to: Date | undefined }>({
    from: undefined,
    to: undefined,
  });
  const [bookmarks, setBookmarks] = useState<NewsArticle[]>([]);

  // Load bookmarks from localStorage
  useEffect(() => {
    const savedBookmarks = localStorage.getItem('news_bookmarks');
    if (savedBookmarks) {
      try {
        setBookmarks(JSON.parse(savedBookmarks));
      } catch (e) {
        console.error('Failed to parse bookmarks', e);
      }
    }
  }, []);

  // Sync bookmarks to localStorage
  useEffect(() => {
    localStorage.setItem('news_bookmarks', JSON.stringify(bookmarks));
  }, [bookmarks]);

  const addBookmark = (article: NewsArticle) => {
    if (!bookmarks.find((b) => b.url === article.url)) {
      setBookmarks((prev) => [...prev, article]);
    }
  };

  const removeBookmark = (url: string) => {
    setBookmarks((prev) => prev.filter((b) => b.url !== url));
  };

  const isBookmarked = (url: string) => {
    return !!bookmarks.find((b) => b.url === url);
  };

  return (
    <NewsContext.Provider
      value={{
        country,
        setCountry,
        category,
        setCategory,
        dateFilter,
        setDateFilter,
        bookmarks,
        addBookmark,
        removeBookmark,
        isBookmarked,
      }}
    >
      {children}
    </NewsContext.Provider>
  );
}

export function useNews() {
  const context = useContext(NewsContext);
  if (context === undefined) {
    throw new Error('useNews must be used within a NewsProvider');
  }
  return context;
}
