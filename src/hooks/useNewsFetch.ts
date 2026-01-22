"use client";

import { useState, useEffect, useCallback } from 'react';
import { NewsArticle, Category, Country } from '@/types/news';
import { fetchTopHeadlines, fetchEverything } from '@/lib/api';
import { format } from 'date-fns';

interface UseNewsFetchProps {
  country: Country;
  category: Category;
  q?: string;
  dateFilter: { from: Date | undefined; to: Date | undefined };
}

export function useNewsFetch({ country, category, q, dateFilter }: UseNewsFetchProps) {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const loadNews = useCallback(async (pageNum: number, isNewSearch: boolean = false) => {
    try {
      setLoading(true);
      setError(null);

      let response;
      const { from, to } = dateFilter;
      const fromDate = from ? format(from, 'yyyy-MM-dd') : undefined;
      const toDate = to ? format(to, 'yyyy-MM-dd') : undefined;
      const hasDateFilter = !!(fromDate || toDate);

      // If we have a search query OR a date range filter, use fetchEverything
      if (q || hasDateFilter) {
        const countryNames: Record<string, string> = {
          'us': 'USA', 'gb': 'United Kingdom', 'in': 'India', 'au': 'Australia', 'ca': 'Canada'
        };
        const countryQuery = countryNames[country] || country;

        let finalQuery = q;
        if (!finalQuery) {
          finalQuery = category && category !== 'general'
            ? `${countryQuery} ${category}`
            : countryQuery;
        }

        response = await fetchEverything({
          q: finalQuery,
          page: pageNum,
          from: fromDate,
          to: toDate,
          sortBy: 'publishedAt'
        });
      } else {
        response = await fetchTopHeadlines({
          country,
          category,
          page: pageNum,
        });

        // Fallback: If no top headlines found, search for the country name using 'everything' endpoint
        if (response.articles.length === 0 && pageNum === 1) {
          const countryNames: Record<string, string> = {
            'us': 'USA',
            'gb': 'United Kingdom',
            'in': 'India',
            'au': 'Australia',
            'ca': 'Canada'
          };

          const countryQuery = countryNames[country] || country;
          const searchQuery = category && category !== 'general'
            ? `${countryQuery} ${category}`
            : countryQuery;

          response = await fetchEverything({
            q: searchQuery,
            page: pageNum,
            sortBy: 'publishedAt'
          });
        }
      }

      const validArticles = response.articles.filter(
        (article) =>
          article.urlToImage &&
          article.title !== '[Removed]' &&
          article.description // Optional: Ensure there's some content too
      );

      if (isNewSearch) {
        setArticles(validArticles);
      } else {
        setArticles((prev) => [...prev, ...validArticles]);
      }

      setHasMore(response.articles.length === 20); // Check original length for pagination logic
    } catch (err: any) {
      setError(err.message || 'An error occurred while fetching news.');
    } finally {
      setLoading(false);
    }
  }, [country, category, q, dateFilter]);

  useEffect(() => {
    setPage(1);
    loadNews(1, true);
  }, [country, category, q, dateFilter, loadNews]);

  const loadMore = () => {
    if (!loading && hasMore) {
      const nextPage = page + 1;
      setPage(nextPage);
      loadNews(nextPage);
    }
  };

  return { articles, loading, error, hasMore, loadMore };
}
