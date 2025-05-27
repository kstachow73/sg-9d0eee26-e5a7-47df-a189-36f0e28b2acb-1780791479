
import React, { useEffect, useState } from "react";
import { useMediaQuery } from "@/hooks/use-mobile";

interface MobileOptimizerProps {
  children: React.ReactNode;
  disableZoom?: boolean;
  optimizeImages?: boolean;
  reducedMotion?: boolean;
  optimizeFonts?: boolean;
}

/**
 * A component that optimizes the website for mobile devices
 * 
 * @param children - The content to render
 * @param disableZoom - Whether to disable zooming on mobile devices
 * @param optimizeImages - Whether to optimize images for mobile devices
 * @param reducedMotion - Whether to reduce motion on mobile devices
 * @param optimizeFonts - Whether to optimize fonts for mobile devices
 */
export default function MobileOptimizer({
  children,
  disableZoom = false,
  optimizeImages = true,
  reducedMotion = false,
  optimizeFonts = true
}: MobileOptimizerProps) {
  const isMobile = useMediaQuery("(max-width: 768px)");
  const [isClient, setIsClient] = useState(false);
  
  useEffect(() => {
    setIsClient(true);
    
    if (typeof document === "undefined") return;
    
    // Disable zooming on mobile devices
    if (disableZoom && isMobile) {
      const metaViewport = document.querySelector('meta[name="viewport"]');
      if (metaViewport) {
        metaViewport.setAttribute(
          "content",
          "width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no"
        );
      }
    }
    
    // Optimize fonts for mobile devices
    if (optimizeFonts && isMobile) {
      document.documentElement.style.setProperty("font-size", "14px");
    }
    
    // Reduce motion on mobile devices
    if (reducedMotion && isMobile) {
      document.documentElement.classList.add("reduce-motion");
    }
    
    return () => {
      // Reset viewport meta tag
      if (disableZoom && isMobile) {
        const metaViewport = document.querySelector('meta[name="viewport"]');
        if (metaViewport) {
          metaViewport.setAttribute(
            "content",
            "width=device-width, initial-scale=1.0"
          );
        }
      }
      
      // Reset font size
      if (optimizeFonts && isMobile) {
        document.documentElement.style.removeProperty("font-size");
      }
      
      // Reset motion
      if (reducedMotion && isMobile) {
        document.documentElement.classList.remove("reduce-motion");
      }
    };
  }, [disableZoom, optimizeFonts, reducedMotion, isMobile]);
  
  // Apply mobile-specific optimizations to children
  const optimizedChildren = React.Children.map(children, (child) => {
    if (!React.isValidElement(child) || !isClient) {
      return child;
    }
    
    // Add mobile-specific props to child components
    const mobileProps: Record<string, any> = {};
    
    if (optimizeImages && isMobile) {
      mobileProps.loading = "lazy";
      mobileProps.decoding = "async";
    }
    
    return React.cloneElement(child, mobileProps);
  });
  
  return <>{optimizedChildren}</>;
}
