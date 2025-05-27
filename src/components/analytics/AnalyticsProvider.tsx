
import { ReactNode, useEffect } from 'react';
import { trackEvent } from '@/lib/analytics';

interface AnalyticsProviderProps {
  children: ReactNode;
}

export function AnalyticsProvider({ children }: AnalyticsProviderProps) {
  useEffect(() => {
    // Track page view on initial load and route changes
    const handleRouteChange = (url: string) => {
      trackEvent('page_view', { page: url });
    };

    // Track initial page view
    if (typeof window !== 'undefined') {
      trackEvent('page_view', { page: window.location.pathname });
    }

    return () => {
      // Clean up any listeners if needed
    };
  }, []);

  return <>{children}</>;
}
