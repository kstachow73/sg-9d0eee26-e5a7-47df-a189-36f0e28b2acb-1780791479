
// Bundle optimization utilities
export const optimizeBundle = {
  // Tree shaking helpers
  importOnlyUsed: <T extends Record<string, any>>(
    module: T,
    keys: (keyof T)[]
  ): Pick<T, keyof T> => {
    const result = {} as Pick<T, keyof T>;
    keys.forEach(key => {
      if (key in module) {
        result[key] = module[key];
      }
    });
    return result;
  },

  // Dynamic import with error handling
  dynamicImport: async <T>(
    importFn: () => Promise<T>,
    fallback?: T
  ): Promise<T> => {
    try {
      return await importFn();
    } catch (error) {
      console.warn('Dynamic import failed:', error);
      if (fallback) return fallback;
      throw error;
    }
  },

  // Preload critical resources
  preloadResource: (href: string, as: string, type?: string) => {
    if (typeof document === 'undefined') return;
    
    const link = document.createElement('link');
    link.rel = 'preload';
    link.href = href;
    link.as = as;
    if (type) link.type = type;
    
    document.head.appendChild(link);
  },

  // Prefetch non-critical resources
  prefetchResource: (href: string) => {
    if (typeof document === 'undefined') return;
    
    const link = document.createElement('link');
    link.rel = 'prefetch';
    link.href = href;
    
    document.head.appendChild(link);
  },

  // Critical CSS inlining
  inlineCriticalCSS: (css: string) => {
    if (typeof document === 'undefined') return;
    
    const style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);
  },

  // Service worker registration
  registerServiceWorker: async (swPath: string = '/sw.js') => {
    if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) {
      return;
    }

    try {
      const registration = await navigator.serviceWorker.register(swPath);
      console.log('SW registered:', registration);
      return registration;
    } catch (error) {
      console.warn('SW registration failed:', error);
    }
  },

  // Memory optimization
  cleanupMemory: () => {
    if (typeof window !== 'undefined' && 'gc' in window) {
      (window as any).gc();
    }
  },

  // Image optimization
  optimizeImage: (src: string, options: {
    width?: number;
    height?: number;
    quality?: number;
    format?: 'webp' | 'avif' | 'jpeg' | 'png';
  } = {}) => {
    const { width, height, quality = 85, format = 'webp' } = options;
    
    if (src.includes('unsplash.com')) {
      let optimizedSrc = src;
      
      if (width || height) {
        optimizedSrc += `&w=${width || ''}&h=${height || ''}`;
      }
      
      optimizedSrc += `&q=${quality}&fm=${format}&fit=crop`;
      
      return optimizedSrc;
    }
    
    return src;
  }
};

// Performance optimization utilities
export const performanceOptimizations = {
  // Debounce function calls
  debounce: <T extends (...args: any[]) => any>(
    func: T,
    wait: number
  ): ((...args: Parameters<T>) => void) => {
    let timeout: NodeJS.Timeout;
    return (...args: Parameters<T>) => {
      clearTimeout(timeout);
      timeout = setTimeout(() => func(...args), wait);
    };
  },

  // Throttle function calls
  throttle: <T extends (...args: any[]) => any>(
    func: T,
    limit: number
  ): ((...args: Parameters<T>) => void) => {
    let inThrottle: boolean;
    return (...args: Parameters<T>) => {
      if (!inThrottle) {
        func(...args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  },

  // Memoization with TTL
  memoizeWithTTL: <T extends (...args: any[]) => any>(
    fn: T,
    ttl: number = 5 * 60 * 1000
  ): T => {
    const cache = new Map<string, { value: ReturnType<T>; timestamp: number }>();

    return ((...args: Parameters<T>): ReturnType<T> => {
      const key = JSON.stringify(args);
      const cached = cache.get(key);
      const now = Date.now();

      if (cached && now - cached.timestamp < ttl) {
        return cached.value;
      }

      const result = fn(...args);
      cache.set(key, { value: result, timestamp: now });

      setTimeout(() => cache.delete(key), ttl);

      return result;
    }) as T;
  },

  // Intersection Observer for lazy loading
  createIntersectionObserver: (
    callback: (entries: IntersectionObserverEntry[]) => void,
    options?: IntersectionObserverInit
  ) => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      return null;
    }

    return new IntersectionObserver(callback, {
      rootMargin: '50px',
      threshold: 0.1,
      ...options
    });
  },

  // Virtual scrolling helper
  calculateVisibleItems: (
    scrollTop: number,
    itemHeight: number,
    containerHeight: number,
    totalItems: number
  ) => {
    const startIndex = Math.floor(scrollTop / itemHeight);
    const endIndex = Math.min(
      startIndex + Math.ceil(containerHeight / itemHeight) + 1,
      totalItems
    );

    return {
      startIndex: Math.max(0, startIndex),
      endIndex,
      offsetY: startIndex * itemHeight
    };
  }
};

// Create a named export for the default export
const codeOptimizer = { optimizeBundle, performanceOptimizations };
export default codeOptimizer;
