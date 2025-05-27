
import { AppProps } from "next/app";
import { memo } from "react";
import dynamic from "next/dynamic";
import "@/styles/globals.css";

// Critical components - load immediately
import { Toaster } from "@/components/ui/toaster";

// Performance monitoring - load in development
const PerformanceMonitor = dynamic(() => import("@/components/optimization/PerformanceMonitor"), {
  ssr: false
});

// Analytics - load asynchronously
const Analytics = dynamic(() => import("@/components/analytics/Analytics"), {
  ssr: false
});

// Error boundary - load with priority
const ErrorBoundaryWrapper = dynamic(() => import("@/components/ErrorBoundaryWrapper"), {
  ssr: false
});

const MyApp = memo(function MyApp({ Component, pageProps }: AppProps) {
  return (
    <ErrorBoundaryWrapper>
      <Component {...pageProps} />
      <Toaster />
      {process.env.NODE_ENV === 'development' && <PerformanceMonitor />}
      <Analytics />
    </ErrorBoundaryWrapper>
  );
});

export default MyApp;
