
import { ComponentType, lazy } from 'react';

interface OptimizationConfig {
  enableCodeSplitting: boolean;
  enableImageOptimization: boolean;
  enableCaching: boolean;
  enablePreloading: boolean;
  bundleAnalysis: boolean;
}

const defaultConfig: OptimizationConfig = {
  enableCodeSplitting: true,
  enableImageOptimization: true,
  enableCaching: true,
  enablePreloading: true,
  bundleAnalysis: process.env.NODE_ENV === 'development'
};

export class PerformanceOptimizer {
  private config: OptimizationConfig;
  private loadedChunks: Set<string> = new Set();
  private preloadedResources: Set<string> = new Set();

  constructor(config: Partial<OptimizationConfig> = {}) {
    this.config = { ...defaultConfig, ...config };
  }

  createLazyComponent<T extends ComponentType<any>>(
    importFn: () => Promise<{ default: T }>,
    chunkName?: string
  ): ComponentType<any> {
    if (!this.config.enableCodeSplitting) {
      return lazy(importFn);
    }

    return lazy(async () => {
      const startTime = performance.now();
      
      try {
        const result = await importFn();
        
        if (chunkName) {
          this.loadedChunks.add(chunkName);
          
          if (this.config.bundleAnalysis) {
            const loadTime = performance.now() - startTime;
            console.log(`Chunk "${chunkName}" loaded in ${loadTime.toFixed(2)}ms`);
          }
        }
        
        return result;
      } catch (error) {
        console.error(`Failed to load chunk ${chunkName}:`, error);
        throw error;
      }
    });
  }

  preloadResource(href: string, type: 'script' | 'style' | 'image' | 'font' = 'script'): void {
    if (!this.config.enablePreloading || this.preloadedResources.has(href)) {
      return;
    }

    if (typeof document === 'undefined') return;

    const link = document.createElement('link');
    link.rel = 'preload';
    link.href = href;
    
    switch (type) {
      case 'script':
        link.as = 'script';
        break;
      case 'style':
        link.as = 'style';
        break;
      case 'image':
        link.as = 'image';
        break;
      case 'font':
        link.as = 'font';
        link.crossOrigin = 'anonymous';
        break;
    }

    document.head.appendChild(link);
    this.preloadedResources.add(href);
  }

  optimizeImage(src: string, options: {
    width?: number;
    height?: number;
    quality?: number;
    format?: 'webp' | 'avif' | 'auto';
  } = {}): string {
    if (!this.config.enableImageOptimization) {
      return src;
    }

    const { width, height, quality = 80, format = 'auto' } = options;
    
    if (src.includes('unsplash.com')) {
      let optimizedSrc = src;
      
      if (width || height) {
        optimizedSrc += `&w=${width || ''}&h=${height || ''}`;
      }
      
      optimizedSrc += `&q=${quality}`;
      
      if (format !== 'auto') {
        optimizedSrc += `&fm=${format}`;
      }
      
      return optimizedSrc;
    }

    return src;
  }

  createCacheKey(data: any): string {
    return btoa(JSON.stringify(data)).replace(/[^a-zA-Z0-9]/g, '');
  }

  memoizeFunction<T extends (...args: any[]) => any>(
    fn: T,
    keyGenerator?: (...args: Parameters<T>) => string
  ): T {
    if (!this.config.enableCaching) {
      return fn;
    }

    const cache = new Map<string, ReturnType<T>>();

    return ((...args: Parameters<T>): ReturnType<T> => {
      const key = keyGenerator ? keyGenerator(...args) : this.createCacheKey(args);
      
      if (cache.has(key)) {
        return cache.get(key)!;
      }
      
      const result = fn(...args);
      cache.set(key, result);
      
      return result;
    }) as T;
  }

  measurePerformance<T>(
    operation: () => T,
    operationName: string
  ): T {
    if (!this.config.bundleAnalysis) {
      return operation();
    }

    const startTime = performance.now();
    const result = operation();
    const endTime = performance.now();
    
    console.log(`${operationName} took ${(endTime - startTime).toFixed(2)}ms`);
    
    return result;
  }

  createIntersectionObserver(
    callback: IntersectionObserverCallback,
    options: IntersectionObserverInit = {}
  ): IntersectionObserver | null {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      return null;
    }

    return new IntersectionObserver(callback, {
      rootMargin: '50px',
      threshold: 0.1,
      ...options
    });
  }

  debounce<T extends (...args: any[]) => any>(
    func: T,
    wait: number
  ): (...args: Parameters<T>) => void {
    let timeout: NodeJS.Timeout;
    
    return (...args: Parameters<T>) => {
      clearTimeout(timeout);
      timeout = setTimeout(() => func(...args), wait);
    };
  }

  throttle<T extends (...args: any[]) => any>(
    func: T,
    limit: number
  ): (...args: Parameters<T>) => void {
    let inThrottle: boolean;
    
    return (...args: Parameters<T>) => {
      if (!inThrottle) {
        func(...args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  }

  getLoadedChunks(): string[] {
    return Array.from(this.loadedChunks);
  }

  getPreloadedResources(): string[] {
    return Array.from(this.preloadedResources);
  }

  getPerformanceMetrics(): {
    loadedChunks: number;
    preloadedResources: number;
    config: OptimizationConfig;
  } {
    return {
      loadedChunks: this.loadedChunks.size,
      preloadedResources: this.preloadedResources.size,
      config: this.config
    };
  }
}

export const createOptimizer = (config?: Partial<OptimizationConfig>) => {
  return new PerformanceOptimizer(config);
};

export const globalOptimizer = new PerformanceOptimizer();

export const optimizeRuntime = () => {
  return globalOptimizer.measurePerformance(() => {
    // Runtime optimization logic
    return true;
  }, 'Runtime Optimization');
};

// Export network optimizations for use in other modules
export const networkOptimizations = {
  preloadCriticalAssets: (assets: string[]) => {
    assets.forEach(asset => {
      const fileType = asset.split('.').pop();
      let asType: 'script' | 'style' | 'image' | 'font' = 'script';
      
      if (fileType === 'css') asType = 'style';
      else if (['jpg', 'jpeg', 'png', 'webp', 'avif', 'gif', 'svg'].includes(fileType || '')) asType = 'image';
      else if (['woff', 'woff2', 'ttf', 'otf'].includes(fileType || '')) asType = 'font';
      
      globalOptimizer.preloadResource(asset, asType);
    });
  },
  
  optimizeImageSrc: globalOptimizer.optimizeImage.bind(globalOptimizer)
};

// Fixed: Proper named exports instead of module assignment
const optimizationExports = {
  optimizeRuntime,
  networkOptimizations,
  PerformanceOptimizer,
  createOptimizer,
  globalOptimizer
};

export default optimizationExports;
