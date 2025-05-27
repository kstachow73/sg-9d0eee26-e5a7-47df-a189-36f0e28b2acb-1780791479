
import React, { ReactNode, Suspense } from 'react';
import ErrorBoundary from '@/components/ErrorBoundaryWrapper';

interface AsyncBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
  errorFallback?: ReactNode;
}

export default function AsyncBoundary({ 
  children, 
  fallback = <div>Loading...</div>,
  errorFallback 
}: AsyncBoundaryProps) {
  return (
    <ErrorBoundary fallback={errorFallback}>
      <Suspense fallback={fallback}>
        {children}
      </Suspense>
    </ErrorBoundary>
  );
}
