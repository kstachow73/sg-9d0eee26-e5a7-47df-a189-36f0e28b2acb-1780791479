
"use client";

import { useState, useEffect, useRef, useCallback } from "react";

interface SwipeableContainerProps {
  children: React.ReactNode;
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
  onSwipeUp?: () => void;
  onSwipeDown?: () => void;
  threshold?: number;
  disableSwipe?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

export default function SwipeableContainer({
  children,
  onSwipeLeft,
  onSwipeRight,
  onSwipeUp,
  onSwipeDown,
  threshold = 50,
  disableSwipe = false,
  className = "",
  style = {}
}: SwipeableContainerProps) {
  const [touchStart, setTouchStart] = useState<{ x: number; y: number } | null>(null);
  const [touchEnd, setTouchEnd] = useState<{ x: number; y: number } | null>(null);
  const [isSwiping, setIsSwiping] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Determine if swipe should be disabled
  const shouldDisableSwipe = useCallback(() => {
    if (disableSwipe) return true;
    
    // Check if any child element has a data-disable-swipe attribute
    if (containerRef.current) {
      const activeElement = document.activeElement;
      if (
        activeElement && 
        containerRef.current.contains(activeElement) && 
        activeElement.getAttribute("data-disable-swipe") === "true"
      ) {
        return true;
      }
      
      // Check for input, textarea, select elements that are focused
      if (
        activeElement && 
        containerRef.current.contains(activeElement) && 
        (
          activeElement.tagName === "INPUT" || 
          activeElement.tagName === "TEXTAREA" || 
          activeElement.tagName === "SELECT"
        )
      ) {
        return true;
      }
    }
    
    return false;
  }, [disableSwipe]);

  const handleTouchStart = (e: React.TouchEvent) => {
    if (shouldDisableSwipe()) return;
    
    setTouchEnd(null);
    setTouchStart({
      x: e.targetTouches[0].clientX,
      y: e.targetTouches[0].clientY
    });
    setIsSwiping(true);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!touchStart || shouldDisableSwipe()) return;
    
    setTouchEnd({
      x: e.targetTouches[0].clientX,
      y: e.targetTouches[0].clientY
    });
  };

  const handleTouchEnd = useCallback(() => {
    if (!touchStart || !touchEnd || shouldDisableSwipe()) return;
    
    const distanceX = touchEnd.x - touchStart.x;
    const distanceY = touchEnd.y - touchStart.y;
    const isHorizontalSwipe = Math.abs(distanceX) > Math.abs(distanceY);
    
    if (isHorizontalSwipe) {
      if (distanceX > threshold && onSwipeRight) {
        onSwipeRight();
      } else if (distanceX < -threshold && onSwipeLeft) {
        onSwipeLeft();
      }
    } else {
      if (distanceY > threshold && onSwipeDown) {
        onSwipeDown();
      } else if (distanceY < -threshold && onSwipeUp) {
        onSwipeUp();
      }
    }
    
    setIsSwiping(false);
    setTouchStart(null);
    setTouchEnd(null);
  }, [touchStart, touchEnd, threshold, onSwipeRight, onSwipeLeft, onSwipeDown, onSwipeUp, shouldDisableSwipe]);

  useEffect(() => {
    // Add a handler for cases where the touch ends outside the component
    const handleGlobalTouchEnd = () => {
      if (isSwiping) {
        handleTouchEnd();
      }
    };
    
    window.addEventListener("touchend", handleGlobalTouchEnd);
    
    return () => {
      window.removeEventListener("touchend", handleGlobalTouchEnd);
    };
  }, [isSwiping, handleTouchEnd]);

  return (
    <div
      ref={containerRef}
      className={className}
      style={{
        touchAction: shouldDisableSwipe() ? "auto" : "none",
        ...style
      }}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {children}
    </div>
  );
}
