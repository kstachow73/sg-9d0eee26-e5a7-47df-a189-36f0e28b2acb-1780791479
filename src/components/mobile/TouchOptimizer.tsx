
"use client";

import { useState, useEffect, useRef, useCallback } from "react";

interface TouchOptimizerProps {
  children: React.ReactNode;
  enableHapticFeedback?: boolean;
  enableTouchHighlight?: boolean;
  touchHighlightColor?: string;
  touchHighlightDuration?: number;
  touchHighlightSize?: number;
  className?: string;
  style?: React.CSSProperties;
}

export default function TouchOptimizer({
  children,
  enableHapticFeedback = true,
  enableTouchHighlight = true,
  touchHighlightColor = "rgba(0, 0, 0, 0.1)",
  touchHighlightDuration = 300,
  touchHighlightSize = 100,
  className = "",
  style = {}
}: TouchOptimizerProps) {
  const [touchPosition, setTouchPosition] = useState<{ x: number; y: number } | null>(null);
  const [showTouchHighlight, setShowTouchHighlight] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const highlightTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Function to trigger haptic feedback if available
  const triggerHapticFeedback = useCallback(() => {
    if (!enableHapticFeedback) return;
    
    // Check for vibration API support
    if (typeof navigator !== "undefined" && navigator.vibrate) {
      navigator.vibrate(10); // Short vibration
    }
  }, [enableHapticFeedback]);

  const handleTouchStart = (e: React.TouchEvent) => {
    // Get touch position relative to the container
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const x = e.touches[0].clientX - rect.left;
      const y = e.touches[0].clientY - rect.top;
      
      setTouchPosition({ x, y });
      setShowTouchHighlight(true);
      
      // Trigger haptic feedback
      triggerHapticFeedback();
      
      // Clear any existing timeout
      if (highlightTimeoutRef.current) {
        clearTimeout(highlightTimeoutRef.current);
      }
      
      // Set timeout to hide the highlight
      highlightTimeoutRef.current = setTimeout(() => {
        setShowTouchHighlight(false);
      }, touchHighlightDuration);
    }
  };

  const handleTouchEnd = () => {
    // Optionally provide feedback on touch end
    triggerHapticFeedback();
  };

  // Clean up timeout on unmount
  useEffect(() => {
    return () => {
      if (highlightTimeoutRef.current) {
        clearTimeout(highlightTimeoutRef.current);
      }
    };
  }, [triggerHapticFeedback]);

  // Add passive touch listeners to improve performance
  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;
    
    const handleTouchStartPassive = (e: TouchEvent) => {
      // This is just to ensure the passive listener is working
      // The actual logic is in the React onTouchStart handler
      triggerHapticFeedback();
    };
    
    element.addEventListener("touchstart", handleTouchStartPassive, { passive: true });
    
    return () => {
      element.removeEventListener("touchstart", handleTouchStartPassive);
    };
  }, [triggerHapticFeedback]);

  return (
    <div
      ref={containerRef}
      className={`touch-optimizer-container ${className}`}
      style={{
        position: "relative",
        overflow: "hidden",
        ...style
      }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {children}
      
      {/* Touch highlight effect */}
      {enableTouchHighlight && showTouchHighlight && touchPosition && (
        <div
          className="touch-highlight"
          style={{
            position: "absolute",
            top: touchPosition.y - touchHighlightSize / 2,
            left: touchPosition.x - touchHighlightSize / 2,
            width: touchHighlightSize,
            height: touchHighlightSize,
            borderRadius: "50%",
            backgroundColor: touchHighlightColor,
            opacity: 0.6,
            pointerEvents: "none",
            transform: "scale(0)",
            animation: `touch-highlight-animation ${touchHighlightDuration}ms ease-out forwards`
          }}
        />
      )}
      
      <style jsx>{`
        @keyframes touch-highlight-animation {
          0% {
            transform: scale(0);
            opacity: 0.6;
          }
          100% {
            transform: scale(1);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}
