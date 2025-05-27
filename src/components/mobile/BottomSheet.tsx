
import React, { useState, useEffect, useRef } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface BottomSheetProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title?: string;
  height?: "auto" | "25%" | "50%" | "75%" | "90%";
  showHandle?: boolean;
  showCloseButton?: boolean;
  className?: string;
}

/**
 * Mobile-optimized bottom sheet component
 * - Slides up from the bottom of the screen
 * - Supports swipe down to dismiss
 * - Includes drag handle and close button
 * - Adjustable height options
 */
export default function BottomSheet({
  isOpen,
  onClose,
  children,
  title,
  height = "auto",
  showHandle = true,
  showCloseButton = true,
  className = "",
}: BottomSheetProps) {
  const [isVisible, setIsVisible] = useState(false);
  const sheetRef = useRef<HTMLDivElement>(null);
  const startY = useRef<number | null>(null);
  const currentY = useRef<number | null>(null);
  const [translateY, setTranslateY] = useState(0);

  // Handle open/close transitions
  useEffect(() => {
    if (isOpen) {
      setIsVisible(true);
      document.body.style.overflow = "hidden"; // Prevent background scrolling
    } else {
      setTimeout(() => {
        setIsVisible(false);
        document.body.style.overflow = ""; // Restore scrolling
      }, 300); // Match transition duration
    }
  }, [isOpen]);

  // Handle touch events for swipe to dismiss
  const handleTouchStart = (e: React.TouchEvent) => {
    startY.current = e.touches[0].clientY;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (startY.current === null) return;
    
    currentY.current = e.touches[0].clientY;
    const deltaY = currentY.current - startY.current;
    
    // Only allow swiping down, not up
    if (deltaY > 0) {
      setTranslateY(deltaY);
      e.preventDefault(); // Prevent scroll while dragging
    }
  };

  const handleTouchEnd = () => {
    if (startY.current === null || currentY.current === null) return;
    
    const deltaY = currentY.current - startY.current;
    
    // If swiped down more than 100px or 25% of sheet height, close the sheet
    if (deltaY > 100 || (sheetRef.current && deltaY > sheetRef.current.clientHeight * 0.25)) {
      onClose();
      // Trigger haptic feedback if available
      if (typeof window !== "undefined" && (window as any).triggerHapticFeedback) {
        (window as any).triggerHapticFeedback("medium");
      }
    }
    
    // Reset position
    setTranslateY(0);
    startY.current = null;
    currentY.current = null;
  };

  // Close on backdrop click
  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  if (!isVisible && !isOpen) return null;

  return (
    <div
      className={`fixed inset-0 z-50 bg-black bg-opacity-50 transition-opacity duration-300 ${
        isOpen ? "opacity-100" : "opacity-0"
      }`}
      onClick={handleBackdropClick}
      aria-hidden={!isOpen}
    >
      <div
        ref={sheetRef}
        className={`fixed bottom-0 left-0 right-0 bg-white rounded-t-xl shadow-lg transform transition-transform duration-300 safe-bottom ${
          isOpen ? "translate-y-0" : "translate-y-full"
        } ${className}`}
        style={{
          height: height,
          maxHeight: "90vh",
          transform: `translateY(${translateY}px)`,
          zIndex: 51,
        }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {showHandle && (
          <div className="flex justify-center pt-2 pb-1">
            <div className="w-10 h-1 bg-gray-300 rounded-full"></div>
          </div>
        )}
        
        {(title || showCloseButton) && (
          <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200">
            {title && <h3 className="text-lg font-medium">{title}</h3>}
            {showCloseButton && (
              <Button
                variant="ghost"
                size="sm"
                className="h-8 w-8 p-0 rounded-full"
                onClick={onClose}
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </Button>
            )}
          </div>
        )}
        
        <div className="overflow-y-auto p-4" style={{ maxHeight: "calc(90vh - 60px)" }}>
          {children}
        </div>
      </div>
    </div>
  );
}
