
import { memo, useEffect, useState } from 'react';

interface ResourcePreloaderProps {
  resources: {
    url: string;
    type: 'image' | 'style' | 'script' | 'font' | 'fetch';
    priority?: 'high' | 'low' | 'auto';
  }[];
  onComplete?: () => void;
  children?: React.ReactNode;
}

const ResourcePreloader = memo(function ResourcePreloader({
  resources,
  onComplete,
  children
}: ResourcePreloaderProps) {
  const [loadedCount, setLoadedCount] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    if (!resources.length) {
      setIsComplete(true);
      onComplete?.();
      return;
    }

    // Sort resources by priority
    const sortedResources = [...resources].sort((a, b) => {
      const priorityMap = { high: 0, auto: 1, low: 2 };
      return (priorityMap[a.priority || 'auto'] || 1) - (priorityMap[b.priority || 'auto'] || 1);
    });

    const preloadResource = async (resource: ResourcePreloaderProps['resources'][0]) => {
      try {
        switch (resource.type) {
          case 'image': {
            await new Promise<void>((resolve, reject) => {
              const img = new Image();
              img.onload = () => resolve();
              img.onerror = reject;
              img.src = resource.url;
            });
            break;
          }
          case 'style': {
            await new Promise<void>((resolve, reject) => {
              const link = document.createElement('link');
              link.rel = 'preload';
              link.as = 'style';
              link.href = resource.url;
              link.onload = () => resolve();
              link.onerror = reject;
              document.head.appendChild(link);
            });
            break;
          }
          case 'script': {
            await new Promise<void>((resolve, reject) => {
              const link = document.createElement('link');
              link.rel = 'preload';
              link.as = 'script';
              link.href = resource.url;
              link.onload = () => resolve();
              link.onerror = reject;
              document.head.appendChild(link);
            });
            break;
          }
          case 'font': {
            await new Promise<void>((resolve, reject) => {
              const link = document.createElement('link');
              link.rel = 'preload';
              link.as = 'font';
              link.href = resource.url;
              link.crossOrigin = 'anonymous';
              link.onload = () => resolve();
              link.onerror = reject;
              document.head.appendChild(link);
            });
            break;
          }
          case 'fetch': {
            await fetch(resource.url, { method: 'HEAD' });
            break;
          }
        }
        
        setLoadedCount(prev => prev + 1);
      } catch (error) {
        console.warn(`Failed to preload resource: ${resource.url}`, error);
        setLoadedCount(prev => prev + 1);
      }
    };

    // Preload high priority resources first, then others
    const highPriorityResources = sortedResources.filter(r => r.priority === 'high');
    const otherResources = sortedResources.filter(r => r.priority !== 'high');

    Promise.all(highPriorityResources.map(preloadResource))
      .then(() => Promise.all(otherResources.map(preloadResource)))
      .then(() => {
        setIsComplete(true);
        onComplete?.();
      });
  }, [resources, onComplete]);

  return (
    <div>
      {!isComplete && (
        <div className="fixed inset-0 bg-white dark:bg-gray-900 z-50 flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-sage-200 border-t-sage-600 rounded-full animate-spin mx-auto"></div>
            <p className="mt-4 text-sage-700 dark:text-sage-300">
              Loading resources... {loadedCount}/{resources.length}
            </p>
          </div>
        </div>
      )}
      {children}
    </div>
  );
});

export default ResourcePreloader;
