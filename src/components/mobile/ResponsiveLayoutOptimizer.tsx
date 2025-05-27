
import React, { useEffect, useState } from "react";
import { useMobileDetection, useTabletDetection, useOrientation } from "@/hooks/use-mobile";

interface ResponsiveLayoutOptimizerProps {
  children: React.ReactNode;
  mobileBreakpoint?: number;
  tabletBreakpoint?: number;
  desktopBreakpoint?: number;
  mobileLayout?: React.ReactNode;
  tabletLayout?: React.ReactNode;
  desktopLayout?: React.ReactNode;
  optimizeForTouch?: boolean;
  optimizeForKeyboard?: boolean;
  optimizeForScreenReader?: boolean;
  disableAnimationsOnMobile?: boolean;
  enablePullToRefresh?: boolean;
}

type ScreenSize = "mobile" | "tablet" | "desktop";

/**
 * A component that optimizes layout based on device type and screen size
 * 
 * @param children - The default content to render
 * @param mobileBreakpoint - The maximum width for mobile devices
 * @param tabletBreakpoint - The maximum width for tablet devices
 * @param desktopBreakpoint - The minimum width for desktop devices
 * @param mobileLayout - The layout to render on mobile devices
 * @param tabletLayout - The layout to render on tablet devices
 * @param desktopLayout - The layout to render on desktop devices
 * @param optimizeForTouch - Whether to optimize for touch devices
 * @param optimizeForKeyboard - Whether to optimize for keyboard navigation
 * @param optimizeForScreenReader - Whether to optimize for screen readers
 * @param disableAnimationsOnMobile - Whether to disable animations on mobile devices
 * @param enablePullToRefresh - Whether to enable pull-to-refresh on mobile devices
 */
export default function ResponsiveLayoutOptimizer({
  children,
  mobileBreakpoint = 768,
  tabletBreakpoint = 1024,
  desktopBreakpoint = 1025,
  mobileLayout,
  tabletLayout,
  desktopLayout,
  optimizeForTouch = true,
  optimizeForKeyboard = true,
  optimizeForScreenReader = true,
  disableAnimationsOnMobile = false,
  enablePullToRefresh = false
}: ResponsiveLayoutOptimizerProps) {
  const isMobile = useMobileDetection();
  const isTablet = useTabletDetection();
  const orientation = useOrientation();
  const [screenSize, setScreenSize] = useState<ScreenSize>("desktop");
  const [viewportHeight, setViewportHeight] = useState<number>(0);
  const [isClient, setIsClient] = useState(false);
  
  // Set client-side state
  useEffect(() => {
    setIsClient(true);
    
    // Set initial viewport height
    if (typeof window !== 'undefined') {
      setViewportHeight(window.innerHeight);
    }
    
    // Determine screen size
    if (isMobile) {
      setScreenSize("mobile");
    } else if (isTablet) {
      setScreenSize("tablet");
    } else {
      setScreenSize("desktop");
    }
    
    // Fix viewport height on mobile devices
    const handleResize = () => {
      if (typeof window !== 'undefined') {
        setViewportHeight(window.innerHeight);
      }
    };
    
    if (typeof window !== 'undefined') {
      window.addEventListener("resize", handleResize);
    }
    
    // Apply optimizations
    if (disableAnimationsOnMobile && (isMobile || isTablet) && typeof document !== 'undefined') {
      document.documentElement.classList.add("disable-animations");
    }
    
    // Enable pull-to-refresh
    if (typeof document !== 'undefined') {
      if (enablePullToRefresh && isMobile) {
        document.body.style.overscrollBehavior = "auto";
      } else {
        document.body.style.overscrollBehavior = "none";
      }
    }
    
    // Optimize for touch devices
    if (optimizeForTouch && (isMobile || isTablet) && typeof document !== 'undefined') {
      document.documentElement.classList.add("touch-device");
      
      // Increase tap target sizes
      const style = document.createElement("style");
      style.innerHTML = `
        button, a, input, select, textarea {
          min-height: 44px;
          min-width: 44px;
        }
      `;
      document.head.appendChild(style);
    }
    
    // Optimize for keyboard navigation
    if (optimizeForKeyboard && typeof document !== 'undefined') {
      const handleFirstTab = (e: KeyboardEvent) => {
        if (e.key === "Tab") {
          document.body.classList.add("user-is-tabbing");
          window.removeEventListener("keydown", handleFirstTab);
        }
      };
      
      window.addEventListener("keydown", handleFirstTab);
    }
    
    // Optimize for screen readers
    if (optimizeForScreenReader && typeof document !== 'undefined') {
      document.documentElement.setAttribute("role", "application");
    }
    
    return () => {
      // Clean up event listeners
      if (typeof window !== 'undefined') {
        window.removeEventListener("resize", handleResize);
      }
      
      // Reset optimizations
      if (typeof document !== 'undefined') {
        if (disableAnimationsOnMobile && (isMobile || isTablet)) {
          document.documentElement.classList.remove("disable-animations");
        }
        
        if (optimizeForTouch && (isMobile || isTablet)) {
          document.documentElement.classList.remove("touch-device");
        }
      }
    };
  }, [
    isMobile, 
    isTablet, 
    disableAnimationsOnMobile, 
    enablePullToRefresh, 
    optimizeForTouch, 
    optimizeForKeyboard, 
    optimizeForScreenReader
  ]);
  
  // Render appropriate layout based on screen size
  if (!isClient) {
    return <>{children}</>;
  }
  
  if (screenSize === "mobile" && mobileLayout) {
    return <>{mobileLayout}</>;
  }
  
  if (screenSize === "tablet" && tabletLayout) {
    return <>{tabletLayout}</>;
  }
  
  if (screenSize === "desktop" && desktopLayout) {
    return <>{desktopLayout}</>;
  }
  
  // Apply responsive styles to children
  const responsiveChildren = React.Children.map(children, (child) => {
    if (!React.isValidElement(child)) {
      return child;
    }
    
    // Add responsive props to child components
    const responsiveProps: Record<string, any> = {
      "data-screen-size": screenSize,
      "data-orientation": orientation
    };
    
    if (screenSize === "mobile" || screenSize === "tablet") {
      responsiveProps["data-mobile"] = true;
    }
    
    return React.cloneElement(child, responsiveProps);
  });
  
  return <>{responsiveChildren}</>;
}
