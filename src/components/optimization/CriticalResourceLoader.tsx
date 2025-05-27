
import { useEffect } from "react";
import optimizations from "@/utils/advancedOptimizations";

interface CriticalResourceLoaderProps {
  resources: {
    scripts?: string[];
    styles?: string[];
    images?: string[];
    fonts?: string[];
  };
  onLoad?: () => void;
}

/**
 * Component that preloads critical resources for the application
 * to improve performance and reduce layout shifts.
 */
export default function CriticalResourceLoader({
  resources,
  onLoad
}: CriticalResourceLoaderProps) {
  useEffect(() => {
    // Fixed: Use correct default import
    const { networkOptimizations } = optimizations;
    
    // Combine all resources into a single array
    const allResources = [
      ...(resources.scripts || []),
      ...(resources.styles || []),
      ...(resources.images || []),
      ...(resources.fonts || [])
    ];

    // Preload all resources
    if (allResources.length > 0) {
      networkOptimizations.preloadCriticalAssets(allResources);
    }

    // Call onLoad callback if provided
    if (onLoad) {
      onLoad();
    }
  }, [resources, onLoad]);

  // This component doesn't render anything
  return null;
}
