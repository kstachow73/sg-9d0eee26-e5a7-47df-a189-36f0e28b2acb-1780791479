
import { memo, useEffect, useState } from 'react';

interface ServiceWorkerManagerProps {
  swPath?: string;
  onUpdate?: () => void;
  onInstall?: () => void;
  enableNotifications?: boolean;
}

const ServiceWorkerManager = memo(function ServiceWorkerManager({
  swPath = '/sw.js',
  onUpdate,
  onInstall,
  enableNotifications = true
}: ServiceWorkerManagerProps) {
  const [registration, setRegistration] = useState<ServiceWorkerRegistration | null>(null);
  const [updateAvailable, setUpdateAvailable] = useState(false);
  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    if (typeof window === 'undefined' || !('serviceWorker' in navigator)) {
      return;
    }

    const registerSW = async () => {
      try {
        const reg = await navigator.serviceWorker.register(swPath, {
          scope: '/'
        });

        setRegistration(reg);

        // Handle updates
        reg.addEventListener('updatefound', () => {
          const newWorker = reg.installing;
          if (newWorker) {
            newWorker.addEventListener('statechange', () => {
              if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                setUpdateAvailable(true);
                onUpdate?.();
              }
            });
          }
        });

        // Handle first install
        if (!navigator.serviceWorker.controller) {
          onInstall?.();
        }

        console.log('Service Worker registered successfully');
      } catch (error) {
        console.warn('Service Worker registration failed:', error);
      }
    };

    registerSW();

    // Monitor online/offline status
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [swPath, onUpdate, onInstall]);

  const updateServiceWorker = async () => {
    if (registration?.waiting) {
      registration.waiting.postMessage({ type: 'SKIP_WAITING' });
      window.location.reload();
    }
  };

  // Show update notification
  if (updateAvailable && enableNotifications) {
    return (
      <div className="fixed bottom-4 right-4 bg-sage-600 text-white p-4 rounded-lg shadow-lg z-50">
        <div className="flex items-center space-x-3">
          <div>
            <p className="font-medium">Update Available</p>
            <p className="text-sm opacity-90">A new version of the app is ready.</p>
          </div>
          <button
            onClick={updateServiceWorker}
            className="bg-white text-sage-600 px-3 py-1 rounded text-sm font-medium hover:bg-gray-100"
          >
            Update
          </button>
        </div>
      </div>
    );
  }

  // Show offline indicator
  if (!isOnline && enableNotifications) {
    return (
      <div className="fixed bottom-4 left-4 bg-gray-800 text-white p-3 rounded-lg shadow-lg z-50">
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-red-500 rounded-full"></div>
          <span className="text-sm">You're offline</span>
        </div>
      </div>
    );
  }

  return null;
});

export default ServiceWorkerManager;

// Hook for service worker functionality
export const useServiceWorker = (swPath?: string) => {
  const [registration, setRegistration] = useState<ServiceWorkerRegistration | null>(null);
  const [isOnline, setIsOnline] = useState(true);
  const [updateAvailable, setUpdateAvailable] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !('serviceWorker' in navigator)) {
      return;
    }

    const registerSW = async () => {
      try {
        const reg = await navigator.serviceWorker.register(swPath || '/sw.js');
        setRegistration(reg);

        reg.addEventListener('updatefound', () => {
          const newWorker = reg.installing;
          if (newWorker) {
            newWorker.addEventListener('statechange', () => {
              if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                setUpdateAvailable(true);
              }
            });
          }
        });
      } catch (error) {
        console.warn('Service Worker registration failed:', error);
      }
    };

    registerSW();

    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [swPath]);

  const updateServiceWorker = () => {
    if (registration?.waiting) {
      registration.waiting.postMessage({ type: 'SKIP_WAITING' });
      window.location.reload();
    }
  };

  return {
    registration,
    isOnline,
    updateAvailable,
    updateServiceWorker
  };
};
