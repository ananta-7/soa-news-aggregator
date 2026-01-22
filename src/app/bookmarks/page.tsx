"use client";

import React from 'react';
import Link from 'next/link';
import { useNews } from '@/context/NewsContext';
import { Navbar } from '@/components/Navbar';
import { NewsGrid } from '@/components/NewsGrid';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Bookmark } from 'lucide-react';
import { motion } from 'framer-motion';

export default function BookmarksPage() {
  const { bookmarks } = useNews();

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black transition-colors duration-300">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8">
        <div className="flex flex-col gap-8">
          <header className="flex flex-col gap-4">
            <Link href="/">
              <Button variant="ghost" size="sm" className="gap-2 -ml-2">
                <ArrowLeft className="h-4 w-4" />
                Back to News
              </Button>
            </Link>
            <div className="flex items-center gap-3">
              <div className="p-3 bg-zinc-900 dark:bg-zinc-100 rounded-2xl">
                <Bookmark className="h-6 w-6 text-white dark:text-black" />
              </div>
              <div>
                <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
                  Saved Articles
                </h1>
                <p className="text-zinc-500 dark:text-zinc-400">
                  You have {bookmarks.length} saved articles.
                </p>
              </div>
            </div>
          </header>

          {bookmarks.length > 0 ? (
            <NewsGrid articles={bookmarks} />
          ) : (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center justify-center p-20 text-center border-2 border-dashed rounded-3xl border-zinc-200 dark:border-zinc-800"
            >
              <div className="w-20 h-20 bg-zinc-100 dark:bg-zinc-900 rounded-full flex items-center justify-center mb-6">
                <Bookmark className="h-10 w-10 text-zinc-400" />
              </div>
              <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100">Your library is empty</h2>
              <p className="mt-2 text-zinc-500 dark:text-zinc-400 max-w-sm">
                Articles you bookmark will appear here for you to read later.
              </p>
              <Link href="/" className="mt-8">
                <Button className="rounded-full px-8">Browse News</Button>
              </Link>
            </motion.div>
          )}
        </div>
      </main>

      <footer className="border-t py-12 mt-20 bg-white dark:bg-zinc-950">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            © {new Date().getFullYear()} Nexus News Aggregator.
          </p>
        </div>
      </footer>
    </div>
  );
}
