import { NewsResponse, Category, Country } from '@/types/news';

const BASE_URL = 'https://newsapi.org/v2';
const API_KEY = process.env.NEXT_PUBLIC_NEWS_API_KEY;

export async function fetchTopHeadlines(
  params: {
    country?: Country;
    category?: Category;
    q?: string;
    page?: number;
    pageSize?: number;
  } = {}
): Promise<NewsResponse> {
  if (!API_KEY) {
    throw new Error('NewsAPI key is missing. Please set NEXT_PUBLIC_NEWS_API_KEY in your environment variables.');
  }

  const searchParams = new URLSearchParams({
    apiKey: API_KEY,
    pageSize: (params.pageSize || 20).toString(),
    page: (params.page || 1).toString(),
  });

  if (params.country) searchParams.append('country', params.country);
  if (params.category && params.category !== 'general') searchParams.append('category', params.category);
  if (params.q) searchParams.append('q', params.q);

  const response = await fetch(`${BASE_URL}/top-headlines?${searchParams.toString()}`, {
    cache: 'no-store',
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || 'Failed to fetch news');
  }

  return response.json();
}

export async function fetchEverything(
  params: {
    q: string;
    sortBy?: 'relevancy' | 'popularity' | 'publishedAt';
    page?: number;
    pageSize?: number;
    from?: string; // ISO date string (YYYY-MM-DD)
    to?: string;   // ISO date string (YYYY-MM-DD)
  }
): Promise<NewsResponse> {
  if (!API_KEY) {
    throw new Error('NewsAPI key is missing.');
  }

  const searchParams = new URLSearchParams({
    apiKey: API_KEY,
    q: params.q,
    sortBy: params.sortBy || 'publishedAt',
    pageSize: (params.pageSize || 20).toString(),
    page: (params.page || 1).toString(),
  });

  if (params.from) searchParams.append('from', params.from);
  if (params.to) searchParams.append('to', params.to);

  const response = await fetch(`${BASE_URL}/everything?${searchParams.toString()}`, {
    cache: 'no-store',
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || 'Failed to fetch news');
  }

  return response.json();
}
