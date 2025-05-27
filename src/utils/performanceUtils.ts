
/**
 * Performance utilities for optimizing website performance
 */

/**
 * Debounces a function to limit how often it can be called
 * 
 * @param func - The function to debounce
 * @param wait - The number of milliseconds to wait
 * @param immediate - Whether to call the function immediately
 * @returns A debounced version of the function
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number,
  immediate = false
): (...args: Parameters<T>) => void {
  let timeout: ReturnType<typeof setTimeout> | null = null;
  
  return function(this: any, ...args: Parameters<T>): void {
    const context = this;
    
    const later = function() {
      timeout = null;
      if (!immediate) func.apply(context, args);
    };
    
    const callNow = immediate && !timeout;
    
    if (timeout) {
      clearTimeout(timeout);
    }
    
    timeout = setTimeout(later, wait);
    
    if (callNow) {
      func.apply(context, args);
    }
  };
}

/**
 * Throttles a function to limit how often it can be called
 * 
 * @param func - The function to throttle
 * @param limit - The number of milliseconds to wait
 * @returns A throttled version of the function
 */
export function throttle<T extends (...args: any[]) => any>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle = false;
  let lastFunc: ReturnType<typeof setTimeout>;
  let lastRan: number;
  
  return function(this: any, ...args: Parameters<T>): void {
    const context = this;
    
    if (!inThrottle) {
      func.apply(context, args);
      lastRan = Date.now();
      inThrottle = true;
      
      setTimeout(() => {
        inThrottle = false;
      }, limit);
    } else {
      clearTimeout(lastFunc);
      lastFunc = setTimeout(() => {
        if (Date.now() - lastRan >= limit) {
          func.apply(context, args);
          lastRan = Date.now();
        }
      }, limit - (Date.now() - lastRan));
    }
  };
}

/**
 * Lazy loads images when they enter the viewport
 * 
 * @param imageSelector - CSS selector for images to lazy load
 * @param rootMargin - Margin around the root
 */
export function lazyLoadImages(
  imageSelector = 'img[data-src]',
  rootMargin = '0px 0px 200px 0px'
): void {
  if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
    return;
  }
  
  const loadImage = (image: HTMLImageElement) => {
    const src = image.getAttribute('data-src');
    if (!src) return;
    
    image.src = src;
    image.removeAttribute('data-src');
    image.classList.add('loaded');
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        loadImage(entry.target as HTMLImageElement);
        observer.unobserve(entry.target);
      }
    });
  }, { rootMargin });
  
  const images = document.querySelectorAll<HTMLImageElement>(imageSelector);
  images.forEach(image => observer.observe(image));
}

/**
 * Prefetches links when they enter the viewport
 * 
 * @param linkSelector - CSS selector for links to prefetch
 * @param rootMargin - Margin around the root
 */
export function prefetchLinks(
  linkSelector = 'a[data-prefetch]',
  rootMargin = '0px 0px 200px 0px'
): void {
  if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
    return;
  }
  
  const prefetchLink = (link: HTMLAnchorElement) => {
    const href = link.getAttribute('href');
    if (!href || link.getAttribute('data-prefetched') === 'true') return;
    
    const prefetchLink = document.createElement('link');
    prefetchLink.rel = 'prefetch';
    prefetchLink.href = href;
    prefetchLink.as = 'document';
    
    document.head.appendChild(prefetchLink);
    link.setAttribute('data-prefetched', 'true');
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        prefetchLink(entry.target as HTMLAnchorElement);
        observer.unobserve(entry.target);
      }
    });
  }, { rootMargin });
  
  const links = document.querySelectorAll<HTMLAnchorElement>(linkSelector);
  links.forEach(link => observer.observe(link));
}

/**
 * Measures and logs component render time
 * 
 * @param componentName - Name of the component
 * @param callback - Function to measure
 * @returns Result of the callback
 */
export function measureRenderTime<T>(componentName: string, callback: () => T): T {
  if (process.env.NODE_ENV !== 'development') {
    return callback();
  }
  
  const startTime = performance.now();
  const result = callback();
  const endTime = performance.now();
  
  console.log(`[Performance] ${componentName} rendered in ${(endTime - startTime).toFixed(2)}ms`);
  
  return result;
}

/**
 * Defers non-critical JavaScript
 * 
 * @param callback - Function to defer
 * @param timeout - Number of milliseconds to wait
 */
export function deferNonCritical(callback: () => void, timeout = 1000): void {
  if (typeof window === 'undefined') return;
  
  if ('requestIdleCallback' in window) {
    (window as any).requestIdleCallback(() => {
      callback();
    });
  } else {
    setTimeout(callback, timeout);
  }
}
