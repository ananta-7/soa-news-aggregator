"use client";

import React, { useEffect, useState, useCallback } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Calendar, User, ExternalLink } from 'lucide-react';
import { NewsArticle } from '@/types/news';
import { fetchTopHeadlines } from '@/lib/api';
import { useNews } from '@/context/NewsContext';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';

export function FeaturedSlider() {
  const { country } = useNews();
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [Autoplay({ delay: 5000 })]);

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);

  useEffect(() => {
    const loadFeatured = async () => {
      try {
        setLoading(true);
        // Always fetch US/Global top headlines for the featured section to ensure high quality images and content
        const response = await fetchTopHeadlines({ country: 'us', pageSize: 5 });
        setArticles(response.articles);
      } catch (error) {
        console.error('Failed to fetch featured news:', error);
      } finally {
        setLoading(false);
      }
    };
    loadFeatured();
  }, []);

  if (loading || articles.length === 0) {
    return (
      <div className="w-full h-[400px] bg-zinc-100 dark:bg-zinc-900 animate-pulse rounded-2xl overflow-hidden mb-12" />
    );
  }

  return (
    <div className="relative group mb-12">
      <div className="overflow-hidden rounded-3xl shadow-2xl" ref={emblaRef}>
        <div className="flex">
          {articles.map((article, index) => (
            <div key={article.url} className="flex-[0_0_100%] min-w-0 relative h-[500px]">
              <Image
                src={article.urlToImage || 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=1000&auto=format&fit=crop'}
                alt={article.title}
                fill
                className="object-cover"
                priority={index === 0}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 text-white">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="max-w-3xl space-y-4"
                >
                  <Badge className="bg-orange-500 hover:bg-orange-600 text-white border-none px-3 py-1 text-sm font-bold shadow-lg shadow-orange-500/30">
                    Featured Story
                  </Badge>
                  <h2 className="text-3xl md:text-5xl font-black leading-tight tracking-tighter drop-shadow-md">
                    {article.title}
                  </h2>
                  <p className="text-zinc-200 text-lg line-clamp-2 md:line-clamp-3 leading-relaxed max-w-2xl font-medium">
                    {article.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-6 pt-4 text-sm text-zinc-300">
                    <span className="flex items-center gap-2">
                      <User className="h-4 w-4 text-blue-400" />
                      {article.author || article.source.name}
                    </span>
                    <span className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-blue-400" />
                      {new Date(article.publishedAt).toLocaleDateString()}
                    </span>
                    <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700 text-white border-none rounded-full px-8 font-bold shadow-xl shadow-blue-500/20 group/btn">
                      <a href={article.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                        Full Story
                        <ExternalLink className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                      </a>
                    </Button>
                  </div>
                </motion.div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Button
        variant="ghost"
        size="icon"
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 backdrop-blur-md text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity hidden md:flex h-12 w-12"
        onClick={scrollPrev}
      >
        <ChevronLeft className="h-6 w-6" />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 backdrop-blur-md text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity hidden md:flex h-12 w-12"
        onClick={scrollNext}
      >
        <ChevronRight className="h-6 w-6" />
      </Button>
    </div>
  );
}
