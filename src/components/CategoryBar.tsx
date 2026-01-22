"use client";

import React from 'react';
import { useNews } from '@/context/NewsContext';
import { Category } from '@/types/news';
import { Button } from '@/components/ui/button';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';

const categories: { id: Category; name: string }[] = [
  { id: 'general', name: 'Top News' },
  { id: 'business', name: 'Business' },
  { id: 'technology', name: 'Technology' },
  { id: 'entertainment', name: 'Entertainment' },
  { id: 'sports', name: 'Sports' },
  { id: 'science', name: 'Science' },
  { id: 'health', name: 'Health' },
];

export function CategoryBar() {
  const { category: currentCategory, setCategory } = useNews();

  return (
    <div className="w-full bg-white dark:bg-zinc-950 border-b sticky top-16 z-40">
      <div className="container mx-auto px-4">
        <ScrollArea className="w-full whitespace-nowrap">
          <div className="flex w-max space-x-2 p-2">
            {categories.map((cat) => (
                <Button
                  key={cat.id}
                  variant={currentCategory === cat.id ? 'default' : 'ghost'}
                  size="sm"
                  className={`rounded-full px-6 transition-all duration-300 ${
                    currentCategory === cat.id 
                      ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/20' 
                      : 'hover:text-orange-500 hover:bg-orange-500/10'
                  }`}
                  onClick={() => setCategory(cat.id)}
                >
                  {cat.name}
                </Button>
            ))}
          </div>
          <ScrollBar orientation="horizontal" className="hidden" />
        </ScrollArea>
      </div>
    </div>
  );
}
