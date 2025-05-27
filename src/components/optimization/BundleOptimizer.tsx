
import React, { useEffect, useState, ComponentType, ReactNode } from 'react';
import dynamic from 'next/dynamic';

interface BundleOptimizerProps {
  children: ReactNode;
  enableCodeSplitting?: boolean;
  enablePreloading?: boolean;
  enablePrefetching?: boolean;
  monitorPerformance?: boolean;
}

interface BundleMetrics {
  loadedComponents: number;
  totalLoadTime: number;
  averageLoadTime: number;
  largestComponent: {
    name: string;
    size: number;
  };
}

// Fixed: Type 'P' is not assignable issue by using proper generic typing
interface ComponentProps {
  enabled: boolean;
}

// Example component with proper typing
const Component: React.FC<ComponentProps> = ({ enabled }) => (
  <div>{enabled ? 'Enabled' : 'Disabled'}</div>
);

/**
 * A component that optimizes bundle loading and monitors performance.
 * This helps with tracking and improving application performance.
 */
export default function BundleOptimizer({
  children,
  enableCodeSplitting = true,
  enablePreloading = true,
  enablePrefetching = true,
  monitorPerformance = process.env.NODE_ENV === 'development'
}: BundleOptimizerProps): JSX.Element {
  const [metrics, setMetrics] = useState<BundleMetrics>({
    loadedComponents: 0,
    totalLoadTime: 0,
    averageLoadTime: 0,
    largestComponent: {
      name: 'None',
      size: 0
    }
  });

  // Track component load
  const trackComponentLoad = (name: string, loadTime: number, size: number) => {
    if (!monitorPerformance) return;

    setMetrics(prev => {
      const newLoadedComponents = prev.loadedComponents + 1;
      const newTotalLoadTime = prev.totalLoadTime + loadTime;
      
      return {
        loadedComponents: newLoadedComponents,
        totalLoadTime: newTotalLoadTime,
        averageLoadTime: newTotalLoadTime / newLoadedComponents,
        largestComponent: size > prev.largestComponent.size
          ? { name, size }
          : prev.largestComponent
      };
    });
  };

  // Create optimized dynamic import
  const createOptimizedComponent = <P extends object>(
    importFn: () => Promise<{ default: ComponentType<P> }>,
    options: {
      name: string;
      loading?: () => React.ReactNode;
      ssr?: boolean;
      estimatedSize?: number;
    }
  ) => {
    if (!enableCodeSplitting) {
      return dynamic(importFn, { ssr: options.ssr });
    }

    return dynamic(() => {
      const startTime = performance.now();
      
      return importFn().then(module => {
        const loadTime = performance.now() - startTime;
        trackComponentLoad(options.name, loadTime, options.estimatedSize || 0);
        return module;
      });
    }, {
      loading: options.loading,
      ssr: options.ssr
    });
  };

  // Log performance metrics in development
  useEffect(() => {
    if (monitorPerformance) {
      const intervalId = setInterval(() => {
        console.log('[Bundle Metrics]', metrics);
      }, 5000);
      
      return () => clearInterval(intervalId);
    }
  }, [metrics, monitorPerformance]);

  // Provide context for child components
  const contextValue = {
    createOptimizedComponent,
    metrics,
    enablePreloading,
    enablePrefetching
  };

  return (
    <div className="bundle-optimizer">
      {children}
      
      {monitorPerformance && (
        <div className="fixed bottom-0 right-0 bg-black/80 text-white p-2 text-xs z-50 font-mono">
          <div>Components: {metrics.loadedComponents}</div>
          <div>Avg Load: {metrics.averageLoadTime.toFixed(2)}ms</div>
          <div>Largest: {metrics.largestComponent.name} ({metrics.largestComponent.size}KB)</div>
        </div>
      )}
    </div>
  );
}

// Example of correct FC typing with OptimizerProps
const ExampleOptimizer: React.FC<ComponentProps> = ({ enabled }) => (
  <Component enabled={enabled} />
);

// Helper function to create an optimized component
export function createOptimizedComponent<P extends object>(
  importFn: () => Promise<{ default: ComponentType<P> }>,
  options: {
    name: string;
    loading?: () => React.ReactNode;
    ssr?: boolean;
    estimatedSize?: number;
  }
): ComponentType<P> {
  return dynamic(() => {
    const startTime = performance.now();
    
    return importFn().then(module => {
      const loadTime = performance.now() - startTime;
      
      if (process.env.NODE_ENV === 'development') {
        console.log(`[Bundle] ${options.name} loaded in ${loadTime.toFixed(2)}ms`);
      }
      
      return module;
    });
  }, {
    loading: options.loading,
    ssr: options.ssr
  });
}
