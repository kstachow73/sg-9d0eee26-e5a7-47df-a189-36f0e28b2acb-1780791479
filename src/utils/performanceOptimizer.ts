
import { useCallback, useMemo, useRef, useEffect, useState } from 'react';

// Type augmentation for PerformanceEntry
interface EnhancedPerformanceEntry extends PerformanceEntry {
  processingStart?: number;
  hadRecentInput?: boolean;
  value?: number;
}

export const useThrottle = <T extends (...args: any[]) => any>(
  callback: T,
  delay: number
): T => {
  const lastRun = useRef(Date.now());
  const callbackRef = useRef(callback);
  
  // Update callback ref when callback changes
  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);
  
  return useCallback(
    ((...args: Parameters<T>) => {
      if (Date.now() - lastRun.current >= delay) {
        callbackRef.current(...args);
        lastRun.current = Date.now();
      }
    }) as T,
    [delay] // Only delay in dependencies, callback tracked via ref
  );
};

export const useDebounce = <T extends (...args: any[]) => any>(
  callback: T,
  delay: number
): T => {
  const timeoutRef = useRef<NodeJS.Timeout>();
  const callbackRef = useRef(callback);
  
  // Update callback ref when callback changes
  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);
  
  return useCallback(
    ((...args: Parameters<T>) => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = setTimeout(() => callbackRef.current(...args), delay);
    }) as T,
    [delay] // Only delay in dependencies, callback tracked via ref
  );
};

export const useMemoizedValue = <T>(
  factory: () => T,
  deps: React.DependencyList
): T => {
  // Fixed: Include factory in dependencies to ensure updates
  return useMemo(() => factory(), [factory, ...deps]);
};

export const useIntersectionObserver = (
  elementRef: React.RefObject<Element>,
  options: IntersectionObserverInit = {}
) => {
  const [isIntersecting, setIsIntersecting] = useState(false);
  const optionsRef = useRef(options);
  
  // Update options ref when options change
  useEffect(() => {
    optionsRef.current = options;
  }, [options]);
  
  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;
    
    const observer = new IntersectionObserver(
      ([entry]) => setIsIntersecting(entry.isIntersecting),
      optionsRef.current
    );
    
    observer.observe(element);
    return () => observer.disconnect();
  }, [elementRef]); // Only elementRef in dependencies, options tracked via ref
  
  return isIntersecting;
};

export const useVirtualization = <T>(
  items: T[],
  itemHeight: number,
  containerHeight: number
) => {
  const [scrollTop, setScrollTop] = useState(0);
  
  const visibleItems = useMemo(() => {
    const startIndex = Math.floor(scrollTop / itemHeight);
    const endIndex = Math.min(
      startIndex + Math.ceil(containerHeight / itemHeight) + 1,
      items.length
    );
    
    return items.slice(startIndex, endIndex).map((item, index) => ({
      item,
      index: startIndex + index,
      top: (startIndex + index) * itemHeight
    }));
  }, [items, itemHeight, containerHeight, scrollTop]);
  
  const onScroll = useCallback((e: React.UIEvent<HTMLDivElement>) => {
    setScrollTop(e.currentTarget.scrollTop);
  }, []);
  
  return {
    visibleItems,
    totalHeight: items.length * itemHeight,
    onScroll
  };
};

export const useImagePreloader = (imageSrcs: string[]) => {
  const [loadedImages, setLoadedImages] = useState<Set<string>>(new Set());
  
  useEffect(() => {
    const preloadImage = (src: string) => {
      return new Promise<void>((resolve, reject) => {
        const img = new Image();
        img.onload = () => {
          setLoadedImages(prev => new Set(prev).add(src));
          resolve();
        };
        img.onerror = reject;
        img.src = src;
      });
    };
    
    Promise.allSettled(imageSrcs.map(preloadImage));
  }, [imageSrcs]);
  
  return loadedImages;
};

export const useResourcePreloader = () => {
  const preloadResource = useCallback((href: string, as: string) => {
    if (typeof document !== 'undefined') {
      const link = document.createElement('link');
      link.rel = 'preload';
      link.href = href;
      link.as = as;
      document.head.appendChild(link);
    }
  }, []);
  
  return { preloadResource };
};

export const useBundleOptimization = () => {
  const [bundleMetrics, setBundleMetrics] = useState({
    loadTime: 0,
    bundleSize: 0,
    componentsLoaded: 0
  });
  
  const trackComponentLoad = useCallback((componentName: string) => {
    setBundleMetrics(prev => ({
      ...prev,
      componentsLoaded: prev.componentsLoaded + 1
    }));
    
    if (process.env.NODE_ENV === 'development') {
      console.log(`Component loaded: ${componentName}`);
    }
  }, []);
  
  return { bundleMetrics, trackComponentLoad };
};

export const usePerformanceMonitor = () => {
  const [metrics, setMetrics] = useState({
    fcp: 0,
    lcp: 0,
    fid: 0,
    cls: 0
  });
  
  useEffect(() => {
    if (typeof window !== 'undefined' && 'PerformanceObserver' in window) {
      const observer = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          const enhancedEntry = entry as EnhancedPerformanceEntry;
          
          if (entry.entryType === 'paint' && entry.name === 'first-contentful-paint') {
            setMetrics(prev => ({ ...prev, fcp: entry.startTime }));
          }
          if (entry.entryType === 'largest-contentful-paint') {
            setMetrics(prev => ({ ...prev, lcp: entry.startTime }));
          }
          if (entry.entryType === 'first-input' && enhancedEntry.processingStart !== undefined) {
            setMetrics(prev => ({ 
              ...prev, 
              fid: enhancedEntry.processingStart! - entry.startTime 
            }));
          }
          if (entry.entryType === 'layout-shift' && 
              enhancedEntry.hadRecentInput !== undefined && 
              enhancedEntry.value !== undefined && 
              !enhancedEntry.hadRecentInput) {
            setMetrics(prev => ({ ...prev, cls: prev.cls + enhancedEntry.value! }));
          }
        }
      });
      
      observer.observe({ entryTypes: ['paint', 'largest-contentful-paint', 'first-input', 'layout-shift'] });
      
      return () => observer.disconnect();
    }
  }, []);
  
  return metrics;
};

// Add missing functions
export const monitorPerformance = () => {
  if (typeof window !== 'undefined') {
    const navEntry = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
    if (navEntry) {
      console.log('Processing Start:', navEntry.responseStart);
      console.log('Duration:', navEntry.duration);
      console.log('Load Complete:', navEntry.loadEventEnd);
    }
  }
};

export const optimizeLoadTime = () => {
  if (typeof window !== 'undefined') {
    // Optimize critical resources
    const criticalResources = [
      '/styles/globals.css',
      '/fonts/inter.woff2'
    ];
    
    criticalResources.forEach(resource => {
      const link = document.createElement('link');
      link.rel = 'preload';
      link.href = resource;
      link.as = resource.endsWith('.css') ? 'style' : 'font';
      if (resource.endsWith('.woff2')) {
        link.crossOrigin = 'anonymous';
      }
      document.head.appendChild(link);
    });
  }
};

// Named export for the utilities object
export const performanceUtils = {
  useThrottle,
  useDebounce,
  useMemoizedValue,
  useIntersectionObserver,
  useVirtualization,
  useImagePreloader,
  useResourcePreloader,
  useBundleOptimization,
  usePerformanceMonitor
};

// Export object before default
const perfExports = {
  monitorPerformance,
  optimizeLoadTime,
  performanceUtils,
  useThrottle,
  useDebounce,
  useMemoizedValue,
  useIntersectionObserver,
  useVirtualization,
  useImagePreloader,
  useResourcePreloader,
  useBundleOptimization,
  usePerformanceMonitor
};

export default perfExports;
