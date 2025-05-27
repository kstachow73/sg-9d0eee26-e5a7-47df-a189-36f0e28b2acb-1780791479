
import React, { useEffect, useState } from "react";

/**
 * Utility component to skip to main content
 */
export function SkipToContent() {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-white focus:text-sage-700 focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-sage-500"
    >
      Skip to main content
    </a>
  );
}

/**
 * Utility component to announce screen reader messages
 */
export function ScreenReaderAnnouncement({ 
  message, 
  politeness = "polite" 
}: { 
  message: string; 
  politeness?: "polite" | "assertive" 
}) {
  return (
    <div
      aria-live={politeness}
      className="sr-only"
      role={politeness === "assertive" ? "alert" : "status"}
    >
      {message}
    </div>
  );
}

/**
 * Hook to manage focus trap within a modal or dialog
 * 
 * @param isOpen - Whether the modal is open
 * @param containerRef - Ref to the container element
 */
export function useFocusTrap(isOpen: boolean, containerRef: React.RefObject<HTMLElement>) {
  useEffect(() => {
    if (!isOpen || !containerRef.current) return;
    
    const container = containerRef.current;
    const focusableElements = container.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    
    if (focusableElements.length === 0) return;
    
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];
    
    // Focus the first element when the modal opens
    firstElement.focus();
    
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;
      
      // Shift + Tab
      if (e.shiftKey) {
        if (document.activeElement === firstElement) {
          e.preventDefault();
          lastElement.focus();
        }
      } 
      // Tab
      else {
        if (document.activeElement === lastElement) {
          e.preventDefault();
          firstElement.focus();
        }
      }
    };
    
    container.addEventListener('keydown', handleKeyDown);
    
    return () => {
      container.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, containerRef]);
}

/**
 * Hook to manage keyboard navigation for a list of items
 * 
 * @param itemsCount - Number of items in the list
 * @param onSelect - Callback when an item is selected
 */
export function useKeyboardNavigation(
  itemsCount: number,
  onSelect: (index: number) => void
) {
  const [activeIndex, setActiveIndex] = useState(0);
  
  const handleKeyDown = (e: React.KeyboardEvent) => {
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setActiveIndex((prev) => (prev + 1) % itemsCount);
        break;
      case 'ArrowUp':
        e.preventDefault();
        setActiveIndex((prev) => (prev - 1 + itemsCount) % itemsCount);
        break;
      case 'Enter':
      case ' ':
        e.preventDefault();
        onSelect(activeIndex);
        break;
      default:
        break;
    }
  };
  
  return { activeIndex, handleKeyDown };
}

/**
 * Component to provide accessible icon with label
 */
export function AccessibleIcon({ 
  icon: Icon, 
  label,
  className = ""
}: { 
  icon: React.ElementType; 
  label: string;
  className?: string;
}) {
  return (
    <span className={`inline-flex ${className}`} role="img" aria-label={label}>
      <Icon className="h-5 w-5" />
      <span className="sr-only">{label}</span>
    </span>
  );
}

/**
 * Hook to manage high contrast mode
 */
export function useHighContrastMode() {
  const [isHighContrast, setIsHighContrast] = useState(false);
  
  useEffect(() => {
    // Check if user has high contrast mode enabled in OS
    const mediaQuery = window.matchMedia('(prefers-contrast: more)');
    setIsHighContrast(mediaQuery.matches);
    
    // Check if user has previously enabled high contrast mode
    const savedPreference = localStorage.getItem('high-contrast-mode');
    if (savedPreference === 'true') {
      setIsHighContrast(true);
    }
    
    const handleChange = (e: MediaQueryListEvent) => {
      setIsHighContrast(e.matches);
    };
    
    mediaQuery.addEventListener('change', handleChange);
    
    return () => {
      mediaQuery.removeEventListener('change', handleChange);
    };
  }, []);
  
  const toggleHighContrast = () => {
    const newValue = !isHighContrast;
    setIsHighContrast(newValue);
    localStorage.setItem('high-contrast-mode', String(newValue));
    
    if (newValue) {
      document.documentElement.classList.add('high-contrast');
    } else {
      document.documentElement.classList.remove('high-contrast');
    }
  };
  
  return { isHighContrast, toggleHighContrast };
}

/**
 * Hook to manage reduced motion preference
 */
export function useReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  
  useEffect(() => {
    // Check if user prefers reduced motion
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    
    // Check if user has previously set a preference
    const savedPreference = localStorage.getItem('reduced-motion');
    if (savedPreference === 'true') {
      setPrefersReducedMotion(true);
    }
    
    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };
    
    mediaQuery.addEventListener('change', handleChange);
    
    return () => {
      mediaQuery.removeEventListener('change', handleChange);
    };
  }, []);
  
  const toggleReducedMotion = () => {
    const newValue = !prefersReducedMotion;
    setPrefersReducedMotion(newValue);
    localStorage.setItem('reduced-motion', String(newValue));
    
    if (newValue) {
      document.documentElement.classList.add('reduce-motion');
    } else {
      document.documentElement.classList.remove('reduce-motion');
    }
  };
  
  return { prefersReducedMotion, toggleReducedMotion };
}
