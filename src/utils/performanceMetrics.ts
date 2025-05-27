
/**
 * Utility for measuring and reporting performance metrics
 */

// Core Web Vitals thresholds
const CORE_WEB_VITALS_THRESHOLDS = {
  LCP: { good: 2500, poor: 4000 }, // Largest Contentful Paint (ms)
  FID: { good: 100, poor: 300 },   // First Input Delay (ms)
  CLS: { good: 0.1, poor: 0.25 },  // Cumulative Layout Shift (unitless)
  TTFB: { good: 800, poor: 1800 }, // Time to First Byte (ms)
  FCP: { good: 1800, poor: 3000 }  // First Contentful Paint (ms)
};

// Performance metric types
export interface PerformanceMetrics {
  LCP?: number;
  FID?: number;
  CLS?: number;
  TTFB?: number;
  FCP?: number;
  [key: string]: number | undefined;
}

/**
 * Measures Core Web Vitals and other performance metrics
 */
export function measureWebVitals(callback: (metrics: PerformanceMetrics) => void): () => void {
  if (typeof window === 'undefined' || !('PerformanceObserver' in window)) {
    return () => {};
  }

  const metrics: PerformanceMetrics = {};
  const observers: PerformanceObserver[] = [];

  // Helper to create and start an observer
  const createObserver = (
    entryTypes: string[],
    processEntry: (entry: PerformanceEntry) => void
  ) => {
    try {
      const observer = new PerformanceObserver((entryList) => {
        entryList.getEntries().forEach(processEntry);
        callback({ ...metrics });
      });
      
      observer.observe({ entryTypes });
      observers.push(observer);
    } catch (e) {
      console.warn(`Failed to observe ${entryTypes.join(', ')}`, e);
    }
  };

  // Measure LCP (Largest Contentful Paint)
  createObserver(['largest-contentful-paint'], (entry) => {
    // Use the most recent LCP value
    metrics.LCP = entry.startTime;
  });

  // Measure FID (First Input Delay)
  createObserver(['first-input'], (entry: any) => {
    if (entry.processingStart && entry.startTime) {
      metrics.FID = entry.processingStart - entry.startTime;
    }
  });

  // Measure CLS (Cumulative Layout Shift)
  let clsValue = 0;
  let clsEntries: any[] = [];
  let sessionValue = 0;
  let sessionEntries: any[] = [];
  let sessionId = 0;

  createObserver(['layout-shift'], (entry: any) => {
    // Only count layout shifts without recent user input
    if (!entry.hadRecentInput) {
      const currentTime = entry.startTime;
      
      // Start a new session if more than 1 second since the last entry
      // or if there's been more than 5 entries
      if (sessionValue > 0 &&
          currentTime - sessionEntries[sessionEntries.length - 1].startTime > 1000 &&
          sessionEntries.length >= 5) {
        sessionValue = 0;
        sessionEntries = [];
        sessionId++;
      }
      
      // Add this entry to the current session
      sessionEntries.push(entry);
      sessionValue += entry.value;
      
      // Update the CLS value if this session has a higher value
      if (sessionValue > clsValue) {
        clsValue = sessionValue;
        clsEntries = sessionEntries.slice();
        metrics.CLS = clsValue;
      }
    }
  });

  // Measure TTFB (Time to First Byte)
  if (performance.getEntriesByType) {
    const navEntry = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
    if (navEntry) {
      metrics.TTFB = navEntry.responseStart;
      callback({ ...metrics });
    }
  }

  // Measure FCP (First Contentful Paint)
  createObserver(['paint'], (entry) => {
    if (entry.name === 'first-contentful-paint') {
      metrics.FCP = entry.startTime;
    }
  });

  // Return a cleanup function
  return () => {
    observers.forEach(observer => observer.disconnect());
  };
}

/**
 * Evaluates performance metrics against Core Web Vitals thresholds
 */
export function evaluateWebVitals(metrics: PerformanceMetrics): Record<string, 'good' | 'needs-improvement' | 'poor'> {
  const results: Record<string, 'good' | 'needs-improvement' | 'poor'> = {};
  
  Object.entries(metrics).forEach(([key, value]) => {
    if (value === undefined || !(key in CORE_WEB_VITALS_THRESHOLDS)) {
      return;
    }
    
    const thresholds = CORE_WEB_VITALS_THRESHOLDS[key as keyof typeof CORE_WEB_VITALS_THRESHOLDS];
    
    if (value <= thresholds.good) {
      results[key] = 'good';
    } else if (value <= thresholds.poor) {
      results[key] = 'needs-improvement';
    } else {
      results[key] = 'poor';
    }
  });
  
  return results;
}

/**
 * Reports performance metrics to an analytics service
 */
export function reportWebVitals(metrics: PerformanceMetrics, analyticsCallback?: (name: string, value: number, rating: string) => void): void {
  const results = evaluateWebVitals(metrics);
  
  Object.entries(metrics).forEach(([name, value]) => {
    if (value === undefined) return;
    
    const rating = results[name] || 'unknown';
    
    // Log to console in development
    if (process.env.NODE_ENV === 'development') {
      console.log(`%c${name}: %c${value.toFixed(2)}ms %c(${rating})`, 
        'font-weight: bold', 
        'font-weight: normal', 
        `color: ${rating === 'good' ? 'green' : rating === 'needs-improvement' ? 'orange' : 'red'}`);
    }
    
    // Send to analytics if callback provided
    if (analyticsCallback) {
      analyticsCallback(name, value, rating);
    }
  });
}

/**
 * Measures resource loading performance
 */
export function measureResourceLoading(callback: (resources: any[]) => void): () => void {
  if (typeof window === 'undefined' || !('PerformanceObserver' in window)) {
    return () => {};
  }
  
  let resources: any[] = [];
  
  const observer = new PerformanceObserver((list) => {
    const entries = list.getEntries();
    resources = [...resources, ...entries];
    callback(resources);
  });
  
  observer.observe({ entryTypes: ['resource'] });
  
  return () => observer.disconnect();
}
