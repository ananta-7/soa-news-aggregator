"use client";

import React, { useState } from 'react';
import { useNews } from '@/context/NewsContext';
import { useNewsFetch } from '@/hooks/useNewsFetch';
import { Navbar } from '@/components/Navbar';
import { CategoryBar } from '@/components/CategoryBar';
import { FeaturedSlider } from '@/components/FeaturedSlider';
import { NewsFeed } from '@/components/NewsFeed';
import { Button } from '@/components/ui/button';
import { ChevronDown, Sparkles } from 'lucide-react';

export default function Home() {
  const { country, category, dateFilter } = useNews();
  const [searchQuery, setSearchQuery] = useState('');

  const { articles, loading, error, hasMore, loadMore } = useNewsFetch({
    country,
    category,
    q: searchQuery,
    dateFilter,
  });

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 transition-colors duration-300 pb-20">
      <Navbar onSearch={handleSearch} />
      <CategoryBar />

      <main className="container mx-auto px-4 py-8">
        {!searchQuery && category === 'general' && <FeaturedSlider />}

        <div className="flex flex-col gap-8">
          <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-l-4 border-blue-600 pl-6 py-2">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-orange-500 font-bold text-sm uppercase tracking-widest">
                <Sparkles className="h-4 w-4" />
                Latest Updates
              </div>
              <h2 className="text-4xl font-black tracking-tight text-zinc-900 dark:text-zinc-100 capitalize">
                {searchQuery ? `Results for "${searchQuery}"` : `${category} Headlines`}
              </h2>
            </div>
            <p className="text-zinc-500 dark:text-zinc-400 max-w-md text-sm font-medium">
              Curated news from premium sources worldwide, updated in real-time.
            </p>
          </header>

          <NewsFeed
            articles={articles}
            loading={loading && articles.length === 0}
            error={error}
            isEmpty={articles.length === 0 && !loading}
          />

          {hasMore && articles.length > 0 && (
            <div className="flex justify-center mt-12">
              <Button
                variant="outline"
                size="lg"
                onClick={loadMore}
                disabled={loading}
                className="rounded-full gap-2 px-12 py-6 border-blue-200 dark:border-blue-900 hover:bg-blue-600 hover:text-white transition-all duration-300 font-bold text-lg shadow-xl shadow-blue-500/10"
              >
                {loading ? 'Fetching...' : 'Discover More'}
                {!loading && <ChevronDown className="h-5 w-5 animate-bounce" />}
              </Button>
            </div>
          )}
        </div>
      </main>

      <footer className="border-t py-16 mt-20 bg-white dark:bg-zinc-900">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
            <div className="space-y-4">
              <div className="flex items-center justify-center md:justify-start gap-2">
                <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
                  <span className="text-white font-bold text-xl">S</span>
                </div>
                <span className="font-black tracking-tighter text-2xl text-blue-900 dark:text-blue-100">SOA NEWS</span>
              </div>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-xs">
                Your daily source for high-quality news, powered by intelligent aggregation and elegant design.
              </p>
            </div>
            <div className="text-sm text-zinc-500 dark:text-zinc-400">
              <p>© {new Date().getFullYear()} SOA News Aggregator.</p>
              <p className="font-medium mt-1">Built with Precision & NewsAPI.org</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
