"use client";

import React from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertCircle } from 'lucide-react';

interface WithNewsStateProps {
  loading?: boolean;
  error?: string | null;
  isEmpty?: boolean;
}

export function withNewsState<T extends object>(
  WrappedComponent: React.ComponentType<T>
) {
  return function WithNewsStateComponent(props: T & WithNewsStateProps) {
    const { loading, error, isEmpty, ...rest } = props;

    if (error) {
      return (
        <div className="flex items-center justify-center p-8">
          <Alert variant="destructive" className="max-w-2xl">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        </div>
      );
    }

    if (isEmpty && !loading) {
      return (
        <div className="flex flex-col items-center justify-center p-20 text-center">
          <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">No results found</h3>
          <p className="mt-2 text-zinc-500 dark:text-zinc-400">Try adjusting your filters or search query.</p>
        </div>
      );
    }

    return (
      <>
        <WrappedComponent {...(rest as T)} />
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="space-y-4">
                <Skeleton className="h-48 w-full rounded-xl" />
                <div className="space-y-2">
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-full" />
                </div>
              </div>
            ))}
          </div>
        )}
      </>
    );
  };
}
