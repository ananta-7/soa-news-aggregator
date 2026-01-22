"use client";

import React from 'react';
import { NewsGrid } from '@/components/NewsGrid';
import { withNewsState } from '@/components/hoc/withNewsState';
import { NewsArticle } from '@/types/news';

interface NewsFeedProps {
  articles: NewsArticle[];
}

const BaseNewsFeed = ({ articles }: NewsFeedProps) => {
  return <NewsGrid articles={articles} />;
};

export const NewsFeed = withNewsState(BaseNewsFeed);
