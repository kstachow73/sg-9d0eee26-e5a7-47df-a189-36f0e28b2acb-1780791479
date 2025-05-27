
import React from "react";

interface SkipToContentProps {
  mainId?: string;
  label?: string;
  className?: string;
}

/**
 * A component that provides a skip link for keyboard users to bypass navigation
 * and go directly to the main content
 * 
 * @param mainId - ID of the main content element
 * @param label - Text for the skip link
 * @param className - Additional CSS classes
 */
export default function SkipToContent({
  mainId = "main-content",
  label = "Skip to main content",
  className = ""
}: SkipToContentProps) {
  return (
    <a
      href={`#${mainId}`}
      className={`
        sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 
        focus:z-50 focus:px-4 focus:py-2 focus:bg-white focus:text-sage-700 
        focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-sage-500
        ${className}
      `}
      aria-label={label}
      data-testid="skip-to-content"
    >
      {label}
    </a>
  );
}
