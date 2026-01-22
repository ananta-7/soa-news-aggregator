"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Bookmark, ExternalLink, Calendar, User } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { NewsArticle } from '@/types/news';
import { useNews } from '@/context/NewsContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export const FALLBACK_IMAGE = "https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=1000&auto=format&fit=crop";

export function NewsCard({ article, index }: { article: NewsArticle; index: number }) {
  const { isBookmarked, addBookmark, removeBookmark } = useNews();
  const [imageError, setImageError] = useState(false);
  const bookmarked = isBookmarked(article.url);

  if (imageError) return null;

  const toggleBookmark = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (bookmarked) {
      removeBookmark(article.url);
    } else {
      addBookmark(article);
    }
  };

  const formattedDate = article.publishedAt
    ? formatDistanceToNow(new Date(article.publishedAt), { addSuffix: true })
    : 'Recently';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.1, 0.5) }}
    >
      <Card className="h-full flex flex-col overflow-hidden border-zinc-200 dark:border-zinc-800 hover:shadow-xl transition-all duration-300 group">
        <div className="relative aspect-video overflow-hidden">
          <Image
            src={article.urlToImage || FALLBACK_IMAGE}
            alt={article.title || 'News article'}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            onError={() => setImageError(true)}
          />
          <div className="absolute top-2 right-2 flex gap-2">
            <Button
              variant="secondary"
              size="icon"
              className="rounded-full bg-white/80 backdrop-blur-sm hover:bg-orange-500 hover:text-white dark:bg-black/50 dark:hover:bg-orange-600 transition-colors"
              onClick={toggleBookmark}
            >
              <Bookmark className={`h-4 w-4 ${bookmarked ? 'fill-current' : ''}`} />
            </Button>
          </div>
          <div className="absolute bottom-2 left-2">
            <Badge variant="secondary" className="bg-orange-500 text-white border-none font-semibold shadow-lg">
              {article.source.name}
            </Badge>
          </div>
        </div>

        <CardHeader className="p-4 space-y-2">
          <div className="flex items-center gap-4 text-xs text-zinc-500 dark:text-zinc-400">
            <span className="flex items-center gap-1">
              <Calendar className="h-3 w-3 text-blue-500" />
              {formattedDate}
            </span>
            {article.author && (
              <span className="flex items-center gap-1 truncate max-w-[150px]">
                <User className="h-3 w-3 text-blue-500" />
                {article.author}
              </span>
            )}
          </div>
          <h3 className="font-bold text-lg leading-tight line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
            {article.title}
          </h3>
        </CardHeader>

        <CardContent className="p-4 pt-0 flex-grow">
          <p className="text-sm text-zinc-600 dark:text-zinc-400 line-clamp-3 leading-relaxed">
            {article.description || 'No description available for this article.'}
          </p>
        </CardContent>

        <CardFooter className="p-4 pt-0">
          <Button
            asChild
            variant="outline"
            className="w-full justify-between group/btn border-blue-200 dark:border-blue-900 hover:bg-blue-50 dark:hover:bg-blue-950 hover:text-blue-600 dark:hover:text-blue-400"
          >
            <a href={article.url} target="_blank" rel="noopener noreferrer">
              Read Article
              <ExternalLink className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
            </a>
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}

export function NewsGrid({ articles }: { articles: NewsArticle[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {articles.map((article, index) => (
        <NewsCard key={article.url} article={article} index={index} />
      ))}
    </div>
  );
}
