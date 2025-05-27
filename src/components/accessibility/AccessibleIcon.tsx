
import React from "react";

interface AccessibleIconProps {
  icon: React.ReactNode;
  label: string;
  className?: string;
}

/**
 * Wraps an icon with proper accessibility attributes
 * Makes icons accessible to screen readers by providing a text alternative
 */
export default function AccessibleIcon({ icon, label, className }: AccessibleIconProps) {
  return (
    <span 
      className={className} 
      role="img" 
      aria-label={label}
      aria-hidden="false"
    >
      {icon}
    </span>
  );
}
