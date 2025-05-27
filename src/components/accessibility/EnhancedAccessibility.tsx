
import { memo, useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

interface EnhancedAccessibilityProps {
  children: React.ReactNode;
}

const EnhancedAccessibility = memo(function EnhancedAccessibility({ children }: EnhancedAccessibilityProps) {
  const [highContrast, setHighContrast] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [fontSize, setFontSize] = useState(100);

  useEffect(() => {
    // Check for user preferences
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const prefersHighContrast = window.matchMedia('(prefers-contrast: high)').matches;
    
    setReducedMotion(prefersReducedMotion);
    setHighContrast(prefersHighContrast);

    // Listen for changes
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const contrastQuery = window.matchMedia('(prefers-contrast: high)');
    
    const handleMotionChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    const handleContrastChange = (e: MediaQueryListEvent) => setHighContrast(e.matches);
    
    motionQuery.addEventListener('change', handleMotionChange);
    contrastQuery.addEventListener('change', handleContrastChange);
    
    return () => {
      motionQuery.removeEventListener('change', handleMotionChange);
      contrastQuery.removeEventListener('change', handleContrastChange);
    };
  }, []);

  return (
    <div 
      className={cn(
        "accessibility-wrapper",
        highContrast && "high-contrast",
        reducedMotion && "reduced-motion"
      )}
      style={{ fontSize: `${fontSize}%` }}
    >
      {/* Accessibility controls */}
      <div className="sr-only" id="accessibility-controls">
        <h2>Accessibility Controls</h2>
        <button
          onClick={() => setFontSize(prev => Math.min(prev + 10, 150))}
          aria-label="Increase font size"
        >
          Increase Font Size
        </button>
        <button
          onClick={() => setFontSize(prev => Math.max(prev - 10, 80))}
          aria-label="Decrease font size"
        >
          Decrease Font Size
        </button>
        <button
          onClick={() => setHighContrast(!highContrast)}
          aria-label={`${highContrast ? 'Disable' : 'Enable'} high contrast`}
        >
          Toggle High Contrast
        </button>
      </div>
      
      {children}
    </div>
  );
});

export default EnhancedAccessibility;
